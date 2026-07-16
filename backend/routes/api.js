const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

// Define API Routes
router.post('/chat', apiController.chat);
router.post('/translate', apiController.translate);
router.post('/pronunciation/evaluate', apiController.evaluatePronunciation);
router.post('/text-to-speech', apiController.textToSpeech);
router.post('/speech-to-text', apiController.speechToText);

module.exports = router;
