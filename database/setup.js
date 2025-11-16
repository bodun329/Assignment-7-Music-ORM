require('dotenv').config();
const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize({
    dialect: process.env.DB_DIALECT,
    storage: process.env.DB_STORAGE
});

const Track = sequelize.define('Track', {
    trackId: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    songTitle: { type: DataTypes.STRING, allowNull: false },
    artistName: { type: DataTypes.STRING, allowNull: false },
    albumName: { type: DataTypes.STRING, allowNull: false },
    genre: { type: DataTypes.STRING, allowNull: false },
    duration: DataTypes.INTEGER,
    releaseYear: DataTypes.INTEGER
});

async function initializeDatabase() {
    try {
        await sequelize.authenticate();
        await sequelize.sync({ force: true });
        console.log("Database and tables created successfully!");
        await sequelize.close();
    } catch (error) {
        console.error("Error initializing database:", error);
    }
}

initializeDatabase();

module.exports = { sequelize, Track };
