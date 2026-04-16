const mongoose = require('mongoose');
require('dotenv').config({ path: __dirname + '/.env' });

const MONGO_URI = process.env.DATABASE_URL;

async function connectDB() {
    try {
        if (!MONGO_URI) {
            console.warn('MongoDB URI not configured. Database features disabled.');
            return;
        }
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB connected successfully');
    } catch (err) {
        console.error('MongoDB connection error:', err.message);
        console.warn('Server will continue without database connection.');
    }
}

module.exports = connectDB;