// Ganti data di bawah ini sesuai circle kamu
const members = [
  { name: "Gracella", role: "Calm", fun: "kalem kalo tidur doang wkwk", tag: "♡ soft girl" },
  { name: "Aera", role: "Main Vibes", fun: "Pendiam di luar, paling rame di grup chat.", tag: "★ cool/asf" },
  { name: "Laura", role: "MoodMaker", fun: "Selalu jadi yang penenang pertama", tag: "✦ sunshine" },
];
for (let i = 4; i <= 13; i++) {
  members.push({ name: "Member " + i, role: "-", fun: "Profil lengkap", tag: "Sifat" });
}

const memories = [
  { title: "First Edit", date: "Jan 2026", h: 160 },
  { title: "Core Era", date: "Mar 2026", h: 220 },
  { title: "Rec. 40:04", date: "Jun 2026", h: 180 },
  { title: "GODPLCE Activity", date: "Agu 2026", h: 240 },
  { title: "COOL/asf", date: "Sep 2026", h: 170 },
  { title: "Hearts Night", date: "Okt 2026", h: 210 },
  { title: "New Member Day", date: "Nov 2026", h: 190 },
];

const playlist = [
  { t: "MOTION", a: "Ty Dolla $ign ft. Juicy J", d: "3:21" },
  { t: "Blinding Lights", a: "The Weeknd", d: "3:20" },
  { t: "Super Shy", a: "NewJeans", d: "2:34" },
  { t: "Yellow", a: "Coldplay", d: "4:29" },
  { t: "Supernova", a: "aespa", d: "2:58" },
  { t: "Blue", a: "yung kai", d: "3:35" },
  { t: "Magnetic", a: "ILLIT", d: "2:40" },
];

// Member
document.getElementById("members").innerHTML = members.map(m => `
  <article class="glass card">
    <div class="photo-empty">FOTO</div>
    <div class="info">
      <div class="row"><h3>${m.name}</h3><span class="tag">${m.tag}</span></div>
      <p class="role">${m.role}</p>
      <p class="fun">${m.fun}</p>
    </div>
  </article>`).join("");

// Album
document.getElementById("album-grid").innerHTML = memories.map(p => `
  <figure class="glass memory">
    <div class="photo-empty" style="height:${p.h}px">FOTO</div>
    <figcaption><b>${p.title}</b><span>${p.date}</span></figcaption>
  </figure>`).join("");

// Playlist
const tracksEl = document.getElementById("tracks");
function play(i) {
  const s = playlist[i];
  document.getElementById("now-title").textContent = s.t;
  document.getElementById("now-artist").textContent = s.a;
  document.getElementById("now-link").href = "https://open.spotify.com/search/" + encodeURIComponent(s.t + " " + s.a);
  [...tracksEl.querySelectorAll(".track")].forEach((b, j) => b.classList.toggle("active", j === i));
}
tracksEl.innerHTML = playlist.map((s, i) => `
  <li><button class="track" data-i="${i}">
    <span class="no">${i + 1}</span>
    <span class="meta"><b>${s.t}</b><span>${s.a}</span></span>
    <span class="dur">${s.d}</span>
  </button></li>`).join("");
tracksEl.addEventListener("click", e => {
  const b = e.target.closest(".track");
  if (b) play(Number(b.dataset.i));
});
play(0);
