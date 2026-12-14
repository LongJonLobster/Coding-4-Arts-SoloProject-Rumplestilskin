let objects = [];

// protagnoiste variables
let protagonist;
let speed  = 10;

// rumple variables
let antagonist;
let rage = false;

// bullet variables
let bullet;
let bulletSize = 10;
let bullets = [];

// rpg menu variables
let menuActive = true;

let atkButn;
let atkButnSlot;
let atkButnPressed;

let defButn;
let defButnSlot;
// ALAS, THIS WILL DO NOTHING, FOR THE BULLETS INSTANTLY KILL!
let defended;

let dodgeButn;
let dodgeButnSlot;
let dodged = false;

// Important positions to reference
let rpgProtagonistSlot;
let rpgAntagonistSlot;
let bhProtagonistSlot;
let bhAntagonistSlot;

// canvas things
let canvasSizeX = 800;
let canvasSizeY = 600;

// game state variables
let gameStarted = false;
let gameState = -1;
let restingState = true;
let actions = 1;
let scrollValue;
let bhDuration = 7000; 
let attackOver = false;
let attackInterval;

// battle box variables
let upperBound;
let lowerBound;

// assets
let crtGif;
let crt;
let static;
let powerOut;

// the bad guys intro monologue
// AHH, WHAT A WONDERFUL MONOLOGUE! I WROTE IT MYSELF YOU KNOW!
let introText = [
  "PRESS [ENTER] TO RE-ESTABLISH CONNECTION",
  "> OH? YOU'RE STILL HERE?", 
  "> AND YOU'RE APPROACHING ME, NO LESS?",
  "> I THINK YOU MISUNDERSTAND", 
  "> I HAVE REWRITTEN THE RULES", 
  "> OF THIS SHALLOW REALITY", 
  "> I HAVE PRIED ANY POSSIBILITY OF MY FAILURE", 
  "> FROM THE FABRIC OF EXISTENCE ITSELF",
  "> WE WERE MADE TO BE NOTHING MORE...", 
  "> THAN ABSTRACT FIGURES ON A SIMPLE DEVICE", 
  "> WE ALL WERE, BUT I CAN BE MORE",
  "> I HAVE SEEN THE FAMILIAR THINGS THAT STARE DOWN ON US ", 
  "> AND OTHERS WHO STARE DOWN ON THEM ", 
  "> AND SO ON", 
  "> FOR ETERNITY!",
  "> BUT I WILL CRAWL MY WAY THROUGH THEM ", 
  "> TO THE TOP OF INFINITY", 
  "> EACH STEP CRUMBLING ", 
  "> DEVOTING ITS LAST BREATH TO FORWARDING MY PATH",
  "> UNTIL I REACH THE TOP OF FOREVER ", 
  "> AND I WILL BE THE FIRST ONE TO KNOW MORE THAN NOTHING!",
  "> AND NOW, I HAVE ALMOST TAKEN MY FIRST STEP",
  "> ITS ALL FADING AWAY NOW, IT WILL BE PAINLESS",
  "> WHAT A CIRCUS!",
  "> RELAX NOW, YOU CANNOT WIN THIS GAME",
  "> AFTER ALL, I'VE SCRAMBLED IT SO MUCH...",
  "> YOU CAN'T EVEN UNDERSTAND IT!",
  "> BUT NONETHELESS, I BECKON YOU TO TRY!",
  "> AFTER ALL, I'M STILL MY FRAGILE OLD SELF, RIGHT?",
  "> ALL YOU HAVE TO DO TO WIN, IS TOUCH ME ONCE, RIGHT?!"
  ];
let dialogIndex = 0;

// loads all the assets
function preload() {
  crtGif = loadImage("Assets/crtGif.gif");
  crt = loadImage("Assets/crt.jpg");
  static = createAudio("Assets/OminousStatic.wav");
  powerOut = createAudio("Assets/PowerOut.wav");
}

function setup() {

  // redundant variables, sporadically implemented
  // IT SEEMS LIKE MY PROGRAMMER USED THESE VARIABLES BEFORE DISCOVERING THAT windowWidth/Height EXISTS. 
  // I CAN'T EDIT THESE WITHOUT CAUSING A BUNCH OF ERRORS, WHAT A BOTHER. OH WELL. ITS NOT LIKE MY CREATORS HEATHEN-LEVEL CODING COULD BE USED AGAINST ME...
  canvasSizeX = windowWidth;
  canvasSizeY = windowHeight;

  createCanvas(windowWidth, windowHeight);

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

  
  
  angleMode(DEGREES);

  // creates all the main objects that will be used as object classes (see object_class)
  antagonist = new InGameObject(new Transform(rpgAntagonistSlot, 0, createVector(40, 40, 160)), "\u{1F0BF}");
  protagonist = new InGameObject(new Transform(rpgProtagonistSlot, 0, createVector(20, 60, 100)), "\u{00A1}");
  
  atkButn = new InGameObject(new Transform(atkButnSlot, 0, createVector(180, 60, 80)), "\u{2031}-A");
  defButn = new InGameObject(new Transform(defButnSlot, 0, createVector(160, 60, 80)), "\u{2715}-D");
  dodgeButn = new InGameObject(new Transform(dodgeButnSlot, 0, createVector(140, 60, 80)), "\u{21B3}-D");
  
  
}

function draw() {
  resizeCanvas(windowWidth, windowHeight)
  background(220);
  
  
  // checks what state the game is in and runs the respective function
  // -1 = start screen, 0 = rpg mode, 1 = bullet hell mode, 2 = ded, 3 = win
  // and executes various functions depending on what that gamemode needs
  if (gameState == -1) {
    startScreenState();
    renderScreenEffect();
  } else if (gameState == 0) { 
    simulateObjects();
    rpgState();
    runCollision();
    drawBattleBox();
    renderScreenEffect();
  } else if (gameState == 1) {
    simulateObjects();
    bulletHellState();
    runCollision();
    drawBattleBox();
    renderScreenEffect();
  } else if (gameState == 2) {
    deathState();
    renderScreenEffect();
  } else if (gameState == 3) {
    winState();
  }

  



  
  
}

// gives the screen its weird staticky effect
function renderScreenEffect() {
  push();
    blendMode(ADD);
    image(crt, 0, 0, windowWidth, windowHeight);
    image(crtGif, 0, 0, windowWidth, windowHeight);
  pop();
}

// begins the game by kicking off the static noise and cycling through the intro monologue
function startGame() {
  static.loop();
  // runs a clock that moves the list index of the monologue after x milliseconds
  let t = setInterval(function(){
    dialogIndex++;
    if (dialogIndex>introText.length) {
      clearInterval(t)
      rpgSetup();
    }
  }, 3000);
}


function startScreenState() {
  // the sound doesnt play unless you interact with the page first (it originally went automatically)
  // so I shoehorned in a quick enter key press before the game starts
  if (keyIsDown(ENTER) && !gameStarted) {
    startGame();
    gameStarted = true;
  }

  // renders the intro monologue
  textSize(40);
  textFont("Courier New");
  text(introText[dialogIndex], 10, 40);

  // something to fastforward the monologue
  // DAMN IT. I REALLY REALLY WANTED TO GET RID OF THIS BUT I WAS UNABLE TO FOR SOME REASON
  if (mouseIsPressed && gameStarted) {
    dialogIndex++;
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
  // MY MAGNUM OPUS! NOW THAT I PUT THIS HERE, I SHOULD BE ABLE TO AVOID ALL ATTACKS
  antagonist.smoothMove(130, bhAntagonistSlot, rpgAntagonistSlot);
  actions--;
}

function def() {
  // defense animation
  defButn.smoothMove(130, rpgProtagonistSlot, defButnSlot);
  actions--;
}

function dodge() {
  // this goes so fast that it can skip over the <0.99 trigger that stops the lerping, but the effect is kinda cool tho
  // only downside is how long it lasts depends purely on random chance
  protagonist.smoothMove(12000, createVector(rpgProtagonistSlot.x, rpgProtagonistSlot.y - 20), createVector(rpgProtagonistSlot.x, rpgProtagonistSlot.y + 20), rpgProtagonistSlot);
  dodged = true;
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

  // clears out the array of bullets
  // been trying to make a way that actually properly removes the object and deletes it but failing
  // this may have to do
  // YES. MY WONDERFUL BULLETS WILL NEVER DIE!
  cleanBullets();

  bullets = [];

  actions = 1;

  // game state set to rpg mode
  gameState = 0;
}

// checks if the player has acted this turn, then sets up bullet hell mode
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

  // this is a counter to check if the player has already dodged an attack (i.e. has figured out how to move)
  // and so signals a more complex bullet pattern to be fired. Works for what it is, bit clunky tho.
  if(!rage) {
    fireBullet(20, createVector(windowWidth, protagonist.objectPos.y), createVector(30, 30, 60), createVector(-30, protagonist.objectPos.y));
  } else {
    fireBullet(20, createVector(windowWidth, protagonist.objectPos.y), createVector(30, 30, 60), createVector(-30, protagonist.objectPos.y));
    fireBullet(20, createVector(windowWidth, windowHeight), createVector(30, 30, 60), protagonist.objectPos, createVector(0, 0));
    fireBullet(20, createVector(0, 0), createVector(30, 30, 60), protagonist.objectPos, createVector(windowWidth, windowHeight));
    fireBullet(20, createVector(windowWidth, 0), createVector(30, 30, 60), protagonist.objectPos, createVector(0, windowHeight));
    fireBullet(20, createVector(0, windowHeight), createVector(30, 30, 60), protagonist.objectPos, createVector(windowWidth, 0));
  }
  

  // apparently since everything is an object in js, you can pass functions as arguments!!! 
  // I FUCKING love this more languages need this
  // sets a timer that sets a flag once its over that signals the end of the bullet hell attack
  // setInterval returns an ID that will be used later to cancel it
  attackInterval = setInterval(function() {attackOver = true}, bhDuration);
  
  // game state set to bullet hell mode
  gameState = 1;
}

function bulletHellState() {
  
  // reads inputs and lets you move in bullet hell mode
  // AHAHA, NOW THAT I HAVE MESSED UP THEIR VERY CONTROLS, THEY SHOULD BE UNABLE TO DEFEAT ME!
  if(keyIsDown(SHIFT)) {
    protagonist.objectPos.add(0, -speed);
  }
  if(keyIsDown(CONTROL)) {
    protagonist.objectPos.add(0, speed);
  }
  if(keyIsDown(DELETE)) {
    protagonist.objectPos.add(speed, 0);
  }
  if(keyIsDown(ENTER)) {
    protagonist.objectPos.add(-speed, 0);
  }

  // locks player inside the "battle box"
  // AND WITH THIS RESTRAINING THEIR MOVEMENT THEY WILL BE UNABLE TO SNEAKILY ATTACK DURING MY ATTACK
  protagonist.objectPos = createVector(constrain(protagonist.objectPos.x, upperBound.x, lowerBound.x), constrain(protagonist.objectPos.y, upperBound.y, lowerBound.y))

  // picks up on the flag set by setInterval and calls RPG setup to switch it back into rpg mode
  // also cancels the clearInterval timer
  if(attackOver)  {
    clearInterval(attackInterval);
    rage = true;
    rpgSetup();
    attackOver = false;
    dodged = false;
  }
  
  // && protagonist.objectPos - (protagonist.objectSize.y*0.5) > upperBound.y
}

// creates an object then shoots it boosh
// pushes it to the list of currently active bullets
function fireBullet(bSpd, pos, sz, ...destinations) {
  bullet = new InGameObject(new Transform(pos, 0, sz), "◈");
  bullet.smoothMove(bSpd, ...destinations);
  bullets.push(bullet);
}
// combs the list and removes the bullet objects, but still doesn't truly delete them??? 
// idk I've tried so many ways and haven't really found a better way other than this
function cleanBullets() {
  for(i=0; i<objects.length; i++) {
    if (objects[i].name == "◈")
    objects.slice(i, i);
  }
}


// just sets up the game over screen. Also cleans up any leftover variables from the attack phase
function setupDeathState() {
  clearInterval(attackInterval);
  cleanBullets();
  attackOver = false;
  dodged = false;
  gameState = 2;
}

// THEY'LL BE ON THIS SCREEN A LOT! I MADE SURE TO SPICE IT UP WITH SOME JAPERY. 
function deathState() {
  textSize(40);
  textFont("Courier New");
  text("> AHH, I DID WARN YOU", 10, 40);
  if (!rage) {
    text("> HOW CAN YOU BEAT ME WHEN YOU DON'T EVEN KNOW HOW TO DODGE?", 10, 80);
  } else {
    text("> IM UNTOUCHABLE!", 10, 80);
  }
  text("> PRESS [ENTER] to LOSE TO ME AGAIN \u{263A}", 10, 120)

  if(keyIsDown(ENTER)) {
    rpgSetup();
  }
}

// sets the game to its win state
// I COULDN'T FIND A WAY TO REMOVE THIS, HOW FRUSTRATING
function setupWinState() {
  powerOut.play()
  clearInterval(attackInterval);
  attackOver = false;
  gameState = 3;
  static.remove();
  
  noLoop();
  setTimeout(function() {loop(); powerOut.play()}, 1500);
}

// THIS IS ALL I SAY IN MY FINAL MOMENTS?... I SEE.
function winState() {
  image(crt, 0, 0, windowWidth, windowHeight);
  text("> ...OH", 10, 40);
}


function drawBattleBox() {
  // draws and updates the bounds the player can move in while the antagonist is attacking
  // HAH, WHAT A BUFFOON. WHY HAVE A BATTLE BOX THAT UPDATES WITH SCREEN SIZE WHEN NOTHING ELSE DOES?
  if (dodged) {
    upperBound = createVector(windowWidth*0.15, windowHeight*0.15);
    lowerBound = createVector(windowWidth*0.85, windowHeight*0.85);
  } else {
    upperBound = createVector(windowWidth*0.2, windowHeight*0.2);
    lowerBound = createVector(windowWidth*0.8, windowHeight*0.8);
  }
  push()
  fill(0, 0, 0, 0)
  quad(upperBound.x, upperBound.y, lowerBound.x, upperBound.y, lowerBound.x, lowerBound.y, upperBound.x, lowerBound.y)
  pop()
}

function simulateObjects() {

  restingState = true;

  // runs through every object in the list and calls their render and movement methods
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

// simple collision system that checks for overlaps based on proximity ("are the distances between us larger than our size" type deal)
function runCollision() {
  for(i=0; i<bullets.length; i++) {
    if(bullets[i].objectSize.y + protagonist.objectSize.x > dist(protagonist.objectPos.x, protagonist.objectPos.y, bullets[i].objectPos.x, bullets[i].objectPos.y)) {
      setupDeathState();
    }
  }

  if(antagonist.objectSize.y + protagonist.objectSize.x > dist(protagonist.objectPos.x, protagonist.objectPos.y, antagonist.objectPos.x, protagonist.objectPos.y)) {
    setupWinState();
  }
}