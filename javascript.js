// Loading the necessary elements
const canvas = document.getElementById('sketch');
const ctx = canvas.getContext('2d');
const clearCanvas = document.getElementById('shake');
const moveDistance = 3; // setting the amount of pixels the 'cursor' will move
const width = canvas.width;
const height = canvas.height;

ctx.lineCap = 'square'; // the line will have squared tips
ctx.lineJoin = 'square';
ctx.lineWidth = 3; // setting the width of the line (same as moveDistance)
ctx.strokeStyle = '#000000'; // color of the line

ctx.beginPath(); // randomizing the starting point
let x = Math.floor(Math.random() * width);
let y = Math.floor(Math.random() * height);
ctx.moveTo(x, y);
ctx.lineTo(x, y);

// Drawing function
function draw({key}) {
    ctx.beginPath();
    ctx.moveTo(x, y); // the pointer moves to the starting point
    switch (key) {
        case 'ArrowUp':
            y -= moveDistance;
            break;
        case 'ArrowDown':
            y += moveDistance;
            break;
        case 'ArrowLeft':
            x -= moveDistance;
            break;
        case 'ArrowRight':
            x += moveDistance;
            break;
        default:
            break;
    }
    ctx.lineTo(x, y);
    ctx.stroke(); // draws a line
}

// Prevents the line to be drawn outside the canvas
function handleKeyPress(event) {
    if (event.key.includes('Arrow')) {
      event.preventDefault();
      draw({ key: event.key });
    }
  }

// Shaking the pad. The pointer will remain at the same
// place where it was before clicking the button
function shakeCanvas() {
    ctx.clearRect(0, 0, width, height);
}

// EventListeners that check whether an arrow or the button was clicked
window.addEventListener('keydown', handleKeyPress);
clearCanvas.addEventListener('click', shakeCanvas);