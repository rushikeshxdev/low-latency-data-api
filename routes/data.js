const express = require('express');
const router = express.Router();
const DataPoint = require('../models/DataPoint');
const { cacheMiddleware } = require('../cache'); // <-- NEW IMPORT

// @route   GET /
// @desc    Get a single data point based on location and product ID
// @access  Public
// Insert cacheMiddleware to run BEFORE the async route handler
router.get('/', cacheMiddleware, async (req, res) => {
    try {
        const { location, productID } = req.query;

        // 1. Input Validation (same as before)
        if (!location || !productID) {
            return res.status(400).json({ 
                error: 'Missing parameters: location and productID are required.' 
            });
        }

        // 2. Query the database (This is only reached if the cache was a MISS)
        const data = await DataPoint.findOne({ location, productID }).select('-__v -_id');

        // 3. Handle Not Found (404)
        if (!data) {
            return res.status(404).json({ 
                error: 'Data not found for this query.' 
            });
        }

        // 4. Save to Cache (only happens on a DB hit)
        // res.cacheData was attached by the cache middleware in the MISS scenario
        res.cacheData(data); 

        // 5. Send Success Response (200 OK)
        res.status(200).json(data);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server Error during data retrieval.' });
    }
});

module.exports = router;