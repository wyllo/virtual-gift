let giftOpened = false;
const FALLBACK_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".JPG", ".JPEG", ".PNG"];

function handleImgError(imgEl) {
    const baseSrc = imgEl.dataset.baseSrc || imgEl.getAttribute("src").replace(/\.[^.]+$/, "");
    imgEl.dataset.baseSrc = baseSrc;

    const currentIndex = Number(imgEl.dataset.extIndex || 0);
    if (currentIndex < FALLBACK_EXTENSIONS.length) {
        imgEl.dataset.extIndex = String(currentIndex + 1);
        imgEl.src = `${baseSrc}${FALLBACK_EXTENSIONS[currentIndex]}`;
        return;
    }

    if (imgEl.parentElement) {
        imgEl.parentElement.classList.add("missing-img");
    }
}

function openGift() {
    const messageEl = document.getElementById("message");
    const surpriseEl = document.getElementById("surprise");
    const giftEl = document.querySelector(".gift");
    const clickSound = document.getElementById("clickSound");
    const musicPlayerBox = document.getElementById("musicPlayerBox");
    const spotifyEl = document.getElementById("spotifyPlayer");
    const playBtn = document.getElementById("playButton");
    const monthsarySection = document.getElementById("monthsarySection");

    messageEl.innerHTML = "Happy 1st Monthsary, My Potatoo! 🥔💖";
    surpriseEl.innerHTML =
        "One whole month of making memories with you. Thank you for being part of my life. I love you! ❤️";

    messageEl.classList.add("show-message");
    surpriseEl.classList.add("show-message");

    musicPlayerBox.classList.remove("hidden");
    musicPlayerBox.classList.add("show-message");
    monthsarySection.classList.remove("hidden");

    giftEl.innerHTML = "💝";
    playBtn.style.display = "inline-block";

    if (clickSound) {
        clickSound.currentTime = 0;
        clickSound.play().catch(() => {});
    }

    if (!giftOpened && spotifyEl) {
        const separator = spotifyEl.src.includes("?") ? "&" : "?";
        spotifyEl.src = `${spotifyEl.src}${separator}autoplay=1`;
        giftOpened = true;
    }

    spawnBurstHearts(12);
}

function playSong() {
    const musicPlayerBox = document.getElementById("musicPlayerBox");
    if (musicPlayerBox) {
        musicPlayerBox.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}

function spawnBurstHearts(count = 6) {
    const container = document.getElementById("floatingHearts");
    const emojis = ["❤️", "💖", "💕", "💗", "💘", "🥔"];

    for (let i = 0; i < count; i++) {
        const heart = document.createElement("span");
        heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        heart.style.left = `${Math.random() * 90 + 5}%`;
        heart.style.fontSize = `${Math.floor(Math.random() * 38) + 48}px`;
        heart.style.animationDuration = `${(Math.random() * 3 + 5).toFixed(1)}s`;
        heart.onclick = () => {
            heart.style.transform = "scale(1.5)";
            setTimeout(() => heart.remove(), 180);
        };
        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 8500);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("#floatingHearts span").forEach((heart) => {
        heart.addEventListener("click", () => {
            heart.style.transform = "scale(1.45)";
            spawnBurstHearts(2);
            setTimeout(() => {
                heart.style.transform = "";
            }, 220);
        });
    });
});

function viewPhoto(cardEl) {
    const img = cardEl.querySelector("img");
    const caption = cardEl.querySelector("figcaption");
    if (!img || cardEl.classList.contains("missing-img")) return;

    document.getElementById("modalImg").src = img.src;
    document.getElementById("modalCaption").textContent = caption ? caption.textContent : "";
    document.getElementById("photoModal").classList.remove("hidden");
}

function closePhoto() {
    document.getElementById("photoModal").classList.add("hidden");
}