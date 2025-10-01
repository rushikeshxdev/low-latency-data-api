# Low-Latency Geo-Data API 🌍

## Project Overview

This project is a **High-Performance Backend Microservice** built to deliver geo-targeted pricing data with an emphasis on **low latency** and **scalability**. It simulates a data-as-a-service (DaaS) platform, a core concept in data infrastructure.

The primary feature showcased is an **in-memory caching layer** designed to drastically reduce database load and ensure predictable, high-speed data delivery for popular queries.

### Key Features Demonstrated:

  * **Low-Latency Caching:** Implements Express middleware with `node-cache` to serve popular data points directly from memory (TTL: 5 seconds), bypassing the database and optimizing read performance.
  * **Data Integrity & Validation:** Uses **Mongoose Schemas** with `enum` validation to enforce data quality for the `location` field.
  * **RESTful API Design:** Clean, modular routing using Express routers (`/api/v1/data`).
  * **Best Practices:** Secured configuration using **Environment Variables (`.env`)** and robust error handling (400, 404, 500 status codes).
  * **Core Stack Proficiency:** Demonstrates expertise in **Node.js, Express.js, and MongoDB**.

-----

## 🚀 Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

You need the following installed on your system:

1.  **Node.js** (version 18 or higher recommended)
2.  **npm** (Node Package Manager)
3.  A **MongoDB Atlas** Free Tier account and a Connection URI.
4.  **Git**

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [YOUR_GITHUB_URL]
    cd low-latency-data-api
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Create the `.env` file:**
    Create a new file named **`.env`** in the root directory and add your MongoDB connection string:
    ```ini
    # Replace with your actual URI, including username, password, and database name
    MONGO_URI="mongodb+srv://<user>:<password>@cluster0.abcde.mongodb.net/low-latency-data"
    ```

### Run the Server

Start the application using the `npm start` script:

```bash
npm start
```

The server will run on `http://localhost:3000/`. The console will confirm the MongoDB connection and server port.

-----

## ⚡ API Endpoint and Caching Test

The primary resource endpoint is `/api/v1/data`. All queries require the `location` and `productID` query parameters.

### Endpoint Structure

| Method | Path | Description | Access |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/v1/data` | Retrieves the price data for a specific location and product. | Public |

### How to Test the Low-Latency Feature

Use your browser or Postman to observe the caching behavior in the server console:

1.  **Insert Mock Data:** Ensure you have at least one valid document inserted into your `datapoints` collection in MongoDB Atlas (e.g., `location: "US"`, `productID: "IPHONE_15_PRO"`).
2.  **Test 1 (Cache MISS):** Run the query once.
      * **URL:** `http://localhost:3000/api/v1/data?location=US&productID=IPHONE_15_PRO`
      * **Console Output:** You will see `[Cache] MISS: Key not found, proceeding to DB...`
3.  **Test 2 (Cache HIT):** Run the **exact same query** immediately (within 5 seconds).
      * **Console Output:** You will see `[Cache] HIT: Serving key: ...` (This proves the database was successfully bypassed.)
4.  **Test 3 (Stale/MISS):** Wait **more than 5 seconds** and run the query again.
      * **Console Output:** You will see another `[Cache] MISS...` as the TTL (Time-To-Live) has expired, correctly forcing a database refresh.

-----

## Architecture and Technology Stack

| Component | Technology | Role |
| :--- | :--- | :--- |
| **Runtime** | Node.js | Single-threaded, non-blocking runtime for high-concurrency performance. |
| **Framework** | Express.js | Defines modular routing and manages the request/response cycle. |
| **Database** | MongoDB | Primary data store for document-based pricing data. |
| **ODM** | Mongoose | Enforces schema validation and models data structure for consistency. |
| **Performance** | `node-cache` | Implements the fast, in-memory caching middleware. |
| **Configuration**| `dotenv` | Secures sensitive data like `MONGO_URI` using environment variables. |

-----

*Built by Rushikesh Randive*
