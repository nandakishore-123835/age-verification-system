const express = require("express");
const router = express.Router();
const multer = require("multer");
const ageController = require("../controllers/ageController");

const upload = multer({ dest: "uploads/" });

// Added error handling to verify endpoint
router.post("/verify", upload.single("image"), (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
    }
    next();
}, ageController.verifyAge);

module.exports = router;