const Item = require('../models/item');


exports.getAll = (req, res) => {
  const data = Item.getAll();
  res.json({
    success: true,
    data,
    message: 'Items obtenidos correctamente'
  });
};


exports.getById = (req, res) => {
  const item = Item.getById(Number(req.params.id));
  if (!item) {
    return res.status(404).json({
      success: false,
      data: null,
      message: 'Item no encontrado'
    });
  }
  res.json({
    success: true,
    data: item,
    message: 'Item obtenido correctamente'
  });
};


exports.create = (req, res) => {
  const newItem = Item.create(req.body);
  res.status(201).json({
    success: true,
    data: newItem,
    message: 'Item creado correctamente'
  });
};


exports.update = (req, res) => {
  const updated = Item.update(Number(req.params.id), req.body);
  if (!updated) {
    return res.status(404).json({
      success: false,
      data: null,
      message: 'Item no encontrado'
    });
  }
  res.json({
    success: true,
    data: updated,
    message: 'Item actualizado correctamente'
  });
};


exports.remove = (req, res) => {
  const deleted = Item.remove(Number(req.params.id));
  if (!deleted) {
    return res.status(404).json({
      success: false,
      data: null,
      message: 'Item no encontrado'
    });
  }
  res.json({
    success: true,
    data: null,
    message: 'Item eliminado correctamente'
  });
};
