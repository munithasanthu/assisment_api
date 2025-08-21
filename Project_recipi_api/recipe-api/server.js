import express from "express";
import cors from "cors";
import connectDB from "./db.js";
import recipeRoutes from "./routes/recipes.js";

const app = express();
app.use(cors());
app.use(express.json());

// DB Connection
connectDB();

// Routes
app.use("/api/recipes", recipeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));