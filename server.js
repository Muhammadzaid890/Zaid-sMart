const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" })); // bade images ke liye

const ADS_FILE = path.join(__dirname, "ads.json");

// Helper: read ads from file
function readAds() {
  try {
    const data = fs.readFileSync(ADS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

// Helper: write ads to file
function writeAds(ads) {
  fs.writeFileSync(ADS_FILE, JSON.stringify(ads, null, 2));
}

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Post new ad
app.post("/ads", (req, res) => {
  try {
    const ads = readAds();
    const newAd = {
      id: Date.now(),
      ...req.body,
    };
    ads.push(newAd);
    writeAds(ads);
    console.log("New Ad Added:", newAd);
    res.status(201).json(newAd);
  } catch (err) {
    console.error("Error saving ad:", err);
    res.status(500).json({ message: "Failed to save ad" });
  }
});

// Get all ads
app.get("/ads", (req, res) => {
  try {
    const ads = readAds();
    res.json(ads);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to read ads" });
  }
});

// Delete ad
app.delete("/ads/:id", (req, res) => {
  try {
    const ads = readAds();
    const adId = parseInt(req.params.id);
    const index = ads.findIndex((ad) => ad.id === adId);
    if (index === -1) return res.status(404).json({ message: "Ad not found" });
    ads.splice(index, 1);
    writeAds(ads);
    res.json({ message: "Ad deleted successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete ad" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
