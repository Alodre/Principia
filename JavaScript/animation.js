
// Floating Bubbles Animation
const ambientLayer = document.querySelector(".ambient-layer");
const placedBubbles = [];

const bubbleCount = 30;
const spacing = 30;

// Creates bubbles that float around the screen with collision detection to prevent overlap
for (let i = 0; i < bubbleCount; i++) {
    const bubble = document.createElement("div");
    const size = 40 + Math.random() * 100;

    let x;
    let y;
    let positionFound = false;

    for (let attempt = 0; attempt < 100; attempt++) {
        x = Math.random() * (ambientLayer.clientWidth - size);
        y = Math.random() * (ambientLayer.clientHeight - size);

        const overlapsAnotherBubble = placedBubbles.some((other) => {
            const distance = Math.hypot(
                x + size / 2 - (other.x + other.size / 2),
                y + size / 2 - (other.y + other.size / 2)
            );

            return distance < size / 2 + other.size / 2 + spacing;
        });

        if (!overlapsAnotherBubble) {
            positionFound = true;
            break;
        }
    }

    if (!positionFound) {
        continue;
    }

    bubble.className = "ambient-bubble";

    bubble.style.setProperty("--size", `${size}px`);
    bubble.style.setProperty("--left", `${x}px`);
    bubble.style.setProperty("--top", `${y}px`);
    bubble.style.setProperty("--duration", `${10 + Math.random() * 10}s`);
    bubble.style.setProperty("--delay", `${Math.random() * -10}s`);
    bubble.style.setProperty("--drift-x", `${-50 + Math.random() * 100}px`);
    bubble.style.setProperty("--drift-y", `${-50 + Math.random() * 100}px`);

    ambientLayer.appendChild(bubble);
    placedBubbles.push({ x, y, size });
}
