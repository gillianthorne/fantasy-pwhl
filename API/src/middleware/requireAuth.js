const jwt = require('jsonwebtoken');

const requireAuth = (req, res, next) => {
    const jwtSecret = process.env.JWT_SECRET;

    // Get the token from the request header
    const token = req.headers.cookie?.split('; ').find(cookie => cookie.startsWith('token='))?.split('=')[1];

    if (!token) {
        return res.status(401).json({ message: 'No token provided, authorization denied' });
    }

    jwt.verify(token, jwtSecret, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Token is not valid' });
        }

        req.user = user; // Attach the user object to the request
        next(); // Proceed to the next middleware or route handler
    });
}

const requireOptionalAuth = (req, res, next) => {
    const jwtSecret = process.env.JWT_SECRET;

    // Get the token from the request header
    const token = req.headers.cookie?.split('; ').find(cookie => cookie.startsWith('token='))?.split('=')[1];

    if (!token) {
        // If no token is provided, proceed without authentication
        req.user = null;
        return next();
    }

    jwt.verify(token, jwtSecret, (err, user) => {
        if (err) {
            // If the token is invalid, proceed without authentication
            req.user = null;
            return next();
        }

        req.user = user; // Attach the user object to the request
        next(); // Proceed to the next middleware or route handler
    });
}


module.exports = {
    requireAuth,
    requireOptionalAuth
}