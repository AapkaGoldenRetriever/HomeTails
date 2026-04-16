const express = require('express');
const router = express.Router();
const {
    getPets,
    getPetById,
    createPet,
    updatePet,
    deletePet,
    getStories,
    getStoryById,
    getAdvice,
    getAdviceById,
    createFeedback,
    getFeedback
} = require('./controller');

// ===== PET ROUTES =====
router.get('/pets', getPets);
router.get('/pets/:id', getPetById);
router.post('/pets', createPet);
router.put('/pets/:id', updatePet);
router.delete('/pets/:id', deletePet);

// ===== STORY ROUTES =====
router.get('/stories', getStories);
router.get('/stories/:id', getStoryById);

// ===== ADVICE ROUTES =====
router.get('/advice', getAdvice);
router.get('/advice/:id', getAdviceById);

// ===== FEEDBACK ROUTES =====
router.post('/feedback', createFeedback);
router.get('/feedback', getFeedback);

module.exports = router;
