const btn = document.querySelector('.btn');
const video = document.querySelector('.bg-video');
const fa = document.querySelector('.fa');

btn.addEventListener("click", playPause);

function playPause() {
  if (btn.classList.contains("pause")) {
    // PAUSE → PLAY
    btn.classList.remove("pause");
    video.pause();
    fa.classList.remove("fa-pause");
    fa.classList.add("fa-play");
  } else {
    // PLAY → PAUSE
    btn.classList.add("pause");
    video.play();
    fa.classList.add("fa-pause");
    fa.classList.remove("fa-play");
  }
}

// function playPause() {
//   if (video.paused) {
//     video.play();
//     fa.classList.replace("fa-play", "fa-pause");
//   } else {
//     video.pause();
//     fa.classList.replace("fa-pause", "fa-play");
//   }
// }
