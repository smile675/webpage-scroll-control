// =============================
// Inject CSS fix (disable smooth scroll conflicts)
// =============================
const style = document.createElement("style");
style.innerHTML = `
  html {
    scroll-behavior: auto !important;
  }
`;
document.head.appendChild(style);

// =============================
// State
// =============================
let isScrolling = false;
let direction = 1; // 1 = down, -1 = up
let accumulated = 0;

// Load saved speed or default
let scrollSpeed = parseFloat(localStorage.getItem("scroll_speed")) || 1.5;

// =============================
// Main Scroll Loop
// =============================
function scrollLoop() {
    if (!isScrolling) return;

    accumulated += scrollSpeed;
    const move = Math.floor(accumulated);
    accumulated -= move;

    if (move !== 0) {
        window.scrollBy(0, move * direction);
    }

    const scrollTop = window.scrollY;
    const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

    const atBottom = scrollTop >= maxScroll - 1;
    const atTop = scrollTop <= 0;

    // Stop cleanly at edges
    if ((direction === 1 && atBottom) || (direction === -1 && atTop)) {
        stopScrolling();
        return;
    }

    requestAnimationFrame(scrollLoop);
}

// =============================
// Controls
// =============================
function startScrolling(dir) {
    direction = dir;

    if (isScrolling) return;

    isScrolling = true;
    requestAnimationFrame(scrollLoop);
}

function stopScrolling() {
    isScrolling = false;
}

// =============================
// Speed Controls (with persistence)
// =============================
function saveSpeed() {
    localStorage.setItem("scroll_speed", scrollSpeed);
}

function increaseSpeed() {
    scrollSpeed += 0.5;
    saveSpeed();
}

function decreaseSpeed() {
    scrollSpeed = Math.max(0.5, scrollSpeed - 0.5);
    saveSpeed();
}

function goToTop() {
    stopScrolling();
    window.scrollTo({
        top: 0,
        behavior: "auto" // keep consistent with our smooth engine
    });
}

function goToBottom() {
    stopScrolling();
    window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "auto"
    });
}

// =============================
// Key Controls (No conflicts)
// =============================
// ALT + SHIFT + J → scroll down
// ALT + SHIFT + K → scroll up
// ALT + SHIFT + X → pause
// ALT + SHIFT + L → increase speed
// ALT + SHIFT + H → decrease speed
// =============================

document.addEventListener("keydown", (e) => {
    if (!e.altKey || !e.shiftKey) return;

    switch (e.key.toLowerCase()) {
        case "j":
            startScrolling(1);
            break;

        case "k":
            startScrolling(-1);
            break;

        case "x":
            stopScrolling();
            break;

        case "l":
            increaseSpeed();
            break;

        case "h":
            decreaseSpeed();
            break;
        case "u":
            goToTop();
            break;

        case "o":
            goToBottom();
            break;
    }
});