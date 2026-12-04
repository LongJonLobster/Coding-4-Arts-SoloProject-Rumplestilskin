let objects = [];

// protagnoiste variables
let protagonist;
let protagonistPos;
let protagonistRot;
let protagonistSize;
let protagonistCol;

// rumple variables
let antagonist;
let antagonistPos;
let antagonistRot;
let antagonistSize;
let antagonistCol;

// bullet variables
let bullet;
let bulletPos;
let bulletRot;
let bulletSize;
let bulletCol;

// rpg menu variables
let menuActive = true;

let atkButn;
let atkButnPos;
let atkButnSize
let atkButnRot;
let atkButnPressed;

let defButn;
let defButnPos;
let defButnRot;
let defButnSize;
let defButnPressed;

let dodgeButn;
let dodgeButnPos;
let dodgeButnRot;
let dodgeButnSize;
let dodgeButnPressed;

// Important positions to reference
let rpgProtagonistSlot;
let rpgAntagonistSlot;
let bhProtagonistSlot;
let bhAntagnoistSlot;

let canvasSizeX = 800;
let canvasSizeY = 600;


function setup() {

  createCanvas(canvasSizeX, canvasSizeY);

  rpgProtagonistSlot = createVector(canvasSizeX*0.3, canvasSizeY*0.5);
  rpgAntagonistSlot = createVector(canvasSizeX*0.7, canvasSizeY*0.5);
  
  protagonistPos = rpgProtagonistSlot;
  protagonistRot = 0;
  protagonistSize = createVector(40, 80)
  protagonist = new InGameObject(new Transform(protagonistPos, protagonistRot, protagonistSize));
  
  

  antagonistPos = rpgAntagonistSlot;
  antagonistRot = 0;
  antagonistSize = createVector(80, 80);
  antagonist = new InGameObject(new Transform(antagonistPos, antagonistRot, antagonistSize));

  atkButn = new InGameObject(new Transform(createVector(200, 500), 0, createVector(80, 80)))
    

  angleMode(DEGREES);

  // protagonist.smoothMove(antagonistPos, 5);
}

function draw() {
  background(220);

  // let t = millis() * 1;
  
  // let v = 0.5 + 0.5 * sin(t);

  // protagonist.objectPos = p5.Vector.lerp(rpgProtagonistSlot, rpgAntagonistSlot, v);

  

  renderObjects();
}

function mousePressed() {
  protagonist.smoothMove(antagonistPos, 130);
}

function atk() {
  
}

function def() {

}

function dodge() {

}

function renderObjects() {
  for(i=0; i<objects.length; i++) {
    objects[i].render();
  }
}



// glitch ideas: by dragging your mouse during the transition between modes you can attack while rumple is going back
// to the regular position to hit him

// you can click multiple menu buttons at once if you're fast enough