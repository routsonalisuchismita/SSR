const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());

// Serve HTML files from public folder
app.use(express.static("public"));

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/patientDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Import Router
const profileRoutes = require("./router");
app.use("/profile", profileRoutes);

// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});