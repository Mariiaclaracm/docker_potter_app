const express = require("express");
const cors = require("cors");
const db = require("./models");

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 3001;

const favoritesRoutes = require("./routes/favorites.routes");
app.use("/favorites", favoritesRoutes);

db.sequelize.authenticate()
  .then(() => {
    console.log("Conectado ao banco.");
    // sincroniza tabela se não existir (cuidado em produção)
    return db.sequelize.sync();
  })
  .then(() => {
    app.listen(port, () => {
      console.log(`API rodando na porta ${port}`);
    });
  })
  .catch(err => {
    console.error("Falha ao conectar ao DB:", err);
  });
