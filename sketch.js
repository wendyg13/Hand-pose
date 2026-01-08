let osc;
let isOn = false;

let handPose;
let video;
let hands = [];

let pinch = 0;

function preload() {
  handPose = ml5.handPose();
}

function setup() {
  createCanvas(640, 480);

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  handPose.detectStart(video, gotHands);

  osc = new p5.Oscillator(150);
}

function draw() {
  // Mostrar cámara como fondo
  image(video, 0, 0, width, height);

  if (hands.length > 0) {

    if (!isOn) {
      osc.start();
      isOn = true;
    }

    let finger = hands[0].index_finger_tip;
    let thumb = hands[0].thumb_tip;

    let centerX = (finger.x + thumb.x) / 2;
    let centerY = (finger.y + thumb.y) / 2;
    let pinch = dist(finger.x, finger.y, thumb.x, thumb.y);

    drawStars(centerX, centerY, pinch);

    let frecuencia = map(pinch, 0, 30, 600, 200);
    osc.freq(frecuencia);

  } else {
    if (isOn) {
      osc.stop();
      isOn = false;
    }
  }
}

function gotHands(results) {
  hands = results;
}

function drawStar(x, y, radius1, radius2, npoints) {
  let angle = TWO_PI / npoints;
  let halfAngle = angle / 2.0;

  beginShape();
  for (let a = 0; a < TWO_PI; a += angle) {
    let sx = x + cos(a) * radius1;
    let sy = y + sin(a) * radius1;
    vertex(sx, sy);
    sx = x + cos(a + halfAngle) * radius2;
    sy = y + sin(a + halfAngle) * radius2;
    vertex(sx, sy);
  }
  endShape(CLOSE);
}

function drawStars(x, y, pinchSize) {
  let size = map(pinchSize, 0, 60, 3, 20);

  fill(255, 230, 120, 180);
  stroke(255);
  strokeWeight(1);

  for (let i = 0; i < 6; i++) {
    let angle = random(TWO_PI);
    let distA = random(0, size * 2);
    let offsetX = x + cos(angle) * distA;
    let offsetY = y + sin(angle) * distA;

    drawStar(offsetX, offsetY, size, size / 2, 5);
  }
}