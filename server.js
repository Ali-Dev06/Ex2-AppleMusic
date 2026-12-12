const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(express.json());

const PORT = 3000;

const APPLE_URL =
  "https://mzstoreservices-st.itunes.apple.com/WebObjects/MZStoreServices.woa/ws/RSS/topsongs/limit=10/json";

// Serve the frontend
app.use(express.static(path.join(__dirname, "public")));

// GET: Apple Top 10, with fallback to data.json
app.get("/api/songs", async (req, res) => {
  try {
    const response = await fetch(APPLE_URL);

    if (!response.ok) 

      throw new Error("Apple error " + response.status);
    
      res.json(await response.json());
  } catch (err) {
    
    console.log("Live feed failed, using data.json:", err.message);

    const local = fs.readFileSync(
      path.join(__dirname, "public", "data.json"),
      "utf8"
    );

    res.json(JSON.parse(local));
  }
});

// Songs added by the user (kept in memory)
let mySongs = [];
let nextId = 1;

// GET: list the songs added by the user
app.get("/api/my-songs", (req, res) => {
  res.json(mySongs);
});

// POST: add a new song
app.post("/api/my-songs", (req, res) => {
  const { name, artist, genre, price } = req.body;

  if (!name || !artist) {
    return res.status(400).json({ error: "name and artist are required" });
  }

  const song = {
    id: nextId++,
    name: name.trim(),
    artist: artist.trim(),
    genre: (genre || "Other").trim(),
    price: (price || "").trim(),
  };

  mySongs.push(song);
  res.status(201).json(song);
});

app.listen(PORT, () => console.log("Server running on port " + PORT));