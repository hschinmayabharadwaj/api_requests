import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { PERMISSIONS, ROLE_PERMISSIONS } from "../data/permissions.js";

dotenv.config();

const router = express.Router();

// Mock user database
const users = [
  { 
    id: 1, 
    username: "patient1", 
    password: "1234", 
    role: "Patient",
    permissions: ROLE_PERMISSIONS.Patient
  },
  { 
    id: 2, 
    username: "nurse1", 
    password: "1234", 
    role: "Nurse",
    permissions: ROLE_PERMISSIONS.Nurse
  },
  { 
    id: 3, 
    username: "doctor1", 
    password: "1234", 
    role: "Doctor",
    permissions: ROLE_PERMISSIONS.Doctor
  },
  { 
    id: 4, 
    username: "admin1", 
    password: "1234", 
    role: "Administrator",
    permissions: ROLE_PERMISSIONS.Administrator
  },
];

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const tokenPayload = {
    sub: user.id.toString(),
    role: user.role,
    permissions: ROLE_PERMISSIONS[user.role] || []
  };

  const accessToken = jwt.sign(
    tokenPayload,
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
  
  const refreshToken = jwt.sign(
    tokenPayload,
    process.env.REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ 
    access_token: accessToken, 
    refresh_token: refreshToken,
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
      permissions: user.permissions
    }
  });
});

export default router;