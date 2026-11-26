console.log("JavaScript is working!");

const screenshots = [
    "assets/screenshot1.png",
    "assets/screenshot2.png",
    "assets/screenshot3.png",
    "assets/screenshot4.png",
    "assets/screenshot5.png",
    "assets/screenshot6.png"
];

const bg1 = document.getElementById("bg1");
const bg2 = document.getElementById("bg2");

let currentIndex = 0;
let firstLayerActive = true;

// Preload images
screenshots.forEach(path => {
    const image = new Image();
    image.src = path;
});

function changeBackground() {

    console.log("Changing background!");
    currentIndex++;

    if (currentIndex >= screenshots.length) {
        currentIndex = 0;
    }

    const nextImage = screenshots[currentIndex];
    const dots = document.querySelectorAll(".dot");
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === currentIndex);
        });

    if (firstLayerActive) {

        bg2.style.backgroundImage = `url("${nextImage}")`;

        bg2.style.opacity = 1;
        bg1.style.opacity = 0;

    } else {

        bg1.style.backgroundImage = `url("${nextImage}")`;

        bg1.style.opacity = 1;
        bg2.style.opacity = 0;
    }

    firstLayerActive = !firstLayerActive;
}

setInterval(changeBackground, 5000);

const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.2
});

revealItems.forEach((item) => {
    revealObserver.observe(item);
});


// Screenshot gallery

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCounter = document.getElementById("lightbox-counter");

let galleryIndex = 0;

function showScreenshot(index) {

    galleryIndex = (index + galleryItems.length) % galleryItems.length;

    const image = galleryItems[galleryIndex].querySelector("img");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightboxCounter.textContent =
        `${galleryIndex + 1} / ${galleryItems.length}`;
}

galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        showScreenshot(index);
        lightbox.showModal();

        document.body.style.overflow = "hidden";
    });

});

document.querySelector(".lightbox-close")
    .addEventListener("click", () => {
        lightbox.close();
    });

document.querySelector(".lightbox-prev")
    .addEventListener("click", () => {
        showScreenshot(galleryIndex - 1);
    });

document.querySelector(".lightbox-next")
    .addEventListener("click", () => {
        showScreenshot(galleryIndex + 1);
    });

lightbox.addEventListener("close", () => {
    document.body.style.overflow = "";
});

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});

document.addEventListener("keydown", event => {

    if (!lightbox.open) return;

    if (event.key === "ArrowRight") {
        showScreenshot(galleryIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showScreenshot(galleryIndex - 1);
    }

});
