let sunHeight = 130; 
let redVal = 255;
let greenVal = 175;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(redVal, greenVal, 0);
  
  // Den her del af koden fremstiller solen
  fill(255, 135, 5, 60);
  circle(300, sunHeight, 180);
  fill(255, 100, 0, 100);
  circle(300, sunHeight, 140);
  
  // Den her del af koden fremstiller bjergene
  fill(110, 50, 18);
  triangle(200, 400, 520, 253, 800, 400);
  fill(110, 95, 20);
  triangle(200, 400, 520, 253, 350, 400); 
  
  fill(150, 75, 0);
  triangle(-100, 400, 150, 200, 400, 400);
  fill(100, 50, 12);
  triangle(-100, 400, 150, 200, 0, 400);
  
  fill(150, 100, 0);
  triangle(200, 400, 450, 250, 800, 400);
  fill(120, 80, 50);
  triangle(200, 400, 450, 250, 300, 400);
  
  if (sunHeight < 600) {
    sunHeight += 2;
  }
    
  //Når solen kommer længere ned end y=250 bliver skyen mørkere
  if (sunHeight > 250 && sunHeight < 480) {
    if (redVal > 0) redVal -= 4;
    if (greenVal > 0) greenVal -= 2;
  } 
}