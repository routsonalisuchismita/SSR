const express = require("express");
const router = express.Router();
const Profile = require("./models/Profile");

// Create new profile
router.post("/save", async(req, res) => {
    try {
        const newProfile = new Profile(req.body);
        await newProfile.save();
        res.json({ message: "Profile saved successfully!", id: newProfile._id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get ALL profiles
router.get("/all", async(req, res) => {
    try {
        const profiles = await Profile.find();
        res.json(profiles);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get ONE profile by ID
router.get("/:id", async(req, res) => {
    try {
        const profile = await Profile.findById(req.params.id);
        if (!profile) return res.status(404).json({ message: "Not found" });

        res.json(profile);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update profile by ID
router.put("/:id", async(req, res) => {
    try {
        await Profile.findByIdAndUpdate(req.params.id, req.body);
        res.json({ message: "Profile updated successfully!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;