// ---------- Apple Top 10 (GET) ----------

const API_URL = "/api/songs";

fetch(API_URL)
  .then((res) => res.json())
  .then((data) => {
    document.getElementById("title").textContent = data.feed.title.label;
    document.getElementById("updated").textContent =
      "Updated: " + new Date(data.feed.updated.label).toLocaleDateString();

    const list = document.getElementById("list");

    list.innerHTML = data.feed.entry
      .map((song, i) => {
        const name = song["im:name"].label;
        const artist = song["im:artist"].label;
        const cover = song["im:image"][2].label;
        const genre = song.category.attributes.label;
        const price = song["im:price"].label;
        const link = song.link[0].attributes.href;
        const preview = song.link[1].attributes.href;

        return `
          <div class="card">
            <div class="rank">${i + 1}</div>
            <img class="cover" src="${cover}" alt="cover">
            <a class="name" href="${link}" target="_blank">${name}</a>
            <div class="artist">${artist}</div>
            <div class="tags">
              <span class="tag">${genre}</span>
              <span class="tag price">${price}</span>
            </div>
            <audio controls preload="none" src="${preview}"></audio>
          </div>`;
      })
      .join("");

    // Only 1 song plays at a time
    const players = document.querySelectorAll("audio");
    players.forEach((p) =>
      p.addEventListener("play", () =>
        players.forEach((o) => o !== p && o.pause())
      )
    );
  })
  .catch((err) => {
    document.getElementById("list").innerHTML =
      `<p class="msg">Error: ${err}</p>`;
  });

// ---------- My songs (GET + POST) ----------

// Shows user text as plain text, never as HTML (protects against XSS)
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

const myList = document.getElementById("my-list");

function renderMySongs(songs) {
  if (songs.length === 0) {
    myList.innerHTML = `<p class="msg">No songs yet. Add the first one!</p>`;
    return;
  }
  myList.innerHTML = songs
    .map(
      (s) => `
      <div class="card">
        <div class="rank">${s.id}</div>
        <div class="name">${escapeHTML(s.name)}</div>
        <div class="artist">${escapeHTML(s.artist)}</div>
        <div class="tags">
          <span class="tag">${escapeHTML(s.genre)}</span>
          ${s.price ? `<span class="tag price">${escapeHTML(s.price)}</span>` : ""}
        </div>
      </div>`
    )
    .join("");
}

// GET: load the songs added so far
function loadMySongs() {
  fetch("/api/my-songs")
    .then((res) => res.json())
    .then(renderMySongs)
    .catch((err) => {
      myList.innerHTML = `<p class="msg">Error: ${escapeHTML(String(err))}</p>`;
    });
}

// POST: send the form to the server
document.getElementById("song-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = document.getElementById("form-msg");

  const body = {
    name: document.getElementById("f-name").value,
    artist: document.getElementById("f-artist").value,
    genre: document.getElementById("f-genre").value,
    price: document.getElementById("f-price").value,
  };

  try {
    const res = await fetch("/api/my-songs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);

    msg.style.color = "#6ee7b7";
    msg.textContent = "Added: " + data.name;
    e.target.reset();
    loadMySongs();
  } catch (err) {
    msg.style.color = "#f87171";
    msg.textContent = "Error: " + err.message;
  }
});

loadMySongs();