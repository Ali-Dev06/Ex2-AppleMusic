const path = require("path");
const MusicProvider = require("./MusicProvider");

class AppleProvider extends MusicProvider {
  constructor() {
    super(
      "https://itunes.apple.com/us/rss/topsongs/limit=10/json",
      path.join(__dirname, "..", "backups", "apple.json")
    );
  }

  describe(raw) {
    return { title: raw.feed.title.label, updated: raw.feed.updated.label };
  }

  normalize(raw) {
    return raw.feed.entry.map((song) => ({
      title: song["im:name"].label,
      artist: song["im:artist"].label,
      cover: song["im:image"][2].label,
      genre: song.category.attributes.label,
      price: song["im:price"].label,
      link: song.link[0].attributes.href,
      preview: song.link[1].attributes.href,
    }));
  }
}

module.exports = AppleProvider;
