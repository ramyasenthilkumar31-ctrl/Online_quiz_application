// Run: npm init -y && npm install express cors body-parser
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/save-result", (req, res) => {
  const data = req.body;
  fs.appendFileSync("results.json", JSON.stringify(data) + "\n");
  res.json({ message: "Result saved!" });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
