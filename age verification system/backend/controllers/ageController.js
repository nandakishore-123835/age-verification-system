const { exec } = require("child_process");
const path = require("path");

exports.verifyAge = (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No image received" });

  const imagePath = path.resolve(req.file.path); // Absolute path is required
  const scriptPath = path.resolve(__dirname, "../ai/predict.py");

  // Use quotes around paths to handle spaces in folder names
  exec(`python "${scriptPath}" "${imagePath}"`, (err, stdout, stderr) => {
    if (err || stderr) {
      console.error("Python Error:", stderr || err);
      return res.status(500).json({ error: "AI processing failed" });
    }

    const age = parseInt(stdout.trim()); // Python should only print the number
    res.json({
      age: age,
      result: age >= 18 ? "Access Granted" : "Access Denied"
    });
  });
};