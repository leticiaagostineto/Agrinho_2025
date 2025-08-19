let personagem;
let personagemX = 375;
let personagemY = 275;
let tamanho = 50;
let pontos = 0;

let itensCampo = [];
let itensCidade = [];

let corCampo = [34, 177, 76];  // Verde do campo
let corCidade = [169, 169, 169]; // Cinza da cidade
let corPersonagem = [0, 0, 255];  // Azul para o personagem
let corItemCampo = [255, 0, 0];  // Vermelho para o item no campo
let corItemCidade = [0, 255, 0];  // Verde para o item na cidade

function setup() {
  createCanvas(800, 600);
  // Gerando itens para o campo
  for (let i = 0; i < 5; i++) {
    itensCampo.push(createVector(random(100, 400), random(100, 500)));
  }
  // Gerando itens para a cidade
  for (let i = 0; i < 5; i++) {
    itensCidade.push(createVector(random(500, 700), random(100, 500)));
  }
}

function draw() {
  // Mudando o cenário com base na posição do personagem
  if (personagemX < 100) {
    // Cidade
    background(corCidade);
    // Desenhando itens da cidade
    fill(corItemCidade);
    for (let item of itensCidade) {
      ellipse(item.x, item.y, 30, 30);
    }
  } else {
    // Campo
    background(corCampo);
    // Desenhando itens do campo
    fill(corItemCampo);
    for (let item of itensCampo) {
      ellipse(item.x, item.y, 30, 30);
    }
  }

  // Desenhando o personagem
  fill(corPersonagem);
  rect(personagemX, personagemY, tamanho, tamanho);

  // Movimento do personagem com W, A, S, D
  if (keyIsDown(65)) {  // A para mover à esquerda
    personagemX -= 5;
  }
  if (keyIsDown(68)) {  // D para mover à direita
    personagemX += 5;
  }
  if (keyIsDown(87)) {  // W para mover para cima
    personagemY -= 5;
  }
  if (keyIsDown(83)) {  // S para mover para baixo
    personagemY += 5;
  }

  // Garantindo que o personagem não saia da tela
  personagemX = constrain(personagemX, 0, width - tamanho);
  personagemY = constrain(personagemY, 0, height - tamanho);

  // Verificando colisões com itens do campo
  if (personagemX < 100) {
    for (let i = itensCidade.length - 1; i >= 0; i--) {
      if (dist(personagemX, personagemY, itensCidade[i].x, itensCidade[i].y) < 30) {
        itensCidade.splice(i, 1);
        pontos += 1;  // Ganha pontos ao coletar um item
      }
    }
  } else {
    for (let i = itensCampo.length - 1; i >= 0; i--) {
      if (dist(personagemX, personagemY, itensCampo[i].x, itensCampo[i].y) < 30) {
        itensCampo.splice(i, 1);
        pontos += 1;  // Ganha pontos ao coletar um item
      }
    }
  }

  // Exibindo os pontos
  fill(0);
  textSize(24);
  text("Pontos: " + pontos, 20, 30);
}
