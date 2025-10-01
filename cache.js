const NodeCache = require('node-cache');
// Initialize the cache: stdTTL sets the default expiration to 5 seconds.
const myCache = new NodeCache({ stdTTL: 5, checkperiod: 1 });

// Middleware function to check the cache before hitting the database
const cacheMiddleware = (req, res, next) => {
    // 1. Create a unique cache key based on the request URL
    // The key must be unique for each query (e.g., location=US&productID=X)
    const key = req.originalUrl; 
    
    // 2. Check if data exists in cache
    const cachedData = myCache.get(key); 

    if (cachedData) {
        // CACHE HIT: Data found and is fresh.
        console.log(`[Cache] HIT: Serving key: ${key}`); 
        
        // Serve the data instantly and stop the request chain
        return res.status(200).json(cachedData);
    } 
    
    // CACHE MISS: Data not found or expired.
    console.log(`[Cache] MISS: Key not found, proceeding to DB...`); 
    
    // 3. Attach a helper function to the response object (res.cacheData)
    // The route handler (routes/data.js) will use this to save the result later.
    res.cacheData = (data) => myCache.set(key, data, 5); // Cache for 5 seconds
    
    // 4. Move to the next function (our database query logic)
    next(); 
};

module.exports = { cacheMiddleware };