
const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    try {
        // Read token from Authorization header first
        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer ')
        ) {
            token = req.headers.authorization.split(' ')[1];
        }

        // If no header token, check cookies
        if (!token && req.cookies) {
            token = req.cookies.token;
        }

        // No token provided
        if (!token) {
            return res.status(401).json({
                msg: "Please login"
            });
        }

        // Verify JWT token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            msg: "Invalid or expired token"
        });
    }
};

module.exports = { protect };
