const crypto = require("crypto");
const categoryModel = require("../models/categoryModel");

// CREATE
const createCategory = async (req, res) => {
  try {
    const { name, description, active } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "El nombre es obligatorio",
      });
    }

    const newCategory = {
      id: crypto.randomUUID(),
      name,
      description,
      display_order: 0,
      active: active ?? true,
      created_by: null,
    };

    await categoryModel.createCategory(newCategory);

    res.status(201).json({
      message: "Categoría creada",
      category: newCategory,
    });

  } catch (error) {
    console.error("Create category error:", error);

    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Ya existe una categoría con ese nombre",
      });
    }

    res.status(500).json({
      message: "Error creando categoría",
    });
  }
};

// GET ALL
const getCategories = async (req, res) => {
  try {
    const data = await categoryModel.getAllCategories();

    res.json(data);

  } catch (error) {
    console.error("Get categories error:", error);
    res.status(500).json({
      message: "Error obteniendo categorías",
    });
  }
};

// UPDATE
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, description, active } = req.body;

    await categoryModel.updateCategory(id, {
      name,
      description,
      display_order: 0,
      active,
    });

    res.json({
      message: "Categoría actualizada",
    });

  } catch (error) {
    console.error("Update category error:", error);
    res.status(500).json({
      message: "Error actualizando categoría",
    });
  }
};

// DELETE
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await categoryModel.deleteCategory(id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Categoría no encontrada",
      });
    }

    res.json({
      message: "Categoría eliminada",
    });

  } catch (error) {
    console.error("Delete category error:", error);

    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return res.status(400).json({
        message: "No puedes eliminar una categoría con productos",
      });
    }

    res.status(500).json({
      message: "Error eliminando categoría",
    });
  }
};

module.exports = {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
};