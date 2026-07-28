const express = require('express');
const router = express.Router();
const {
    generateEmail,
    getHistory,
    deleteHistory,
    toggleFavorite,
    toggleArchive,
    duplicateHistory,
} = require("../controllers/aiController");
const { protect } = require('../middleware/authMiddleware');

router.post('/generate-email', protect, generateEmail);
router.get('/history', protect, getHistory);
router.delete("/history/:id", protect, deleteHistory);
router.patch("/history/:id/favorite", protect, toggleFavorite);
router.patch("/history/:id/archive", protect, toggleArchive);
router.post("/history/:id/duplicate", protect, duplicateHistory);

module.exports = router;
