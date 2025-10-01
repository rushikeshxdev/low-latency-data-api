const mongoose = require('mongoose');

// Define an asynchronous function to handle the connection
const connectDB = async () => {
    try {
        // Await pauses execution until the promise is resolved (connection successful)
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true 
            // These options prevent warnings and ensure compatibility
        });

        // Log the successful connection details
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('--- MONGODB CONNECTION FAILED ---');
        console.error(`Error Message: ${error.message}`);
        console.error('Check your MONGO_URI, Username, and Atlas Network Access.');
        
        // This stops the Node.js application to signal failure.
        process.exit(1); 
    }
};

module.exports = connectDB;