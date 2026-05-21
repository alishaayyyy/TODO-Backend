const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    // Check karein ke headers mein Authorization header hai aur wo 'Bearer' se start ho raha hai
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Token ko 'Bearer <token>' string se alag karna
            token = req.headers.authorization.split(' ')[1];

            // Token ko decode aur verify karna
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // User ka data DB se nikal kar request mein daal dena (password ke baghair)
            req.user = await User.findById(decoded.id).select('-password');

            next(); // Agle function (controller) par bhejna
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token found' });
    }
};

module.exports = { protect };