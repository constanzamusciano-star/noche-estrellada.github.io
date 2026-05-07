function setup() {
  createCanvas(1440, 650);
  angleMode(DEGREES);
  colorMode(colorMode(HSB));
}

function draw() {
  background(210,98,12);

  let cantidad=5;
  let espaciadoY=height/cantidad;

  let cantidadX=10; 
  let espaciadoX= width/ cantidadX;

  let diametroGrande = espaciadoY * 0.8;
  let radioGrande = diametroGrande / 2;
  let margenX = radioGrande;
  let margenY = radioGrande;

  let diametroMediano = diametroGrande - width / 40;
  let radioMediano = diametroMediano / 2;
  let limiteM_X = radioGrande - radioMediano;
  let limiteM_Y = radioGrande - radioMediano - (height / 80);

  let diametroNieto = diametroMediano / 2;
  let radioNieto = diametroNieto / 2;
  let limiteNieto = radioMediano - radioNieto - (height / 80);

  for( let j=0; j<cantidadX; j++){

     for (let i = 0; i < 5; i++) {
    
    let cx = (espaciadoX/2) +(j * espaciadoX)
    let cy = (espaciadoY/2) + (i * espaciadoY); 

    push();
    fill(210,98,32);
    stroke(210,98,32);
    strokeWeight(width / 80);
    circle(cx, cy, diametroGrande);
    pop();

   
    let x2 = constrain(mouseX, cx - limiteM_X, cx + limiteM_X);
    let y2 = constrain(mouseY, cy - limiteM_Y, cy + limiteM_Y);
       
       
       
    strokeWeight(0);
       
    fill(189,78,77);
    circle(x2, y2, diametroMediano);

  
    let x3 = constrain(mouseX, x2 - limiteNieto, x2 + limiteNieto);
    let y3 = constrain(mouseY, y2 - limiteNieto, y2 + limiteNieto);
    fill(56,36,96);   
    circle(x3, y3, diametroNieto);

    }

  }
  

  
}