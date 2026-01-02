const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20;
let speed = 220;

/* Game State */
let score = 0;
let direction = "RIGHT";

/* Snake */
let snake = [
    { x: 5 * box, y: 5 * box }
];

/* Food */
let food = createFood();

/* Keyboard Control */
document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowLeft" && direction !== "RIGHT") {
        direction = "LEFT";
    }

    if (event.key === "ArrowUp" && direction !== "DOWN") {
        direction = "UP";
    }

    if (event.key === "ArrowRight" && direction !== "LEFT") {
        direction = "RIGHT";
    }

    if (event.key === "ArrowDown" && direction !== "UP") {
        direction = "DOWN";
    }
});

/* Mobile Button Control */
function setDirection(dir) {

    if (dir === "LEFT" && direction !== "RIGHT") direction = "LEFT";
    if (dir === "UP" && direction !== "DOWN") direction = "UP";
    if (dir === "RIGHT" && direction !== "LEFT") direction = "RIGHT";
    if (dir === "DOWN" && direction !== "UP") direction = "DOWN";
}

/* Game Loop */
function gameLoop() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawFood();
    moveSnake();
    drawSnake();
}

/* Draw Snake */
function drawSnake() {

    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#00ff99" : "#00cc77";
        ctx.fillRect(part.x, part.y, box, box);
    });
}

/* Move Snake */
function moveSnake() {

    let head = { ...snake[0] };

    if (direction === "LEFT")  head.x -= box;
    if (direction === "UP")    head.y -= box;
    if (direction === "RIGHT") head.x += box;
    if (direction === "DOWN")  head.y += box;

    /* Wall Wrap */
    if (head.x < 0) head.x = canvas.width - box;
    if (head.y < 0) head.y = canvas.height - box;
    if (head.x >= canvas.width) head.x = 0;
    if (head.y >= canvas.height) head.y = 0;

    /* Collision */
    if (snake.some(part => part.x === head.x && part.y === head.y)) {
        resetGame();
        return;
    }

    snake.unshift(head);

    /* Eat Food */
    if (head.x === food.x && head.y === food.y) {

        score++;
        document.getElementById("score").innerText = score;
        food = createFood();

    } else {
        snake.pop();
    }
}

/* Draw Food */
function drawFood() {

    ctx.fillStyle = "#ff4444";
    ctx.beginPath();
    ctx.arc(
        food.x + box / 2,
        food.y + box / 2,
        box / 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

/* Create Food */
function createFood() {

    return {
        x: Math.floor(Math.random() * (canvas.width / box)) * box,
        y: Math.floor(Math.random() * (canvas.height / box)) * box
    };
}

/* Reset Game */
function resetGame() {

    alert("Game Over 😢\nScore: " + score);

    score = 0;
    direction = "RIGHT";
    snake = [{ x: 5 * box, y: 5 * box }];
    food = createFood();

    document.getElementById("score").innerText = score;
}

/* Start Game */
setInterval(gameLoop, speed);
