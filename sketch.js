// Posisi & parameter transformasi pesawat
let posX;
let posY;
let angleDeg = 0;        // Rotasi (tombol R)
let scaleFactor = 1.0;   // Skala (tombol + dan -)
let flipX = 1;           // Refleksi horizontal: 1 normal, -1 terbalik (tombol X)
let shearAngleDeg = 0;   // Kemiringan / shearX (tombol H)

const moveSpeed = 5;
const stepAngle = 10;
const stepScale = 0.1;
const stepShear = 5;

function setup() {
  createCanvas(900, 540);
  angleMode(DEGREES);
  posX = width / 2;
  posY = height / 2;
}

function draw() {
  background(224, 242, 254); // Langit cerah
  drawGrid();

  // Gerakan halus untuk W, A, S, D
  if (keyIsDown(87)) posY -= moveSpeed; // W -> atas
  if (keyIsDown(83)) posY += moveSpeed; // S -> bawah
  if (keyIsDown(65)) posX -= moveSpeed; // A -> kiri
  if (keyIsDown(68)) posX += moveSpeed; // D -> kanan

  // Batasi agar tetap berada di area kanvas
  posX = constrain(posX, 60, width - 60);
  posY = constrain(posY, 60, height - 60);

  // Terapkan transformasi geometri secara terisolasi pada objek pesawat
  push();
  translate(posX, posY);          // 1. Translasi (W, A, S, D)
  rotate(angleDeg);               // 2. Rotasi (R)
  scale(scaleFactor * flipX, scaleFactor); // 3. Skala (+ / -) & 4. Refleksi Horizontal (X)
  shearX(shearAngleDeg);          // 5. Kemiringan / Shearing (H)
  drawAirplane();
  pop();

  drawHUD();
}

function keyPressed() {
  // 2. Rotasi objek dengan tombol R
  if (key === 'r' || key === 'R') {
    angleDeg = (angleDeg + stepAngle) % 360;
  }

  // 3. Memperbesar dan memperkecil objek dengan tombol + dan -
  if (key === '+' || key === '=') {
    scaleFactor = min(2.5, +(scaleFactor + stepScale).toFixed(2));
  }
  if (key === '-' || key === '_') {
    scaleFactor = max(0.3, +(scaleFactor - stepScale).toFixed(2));
  }

  // 4. Mencerminkan objek secara horizontal dengan tombol X
  if (key === 'x' || key === 'X') {
    flipX *= -1;
  }

  // 5. Efek kemiringan objek dengan tombol H
  if (key === 'h' || key === 'H') {
    shearAngleDeg += stepShear;
    if (shearAngleDeg > 25) {
      shearAngleDeg = -25;
    }
  }

  // Reset cepat ke posisi dan kondisi awal dengan tombol 0 atau spasi
  if (key === '0' || key === ' ') {
    posX = width / 2;
    posY = height / 2;
    angleDeg = 0;
    scaleFactor = 1.0;
    flipX = 1;
    shearAngleDeg = 0;
  }
}

/**
 * Menggambar objek pesawat 2D sederhana menggunakan kombinasi
 * persegi panjang (rect) dan segitiga (triangle) dengan titik pusat di (0, 0).
 */
function drawAirplane() {
  stroke(15, 23, 42);
  strokeWeight(2);

  // Sirip ekor bawah / belakang (segitiga)
  fill(239, 68, 68);
  triangle(-95, 0, -55, 0, -85, -36);

  // Badan pesawat utama (persegi panjang)
  fill(248, 250, 252);
  rectMode(CENTER);
  rect(0, 0, 150, 34, 6);

  // Hidung / moncong pesawat menghadap kanan (segitiga)
  fill(239, 68, 68);
  triangle(75, -17, 115, 0, 75, 17);

  // Sayap utama atas (segitiga)
  fill(2, 132, 199);
  triangle(-30, -17, 25, -17, -45, -72);

  // Sayap utama bawah (segitiga)
  fill(3, 105, 161);
  triangle(-30, 17, 25, 17, -45, 72);

  // Jendela kokpit kecil (persegi panjang)
  fill(14, 165, 233);
  rect(38, -2, 22, 10, 3);
}

function drawGrid() {
  stroke(186, 230, 253);
  strokeWeight(1);
  for (let x = 0; x <= width; x += 45) {
    line(x, 0, x, height);
  }
  for (let y = 0; y <= height; y += 45) {
    line(0, y, width, y);
  }
}

function drawHUD() {
  push();
  fill(15, 23, 42, 220);
  noStroke();
  rectMode(CORNER);
  rect(14, 14, 330, 162, 8);

  fill(248, 250, 252);
  textSize(13);
  textAlign(LEFT, TOP);
  text('Kontrol: [W/A/S/D] Gerak | [R] Putar | [+ / -] Skala', 24, 24);
  text('          [X] Cermin X | [H] Miring | [0/Spasi] Reset', 24, 44);

  textSize(12);
  fill(125, 211, 252);
  text(`Posisi (Translasi) : (${round(posX)}, ${round(posY)})`, 24, 72);
  text(`Sudut Rotasi (R)   : ${angleDeg}°`, 24, 92);
  text(`Skala (+ / -)      : ${scaleFactor.toFixed(1)}x`, 24, 112);
  text(`Refleksi X (X)     : ${flipX === -1 ? 'Tercermin (Aktif)' : 'Normal'}`, 24, 132);
  text(`Kemiringan (H)     : ${shearAngleDeg}°`, 24, 152);
  pop();
}