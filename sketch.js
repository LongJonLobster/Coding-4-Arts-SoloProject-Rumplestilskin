let objects = {};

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


// Important positions to reference
let rpgProtagonistSlot;
let rpgAntagonistSlot;
let bhProtagonistSlot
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
  protagonist = new InGameObject(protagonistPos, protagonistRot, protagonistSize);
  
  

  antagonistPos = rpgAntagonistSlot;
  antagonistRot = 0;
  antagonistSize = createVector(80, 80);
  antagonist = new InGameObject(antagonistPos, antagonistRot, antagonistSize);
    

  angleMode(DEGREES);
}

function draw() {
  background(220);

  // push();
  //   translate(protagonistPos.x, protagonistPos.y);
  //   rotate(protagonistRot);
  //   rect(0-protagonistSize.x*0.5, 0-protagonistSize.y*0.5, protagonistSize.x, protagonistSize.y);
  // pop()

  // push()
  //   translate(antagonistPos.x, antagonistPos.y);
  //   rotate(antagonistRot);
  //   rect(0-antagonistSize.x*0.5, 0-antagonistSize.y*0.5, antagonistSize.x, antagonistSize.y);
  // pop()

  
  renderObjects();
}

function renderObjects() {
  protagonist.maintain();
  antagonist.maintain();
}

