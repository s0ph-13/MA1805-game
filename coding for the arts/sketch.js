let c1; // green
let c3; // red
let img; //prisoner (player's character)
let levelImg; //escape car
let y = 200;
let x = 110;
let level = 1; // indicates what stage the player is on
let gameOverSound;
let winSound;
let triAngle = 0; // how much the triangle rotates
let triSpeed = 0.02; // the speed of the rotating triangle/ obstacle

function preload() {
  img = loadImage('prisoner1.png'); //player's character
  gameOverSound = loadSound('gameOver.ogg');
  levelImg = loadImage('car.png');
  winSound = loadSound('yay.wav');
}

function setup() {
  createCanvas(400, 400);
  c1 = color(120,134,107); // green
  c2 = color(211,211,211); // grey
  c3 = color(178,34,34); // red
}

function draw() {
  let playerCenterX = x + 20; // the x co-ordinate of the player 
let playerCenterY = y + 35; // the y co-ordinate of the player
  //level 1
  if (level == 1){

  background(131,105,83); //brown
  noStroke();
  fill(c2);
  rect(0, 320, 400, 80); // prison wall

  // hedges
  noStroke();
  fill(c1);
rect(0, 0, 70, 320); 
  rect(330, 0, 70, 320);
  }

//level 2
else if(level == 2){
  background(131,105,83); //brown
  noStroke();
  // hedges
  fill(c1);
  rect(0, 310, 70, 100);
  rect(0, 0, 400, 80);
    rect(330, 0, 70, 400);
}

// level 3
else if(level == 3){
  background(131, 105, 83); //brown
  //hedges
  noStroke();
  fill(c1);
  rect(0, 0, 400, 80);
  fill(c1);
  rect(0, 310, 400, 100);
  // obstacles
  fill(c3);
  circle(200, 280, 45, 45);
  circle(100, 120, 45, 45);
  circle(300, 140, 45, 45);

  if(dist(playerCenterX, playerCenterY, 200, 280) <43){
    gameOverSound.play();
    level = 1;
    x = 110;
    y = 200;
  } if(dist(playerCenterX, playerCenterY, 100, 120) < 43){
    gameOverSound.play();
    level = 1;
    x = 110;
    y = 200;
  } if(dist(playerCenterX, playerCenterY, 300, 140) < 43){
    gameOverSound.play();
    level = 1;
    x = 110;
    y = 200;
  }
}

// level 4
else if(level == 4){
  background(131, 105, 83);
  noStroke();
  fill(c1);
  rect(0, 310, 400, 100);
  rect(0, 0, 70, 350);
  rect(330, 0, 70, 80);

  // rotating obstacle
push();
translate (70, 310);
rotate(triAngle);
fill(c3);
triangle(0, 0, 175, -65, 175, 0);
pop();
triAngle -= triSpeed;
if (triAngle < -1.15 || triAngle > 0){
  triSpeed = -triSpeed;
}

if(dist(playerCenterX, playerCenterY, 150, 260) < 85){
   gameOverSound.play(); // the sound will play when the user touches an obstacle
  level = 1;
  x = 110;
  y = 200;
}
}

// level 5
else if(level == 5){
  background(131, 105, 83);
  noStroke();
  fill(c1);
rect(0, 0, 70, 400);
rect(330, 0, 70, 400);
// obstacles
fill(c3);
noStroke();
rect(70, 110, 150, 12);
rect(180, 250, 150, 12);

if((playerCenterX + 20 > 70 && playerCenterX - 20 < 220 && playerCenterY + 35 > 110 && playerCenterY - 35 < 122) ||
(playerCenterX + 20 > 180 && playerCenterX - 20 < 330 && playerCenterY + 35 > 250 && playerCenterY - 35 < 262)) {
gameOverSound.play();
  level = 1;
  x = 110;
  y = 200;
}
}

// level 6
else if (level == 6){
  background(131, 105, 83);
  noStroke();
  fill(c1);
  rect(0, 0, 70, 400);
  rect(0, 0, 400, 80);
  rect(330, 310, 70, 90);
}

// level 7
else if (level == 7){
  background(131, 105, 83);
  noStroke();
  fill(c1);
  rect(0, 310, 400, 100);
  rect(0, 0, 400, 80);
}

// level 8
else if (level == 8){
  background(131, 105, 83);
  noStroke();
  fill(c1);
  rect(0, 310, 400, 100);
  rect(0, 0, 400, 80);
  image(levelImg, 190, 130, 200, 150);
}

// level 9 
else if (level == 9){
  background(211, 211, 211);
  textSize(50);
  text('You escaped', 100, 150);

}

  // character
  image(img, x, y, 50, 100);

// movement
  let speed = 4
  if (keyIsDown(UP_ARROW)) y -= speed;
if (keyIsDown(DOWN_ARROW)) y += speed;
    if (keyIsDown(LEFT_ARROW)) x -= speed;
if (keyIsDown(RIGHT_ARROW)) x += speed;

//moving through levels
if(level== 1 && y <=0) {
  level = 2;
  y=220; // spawns the character at the bottom of the screen
} if (level == 2 && y >= 300){
  level = 1; // lets the character go back through the levels
  y=10;
}

else if (level == 2 && x <=0) { //if the character's x co-ordinate goes lower than 0
  level =3;
  x=335; // spawns the character at the right side of the screen
} else if(level == 3 && x >= 350){
  level =2;
  x=10;
}

else if(level == 3 && x <=0){
  level = 4;
  x = 335;
} else if(level == 4 && x >=350){
  level = 3;
  x = 10;
}


else if(level == 4 && y <=0){
  level = 5;
  y=330;
} else if(level == 5 && y >=350){
  level = 4;
  y = 10;
}

else if (level == 5 && y <=0){
  level = 6;
  y=220;
} else if (level == 6 && y >=350){
  level = 5;
  y = 10;
} 

else if(level == 6 && x >= 350){
  level = 7;
  x=10;
} else if (level == 7 && x <=0){
  level = 6;
  x = 335;
}

else if(level == 7 && x >= 350){
  level = 8;
  x=10;
} else if (level == 8 && x <= 0){
  level = 7;
  x = 335;
}

else if (level == 8 && x >= 200){
  level = 9;
  x = 50;
  y = 200;
  winSound.play();
}
//collisions with the hedges
if (level == 1){ //if player is on level 1
  x = constrain(x,70, 280);
  y = constrain(y, 0, 220);
} else if (level==2){ //if player is on level 2
  x = constrain(x, 0, 280);
  y = constrain(y, 80, 300);
} else if (level==3){
  x = constrain(x, 0, 350);
  y = constrain(y, 80, 212);
} else if (level == 4){
  x = constrain(x, 70, 350);
  y = constrain(y, 0, 210);
} else if (level == 5){
x = constrain(x, 70, 280);
} else if (level == 6){
x = constrain(x, 70, 350);
y = constrain(y, 80, 350);
} else if (level == 7){
y = constrain(y, 80, 220);
} else if (level == 8){
y = constrain(y, 80, 220);
}else if (level == 9){
y = constrain(y, 80, 200);
}
}
