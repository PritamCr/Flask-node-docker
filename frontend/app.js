const express = require("express");
const axios = require("axios");
const app = express();

// Set view engine to EJS
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // Parse JSON

// Backend URL using Docker service name
const URL = process.env.BACKEND_URL || 'http://backend:5000/process';

// Render form page
app.get("/", (req, res) => {
  res.render("form"); 
});

// Handle form submission
app.post("/submit", async (req, res) => {
  try {
    // Send JSON data to backend
    const response = await axios.post(URL, {
      name: req.body.name,
      roll: req.body.roll
    });

    // Display backend response
    res.send(`<h2>Response from Flask:</h2><p>${response.data.message}</p>`);
  } catch (error) {
    console.error("Error connecting to backend:", error.message);
    res.send("Error connecting to backend");
  }
});

// Start frontend server
app.listen(3000, () => {
  console.log("Frontend running on port 3000");
});
