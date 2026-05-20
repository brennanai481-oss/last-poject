const images = ["coffee-shop.jpg", "jean-jacket.jpg", "fashion-girl.jpg"];
// const captions = ["Coffee at Starbucks", "Jean jacket girl", "Someone who thinks they have fashion"];
let currentIndex = 0;
let slideInterval;
let isPlaying = false;

function updateGallery(index) {
    currentIndex = index;
    document.querySelector(".gallery-image").src = images[index];
    // document.querySelector(".gallery-caption").textContent = captions[index];
}
function runSlideshow() {
    let nextIdx = (currentIndex + 1) % images.length;
    updateGallery(nextIdx);
}
function startTimer() {
    isPlaying = true;
    document.querySelector(".btn-pause").textContent = "Pause";
    slideInterval = setInterval(runSlideshow, 2000);
}
function stopTimer() {
    isPlaying = false;
    document.querySelector(".btn-pause").textContent = "Play";
    clearInterval(slideInterval);
}
function toggleSlideshow() {
    if (isPlaying) {
        stopTimer();
    } else {
        startTimer();
    }
}
function nextImage() {
    stopTimer();
    runSlideshow();
}

function prevImage(){
    stopTimer();
    let prevIdx = (currentIndex - 1 + images.length) % images.length;
    updateGallery(prevIdx);
}

// function prevImage() {
//     stopTimer();
//     for (let i = 0; i < images.length; i++){
//         if (i === currentIndex){
//             let prevIdx = (currentIndex - 1 + images.length) % images.length;
//             updateGallery(prevIndx);
//             break;
//         } 
//     } // End of FOR loop
// } // End of prevImage() function

document.querySelector(".btn-pause").addEventListener("click", toggleSlideshow);
document.querySelector(".btn-next").addEventListener("click", nextImage);
document.querySelector(".btn-prev").addEventListener("click", prevImage);
window.addEventListener("load", startTimer);