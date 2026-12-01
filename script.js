let images = ["image1.jpg", "image2.jpg"];
let currentIndex = 0;

function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    document.getElementById("profile").src = images[currentIndex];
}

function previousImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    document.getElementById("profile").src = images[currentIndex];
}