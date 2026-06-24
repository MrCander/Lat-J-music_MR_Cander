let songs = [];
let index = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("songTitle");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

const volume = document.getElementById("volume");

const fileInput = document.getElementById("fileInput");
const playlist = document.getElementById("playlist");

/* ===== загрузка файлов ===== */
fileInput.addEventListener("change", (e) => {

  for (let file of e.target.files) {

    songs.push({
      name: file.name,
      file: URL.createObjectURL(file)
    });

  }

  updatePlaylist();

  if (songs.length === 1) {
    loadSong(0);
  }

});

/* ===== обновить плейлист ===== */
function updatePlaylist() {

  playlist.innerHTML = "";

  songs.forEach((song, i) => {

    const li = document.createElement("li");
    li.textContent = song.name;

    li.addEventListener("click", () => {
      index = i;
      loadSong(index);
      audio.play();
      playBtn.textContent = "⏸";
    });

    playlist.appendChild(li);

  });

}

/* ===== загрузка трека ===== */
function loadSong(i) {
  if (!songs[i]) return;

  audio.src = songs[i].file;
  title.textContent = songs[i].name;
}

/* ===== play / pause ===== */
playBtn.addEventListener("click", () => {

  if (!audio.src) return;

  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸";
  } else {
    audio.pause();
    playBtn.textContent = "▶";
  }

});

/* ===== next ===== */
nextBtn.addEventListener("click", () => {

  if (!songs.length) return;

  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
  playBtn.textContent = "⏸";

});

/* ===== prev ===== */
prevBtn.addEventListener("click", () => {

  if (!songs.length) return;

  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  audio.play();
  playBtn.textContent = "⏸";

});

/* ===== progress ===== */
audio.addEventListener("timeupdate", () => {

  progress.value = (audio.currentTime / audio.duration) * 100 || 0;

  currentTimeEl.textContent = format(audio.currentTime);

  if (!isNaN(audio.duration)) {
    durationEl.textContent = format(audio.duration);
  }

});

/* ===== перемотка ===== */
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

/* ===== громкость ===== */
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

/* ===== авто следующий трек ===== */
audio.addEventListener("ended", () => {
  nextBtn.click();
});

/* ===== формат времени ===== */
function format(t) {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s < 10 ? "0"+s : s}`;
}