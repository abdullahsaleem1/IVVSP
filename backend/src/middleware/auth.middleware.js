import { verifyAccessToken } from '../utils/jwt.utils.js';
import { sendError } from '../utils/response.utils.js';
import User from '../models/User.model.js';

export const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return sendError(res, 401, 'Access token required');
        }

        const token = authHeader.split(' ')[1];
        const decoded = verifyAccessToken(token);

        const user = await User.findById(decoded.id);
        if (!user || !user.isActive) {
            return sendError(res, 401, 'User not found or deactivated');
        }

        req.user = user; // Attach user to request
        next();
    } catch (error) {
        return sendError(res, 401, 'Invalid or expired access token');
    }
};