// Songs added by the user (kept in memory)
const mySongs = [];
let nextId = 1;

// Only text is accepted: anything else counts as empty
const clean = (value) => (typeof value === "string" ? value.trim() : "");

function list() {
  return mySongs;
}

// Returns the new song, or null if the title or the artist is missing
function add({ name, artist, genre, price } = {}) {
  if (!clean(name) || !clean(artist)) return null;

  const song = {
    id: nextId++,
    name: clean(name),
    artist: clean(artist),
    genre: clean(genre) || "Other",
    price: clean(price),
  };

  mySongs.push(song);
  return song;
}

module.exports = { list, add };
