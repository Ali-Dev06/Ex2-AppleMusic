const path = require("path");
const MusicProvider = require("./MusicProvider");

class DeezerProvider extends MusicProvider {
  constructor() {
    super(
      "https://api.deezer.com/chart/0/tracks?limit=10",
      path.join(__dirname, "..", "backups", "deezer.json")
    );
  }

  // Deezer sends no title and no date: only the saved copy has "saved_at"
  describe(raw) {
    return {
      title: "Deezer Top Tracks",
      updated: raw.saved_at || new Date().toISOString(),
    };
  }

  // No genre and no price in this chart
  normalize(raw) {
    return raw.data.map((track) => ({
      title: track.title,
      artist: track.artist.name,
      cover: track.album.cover_medium,
      genre: null,
      price: null,
      link: track.link,
      preview: track.preview,
    }));
  }

  // Deezer preview links expire, so the saved ones are removed
  build(raw, source) {
    const result = super.build(raw, source);
    if (source === "backup") {
      result.songs.forEach((song) => (song.preview = null));
    }
    return result;
  }
}

module.exports = DeezerProvider;
