import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import dbConnection from "./config/dbconnection.js";

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
// app.use("/user", userRoutes);
// app.use("/ticket", ticketRoutes);

// Server start
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await dbConnection();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server failed to start:", error.message);
    process.exit(1);
  }
};

startServer();
