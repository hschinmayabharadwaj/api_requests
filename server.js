import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import authRoutes from "./src/routes/auth.js";
import productRoutes from "./src/routes/products.js";
import userRoutes from "./src/routes/users.js";
import recordRoutes from "./src/routes/records.js";
import { verifyToken } from "./src/middleware/auth.js";
import { initializeDatabase } from "./src/config/init-database.js";
import sequelize from "./src/config/database.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'Server is running', timestamp: new Date() });
});

// Routes
app.use("/auth", authRoutes);
app.use("/products", verifyToken, productRoutes);
app.use("/users", verifyToken, userRoutes);
app.use("/records", recordRoutes);

const PORT = process.env.PORT || 4000;

// Test database connection and start server
sequelize.authenticate()
  .then(() => {
    console.log('Database connection established successfully.');
    return initializeDatabase();
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
    process.exit(1);
  });