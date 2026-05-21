const express = require('express');
const router = express.Router();
const { registerUser, loginUser, resetPassword, updatePassword } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware'); // Middleware import kiya

// Public Routes (Bina login ke chalenge)
router.post('/signup', registerUser);
router.post('/login', loginUser);
router.post('/reset-password', resetPassword); // Login screen ke liye

// Protected Route (Sirf login user ke liye)
router.put('/update-password', protect, updatePassword); // Inside website ke liye

module.exports = router;