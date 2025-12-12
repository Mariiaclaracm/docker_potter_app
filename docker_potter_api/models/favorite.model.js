module.exports = (sequelize, DataTypes) => {
  const Favorite = sequelize.define("Favorite", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    number: {
      type: DataTypes.INTEGER
    },

    originalTitle: {
      type: DataTypes.STRING,
      field: "originaltitle"
    },

    releaseDate: {
      type: DataTypes.STRING,
      field: "releasedate"
    },

    pages: {
      type: DataTypes.INTEGER
    },
    description: {
      type: DataTypes.TEXT
    },
    cover: {
      type: DataTypes.STRING
    }

  }, {
    tableName: "favorites",
    timestamps: false
  });

  return Favorite;
};
