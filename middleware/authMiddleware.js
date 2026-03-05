const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const {errorResponse} = require("../utils/responseHelper");
dotenv.config();

const authMiddleware = (req, res, next) => {
    console.log('Authorization Header:', req.header('Authorization')); // Logga l'header Authorization
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        console.log('No token provided');
        return errorResponse(res, 'No token provided, authorization denied', 401);
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        console.log('Decoded Token:', decoded);
        next();
    } catch (error) {
        return errorResponse(res, 'Invalid token, authorization denied', 401);
    }
};

module.exports = authMiddleware;
