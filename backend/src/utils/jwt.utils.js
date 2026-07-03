import jwt from 'jsonwebtoken';

/**
 * Signs an access token (60 min TTL — NFR-08)
 * @param {string} userId
 * @param {string} role
 */
export const signAccessToken = (userId, role) => {
    return jwt.sign(
        { id: userId, role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN } // '60m'
    );
};

/**
 * Signs a refresh token (7 day TTL — NFR-08)
 * @param {string} userId
 */
export const signRefreshToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN } // '7d'
    );
};

/**
 * Verifies an access token
 * @param {string} token
 */
export const verifyAccessToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
};

/**
 * Verifies a refresh token
 * @param {string} token
 */
export const verifyRefreshToken = (token) => {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
};