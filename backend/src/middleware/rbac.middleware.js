import { sendError } from '../utils/response.utils.js';

/**
 * Restricts route access to specific roles
 * Usage: router.get('/route', protect, authorize('super_admin', 'zone_admin'), handler)
 * @param {...string} roles - Allowed roles
 */
export const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return sendError(res, 403, `Role '${req.user.role}' is not authorized to access this resource`);
        }
        next();
    };
};