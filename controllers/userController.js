const bcrypt = require("bcrypt");
const crypto = require("crypto");
const userModel = require("../models/userModel");

// CREATE
const createUser = async (req, res) => {
  try {
    const { username, password, name, role, email, phone } = req.body;

    if (!username || !password || !name) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const existing = await userModel.findUserByUsername(username);

    if (existing.length > 0) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: crypto.randomUUID(),
      username,
      password: hashedPassword,
      name,
      role: role || "waiter",
      email: email || null,
      phone: phone || null,
      created_by: null,
    };

    await userModel.createUser(newUser);

    return res.status(201).json({
      message: "User created successfully",
      user: {
        id: newUser.id,
        name: newUser.name,
        role: newUser.role,
      },
    });

  } catch (error) {
    console.error("Create user error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// GET
const getUsers = async (req, res) => {
  try {
    const users = await userModel.getAllUsers();
    return res.json(users);
  } catch (error) {
    console.error("Get users error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// UPDATE
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, name, email, phone, role, active, password } = req.body;

    if (!username || !name) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    let hashedPassword = null;

    if (password && password.trim() !== "") {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const updatedUser = {
      username,
      name,
      email,
      phone,
      role,
      active,
      password: hashedPassword,
    };

    const result = await userModel.updateUser(id, updatedUser);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ message: "User updated successfully" });

  } catch (error) {
    console.error("Update user error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// DELETE (REAL)
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await userModel.deleteUser(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ message: "User deleted permanently" });

  } catch (error) {
    console.error("Delete user error:", error);

    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return res.status(400).json({
        message: "Cannot delete user: related data exists",
      });
    }

    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
};