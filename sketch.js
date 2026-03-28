let myData;
let countries = [];

async function setup() {
  myData = await loadJSON('happiness_index_by_country.json');
  createCanvas(windowWidth, windowHeight);
  textFont('Georgia');

  for (let i = 0; i < myData.data.length; i++) {
    let d = myData.data[i];
    let generosity = float(d.generosity) || 0;
    let maxRank = 142;
    let normalized = generosity > 0 ? 1 - ((generosity - 1) / (maxRank - 1)) : 0;
    let sz = map(normalized, 0, 1, 10, 60);

    countries.push({
      name: d.country,
      sz: sz,
      x: random(width),
      y: random(height),
      speedX: random(-0.8, 0.8),
      speedY: random(-0.8, 0.8)
    });
  }
}

function draw() {
  background(20, 20, 30);

  for (let i = 0; i < countries.length; i++) {
    let c = countries[i];

    // move
    c.x += c.speedX;
    c.y += c.speedY;

    // bounce off edges
    if (c.x < 0 || c.x > width)  c.speedX *= -1;
    if (c.y < 0 || c.y > height) c.speedY *= -1;

    // draw heart
    textSize(c.sz);
    textAlign(CENTER);
    text('🩷', c.x, c.y);

    // label on hover
    let hovered = dist(mouseX, mouseY, c.x, c.y) < c.sz;
    if (hovered) {
      fill(0, 220, 100);
      textSize(13);
      text(c.name, c.x, c.y - c.sz * 0.8);
    }
  }
}