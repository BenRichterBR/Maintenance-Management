const mongoose = require('mongoose');

exports.connectDB = async (uri) => {
    try {
        const conn = await mongoose.connect(uri);
        console.log(`connection successful: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Database connection error: ${error.message}`);
        process.exit(1);
    }
}