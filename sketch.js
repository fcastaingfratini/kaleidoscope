//Fran's digital Kaleidoscope

let eightWay = false; // press 'm' to toggle 4-way / 8-way
let light01 = 0; // smoothed "light intensity" 0..1 (user-as-light)

function setup() {
  createCanvas(windowWidth, windowHeight);
  frameRate(11);
  noStroke();
  background(255, 0, 0);
}
function draw() {
  // light fade so trails remain but canvas doesn't fill up
  fill(250, 250, 250, 28);
  rect(0, 0, width, height);

  // determining the center
  const cx = width / 2;
  const cy = height / 2;

  // spread controlled by mouse X
  const maxR = min(width, height) * 0.45;
  const spread = map(mouseX, 0, width, 40, maxR);

  //LIGHT controls
  // Depending on mouse location on Y axis, bottom = dim, top = bright
  const intensity = map(mouseY, height, 0, 0, 1);

  const motifsPerFrame = 5; // 5 shapes drawn at start of frame
  const sizeMax = map(intensity, 0, 1, 12, 36); // max possible size of each shape
  const alphaBase = map(intensity, 0, 1, 120, 210); //transparency of the shapes

  //draw several shapes per frame, repeat 5 times per frame
  for (let i = 0; i < motifsPerFrame; i++) {
    spawn(cx, cy, spread, sizeMax, alphaBase);
  }

  // Display that shows the symmetry mode active
  fill(0, 50);
  textSize(12);
  text(`symmetry: ${eightWay ? "8-way" : "4-way"}`, 12, height - 14);
}

function spawn(cx, cy, spread, sizeMax, alphaBase) {
  // random positions within a square around the center point
  const offSetx = random(-spread, spread); // spread determines how far from the center shapes can appear - small spread = tight & viceversa
  const offSety = random(-spread, spread);

  // random size of each shape and bright colors range
  const sz = random(8, sizeMax);
  const r = random(80, 230);
  const g = random(70, 230);
  const b = random(80, 230);
  fill(r, g, b, alphaBase);

  // This mirrors the same shape across the vertical and horizontal axes "4-way mirror"
  circle(cx + offSetx, cy + offSety, sz);
  circle(cx - offSetx, cy + offSety, sz);
  circle(cx + offSetx, cy - offSety, sz);
  circle(cx - offSetx, cy - offSety, sz);

  // This creates diagonal reflections in addition to the vertical/horizontal ones "8-way" - Cross Shape
  if (eightWay) {
    const sx = offSety;
    const sy = offSetx;
    circle(cx + sx, cy + sy, sz); // diagonal up right
    circle(cx - sx, cy + sy, sz); // diagonal up left
    circle(cx + sx, cy - sy, sz); // diagonal down right
    circle(cx - sx, cy - sy, sz); // diagonal down left
  }
}

function keyPressed() { // key to toggle 4-way or 8-way
  if (key === "m") {
    eightWay = !eightWay;
    console.log("Eight-way mode:", eightWay ? "ON" : "OFF");
  }
  if (key === "c") {  // key to clear the canvas and start over
    background(250);
    console.log("Canvas cleared");
  }
}

function windowResized() { // updates the canvas to exactly match the  window size for possible change of window/device
  resizeCanvas(windowWidth, windowHeight);
  background(250);
}
