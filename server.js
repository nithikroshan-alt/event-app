const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
const PORT = 3000; // ✅ define port here
const dataFile = "registrations.json"; // ✅ our simple "database"

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // ✅ serve index.html, view.html etc.

// Utility function: load registrations safely
function loadRegistrations() {
    if (!fs.existsSync(dataFile)) {
        return []; // if file doesn’t exist, start empty
    }
    try {
        return JSON.parse(fs.readFileSync(dataFile, "utf8") || "[]");
    } catch (err) {
        console.error("⚠️ Error reading registrations.json, resetting file.");
        return [];
    }
}

// Utility function: save registrations
function saveRegistrations(regs) {
    fs.writeFileSync(dataFile, JSON.stringify(regs, null, 2));
}

// POST /register → save a new registration
app.post("/register", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: "Name and email required" });
    }

    const registrations = loadRegistrations();
    registrations.push({ name, email, timestamp: new Date().toISOString() });
    saveRegistrations(registrations);

    console.log("✅ New Registration:", { name, email });
    res.json({ message: "Registration successful!" });
});

// GET /registrations → view all
app.get("/registrations", (req, res) => {
    res.json(loadRegistrations());
});

// Start server 🚀
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});