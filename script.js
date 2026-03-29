const characters = [
  { name: "Steve",     img: "assets/Steve.png" },
  { name: "El Primo",  img: "assets/El_Primo.png" },
  { name: "Skeleton",  img: "assets/Skeleton.png" },
  { name: "Jacky",     img: "assets/Jacky.png" }
];

const state = { round: characters.slice(), index: 0, roundNumber: 1, champion: null };

const ui = {
  game:   document.getElementById("game"),
  c1Img:  document.getElementById("char1-img"),
  c1Name: document.getElementById("char1-name"),
  c2Img:  document.getElementById("char2-img"),
  c2Name: document.getElementById("char2-name"),
  vote1:  document.getElementById("vote1"),
  vote2:  document.getElementById("vote2"),
};

const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
ui.status = el("p", "subtitle status-box", "Round 1");
ui.game.before(ui.status);

const votes = [ui.vote1, ui.vote2];
const setStatus = t => ui.status.textContent = t;

function getPair() {
 const i = state.index * 2;
 return [state.round[i], state.round[i + 1]];
}

function showPair() {
 const [a, b] = getPair();
 ui.c1Img.src = a.img; ui.c1Name.textContent = a.name;
 ui.c2Img.src = b.img; ui.c2Name.textContent = b.name;
 setStatus(state.round.length === 2 ? "Final Round" : `Round ${state.roundNumber}`);
}

function vote(side) {
 const [a, b] = getPair();
 const picked = side === 0 ? a : b;
 setStatus(`You picked ${picked.name}!`);
}

votes.forEach((btn, i) => btn.addEventListener("click", () => vote(i)));

showPair();