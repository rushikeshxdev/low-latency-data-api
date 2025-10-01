// server.js

const express = require('express');
// Loads the MONGO_URI from your .env file into process.env
require('dotenv').config(); 

// 1. IMPORT the database connection function
const connectDB = require('./config/db'); 

const app = express();

// 2. EXECUTE the database connection function
// This function attempts to connect to MongoDB. If it fails, 
// it will print an error message and stop the server process (process.exit(1)).
connectDB(); 

// --- NEW CODE START ---
// Middleware to allow the server to read incoming JSON data in request bodies
app.use(express.json());

// 4. Connect the main data API router
// Any request starting with /api/v1/data will be handled by routes/data.js
app.use('/api/v1/data', require('./routes/data'));
// --- NEW CODE END ---

// Define the port, defaulting to 3000 if not set in the environment
const PORT = process.env.PORT || 3000;

// 3. Basic Test Route (Health Check)
app.get('/', (req, res) => {
    res.send('Geo-Data API is Running!'); 
});

// 4. Start the Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`); 
});