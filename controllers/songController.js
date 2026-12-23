const songService = require("../services/songService");

// GET /api/songs?provider=apple
async function getSongs(req, res) {
  try {
    const chart = await songService.getTopSongs(req.query.provider || "apple");

    if (!chart) return res.status(400).json({ error: "unknown provider" });

    res.json(chart);
  } catch (err) {
    console.log("Provider failed:", err.message);
    res.status(502).json({ error: "provider unavailable" });
  }
}

module.exports = { getSongs };
