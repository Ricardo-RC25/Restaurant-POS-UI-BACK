const crypto = require("crypto");
const db = require("../config/db");
const tableModel = require("../models/tableModel");

// CREATE
const createTable = async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const {
      number,
      capacity,
      status,
      current_order_id,
      waiter_id,
      occupied_at,
      active,
    } = req.body;

    if (!number) {
      return res.status(400).json({
        message: "El número de mesa es obligatorio",
      });
    }

    const tableId = crypto.randomUUID();

    await tableModel.createTable(connection, {
      id: tableId,
      number,
      capacity: capacity || 4,
      status: status || "free",
      current_order_id: current_order_id || null,
      waiter_id: waiter_id || null,
      occupied_at: occupied_at || null,
      active: active ?? true,
    });

    await connection.commit();

    return res.status(201).json({
      message: "Mesa creada correctamente",
      tableId,
    });
  } catch (error) {
    await connection.rollback();

    console.error("Create table error:", error);

    return res.status(500).json({
      message: "Error creando mesa",
    });
  } finally {
    connection.release();
  }
};

// UPDATE COMPLETO
const updateTable = async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const { id } = req.params;

    const {
      number,
      capacity,
      status,
      current_order_id,
      waiter_id,
      occupied_at,
      active,
    } = req.body;

    const result = await tableModel.updateTable(connection, id, {
      number,
      capacity,
      status,
      current_order_id,
      waiter_id,
      occupied_at,
      active,
    });

    if (result.affectedRows === 0) {
      await connection.rollback();

      return res.status(404).json({
        message: "Mesa no encontrada",
      });
    }

    await connection.commit();

    return res.json({
      message: "Mesa actualizada correctamente",
    });
  } catch (error) {
    await connection.rollback();

    console.error("Update table error:", error);

    return res.status(500).json({
      message: "Error actualizando mesa",
    });
  } finally {
    connection.release();
  }
};

// UPDATE PARCIAL: SOLO NÚMERO / NOMBRE DE MESA
const updateTableNumber = async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const { id } = req.params;
    const { number, name } = req.body;

    // Acepta "number" o "name" por si el frontend lo maneja como nombre.
    const newNumber = number ?? name;

    if (!newNumber) {
      return res.status(400).json({
        message: "El número de mesa es obligatorio",
      });
    }

    const result = await tableModel.updateTableNumber(connection, id, newNumber);

    if (result.affectedRows === 0) {
      await connection.rollback();

      return res.status(404).json({
        message: "Mesa no encontrada",
      });
    }

    await connection.commit();

    return res.json({
      message: "Número de mesa actualizado correctamente",
    });
  } catch (error) {
    await connection.rollback();

    console.error("Update table number error:", error);

    return res.status(500).json({
      message: "Error actualizando número de mesa",
    });
  } finally {
    connection.release();
  }
};

// GET ALL
const getTables = async (req, res) => {
  try {
    const tables = await tableModel.getAllTables(db);

    return res.json(tables);
  } catch (error) {
    console.error("Get tables error:", error);

    return res.status(500).json({
      message: "Error obteniendo mesas",
    });
  }
};

// GET BY ID
const getTableById = async (req, res) => {
  try {
    const { id } = req.params;

    const table = await tableModel.getTableById(db, id);

    if (!table) {
      return res.status(404).json({
        message: "Mesa no encontrada",
      });
    }

    return res.json(table);
  } catch (error) {
    console.error("Get table by id error:", error);

    return res.status(500).json({
      message: "Error obteniendo mesa",
    });
  }
};

// DELETE
const deleteTable = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await tableModel.deleteTable(db, id);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Mesa no encontrada",
      });
    }

    return res.json({
      message: "Mesa eliminada",
    });
  } catch (error) {
    console.error("Delete table error:", error);

    return res.status(500).json({
      message: "Error eliminando mesa",
    });
  }
};

module.exports = {
  createTable,
  updateTable,
  updateTableNumber,
  getTables,
  getTableById,
  deleteTable,
};