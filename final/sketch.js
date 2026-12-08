let bg;
let book;
let typeAudio;
let enterAudio;
let soundTimer = 0;

let url =
  "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Schoolbell&display=swap";
let angle = 0;
let texts = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);

  bg = await loadImage("bg.jpg");
  book = await loadImage("book.png");

  let font = await loadFont(url);
  textFont(font);

  typeAudio = new Audio("type.mp3");
  enterAudio = new Audio("enter.mp3");

  texts.push(
    new Text(
      random(width * 0.3, width * 0.7),
      random(height * 0.25, height * 0.8)
    )
  );
}

function draw() {
  background(220);

  // 1. 나무 책상 배경 그리기
  image(bg, 0, 0, width, height);

  // 2. 책 아래 그림자 그리기
  push();
  noStroke();
  fill(20, 10, 5, 45);
  rect(width * 0.14, height * 0.08, width * 0.74, height * 0.86, 20);
  rect(width * 0.145, height * 0.085, width * 0.73, height * 0.85, 20);
  pop();

  // 3. 그림자 위에 책 이미지 그리기
  image(book, 0, 0, width, height);

  // 4. 고정 안내 문구
  push();
  textWeight(400);
  textSize(16);
  textAlign(LEFT, TOP);
  fill(110, 90, 75, 180);
  text("Write your secret and press Enter...", width * 0.22, height * 0.14);
  pop();

  if (soundTimer > 0) {
    soundTimer--;
    if (soundTimer === 0 && typeAudio) {
      typeAudio.pause();
    }
  }

  let w = map(sin(angle), -1, 1, 100, 900);
  textWeight(w);
  textSize(20);

  for (let i = 0; i < texts.length; i++) {
    texts[i].display();
  }

  angle += 0.1;
}

function keyPressed() {
  let current = texts[texts.length - 1];

  if (key === "Backspace") {
    if (current.letters.length > 0) {
      current.letters.pop();
      playTypeSound();
    }
  } else if (key === "Enter") {
    if (current.letters.length > 0) {
      current.done = true;
      playEnterSound();
      texts.push(
        new Text(
          random(width * 0.3, width * 0.7),
          random(height * 0.25, height * 0.8)
        )
      );
    }
  } else if (key.length === 1) {
    current.letters.push({ txt: key, opacity: 255, fading: false });
    playTypeSound();
  }

  if (key === " ") {
    return false;
  }
}

function playTypeSound() {
  if (typeAudio) {
    typeAudio.currentTime = 0;
    typeAudio.volume = 0.6;
    typeAudio.play();
    soundTimer = 10;
  }
}

function playEnterSound() {
  if (enterAudio) {
    enterAudio.currentTime = 0;
    enterAudio.volume = 0.8;
    enterAudio.play();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

class Text {
  constructor(x, y) {
    this.letters = [];
    this.pos = createVector(x, y);
    this.done = false;
  }

  display() {
    let total = 0;
    for (let i = 0; i < this.letters.length; i++) {
      if (this.letters[i].txt === " ") {
        total += textWidth("a");
      } else {
        total += textWidth(this.letters[i].txt);
      }
    }

    let x = this.pos.x - total / 2;
    textAlign(LEFT, CENTER);

    for (let i = 0; i < this.letters.length; i++) {
      let l = this.letters[i];

      if (this.done && !l.fading && random(1) < 0.003) {
        l.fading = true;
      }
      if (l.fading) {
        l.opacity -= 3;
      }

      if (l.opacity > 0) {
        fill(60, 45, 35, l.opacity);
        text(l.txt, x, this.pos.y);
      }

      if (l.txt === " ") {
        x += textWidth("a");
      } else {
        x += textWidth(l.txt);
      }
    }
  }
}