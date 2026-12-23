const express = require("express");
const path = require("path");
const songController = require("./controllers/songController");
const mySongsController = require("./controllers/mySongsController");

const app = express();
app.use(express.json());

const PORT = 3000;

// Serve the frontend
app.use(express.static(path.join(__dirname, "public")));

// Routes: each URL is linked to a controller function
app.get("/api/songs", songController.getSongs);
app.get("/api/my-songs", mySongsController.getMySongs);
app.post("/api/my-songs", mySongsController.addSong);

app.listen(PORT, () => console.log("Server running on port " + PORT));
