const player1 = document.getElementById("player1");
const player2 = document.getElementById("player2");

const turnText = document.getElementById("turnText");
const winnerText = document.getElementById("winner");

const BOARD_WIDTH = 900;
const BOARD_HEIGHT = 500;

const PLAYER_SIZE = 70;
let gameOver = false;

const p1 = {
    x: 100,
    y: 100,
    vx: 0,
    vy: 0,
    speed: 8
};

const p2 = {
    x: 680,
    y: 330,
    vx: 0,
    vy: 0,
    speed: 8
};

const keys = {};

document.addEventListener("keydown", (e) => {

    if(
        ["ArrowUp","ArrowDown",
         "ArrowLeft","ArrowRight",
         "w","a","s","d"].includes(e.key)
    ){
        e.preventDefault();
    }

    keys[e.key] = true;
});
document.addEventListener("keyup", (e) => {
    keys[e.key] = false;
});

function movePlayers() {

    // PLAYER 1 → WASD

    if (keys["w"]) {
        p1.y -= p1.speed;
    }

    if (keys["s"]) {
        p1.y += p1.speed;
    }

    if (keys["a"]) {
        p1.x -= p1.speed;
    }

    if (keys["d"]) {
        p1.x += p1.speed;
    }

    // PLAYER 2 → ARROW KEYS

    if (keys["ArrowUp"]) {
        p2.y -= p2.speed;
    }

    if (keys["ArrowDown"]) {
        p2.y += p2.speed;
    }

    if (keys["ArrowLeft"]) {
        p2.x -= p2.speed;
    }

    if (keys["ArrowRight"]) {
        p2.x += p2.speed;
    }
}

function updatePositions() {

    player1.style.left = p1.x + "px";
    player1.style.top = p1.y + "px";

    player2.style.left = p2.x + "px";
    player2.style.top = p2.y + "px";
}

function collisionDetection() {

    const dx = p1.x - p2.x;
    const dy = p1.y - p2.y;

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 65) {

        const angle = Math.atan2(dy, dx);

        const pushForce = 12;

        p1.x += Math.cos(angle) * pushForce;
        p1.y += Math.sin(angle) * pushForce;

        p2.x -= Math.cos(angle) * pushForce;
        p2.y -= Math.sin(angle) * pushForce;
    }
}
function createConfetti(){

    const container =
    document.getElementById("confetti-container");

    for(let i=0;i<12;i++){

        const confetti =
        document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left =
        Math.random() * 100 + "%";

        confetti.style.top = "-20px";

        confetti.style.background =
        `hsl(${Math.random()*360},100%,50%)`;

        confetti.style.width =
        4 + Math.random()*3 + "px";

        confetti.style.height =
        10 + Math.random()*6 + "px";

        confetti.style.borderRadius = "2px";

        confetti.style.animationDuration =
        "2.5s";

        container.appendChild(confetti);

        setTimeout(()=>{

            confetti.remove();

        },2500);
    }
}
function checkWinner() {

    if (
        p1.x < -120 ||
        p1.x > BOARD_WIDTH ||
        p1.y < -50 ||
        p1.y > BOARD_HEIGHT
    ) {

        winnerText.innerHTML = "PLAYER 2 WINS";
		createConfetti();
    }

    if (
        p2.x < -120 ||
        p2.x > BOARD_WIDTH ||
        p2.y < -50 ||
        p2.y > BOARD_HEIGHT
    ) {

        winnerText.innerHTML = "PLAYER 1 WINS";
		createConfetti();
        gameOver = true;
    }
}

function gameLoop() {

    if (gameOver) return;

    movePlayers();

    collisionDetection();

    updatePositions();

    checkWinner();

    requestAnimationFrame(gameLoop);
}

gameLoop();


function restartGame() {

    location.reload();
}