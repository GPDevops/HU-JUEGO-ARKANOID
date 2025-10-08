var c = document.getElementById("arkanoidCanva");
var ctx = c.getContext("2d");

//dibujar circulo
var radius = 10;
var x = c.width/2;
var y = c.height - radius;
var dx = 2;
var dy = -2;

function drawBall() {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "#0066cc";
    ctx.fill();
    ctx.closePath();
   
}

function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    drawBall();
    if (x + dx > c.width -radius || x + dx < radius) {
        dx = -dx;
    }
    if (y + dy < radius || y + dy > c.height -radius) {
        dy = -dy;
    }

   
    x += dx;
    y += dy;
}

setInterval(draw,10);

//dibujar linea
ctx.moveTo(0, 0);
ctx.lineTo(200, 100);
ctx.stroke();