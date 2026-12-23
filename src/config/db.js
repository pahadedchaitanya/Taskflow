const mongoose = require('mongoose');

async function connectDB()
{
    const mongoUrl = process.env.MONGODB_URL || process.env.MONGODB_URI;

    if (!mongoUrl) {
        throw new Error('MONGODB_URL is not configured');
    }

    await mongoose.connect(mongoUrl);
    console.log('MongoDB Connected');
}

module.exports = connectDB;