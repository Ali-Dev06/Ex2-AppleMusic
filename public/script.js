// ---------- Top 10 of the chosen provider (GET) ----------

const providerSelect = document.getElementById("provider");

function loadTopSongs() {
  const id = providerSelect.value;
  document.getElementById("title").textContent = "Top 10 Songs";
  document.getElementById("updated").textContent = "";
  document.getElementById("list").innerHTML = `<p class="msg">Loading...</p>`;

  fetch("/api/songs?provider=" + id)
    .then((res) => {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then((data) => {
      // The user changed the list while we were waiting: ignore this answer
      if (id !== providerSelect.value) return;

      document.getElementById("title").textContent = data.title;
      document.getElementById("updated").textContent =
        "Updated: " + new Date(data.updated).toLocaleDateString() +
        (data.source === "backup" ? " (saved copy)" : "");

      const list = document.getElementById("list");

      list.innerHTML = data.songs
        .map(
          (song, i) => `
            <div class="card">
              <div class="rank">${i + 1}</div>
              <img class="cover" src="${escapeHTML(song.cover)}" alt="cover">
              <a class="name" href="${escapeHTML(song.link)}" target="_blank">${escapeHTML(song.title)}</a>
              <div class="artist">${escapeHTML(song.artist)}</div>
              <div class="tags">
                ${song.genre ? `<span class="tag">${escapeHTML(song.genre)}</span>` : ""}
                ${song.price ? `<span class="tag price">${escapeHTML(song.price)}</span>` : ""}
              </div>
              ${song.preview ? `<audio controls preload="none" src="${escapeHTML(song.preview)}"></audio>` : ""}
            </div>`
        )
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
      if (id !== providerSelect.value) return;
      document.getElementById("list").innerHTML =
        `<p class="msg">Error: ${err}</p>`;
    });
}

providerSelect.addEventListener("change", loadTopSongs);
loadTopSongs();

// ---------- My songs (GET + POST) ----------

// Shows user text as plain text, never as HTML (protects against XSS)
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML.replace(/"/g, "&quot;");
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