const dados = [
    ["mercurio", "Mercúrio", "O mais próximo do Sol. Um ano dura só 88 dias."],
    ["venus", "Vênus", "O mais quente: 465 °C. Gira ao contrário dos outros."],
    ["terra", "Terra", "Nosso lar, com 1 lua e oceanos de água líquida."],
    ["marte", "Marte", "O planeta vermelho tem o maior vulcão do Sistema Solar."],
    ["jupiter", "Júpiter", "O maior de todos: cabem mais de mil Terras dentro dele."],
    ["saturno", "Saturno", "Seus anéis são feitos de gelo e rocha."],
    ["urano", "Urano", "Gira deitado, com o eixo inclinado cerca de 98 graus."],
    ["netuno", "Netuno", "O mais distante. Um ano dura 165 anos terrestres."]
];
const TEXTO = "Toque em um planeta, ou escolha um nome abaixo, para ver os detalhes.";

const $ = s => document.querySelector(s);
const info = $("#info"), chips = $("#chips"), play = $("#play"),
      vel = $("#vel"), velv = $("#velv");
const planetas = dados.map(d => $(".planeta." + d[0]));
let sel = -1;
let pausado = matchMedia("(prefers-reduced-motion: reduce)").matches;

info.textContent = TEXTO;

dados.forEach((d, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip " + d[0];
    b.textContent = d[1];
    b.setAttribute("aria-pressed", "false");
    b.onclick = () => escolher(i);
    chips.append(b);
    planetas[i].onclick = () => escolher(i);
});

function escolher(i) {
    sel = sel === i ? -1 : i;
    planetas.forEach((p, j) => {
        p.classList.toggle("on", j === sel);
        p.parentElement.classList.toggle("sel", j === sel);
    });
    [...chips.children].forEach((c, j) => c.setAttribute("aria-pressed", j === sel));
    if (sel < 0) {
        info.textContent = TEXTO;
    } else {
        info.innerHTML = "<strong>" + dados[sel][1] + ".</strong> " + dados[sel][2];
    }
}

function aplicar() {
    const r = +vel.value;
    velv.textContent = r + "x";
    play.textContent = pausado ? "Retomar" : "Pausar";
    document.getAnimations().forEach(a => {
        a.updatePlaybackRate(r);
        pausado ? a.pause() : a.play();
    });
}

play.onclick = () => { pausado = !pausado; aplicar(); };
vel.oninput = aplicar;
aplicar();
