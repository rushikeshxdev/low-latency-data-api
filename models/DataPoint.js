const mongoose = require('mongoose');

const DataPointSchema = new mongoose.Schema({
    location: {
        type: String,
        required: true,
        // Restricts location to one of these values for data integrity
        enum: ['US', 'EU', 'AS', 'IN'] 
    },
    productID: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    lastUpdated: {
        type: Date,
        default: Date.now
    }
});

// The model allows us to perform CRUD operations on the database
module.exports = mongoose.model('DataPoint', DataPointSchema);