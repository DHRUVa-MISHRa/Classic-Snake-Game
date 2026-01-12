const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

const GRID_SIZE = 20;
const TILE_COUNT = canvas.width / GRID_SIZE;

let snake = [
    {x: 10, y: 10},
];
let food = {x: 15, y: 15};
let dx = 0;
let dy = 0;
let score = 0;
let gameSpeed = 100; // milliseconds
let gameLoop;
let gameRunning = false;

function draw() {
    // Background
    ctx.fillStyle = '#000814';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Snake
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? '#00ffea' : '#00b7c3';
        ctx.shadowColor = '#00ffea';
        ctx.shadowBlur = index === 0 ? 15 : 5;
        
        ctx.fillRect(
            segment.x * GRID_SIZE,
            segment.y * GRID_SIZE,
            GRID_SIZE - 2,
            GRID_SIZE - 2
        );
    });

    // Reset shadow for food
    ctx.shadowBlur = 0;

    // Food
    ctx.fillStyle = '#ff3366';
    ctx.shadowColor = '#ff3366';
    ctx.shadowBlur = 15;
    ctx.fillRect(
        food.x * GRID_SIZE,
        food.y * GRID_SIZE,
        GRID_SIZE - 2,
        GRID_SIZE - 2
    );
}

function update() {
    if (!gameRunning) return;

    // Create new head
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};

    // Wall collision
    if (head.x < 0 || head.x >= TILE_COUNT || head.y < 0 || head.y >= TILE_COUNT) {
        gameOver();
        return;
    }

    // Self collision
    for (let segment of snake) {
        if (segment.x === head.x && segment.y === head.y) {
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    // Eat food
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.textContent = score;
        
        // Increase speed every 50 points
        if (score % 50 === 0) {
            gameSpeed = Math.max(60, gameSpeed - 8);
            clearInterval(gameLoop);
            gameLoop = setInterval(game, gameSpeed);
        }

        generateFood();
    } else {
        snake.pop();
    }

    draw();
}

function generateFood() {
    food.x = Math.floor(Math.random() * TILE_COUNT);
    food.y = Math.floor(Math.random() * TILE_COUNT);

    // Make sure food doesn't spawn on snake
    for (let segment of snake) {
        if (segment.x === food.x && segment.y === food.y) {
            generateFood();
            return;
        }
    }
}

function game() {
    update();
}

function gameOver() {
    clearInterval(gameLoop);
    gameRunning = false;
    alert(`Game Over! Your score: ${score}\nPress Space to play again`);
}

function resetGame() {
    snake = [{x: 10, y: 10}];
    dx = 0;
    dy = 0;
    score = 0;
    scoreElement.textContent = '0';
    gameSpeed = 100;
    gameRunning = false;
    generateFood();
    draw();
}

// Controls
document.addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        if (!gameRunning) {
            gameRunning = true;
            gameLoop = setInterval(game, gameSpeed);
        } else {
            // Pause (optional)
            // clearInterval(gameLoop);
            // gameRunning = false;
        }
        return;
    }

    switch(e.key) {
        case 'ArrowUp':
            if (dy === 0) { dx = 0; dy = -1; }
            break;
        case 'ArrowDown':
            if (dy === 0) { dx = 0; dy = 1; }
            break;
        case 'ArrowLeft':
            if (dx === 0) { dx = -1; dy = 0; }
            break;
        case 'ArrowRight':
            if (dx === 0) { dx = 1; dy = 0; }
            break;
    }
});

// Start the game (initial draw)
resetGame();

// Optional: start game on first arrow key press (uncomment if wanted)
// window.addEventListener('keydown', function startOnKey(e) {
//     if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) {
//         gameRunning = true;
//         gameLoop = setInterval(game, gameSpeed);
//         window.removeEventListener('keydown', startOnKey);
//     }
// });