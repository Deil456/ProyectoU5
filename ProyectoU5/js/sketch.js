
let trail = [];
let t = 0;
let dir = 1;

function setup() {
  createCanvas(1200, 700, WEBGL);
}

function draw() {

  background(55, 95, 115, 80);

  orbitControl();

  ambientLight(90);

  directionalLight(255, 255, 255, 1, 1, -1);

  pointLight(0, 255, 220, -300, -200, 300);

  pointLight(255, 120, 0, 300, 200, 300);

  t += 0.01 * dir;

  if (t >= 1 || t <= 0) {
    dir *= -1;
  }

  let easing = t * t * (3 - 2 * t);

  let x = lerp(-450, -150, easing);

  let s = lerp(80, 160, t);

  trail.push(x);

  if (trail.length > 35) {
    trail.shift();
  }

  for (let i = 0; i < trail.length; i++) {

    let alpha = map(i, 0, trail.length, 10, 180);

    push();

    translate(trail[i], -100, 0);

    ambientMaterial(0, 255, 200, alpha);

    sphere(18);

    pop();
  }

  push();

  translate(x, -100, 0);

  rotateY(frameCount * 0.02);

  rotateX(frameCount * 0.01);

  specularMaterial(
    lerp(255, 120, t),
    80,
    lerp(255, 50, t)
  );

  shininess(120);

  sphere(s);

  pop();

  push();

  translate(320, -220, 0);

  rotateX(frameCount * 0.01);

  rotateY(frameCount * 0.02);

  emissiveMaterial(255, 120, 0);

  box(120);

  pop();

  push();

  translate(350, 220, -100);

  rotateZ(frameCount * 0.03);

  rotateX(frameCount * 0.02);

  ambientMaterial(
    100 + sin(frameCount * 0.02) * 155,
    100 + cos(frameCount * 0.03) * 155,
    255
  );

  torus(70, 20);

  pop();

  push();

  translate(0, 120, -250);

  rotate(frameCount * 0.01);

  fill(
    lerp(255, 0, t),
    lerp(50, 255, t),
    lerp(255, 100, t)
  );

  stroke(255);

  strokeWeight(3);

  beginShape();

  for (let a = 0; a < TWO_PI; a += PI / 36) {

    let cx = cos(a) * 110;
    let cy = sin(a) * 110;

    let starRadius;

    if (floor(a / (PI / 5)) % 2 == 0) {
      starRadius = 150;
    } else {
      starRadius = 60;
    }

    let sx = cos(a) * starRadius;
    let sy = sin(a) * starRadius;

    let mx = lerp(cx, sx, t);
    let my = lerp(cy, sy, t);

    vertex(mx, my);
  }

  endShape(CLOSE);

  pop();

   push();

  let mx = map(mouseX, 0, width, -250, 250);

  let my = map(mouseY, 0, height, -200, 200);

  translate(mx, my, 280);

  rotateY(frameCount * 0.03);

  rotateX(frameCount * 0.02);

  normalMaterial();

  cone(60, 120);

  pop();

  push();

  rotateX(HALF_PI);

  translate(0, 0, 300);

}