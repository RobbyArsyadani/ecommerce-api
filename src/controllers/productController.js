const { Product } = require("../models");

exports.create = async (req, res) => {
  const { title, description, price, stock } = req.body;

  try {
    const p = await Product.create({ title, description, price, stock });
    res.status(201).json(p);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.list = async (req, res) => {
  const { q, page = 1, limit = 20 } = req.query;
  const where = q
    ? {
        [Op.or]: [
          { title: { [Op.like]: `%${q}%` } },
          { description: { [Op.like]: `%${q}` } },
        ],
      }
    : {};

  const offset = (page - 1) * limit;
  const products = await Product.findAll({
    where,
    limit: parseInt(limit),
    offset: parseInt(offset),
  });
  res.json(products);
};

exports.get = async (req, res) => {
  const p = await Product.findByPk(req.params.id);
  if (!p) {
    return res.status(404).json({ message: "Not found" });
  }
  res.json(p);
};

exports.update = async (req, res) => {
  const p = await Product.findByPk(req.params.id);
  if (!p) {
    return res.status(404).json({ message: "Not found" });
  }
  await p.update(req.body);
  res.json(p);
};

exports.delete = async (req, res) => {
  const p = await Product.findByPk(req.params.id);
  if (!p) {
    return res.status(404).json({ message: "Not found" });
  }
  await p.destroy();
  res.json({ message: "Deleted" });
};

