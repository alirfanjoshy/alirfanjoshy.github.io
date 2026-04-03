// Get the canvas and context
const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

// Draw sky background
ctx.fillStyle = "skyblue";
ctx.fillRect(0, 0, canvas.width, canvas.height);

// Draw sun
ctx.beginPath();
ctx.arc(760, 80, 50, 0, Math.PI * 2);
ctx.fillStyle = "yellow";
ctx.fill();
ctx.stroke();

// Draw ground
ctx.fillStyle = "green";
ctx.fillRect(0, 350, canvas.width, 150);

// Draw caption text on canvas
ctx.font = "28px Arial";
ctx.fillStyle = "black";
ctx.fillText("Welcome to My Cartoon House!", 240, 40);

// Draw house body
ctx.fillStyle = "burlywood";
ctx.fillRect(320, 180, 250, 180);
ctx.strokeRect(320, 180, 250, 180);

// Draw roof using moveTo and lineTo
ctx.beginPath();
ctx.moveTo(300, 180);
ctx.lineTo(445, 80);
ctx.lineTo(590, 180);
ctx.closePath();
ctx.fillStyle = "brown";
ctx.fill();
ctx.stroke();

// Draw left window
ctx.fillStyle = "lightblue";
ctx.fillRect(350, 220, 50, 50);
ctx.strokeRect(350, 220, 50, 50);

// Draw right window
ctx.fillRect(490, 220, 50, 50);
ctx.strokeRect(490, 220, 50, 50);

// Draw door
ctx.fillStyle = "saddlebrown";
ctx.fillRect(420, 270, 60, 90);
ctx.strokeRect(420, 270, 60, 90);

// Draw doorknob
ctx.beginPath();
ctx.arc(468, 318, 4, 0, Math.PI * 2);
ctx.fillStyle = "gold";
ctx.fill();
ctx.stroke();

// Draw fence using for loop and translate
ctx.save();
ctx.translate(60, 300);

for (let i = 0; i < 12; i++) {
    ctx.fillStyle = "tan";
    ctx.fillRect(0, 0, 20, 60);
    ctx.strokeRect(0, 0, 20, 60);
    ctx.translate(30, 0);
}

ctx.restore();