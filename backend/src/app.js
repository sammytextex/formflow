
import express from "express";
import cors from "cors";
import submissionRoutes from "./routes/submission.routes.js";
import errorHandler from "./middleware/error.middleware.js";

// Create an Express application
const app = express();

// Allow requests from the FormFlow frontend
app.use(cors({
    origin: "http://127.0.0.1:5500"
}));

// Middleware to allow Express to read JSON request bodies
app.use(express.json());

app.use("/api/submissions", submissionRoutes);

// Health check route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "FormFlow API is running"
    });
});

// Centralized error handling middleware
app.use(errorHandler);

// Export the application
export default app;
