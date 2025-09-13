import express from "express";
import axios from "axios";
import { checkPermission } from "../middleware/auth.js";
import { PERMISSIONS } from "../data/permissions.js";

const router = express.Router();

// GET all products (requires view_products permission)
router.get("/", checkPermission(PERMISSIONS.VIEW_PRODUCTS), async (req, res) => {
  try {
    const { data } = await axios.get("https://fakestoreapi.com/products");
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// POST create product (requires manage_products permission)
router.post("/", checkPermission(PERMISSIONS.MANAGE_PRODUCTS), async (req, res) => {
  try {
    const { data } = await axios.post("https://fakestoreapi.com/products", req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to create product" });
  }
});

export default router;