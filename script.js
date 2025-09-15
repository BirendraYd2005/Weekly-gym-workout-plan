// Select the day dropdown and all day containers
const daySelector = document.getElementById("daySelector");
const days = document.querySelectorAll(".day");

// Store YouTube players
let players = [];

// YouTube API will call this function automatically
function onYouTubeIframeAPIReady() {
  const iframes = document.querySelectorAll("iframe");

  iframes.forEach((iframe, index) => {
    players[index] = new YT.Player(iframe, {
      events: {
        'onStateChange': onPlayerStateChange
      }
    });
  });
}

// When a video starts playing, pause all others
function onPlayerStateChange(event) {
  if (event.data === YT.PlayerState.PLAYING) {
    players.forEach(player => {
      if (player !== event.target) {
        player.pauseVideo();
      }
    });
  }
}

// Function to update displayed days
function updateDays() {
  const selectedDay = daySelector.value;

  if (selectedDay === "") {
    // Show all days
    days.forEach(d => d.style.display = "block");
  } else {
    // Show only the selected day
    days.forEach(d => {
      d.style.display = (d.dataset.day === selectedDay) ? "block" : "none";
    });
  }

  // Stop all videos when switching day
  players.forEach(player => {
    if (player && player.stopVideo) {
      player.stopVideo();
    }
  });
}

// Add "All Days" option at the top
const allOption = document.createElement("option");
allOption.value = "";
allOption.text = "All Days";
allOption.selected = true;
daySelector.prepend(allOption);

// Initialize display
updateDays();

// Update when user selects a day
daySelector.addEventListener("change", updateDays);
