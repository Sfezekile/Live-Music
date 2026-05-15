const tracks = [
  {
    name: "Intro",
    artist: "FAZ.",
    album: "HOME",
    cover: "Assets/Home EP/cover/cover.png",         // path to your album cover image
    src: "Assets/Home EP/Intro.wav",            // path to your audio file
    duration: "0:46",
    socials: [
      { l: "Spotify",   u: "https://open.spotify.com/artist/YOURLINK" },
      { l: "Instagram", u: "https://instagram.com/YOURHANDLE" },
      { l: "SoundCloud",u: "https://soundcloud.com/YOURHANDLE" },
    ],
  },
  {
    name: "Home",
    artist: "FAZ.",
    album: "HOME",
    cover: "Assets/Home EP/cover/cover.png",         // path to your album cover image
    src: "Assets/Home EP/Home.wav",            // path to your audio file
    duration: "2:43",
    socials: [
      { l: "Spotify",   u: "https://open.spotify.com/artist/YOURLINK" },
      { l: "Instagram", u: "https://instagram.com/YOURHANDLE" },
      { l: "SoundCloud",u: "https://soundcloud.com/YOURHANDLE" },
    ],
  },
  {
    name: "Blue Home",
    artist: "FAZ.",
    album: "HOME",
    cover: "Assets/Home EP/cover/cover.png",
    src: "Assets/Home EP/Blue Home.wav",
    duration: "3:32",
    socials: [
      { l: "Spotify",   u: "https://open.spotify.com/artist/YOURLINK" },
      { l: "Instagram", u: "https://instagram.com/YOURHANDLE" },
      { l: "SoundCloud",u: "https://soundcloud.com/YOURHANDLE" },
    ],
  },
  {
    name: "Emotions",
    artist: "FAZ.",
    album: "HOME",
    cover: "Assets/Home EP/cover/cover.png",
    src: "Assets/Home EP/Emotions.wav",
    duration: "3:28",
    socials: [
      { l: "Spotify",   u: "https://open.spotify.com/artist/YOURLINK" },
      { l: "Instagram", u: "https://instagram.com/YOURHANDLE" },
      { l: "SoundCloud",u: "https://soundcloud.com/YOURHANDLE" },
    ],
  },
  {
    name: "All Done",
    artist: "FAZ.",
    album: "HOME",
    cover: "Assets/Home EP/cover/cover.png",
    src: "Assets/Home EP/All done.wav",
    duration: "1:46",
    socials: [
      { l: "Spotify",   u: "https://open.spotify.com/artist/YOURLINK" },
      { l: "Instagram", u: "https://instagram.com/YOURHANDLE" },
      { l: "SoundCloud",u: "https://soundcloud.com/YOURHANDLE" },
    ],
  },
  {
    name: "Untitled",
    artist: "FAZ.",
    album: "HOME",
    cover: "Assets/Home EP/cover/cover.png",
    src: "Assets/Home EP/Murda Study 22 June.wav",
    duration: "2:21",
    socials: [
      { l: "Spotify",   u: "https://open.spotify.com/artist/YOURLINK" },
      { l: "Instagram", u: "https://instagram.com/YOURHANDLE" },
      { l: "SoundCloud",u: "https://soundcloud.com/YOURHANDLE" },
    ],
  },
];

// --- Audio engine (replaces buildOsc entirely) ---
const player = new Audio();
player.preload = "auto";

let currentIdx = 0;
let progTimer   = null;
let elapsedSec  = 0;
let totalSec    = 0;

function parseTime(t) {
  const [m, s] = t.split(":").map(Number);
  return m * 60 + s;
}

function fmtTime(s) {
  return Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + Math.floor(s % 60);
}

function loadTrack(idx) {
  const t = tracks[idx];

  // swap audio source and play
  player.src = t.src;
  player.load();
  player.play().catch(() => {
    // autoplay blocked — play will resume on next user gesture
  });

  // update album art
  const artEl = document.getElementById("art");
  artEl.src = t.cover;
  artEl.alt = `${t.name} cover`;

  document.getElementById("player").style.backdropFilter = "blur(50px)"; 
  // document.querySelector(".pb-player").style.backgroundImage = `linear-gradient(180deg, transparent 0%, var(--black) 100%), url('${t.cover}')`; 
  

  // fade song name
  const songEl = document.getElementById("songName");
  songEl.style.opacity = "0";
  setTimeout(() => {
    songEl.textContent           = t.name;
    songEl.style.opacity         = "1";
    document.getElementById("artistName").textContent = t.artist;
    document.getElementById("albumName").textContent  = t.album;
    document.getElementById("duration").textContent   = t.duration;

    // socials
    document.getElementById("socials").innerHTML = t.socials
      .map(s => `<a class="pb-social-btn" href="${s.u}" target="_blank" rel="noopener">${s.l}</a>`)
      .join("");

    // up next badge
    const next = tracks[(idx + 1) % tracks.length];
    document.getElementById("nextBadge").textContent =
      "Up next: " + next.name + " — " + next.artist;
  }, 300);

  // progress timer
  totalSec   = parseTime(t.duration);
  elapsedSec = 0;
  clearInterval(progTimer);
  progTimer = setInterval(() => {
    elapsedSec++;
    const pct = Math.min((elapsedSec / totalSec) * 100, 100);
    document.getElementById("prog").style.width   = pct + "%";
    document.getElementById("elapsed").textContent = fmtTime(elapsedSec);
    if (elapsedSec >= totalSec) nextTrack();
  }, 1000);
}

function nextTrack() {
  currentIdx = (currentIdx + 1) % tracks.length;
  loadTrack(currentIdx);
}

// auto-advance if the audio element itself ends (handles tracks shorter than duration)
player.addEventListener("ended", nextTrack);

function enterLive() {
  document.getElementById("splash").style.display = "none";
  document.getElementById("player").style.display = "flex";
  document.querySelectorAll(".pb-bar").forEach(b => {
    b.style.animationPlayState = "running";
  });
  loadTrack(currentIdx);
}