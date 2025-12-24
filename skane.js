let a = document.getElementById("gameCanvas");
let ctx = a.getContext("2d");

let snake = [
  { x: 150, y: 150 },
  { x: 140, y: 150 },
  { x: 130, y: 150 },
  { x: 120, y: 150 },
  { x: 110, y: 150 },
];

function drawSnakePart(snakePart) {
  ctx.fillStyle = "lightgreen";
  ctx.strokeStyle = "darkgreen";

  ctx.fillRect(snakePart.x, snakePart.y, 10, 10);
  ctx.strokeRect(snakePart.x, snakePart.y, 10, 10);
}

function drawSnake() {
  snake.forEach(drawSnakePart);
}
function advanceSnake(){
    let dx=10 
    let dy=-10  
    const head = {x: snake[0].x + dx, y: snake[0].y +dy }
    snake.unshift(head);
}

// call the function
drawSnake()
advanceSnak()
drawSnake()
