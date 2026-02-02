const express = require("express");
const cors = require("cors");
const ageRoutes = require("./routes/ageRoutes");

const app = express();
app.use(cors());
app.use(express.json()); // Support for JSON-encoded bodies

app.use("/api/age", ageRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
