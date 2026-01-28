let ptsPerRing = 150; 
let minR= 0; let maxR = 1000; let numRings=400;
let inc= 100;
let shapeSize = 10;
let distortionFactor=1;
let freqFactor =0.03;
let ampFactor = 0.2;
let img;
let repeatX=2;
let repeatY=10;

let startColor, endColor;

function preload(){
  img=loadImage("balls.png");
}
function setup() {
  createCanvas(1600,1600);
  rectMode(CENTER);
  startColor= color(255, 165, 0);
  endColor=color(255,255,0);
}

function draw() {
  background(50);
  noStroke();
  fill(0);
  translate(width/2,height/2);
  for (let i=0; i<numRings; i++) {
    let r=minR +((maxR-minR)/numRings) * i;
    for (let j=0; j<ptsPerRing; j++) {
    let angle= TWO_PI/ptsPerRing * j;
    let distortedAngle= angle + ampFactor*sin(freqFactor*r+frameCount *0.1);
    
  
    let sampleX= (angle*repeatX) % TWO_PI;
    let refX=int(map(sampleX,0,TWO_PI, 0,img.width));
    let sampleY=((r-minR) /(maxR-minR) * repeatY) % 1.0;
    let refY= int(map(sampleY, 0, 1, 0, img.height));
    let c = img.get(refX,refY);
    
    let shapeSize =map(red(c), 0, 255,0,3);
      
      
    let x=-r*cos(distortedAngle);
    let y=r*sin(distortedAngle);
    
    let xCart = x + width/2;
    let t=map(xCart, 0, width, 0, 1);
    let col= lerpColor(startColor, endColor,t);
    fill(col);
    rect(x,y,shapeSize);
  }
  }
  
  // noLoop();
}