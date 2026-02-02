const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "your_password", // Replace with your actual MySQL password
  database: "social_db"
});

module.exports = db.promise();