const express = require('express');
const multer = require('multer');
const uploadFile =require('../service/storage.service')
const router = express.Router();
const SongModel = require('../models/song.model');

const upload = multer({ storage:multer.memoryStorage()});

// Route to handle song upload

router.post('/songs',upload.single("audio"), async (req, res) => {
    console.log(req.body);
    console.log(req.file); // This will log the uploaded file information

    const fileData = await uploadFile(req.file);

    console.log(fileData);


    const song =await SongModel.create({
        title: req.body.title,
        artist: req.body.artist,
        audio: fileData.url,
        mood: req.body.mood,
    });
    
    res.status(201).json({
        message: 'Song created successfully',
        song: song
    });

});

router.get('/songs', async (req, res) => {
    const { mood } = req.query;
    const songs = await SongModel.find({
        mood: mood
    });
    
    res.status(200).json({
        message: 'Songs fetched successfully',
        songs
    });
});

module.exports = router;