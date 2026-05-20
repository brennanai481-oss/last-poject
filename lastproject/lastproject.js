const songImage = document.getElementById("song-image");
const songName = document.getElementById("song-name");
const songArtist = document.getElementById("song-artist");

const songSlider = document.getElementById("slider-song");

const playpauseButton = document.getElementById("playpause-song");
const prevSongButton = document.getElementById("prev-song");
const nextSongButton = document.getElementById("next-song");

// Music PLayer
const songs = [
    {
        image: "./WeezerBlue_Album.png",
        name: "Buddy Holly",
        artist: "Weezer",
        audio: "./BuddyHolly.mp3",
    },
    {
        image: "./WeezerGreen_Album.png",
        name: "Hash Pipe",
        artist: "Weezer",
        audio: "./HashPipe.mp3"
    },
    {
        image: "./Weezerred2.jpg",
        name: "Tripping Down The Freeway",
        artist: "Weezer",
        audio: "./Trippingdownthefreeway.mp3"
    },
];

const audio = document.createElement("audio");
let currentSongIndex = 0;
updatesong();

prevSongButton.addEventListener("click", function() {
    if (currentSongIndex == 0) {
        return;
    }
    currentSongIndex--;
});

nextSongButton.addEventListener("click", function() {
    if (currentSongIndex == songs.length - 1) {
        return;
    }
    currentSongIndex++;
    updatesong();
});

playpauseButton.addEventListener("click", function() {
    if (!audio.paused) {
        audio.pause();
    }
    else {
    audio.play();
    }
});

function updatesong() {
    const song = songs[currentSongIndex];
    songImage.src = song.image;
    songName.innerText = song.name;
    songArtist.innerText = song.artist;

    audio.src = song.audio;
    audio.onloadedmetadata = function() {
        songSlider.value = 0;
        songSlider.max = audio.duration;
    }
}

song.addEventListener("change", function() {
    audio.currentTime = songSlider.value;
});

function moveSlider() {
    songSlider.value = audio.currentTime;
};

setInvertval(moveSlider, 1000);