const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve the frontend files in /public
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

// A basic backend API route the frontend JS can call
app.get("/api/greeting", (req, res) => {
  res.json({ message: "Hello from the Node.js backend!" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
