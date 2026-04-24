const scoreElement = document.getElementById('score');
const magazineId = document.getElementById("magazine")
const canvas = document.getElementById("gameCanvas")
const ctx = canvas.getContext("2d")
const lose = document.getElementById("lose")

// Game state
let score = 0;

// Player plane
const plane = {
    x: 350,
    y: 450,
    width: 60,
    height: 80,
    speed: 6
};

// Game objects arrays
let bullets = [];
let enemies = [
    {
        x: Math.floor(Math.random() * canvas.width),
        y: 100,
        width: 50,
        height: 50,
        velocity: 5,
        gravity: 0.5
    }
];
let magazine = 20;
magazineId.innerText = magazine
let gameRunnig = true


// Input handling
const keys = {};

window.onload = function () {
    GameLoop()
    document.addEventListener("keydown", (e) => {
        keys[e.code] = true
        e.preventDefault()
        if (e.code === "Tab") {
            if (magazine > 0) {
                shotBullet()
                console.log(bullets)
                console.log(magazine)
            }
            magazine--
            magazineId.innerText = magazine
            if (magazine <= 0) {
                magazineId.innerText = "reloading..."
            }
            detectMagazine()
        }
    })

    document.addEventListener("keyup", (e) => {
        keys[e.code] = false
    })
    startEnemySpawning()


}

function detectMagazine() {
    if (magazine === 1) {
        setTimeout(() => {
            magazine = 20;
            magazineId.innerText = magazine
            console.log("magazine has now bullets")
        }, 5000)
    }
}


function shotBullet() {
    bullets.push({
        // x = plane.x + plane.width / 2 -3 //  60 / 2 = 30 + 350 = 380 - 3 = 377
        x: plane.x + plane.height / 2 - 3,
        y: plane.y,
        width: 6,
        height: 18,
        speed: 10
    })
}

// draw a plane 
function drawPlane() {

    ctx.fillStyle = '#FF4444';
    ctx.fillRect(plane.x, plane.y, plane.width, plane.height)


    ctx.fillStyle = "yellow"
    ctx.fillRect(plane.x + 40, plane.y, 10, 10)

}

function updatePlane() {
    if (keys["ArrowRight"]) {
        plane.x += plane.speed
    } else if (keys["ArrowLeft"]) {
        plane.x -= plane.speed
    }

    if (plane.x > canvas.width) {
        plane.x = canvas.width - canvas.width
    } else if (plane.x < 0) {
        plane.x = canvas.width
    }
}

function isColliding(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function updateBullets() {
    // i use for loop here to loop all the item in the array
    for (let i = bullets.length - 1; i >= 0; i--) {
        bullets[i].y -= bullets[i].speed // 450 - 10 = 440
        // if the magazine is equal to 0  then it will not create or produce the bullets

        // if the bullet.y is <= 0 delete the bullet
        if (bullets[i].y <= 0) {
            bullets.splice(i, 1)  // array.splice(startIndex, howManyToRemove)
            continue// Stop current loop iteration and go to next bullet immediately”
        }

        // detect the collision
        for (let j = enemies.length - 1; j >= 0; j--) {
            if (bullets[i] && isColliding(bullets[i], enemies[j])) {

                enemies.splice(j, 1);
                bullets.splice(i, 1);

                score++;
                scoreElement.innerText = score;

                break;
            }
        }

    }
}

// i want here to detect the enemy and the player collison
function CollisionEnemyAndPlayer() {
    // loop the enemy
    for (let enemy = 0; enemy < enemies.length; enemy++) {
        // i want to detect here the if the player or plane collites with each other
        if (isColliding(plane, enemies[enemy])) {
            console.log("lose")
            gameRunnig = false
            return
        }
    }
}

function drawBullets() {
    bullets.forEach(bullet => {
        // Bullet glow effect
        ctx.shadowColor = '#FFFF00';
        ctx.shadowBlur = 15;
        ctx.fillStyle = '#FFFF00';
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
        ctx.shadowBlur = 0;
    });
}

function updateEnemy() {
    // i want to update the y axis of the enemy to every second it wil  increase by velocity + y
    for (let i = 0; i < enemies.length; i++) {
        enemies[i].y += enemies[i].velocity
    }
}


function drawEnymies() {
    for (let i = 0; i < enemies.length; i++) {
        let enymiesCtx = enemies[i]
        ctx.fillStyle = "green"
        ctx.fillRect(enymiesCtx.x, enymiesCtx.y, enymiesCtx.width, enymiesCtx.height)
    }
}

function startEnemySpawning() {
    // setinterval       Run this every 2 seconds forever (until stopped).”
    setInterval(() => {
        const positionEnemy = Math.floor(Math.random() * canvas.width);

        const enemy = {
            x: positionEnemy,
            y: 0,
            width: 50,
            height: 50,
            velocity: 2
        };

        enemies.push(enemy);
    }, 1000);
}

function GameLoop() {
    if (gameRunnig === false) {
        lose.style.opacity = 1;
        return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    updatePlane()
    drawPlane();
    drawBullets()
    updateBullets()
    updateEnemy()
    drawEnymies();

    CollisionEnemyAndPlayer()
    requestAnimationFrame(GameLoop)
}
