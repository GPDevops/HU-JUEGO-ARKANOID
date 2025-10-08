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
var brickOfSetLeft = 120;

var bricks = [];

for (let i = 0; i < brickColumns; i++) {
    bricks[i] = [];
    for (let j = 0; j < brickRows; j++) {
        bricks[i][j] = { x:0, y:0, drawBrik: true };
    }
}


document.addEventListener("keydown", keyDownHandler, false);
document.addEventListener("keyup", keyUpHandler, false);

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
                var bx = (i*(brickWidth+brickPadding))+brickOfSetLeft;
                var by = (j*(brickHeight+brickPadding))+brickOfSetTop;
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
            if(x > ladrillo.x && x < ladrillo.x + brickWidth && y > ladrillo.y && y < ladrillo.y + brickHeight) {
                d = -dy;
                ladrillo.drawBrik = false;
            }
        }
    }
}

function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    drawPaddle();
    drawBall();
    drawBricks();
    detectHits();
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
                alert("GAME OVER")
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
}

setInterval(draw, 10);

//dibujar linea
//ctx.moveTo(0, 0);
//ctx.lineTo(200, 100);
//ctx.stroke();