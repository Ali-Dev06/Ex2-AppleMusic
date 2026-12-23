const mySongsService = require("../services/mySongsService");

// GET: list the songs added by the user
function getMySongs(req, res) {
  res.json(mySongsService.list());
}

// POST: add a new song
function addSong(req, res) {
  const song = mySongsService.add(req.body);

  if (!song) {
    return res.status(400).json({ error: "name and artist are required" });
  }

  res.status(201).json(song);
}

module.exports = { getMySongs, addSong };
