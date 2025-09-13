import express from "express";
import { checkPermission } from "../middleware/auth.js";
import { PERMISSIONS } from "../data/permissions.js";
import User from "../models/User.js";
import AuditLog from "../models/AuditLog.js";
import bcrypt from "bcrypt";

const router = express.Router();

// Create new user (requires manage_users permission)
router.post("/", checkPermission(PERMISSIONS.MANAGE_USERS), async (req, res) => {
  try {
    const { username, role, email, full_name, password } = req.body;
    const requestingUser = req.user;

    // Validate required fields
    if (!username || !role || !email || !full_name) {
      return res.status(400).json({
        message: "Missing required fields: username, role, email, full_name are required"
      });
    }

    // Validate role
    const validRoles = ['Patient', 'Nurse', 'Doctor', 'Administrator'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({
        message: "Invalid role. Must be one of: Patient, Nurse, Doctor, Administrator"
      });
    }

    // Check if username already exists
    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      return res.status(409).json({
        message: "Username already exists"
      });
    }

    // Check if email already exists
    const existingEmail = await User.findOne({ where: { email } });
    if (existingEmail) {
      return res.status(409).json({
        message: "Email already exists"
      });
    }

    // Set default password if not provided
    const defaultPassword = password || 'TempPassword123!';
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    // Create new user
    const newUser = await User.create({
      username,
      password_hash: hashedPassword,
      role,
      email,
      full_name
    });

    // Log the user creation
    await AuditLog.create({
      user_id: requestingUser.sub,
      action: 'CREATE_USER',
      details: {
        created_user_id: newUser.id,
        username: newUser.username,
        role: newUser.role,
        timestamp: new Date()
      }
    });

    // Return success response (don't include password hash)
    res.status(201).json({
      message: `User ${username} created successfully with role ${role}`,
      user: {
        id: newUser.id,
        username: newUser.username,
        role: newUser.role,
        email: newUser.email,
        full_name: newUser.full_name,
        created_at: newUser.createdAt
      },
      temporary_password: password ? undefined : defaultPassword
    });

  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({
      message: "Error creating user",
      error: error.message
    });
  }
});

// Get all users (requires manage_users permission)
router.get("/", checkPermission(PERMISSIONS.MANAGE_USERS), async (req, res) => {
  try {
    const requestingUser = req.user;

    // Get all users (excluding password hashes)
    const users = await User.findAll({
      attributes: ['id', 'username', 'role', 'email', 'full_name', 'createdAt', 'updatedAt'],
      order: [['createdAt', 'DESC']]
    });

    // Log the access
    await AuditLog.create({
      user_id: requestingUser.sub,
      action: 'VIEW_ALL_USERS',
      details: {
        total_users: users.length,
        timestamp: new Date()
      }
    });

    res.json({
      users,
      total: users.length
    });

  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({
      message: "Error fetching users",
      error: error.message
    });
  }
});

export default router;