import { prisma } from "../lib/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const generateToken = (userId, res) => {
  // Placeholder for token generation logic
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  // Set the token in a cookie
  res.cookie("token", token, {
    httpOnly: true, // Set to true to prevent client-side access
    secure: false, // Set to true in production
    sameSite: "strict", // Adjust based on your requirements
    maxAge: 60 * 60 * 1000, // 1 hour
  });
};

export const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name.trim() || !email.trim() || !password) {
      return res
        .status(400)
        .json({ message: "Please provide name, email and password" });
    }

    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters long" });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email: normalizedEmail,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    generateToken(user.id, res);

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      user,
    });
  } catch (error) {
    console.error("Error creating user:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email.trim() || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide email and password" });
    }
    const user = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() },
    });

    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email" });
    }

    const checkPassword = user
      ? await bcrypt.compare(password, user.password)
      : false;

    if (!user || !checkPassword) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid password" });
    }

    generateToken(user.id, res);
    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Error logging in user:", error);
    return res
      .status(500)
      .json({ success: false, message: "failed to login user" });
  }
};

export const logout = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false, // Set to true in production
    sameSite: "strict", // Adjust based on your requirements
  });
  return res.status(200).json({ success: true, message: "Logout successful" });
};


export const getCurrentUser = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });
    if (!user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    return res.status(200).json({ success: true, user });
  } catch (error) {
    console.error("Error fetching current user:", error);
    return res.json({ success: false, message: "Failed to fetch current user" });
  }
}