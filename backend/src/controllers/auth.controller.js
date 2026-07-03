import User from '../models/User.model.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt.utils.js';
import { sendSuccess, sendError } from '../utils/response.utils.js';

// POST /api/auth/register  (Citizens only — admins provisioned by super_admin)
export const register = async (req, res) => {
    try {
        const { name, email, password, phone, cnic } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
        if (existingUser) {
            return sendError(res, 409, 'Email or phone already registered');
        }

        const newUser = await User.create({
            name,
            email,
            passwordHash: password, // Pre-save hook will hash this
            phone,
            cnic,
            role: 'citizen', // Self-registration = citizen only
        });

        // Don't return passwordHash
        newUser.passwordHash = undefined;

        return sendSuccess(res, 201, 'Registration successful', { user: newUser });
    } catch (error) {
        return sendError(res, 500, 'Registration failed', error.message);
    }
};

// POST /api/auth/login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Select password explicitly (we used select: false in schema)
        const user = await User.findOne({ email }).select('+passwordHash');
        if (!user || !(await user.comparePassword(password))) {
            return sendError(res, 401, 'Invalid email or password');
        }

        if (!user.isActive) {
            return sendError(res, 403, 'Account is deactivated');
        }

        const accessToken = signAccessToken(user._id, user.role);
        const refreshToken = signRefreshToken(user._id);

        // Save refresh token to DB
        user.refreshToken = refreshToken;
        await user.save({ validateBeforeSave: false });

        user.passwordHash = undefined;
        user.refreshToken = undefined;

        return sendSuccess(res, 200, 'Login successful', {
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                zoneId: user.zoneId,
            },
            accessToken,
            refreshToken,
        });
    } catch (error) {
        return sendError(res, 500, 'Login failed', error.message);
    }
};

// POST /api/auth/refresh
export const refreshToken = async (req, res) => {
    try {
        const { refreshToken: token } = req.body;
        if (!token) return sendError(res, 401, 'Refresh token required');

        const decoded = verifyRefreshToken(token);
        const user = await User.findById(decoded.id).select('+refreshToken');

        if (!user || user.refreshToken !== token) {
            return sendError(res, 403, 'Invalid refresh token');
        }

        const newAccessToken = signAccessToken(user._id, user.role);
        return sendSuccess(res, 200, 'Token refreshed', { accessToken: newAccessToken });
    } catch (error) {
        return sendError(res, 403, 'Invalid or expired refresh token');
    }
};

// POST /api/auth/logout
export const logout = async (req, res) => {
    try {
        const { refreshToken: token } = req.body;
        if (token) {
            // Invalidate refresh token in DB (deny-list approach — NFR-08)
            await User.findOneAndUpdate({ refreshToken: token }, { refreshToken: null });
        }
        return sendSuccess(res, 200, 'Logged out successfully');
    } catch (error) {
        return sendError(res, 500, 'Logout failed');
    }
};

// POST /api/auth/admin/create  (Super admin creates admin accounts)
export const createAdminUser = async (req, res) => {
    try {
        const { name, email, password, phone, role, zoneId } = req.body;

        const adminRoles = ['super_admin', 'zone_admin', 'officer'];
        if (!adminRoles.includes(role)) {
            return sendError(res, 400, 'Invalid admin role');
        }

        const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
        if (existingUser) {
            return sendError(res, 409, 'Email or phone already registered');
        }

        const newAdmin = await User.create({
            name, email, passwordHash: password, phone, role, zoneId: zoneId || null,
        });

        newAdmin.passwordHash = undefined;
        return sendSuccess(res, 201, `${role} account created successfully`, { user: newAdmin });
    } catch (error) {
        return sendError(res, 500, 'Failed to create admin', error.message);
    }
};