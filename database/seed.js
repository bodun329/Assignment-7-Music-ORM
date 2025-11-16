const { sequelize, Track } = require('./setup');

async function seedDatabase() {
    await sequelize.sync();
    await Track.bulkCreate([
        { songTitle: 'Song A', artistName: 'Artist 1', albumName: 'Album X', genre: 'Pop', duration: 210, releaseYear: 2021 },
        { songTitle: 'Song B', artistName: 'Artist 2', albumName: 'Album Y', genre: 'Rock', duration: 180, releaseYear: 2020 },
        { songTitle: 'Song C', artistName: 'Artist 3', albumName: 'Album Z', genre: 'Jazz', duration: 240, releaseYear: 2019 }
        // add more tracks as needed
    ]);
    console.log("Database seeded successfully!");
    await sequelize.close();
}

seedDatabase();

