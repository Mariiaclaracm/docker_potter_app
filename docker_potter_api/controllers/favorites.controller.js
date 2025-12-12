const db = require("../models");
const Favorite = db.Favorite;

exports.create = async (req, res) => {
  try {
    const { number, originalTitle, releaseDate, pages, description, cover } = req.body;
    const fav = await Favorite.create({ number, originalTitle, releaseDate, pages, description, cover });
    res.status(201).json(fav);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao salvar favorito." });
  }
};


exports.findAll = async (req, res) => {
  try {
    const items = await Favorite.findAll();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao recuperar favoritos." });
  }
};

exports.findOne = async (req, res) => {
  try {
    const id = req.params.id;
    const item = await Favorite.findByPk(id);
    if (!item) return res.status(404).json({ message: "Não encontrado." });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao buscar favorito." });
  }
};
