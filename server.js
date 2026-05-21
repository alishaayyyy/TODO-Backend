const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware Setup
app.use(express.json());

// Dynamic CORS configuration
const allowedOrigins = process.env.FRONTEND_URL ? [process.env.FRONTEND_URL] : ['*'];
app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));

// --- ROUTES REGISTRATION ---
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes')); // <-- Task routes register ho gaye yahan!

// Base Route
app.get('/', (req, res) => {
    res.status(200).json({ message: "Authentication To-Do API is running smoothly!" });
});

// Global Error Handling Middleware (agar backend mein koi unexpected crash aaye toh handle karne ke liye)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: err.message || 'Something went wrong on the server!' });
});

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully! 🎉');
        app.listen(PORT, () => {
            console.log(`Server is running on port: ${PORT} 🚀`);
        });
    })
    .catch((err) => {
        console.error('Database connection error ❌:', err.message);
    });