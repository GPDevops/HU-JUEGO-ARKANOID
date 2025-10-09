var c = document.getElementById("arkanoidCanva");
var ctx = c.getContext("2d");

//dibujar circulo
var radius = 10;
var x = c.width / 2;
var y = c.height - radius;
var dx = 2;
var dy = -2;

var paddlex = c.width / 2;
var paddley = c.height - 10;
var paddleW = 60;
var paddleH = 12;

var rightMove = false;
var leftMove = false;

var brickRows = 3;
var brickColumns = 5;
var brickWidth = 60;
var brickHeight = 20;
var brickPadding = 12;
var brickOfSetTop = 30;
var brickOfSetLeft = 100;

var score = 0;
var lives = 3;

var bricks = [];

for (let i = 0; i < brickColumns; i++) {
    bricks[i] = [];
    for (let j = 0; j < brickRows; j++) {
        bricks[i][j] = { x: 0, y: 0, drawBrik: true };
    }
}


document.addEventListener("keydown", keyDownHandler, false);
document.addEventListener("keyup", keyUpHandler, false);
document.addEventListener("mousemove", mouseMoveHandler, false);

function keyDownHandler(e) {
    if (e.keyCode == 37) {
        leftMove = true;
    } else {
        if (e.keyCode == 39) {
            rightMove = true;
        }
    }
}

function keyUpHandler(e) {
    if (e.keyCode == 37) {
        leftMove = false;
    } else {
        if (e.keyCode == 39) {
            rightMove = false;
        }
    }
}

function mouseMoveHandler(e) {
    var mouseRelativeX = e.clientX - c.offsetLeft;
    if (mouseRelativeX > 0 && mouseRelativeX < c.width) {
       paddlex = mouseRelativeX - paddleW / 2; 
    }
}

function drawBall() {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "#0066cc";
    ctx.fill();
    ctx.closePath();

}

function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddlex, paddley, paddleW, paddleH);
    ctx.fillStyle = "#ff3300";
    ctx.fill();
    ctx.closePath();
}

function drawBricks() {
    for (let i = 0; i < brickColumns; i++) {
        for (let j = 0; j < brickRows; j++) {
            if (bricks[i][j].drawBrik) {
                var bx = (i * (brickWidth + brickPadding)) + brickOfSetLeft;
                var by = (j * (brickHeight + brickPadding)) + brickOfSetTop;
                bricks[i][j].x = bx;
                bricks[i][j].y = by;
                ctx.rect(bx, by, brickWidth, brickHeight);
                ctx.fillStyle = "#716967ff";
                ctx.fill();
                ctx.closePath();
            }
        }
    }
}


function detectHits() {
    for (let i = 0; i < brickColumns; i++) {
        for (let j = 0; j < brickRows; j++) {
            var ladrillo = bricks[i][j];
            if (bricks[i][j].drawBrik) {

                if (x > ladrillo.x && x < ladrillo.x + brickWidth && y > ladrillo.y && y < ladrillo.y + brickHeight) {
                    d = -dy;
                    ladrillo.drawBrik = false;
                    score++;
                    if (score == brickColumns * brickRows) {
                        alert("CONGRATULATIONS YOU ARE THE BEST");
                    }
                }
            }
        }
    }
}

function drawScore() {
    ctx.font = "18px Arial";
    ctx.fillStyle = "green";
    ctx.fillText("Score: " + score, 10, 20);
    
}

function drawLives() {
    ctx.font = "18px Arial";
    ctx.fillStyle = "green";
    ctx.fillText("Lives: " + lives, c.width - 80, 20);
}



function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    drawPaddle();
    drawBall();
    drawBricks();
    detectHits();
    drawScore();
    drawLives();
    if (x + dx > c.width - radius || x + dx < radius) {
        dx = -dx;
    }
    if (y + dy < radius) {
        dy = -dy;
    } else {
        if (y + dy > c.height - radius) {
            if (x > paddlex && x < paddlex + paddleW) {
                dy = -dy;
            } else {
                lives --;
                if (lives < 1) {
                    gameover();
                    return;
                }else {
                    x = c.width/2;
                    y = c.height - radius;
                    dx = 2;
                    dy = -2;
                    paddlex = c.width/2
                }
            }
        }
    }
    if (leftMove && paddlex > 0) {
        paddlex -= 5;
    }
    if (rightMove && paddlex < c.width - paddleW) {
        paddlex += 5;
    }
    x += dx;
    y += dy;
    requestAnimationFrame(draw);    //se auto llama el juego y deja la velocidad al calculo del navegador
}

function gameover() {
    document.getElementById("arkanoidCanvaGameOver").style.display = "block";
    ctx.font = "40px Arial";
    ctx.fillStyle = "red";
    ctx.fillText("!!GAME OVER!!", c.width/4, c.height/2);
}

draw();                     //se auto llama el juego y deja la velocidad al calculo del navegador

//setInterval(draw, 10);   //forma manual de activar la velocidad del juego

//dibujar linea
//ctx.moveTo(0, 0);
//ctx.lineTo(200, 100);
//ctx.stroke();