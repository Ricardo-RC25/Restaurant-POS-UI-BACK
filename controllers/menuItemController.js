const crypto = require("crypto");
const menuItemModel = require("../models/menuItemModel");

// CREATE
const createMenuItem = async (req, res) => {
  try {
    const {
      name,
      description,
      category_id,
      price_provider,
      price_client,
      stock,
      min_stock,
    } = req.body;

    const image = req.file ? req.file.filename : null;

    const newItem = {
      id: crypto.randomUUID(),
      name,
      description,
      category_id,
      price_provider,
      price_client,
      stock,
      min_stock,
      image,
      active: true,
      created_by: null,
    };

    await menuItemModel.create(newItem);

    res.status(201).json({
      message: "Producto creado",
      item: newItem,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creando producto" });
  }
};

// GET
const getMenuItems = async (req, res) => {
  try {
    const items = await menuItemModel.getAll();

    const formatted = items.map(item => ({
      ...item,
      image_url: item.image
        ? `https://backpos.thecomputists.com/${item.image}`
        : null,
    }));

    res.json(formatted);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error obteniendo productos" });
  }
};

// UPDATE
const updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;

    const image = req.file ? req.file.filename : null;

    const updated = {
      ...req.body,
      image,
    };

    await menuItemModel.update(id, updated);

    res.json({ message: "Producto actualizado" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error actualizando producto" });
  }
};

// DELETE
const deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;

    await menuItemModel.deleteItem(id);

    res.json({ message: "Producto eliminado" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error eliminando producto" });
  }
};

module.exports = {
  createMenuItem,
  getMenuItems,
  updateMenuItem,
  deleteMenuItem,
};