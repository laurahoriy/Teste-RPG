class Personagem {
  constructor(nome, vida, ataque, defesa) {
    this.nome = nome;
    this.vida = vida;
    this.ataque = ataque;
    this.defesa = defesa;
  }
}

class Heroi extends Personagem {
  constructor(nome) {
    super(nome, 100, 20, 10);
    this.mana = 50;
  }
}

class Monstro extends Personagem {
  constructor(nome) {
    super(nome, 80, 15, 5);
  }
}

const heroi = new Heroi("Cavaleiro Rosa");
const monstro = new Monstro("Goblin Sombrio");

function atualizarTela() {
  document.getElementById("heroiStatus").textContent =
    `Vida: ${heroi.vida} | Mana: ${heroi.mana}`;
  document.getElementById("monstroStatus").textContent =
    `Vida: ${monstro.vida}`;

  document.getElementById("heroiVida").style.width = heroi.vida + "%";
  document.getElementById("monstroVida").style.width = monstro.vida + "%";
}

function log(msg) {
  const logDiv = document.getElementById("log");
  logDiv.innerHTML += msg + "<br>";
  logDiv.scrollTop = logDiv.scrollHeight;
}

function atacar() {
  let dano = Math.max(0, heroi.ataque - monstro.defesa + Math.floor(Math.random() * 5));
  monstro.vida = Math.max(0, monstro.vida - dano);
  log(`⚔️ ${heroi.nome} atacou ${monstro.nome} e causou ${dano} de dano!`);
  atualizarTela();
  if (monstro.vida > 0) turnoMonstro();
  else log(`🏆 ${monstro.nome} foi derrotado!`);
}

function poderEspecial() {
  if (heroi.mana >= 20) {
    let dano = heroi.ataque * 2 + Math.floor(Math.random() * 10);
    monstro.vida = Math.max(0, monstro.vida - dano);
    heroi.mana -= 20;
    log(`✨ ${heroi.nome} usou PODER ESPECIAL em ${monstro.nome} causando ${dano} de dano!`);
    atualizarTela();
    if (monstro.vida > 0) turnoMonstro();
    else log(`🏆 ${monstro.nome} foi derrotado!`);
  } else {
    log(`❌ Mana insuficiente!`);
  }
}

function turnoMonstro() {
  if (monstro.vida <= 0) return;
  let dano = Math.floor(Math.random() * 15) + 5;
  heroi.vida = Math.max(0, heroi.vida - dano);
  log(`👹 ${monstro.nome} atacou ${heroi.nome} e causou ${dano} de dano!`);
  atualizarTela();
  if (heroi.vida <= 0) log(`💀 ${heroi.nome} foi derrotado!`);
}

// Inicializa a tela
atualizarTela();
