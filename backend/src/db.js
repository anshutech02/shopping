const mongoose = require('mongoose');
// const dotenv = require('dotenv');

async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected to MongoDB successfully!");
        console.log("Database", mongoose.connection.name);
        
    }
    catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        process.exit(1); 
    }
}

module.exports = connectToDB;
