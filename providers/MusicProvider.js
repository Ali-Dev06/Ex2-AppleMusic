const fs = require("fs");

// Common parent: gets the chart, and uses the saved copy if the live feed fails.
// Each child class knows the format of 1 provider.


class MusicProvider {
  constructor(url, backupFile) {

    this.url = url;
    this.backupFile = backupFile;
  }

  async getSongs() {
    try {
      const response = await fetch(this.url, { signal: AbortSignal.timeout(5000) });

      if (!response.ok) throw new Error("HTTP " + response.status);

      return this.build(await response.json(), "live");

    } catch (err) {

      console.log("Live feed failed, using the backup:", err.message); 

      const raw = JSON.parse(fs.readFileSync(this.backupFile, "utf8"));

      return this.build(raw, "backup");

    }
  }

  // The common format sent to the browser
  build(raw, source) {
    return { source, ...this.describe(raw), songs: this.normalize(raw) };
  }

  // Returns { title, updated } of the chart
  describe(raw) {
    throw new Error("describe() must be written in the child class");
  }

  // Returns [{ title, artist, cover, genre, price, link, preview }]
  normalize(raw) {
    throw new Error("normalize() must be written in the child class");
  }
}

module.exports = MusicProvider;
