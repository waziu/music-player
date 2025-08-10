const songs = [
  {
    title: "You And Me",
    artist: "Undefined",
    src: "/songs/you-and-me-215547.mp3"
  },
  {
    title: "Come And See Me",
    artist: "From Eco Art",
    src: "songs/come-and-see-me-164288.mp3"
  },
  {
    title: "Dramatic Documentary",
    artist: "The Weeknd",
    src: "songs/dramatic-documentary-cinematic-suspense-coming-for-you-short-ver-187171.mp3"
  }
];


let songIndex = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");
const volume = document.getElementById("volume");

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
;
}


function playSong() {
  audio.play();
  playBtn.classList.add("paused");
}

function pauseSong() {
  audio.pause();
  playBtn.classList.remove("paused");
}

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});


nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
});

prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
});

audio.addEventListener("timeupdate", () => {
  const { duration: dur, currentTime: cur } = audio;
  progress.value = (cur / dur) * 100 || 0;

  currentTime.textContent = formatTime(cur);
  duration.textContent = isNaN(dur) ? "0:00" : formatTime(dur);
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value * audio.duration) / 100;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

loadSong(songs[songIndex]);
