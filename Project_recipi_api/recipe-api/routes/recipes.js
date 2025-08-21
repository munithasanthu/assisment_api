import express from "express";
import Recipe from "../models/Recipe.js";

const router = express.Router();

// ✅ Get recipes with pagination & sorting
router.get("/", async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const recipes = await Recipe.find()
      .sort({ rating: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const count = await Recipe.countDocuments();
    res.json({
      total: count,
      page: Number(page),
      limit: Number(limit),
      recipes
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Search recipes (by title, cuisine, etc.)
router.get("/search", async (req, res) => {
  try {
    const { title, cuisine, rating } = req.query;
    let query = {};

    if (title) query.title = { $regex: title, $options: "i" };
    if (cuisine) query.cuisine = cuisine;
    if (rating) query.rating = { $gte: Number(rating) };

    const results = await Recipe.find(query).sort({ rating: -1 });
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: "Search failed" });
  }
});

export default router;