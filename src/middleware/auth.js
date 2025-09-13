import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.error('Token verification error:', err.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};

export const checkPermission = (requiredPermission) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Authentication required" });
      }

      if (!req.user.permissions || !Array.isArray(req.user.permissions)) {
        console.error('Invalid permissions format:', req.user);
        return res.status(403).json({ 
          message: "Invalid permissions format" 
        });
      }

      const hasPermission = req.user.permissions.includes(requiredPermission);
      if (!hasPermission) {
        return res.status(403).json({ 
          message: "You don't have permission to perform this action" 
        });
      }

      next();
    } catch (err) {
      console.error('Permission check error:', err.message);
      return res.status(500).json({ message: "Error checking permissions" });
    }
  };
};

export const checkPermissions = (requiredPermissions) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const hasAllPermissions = requiredPermissions.every(permission => 
      req.user.permissions.includes(permission)
    );

    if (!hasAllPermissions) {
      return res.status(403).json({ 
        message: "You don't have all required permissions to perform this action" 
      });
    }

    next();
  };
};