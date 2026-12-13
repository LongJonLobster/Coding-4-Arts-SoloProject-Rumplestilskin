let objects = [];

// protagnoiste variables
let protagonist;
let speed  = 10;

// rumple variables
let antagonist;

// bullet variables
let bullet;
let bullets = [];

// rpg menu variables
let menuActive = true;

let atkButn;
let atkButnSlot;
let atkButnPressed;

let defButn;
let defButnSlot;
let defButnPressed;

let dodgeButn;
let dodgeButnSlot;
let dodgeButnPressed;

// Important positions to reference
let rpgProtagonistSlot;
let rpgAntagonistSlot;
let bhProtagonistSlot;
let bhAntagonistSlot;

let canvasSizeX = 800;
let canvasSizeY = 600;

// game state variables
let gameState = 0;
let restingState = true;
let actions = 1;
let scrollValue;
let bhDuration = 3000;
let attackOver = false;

// battle box variables
let upperBound;
let lowerBound;


function setup() {

  createCanvas(canvasSizeX, canvasSizeY);

  // need to optimize and cut out redundant variables

  // I believe that createVector doesnt work if you try to do it before the canvas is created so all the vectors need to be set here
  // most of this is positioned relative to the total screen size to prevent it from breaking when the resolution is changed
  rpgProtagonistSlot = createVector(canvasSizeX*0.3, canvasSizeY*0.5);
  rpgAntagonistSlot = createVector(canvasSizeX*0.7, canvasSizeY*0.5);
  bhProtagonistSlot = createVector(canvasSizeX*0.5, canvasSizeY*0.5);
  bhAntagonistSlot = createVector(canvasSizeX*0.9, canvasSizeY*0.1);
  atkButnSlot = createVector(canvasSizeX*0.2, canvasSizeY*0.8);
  defButnSlot = createVector(canvasSizeX*0.5, canvasSizeY*0.8);
  dodgeButnSlot = createVector(canvasSizeX*0.8, canvasSizeY*0.8);
  upperBound = createVector(canvasSizeX*0.3, canvasSizeY*0.3);
  lowerBound = createVector(canvasSizeX*0.7, canvasSizeY*0.7);
  bullets = [
    []
  ]
  
  angleMode(DEGREES);

  antagonist = new InGameObject(new Transform(rpgAntagonistSlot, 0, createVector(80, 80)));

  protagonist = new InGameObject(new Transform(rpgProtagonistSlot, 0, createVector(40, 80)));
  
  atkButn = new InGameObject(new Transform(atkButnSlot, 0, createVector(80, 80)));
  defButn = new InGameObject(new Transform(defButnSlot, 0, createVector(80, 80)));
  dodgeButn = new InGameObject(new Transform(dodgeButnSlot, 0, createVector(80, 80)));

  
}

function draw() {
  background(220);

  simulateObjects();


  // checks what state the game is in and runs the respective function
  // 0 = rpg mode, 1 = bullet hell mode
  if (gameState == 0) { 
    rpgState();
  } else if (gameState == 1) {
    bulletHellState();
  }

}

function mouseReleased() {
  // a bunch of checks to see if the mouse is within the bounds of the RPG buttons, could be converted into one single thing on the object class script
  if(mouseX > atkButn.objectPos.x - atkButn.objectSize.x*0.5 && mouseX < atkButn.objectPos.x + atkButn.objectSize.x*0.5 && mouseY > atkButn.objectPos.y - atkButn.objectSize.y*0.5 && mouseY < atkButn.objectPos.y + atkButn.objectSize.y*0.5) { 
    atk();
  }
  if(mouseX > defButn.objectPos.x - defButn.objectSize.x*0.5 && mouseX < defButn.objectPos.x + defButn.objectSize.x*0.5 && mouseY > defButn.objectPos.y - defButn.objectSize.y*0.5 && mouseY < defButn.objectPos.y + defButn.objectSize.y*0.5) { 
    def();
  }
  if(mouseX > dodgeButn.objectPos.x - dodgeButn.objectSize.x*0.5 && mouseX < dodgeButn.objectPos.x + dodgeButn.objectSize.x*0.5 && mouseY > dodgeButn.objectPos.y - dodgeButn.objectSize.y*0.5 && mouseY < dodgeButn.objectPos.y + dodgeButn.objectSize.y*0.5) { 
    dodge();
  }
}

function atk() {
  // attack animation
  protagonist.smoothMove(130, rpgAntagonistSlot, rpgProtagonistSlot);
  actions--;
}

function def() {
  // defense animation
  defButn.smoothMove(130, rpgProtagonistSlot, defButnSlot);
  actions--;
}

function dodge() {
  // this goes so fast that it can skip over the <0.99 trigger that stops the lerping, but the effect is kinda cool tho
  protagonist.smoothMove(12000, createVector(rpgProtagonistSlot.x, rpgProtagonistSlot.y - 20), createVector(rpgProtagonistSlot.x, rpgProtagonistSlot.y + 20), rpgProtagonistSlot);
  actions--;
}

function rpgSetup() {
 // move the protag and antag into place
  protagonist.smoothMove(130, rpgProtagonistSlot);
  antagonist.smoothMove(130, rpgAntagonistSlot);

  // move the buttons into place
  atkButn.smoothMove(130, atkButnSlot);
  defButn.smoothMove(130, defButnSlot);
  dodgeButn.smoothMove(130, dodgeButnSlot);


  actions = 1;

  // game state set to rpg mode
  gameState = 0;
}

function rpgState() {
  if(restingState == true && actions <= 0) {  
    bulletHellSetup();
  }
}

function bulletHellSetup() {
  // move the protag and antag into place
  protagonist.smoothMove(130, bhProtagonistSlot);
  antagonist.smoothMove(130, bhAntagonistSlot);
  // move the buttons offscreen
  atkButn.smoothMove(130, createVector(atkButnSlot.x, canvasSizeY + atkButn.objectSize.y));
  defButn.smoothMove(130, createVector(defButnSlot.x, canvasSizeY + defButn.objectSize.y));
  dodgeButn.smoothMove(130, createVector(dodgeButnSlot.x, canvasSizeY + dodgeButn.objectSize.y));

  scrollValue = createVector(0, 0);
  attackOver = false;
  // game state set to bullet hell mode
  gameState = 1;
}

function bulletHellState() {
  if(keyIsDown(UP_ARROW)) {
    protagonist.objectPos.add(0, -speed);
  }
  if(keyIsDown(DOWN_ARROW)) {
    protagonist.objectPos.add(0, speed);
  }
  if(keyIsDown(RIGHT_ARROW)) {
    protagonist.objectPos.add(speed, 0);
  }
  if(keyIsDown(LEFT_ARROW)) {
    protagonist.objectPos.add(-speed, 0);
  }
  

  setTimeout(function() {attackOver = true}, 3000);

  if(attackOver)  {
    rpgSetup();
  }
  
  // && protagonist.objectPos - (protagonist.objectSize.y*0.5) > upperBound.y
}

function spawnBulletPattern() {
 
}

function simulateObjects() {

  restingState = true;

  for(i=0; i<objects.length; i++) {
    objects[i].render();
    objects[i].handleMovement();

    // checks if all objects are not moving
    // useful for checking if the game state is ready to be changed
    if(objects[i].still == false) {
      restingState = false;
    }
  }
}

// glitch ideas: by dragging your mouse during the transition between modes you can attack while rumple is going back
// to the regular position to hit him

// you can click multiple menu buttons at once if you're fast enough