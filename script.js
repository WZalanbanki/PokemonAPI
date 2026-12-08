var canvas = document.querySelector(".MyCanvas");
var ctx = canvas.getContext("2d");

function draw() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(canvas.width, canvas.height);   
    ctx.lineWidth = 3;
    ctx.stroke();
}

requestAnimationFrame(draw())