require('dotenv').config();
const express = require('express');
const { Track } = require('./database/setup');

const app = express();
app.use(express.json());

// GET all tracks
app.get('/api/tracks', async (req, res) => {
    const tracks = await Track.findAll();
    res.json(tracks);
});

// GET track by ID
app.get('/api/tracks/:id', async (req, res) => {
    const track = await Track.findByPk(req.params.id);
    if (!track) return res.status(404).json({ error: 'Track not found' });
    res.json(track);
});

// POST create track
app.post('/api/tracks', async (req, res) => {
    const { songTitle, artistName, albumName, genre, duration, releaseYear } = req.body;
    if (!songTitle || !artistName || !albumName || !genre) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    const newTrack = await Track.create({ songTitle, artistName, albumName, genre, duration, releaseYear });
    res.status(201).json(newTrack);
});

// PUT update track
app.put('/api/tracks/:id', async (req, res) => {
    const track = await Track.findByPk(req.params.id);
    if (!track) return res.status(404).json({ error: 'Track not found' });
    await track.update(req.body);
    res.json(track);
});

// DELETE track
app.delete('/api/tracks/:id', async (req, res) => {
    const track = await Track.findByPk(req.params.id);
    if (!track) return res.status(404).json({ error: 'Track not found' });
    await track.destroy();
    res.json({ message: 'Track deleted' });
});

// Start server
app.listen(3000, () => console.log('Server running on port 3000'));
