const fs = require("fs");
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
// Import the configureApp function from config.js
const configureApp = require("./settings/config.js");

// set the NODE_ENV to 'development' if not set
process.env.NODE_ENV = process.env.NODE_ENV || "development";

// Load environment variables before reading PORT or database settings.
const envFiles = [
  path.resolve(process.cwd(), `.env.${process.env.NODE_ENV}`),
  path.resolve(process.cwd(), ".env"),
];
const envFile = envFiles.find((filePath) => fs.existsSync(filePath));
if (envFile) {
  dotenv.config({ path: envFile });
}

const app = express();
const port = parseInt(process.env.PORT, 10) || 3000;

// perse request body
app.use(express.json());

// configure the app with middleware and routes
configureApp(app);




// Bootstrap the application/start the server by connecting to MongoDB
async function bootstrap() {
  try {
    // Connect to MongoDB using the connection string from environment variables
    const mongoUri = process.env.MONGODB_URI || process.env.DATABASE_URL;
    const mongoDbName = process.env.MONGODB_DB_NAME || process.env.DATABASE_NAME;

    if (!mongoUri) {
      throw new Error("Missing MongoDB connection string (MONGODB_URI or DATABASE_URL)");
    }

    await mongoose.connect(mongoUri, mongoDbName ? { dbName: mongoDbName } : undefined);

    // Ensures the app starts only after MongoDB is connected
    // The app will start listening on the specified port no
    app.listen(port, () => {
      console.log(`Example app listening on port ${port}`);
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message || error);
    process.exit(1); // Exit with error code
  }
}
// Start the application
bootstrap();
