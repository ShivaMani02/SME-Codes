const jwt = require('jsonwebtoken');

const getSecret = () => process.env.TOKEN_SECRET || 'simple-secret-key';

// Remove password before sending user in API response
function sanitizeUser(user) {
    const { password: _password, ...safeUser } = user;
    return safeUser;
}

// Create JWT token (expires in 1 hour)
function createToken(payload) {
    const token = jwt.sign(payload, getSecret(), { expiresIn: '1h' });
    console.log('[AUTH] Created JWT token:', token);
    return token;
}

// Middleware: verify Bearer JWT token, attach req.user, and call next()
function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
        return res.status(401).json({ error: 'Token missing. Send Authorization: Bearer <token>' });
    }

    try {
        const decoded = jwt.verify(token, getSecret());
        req.user = decoded;
        console.log('[AUTH] Verified user:', decoded.name);
        next();
    } catch {
        return res.status(401).json({ error: 'Invalid or expired token' });
    }
}

module.exports = { createToken, authMiddleware, sanitizeUser };
