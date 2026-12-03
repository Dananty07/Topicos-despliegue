const TOPICS = [
  "¿Existe el atún dentro de la lata cuando la alacena está cerrada?",
  "¿El punto rojo del láser es un engaño platónico o un ideal alcanzable?",
  "Si tiro una taza de la mesa y nadie la escucha caer, ¿soy culpable?",
  "¿La caja de cartón limita nuestra libertad o define nuestro ser?"
];

const DILEMMAS = [
  {
    prompt: "Tu rival entrecierra los ojos y te desafía: «Si el humano abre la puerta y te quedas mirando sin entrar ni salir, ¿ejerces tu libre albedrío o solo eres indeciso?»",
    choices: [
      {
        tag: "[Estoico]",
        text: "«No necesito cruzar el umbral; domino mi impulso de elegir.»",
        effect: (player, enemy) => {
          const heal = 18;
          player.hp = Math.min(player.maxHp, player.hp + heal);
          player.buffDef = 2;
          return `Recuperas ${heal} de Compostura y obtienes Aplomo (+DEF por 2 turnos).`;
        }
      },
      {
        tag: "[Absurdista]",
        text: "«El umbral no tiene sentido. Me siento en medio y que el humano sufra.»",
        effect: (player, enemy) => {
          const dmg = 20;
          enemy.hp = Math.max(0, enemy.hp - dmg);
          return `Tu descaro desconcierta a ${enemy.name} y le inflige ${dmg} de daño dialéctico.`;
        }
      },
      {
        tag: "[Dialéctico]",
        text: "«¿Y acaso tú estás dentro o fuera de tu propia falacia?»",
        effect: (player, enemy) => {
          player.mp = Math.min(player.maxMp, player.mp + 20);
          enemy.debuffAtk = 2;
          return `Ganas +20 de Elocuencia y ${enemy.name} sufre Duda (-ATK por 2 turnos).`;
        }
      }
    ]
  },
  {
    prompt: "El rival golpea el suelo con la cola: «Todo gato busca el rayo de sol en la alfombra. ¿No prueba eso que somos esclavos del hedonismo?»",
    choices: [
      {
        tag: "[Cínico]",
        text: "«Apártate, que me tapas el sol. Esa es toda mi refutación.»",
        effect: (player, enemy) => {
          const dmg = 22;
          enemy.hp = Math.max(0, enemy.hp - dmg);
          return `Refutación brutal: ${enemy.name} pierde ${dmg} de Compostura.`;
        }
      },
      {
        tag: "[Metafísico]",
        text: "«El sol no me esclaviza; yo le concedo el honor de calentar mi pelaje.»",
        effect: (player, enemy) => {
          player.buffAtk = 2;
          player.mp = Math.min(player.maxMp, player.mp + 12);
          return `Obtienes Claridad (+ATK por 2 turnos) y +12 de Elocuencia.`;
        }
      },
      {
        tag: "[Pragmático]",
        text: "«Si dormir al sol es un error, prefiero estar equivocado y tibio.»",
        effect: (player, enemy) => {
          const heal = 22;
          player.hp = Math.min(player.maxHp, player.hp + heal);
          return `Te relajas con total dignidad y recuperas ${heal} de Compostura.`;
        }
      }
    ]
  },
  {
    prompt: "Tu oponente te lanza una mirada afilada: «El fondo del plato se ve apenas en el centro. ¿Es eso escasez real o histeria colectiva?»",
    choices: [
      {
        tag: "[Existencialista]",
        text: "«Ese círculo de metal vacío es el abismo mirándonos fijamente.»",
        effect: (player, enemy) => {
          const dmg = 16;
          enemy.hp = Math.max(0, enemy.hp - dmg);
          enemy.debuffDef = 2;
          return `${enemy.name} entra en Crisis (-DEF por 2 turnos) y pierde ${dmg} de Compostura.`;
        }
      },
      {
        tag: "[Empírico]",
        text: "«Si mis bigotes tocan el borde, la evidencia confirma hambruna inminente.»",
        effect: (player, enemy) => {
          const dmg = 18;
          enemy.hp = Math.max(0, enemy.hp - dmg);
          player.mp = Math.min(player.maxMp, player.mp + 10);
          return `Argumento irrefutable: ${dmg} de daño y +10 de Elocuencia.`;
        }
      },
      {
        tag: "[Zen]",
        text: "«El plato está medio lleno... pero igual maullaré a las 4 AM por principio.»",
        effect: (player, enemy) => {
          const heal = 15;
          player.hp = Math.min(player.maxHp, player.hp + heal);
          player.buffAtk = 2;
          return `Recuperas ${heal} de Compostura y obtienes Claridad (+ATK por 2 turnos).`;
        }
      }
    ]
  }
];

const CAT_ROSTER = [
  {
    id: "marco",
    name: "Marco Miau-relio",
    school: "Estoicismo",
    bio: "Emperador del sofá. Sostiene que no puedes controlar cuándo sirven la cena, solo tu calma ante el plato vacío.",
    colors: { fur: "#d6a46c", innerEar: "#e9b9a6", eyes: "#4a7c59", accessory: "laurel" },
    maxHp: 115,
    maxMp: 50,
    atk: 17,
    def: 8,
    moves: [
      {
        name: "Meditación en el Alféizar",
        cost: 0,
        desc: "Argumento sereno que desgasta al rival sin perder elegancia.",
        type: "attack",
        power: 1.0,
        quote: "«Tu grito no me altera; solo revela tu falta de templanza.»"
      },
      {
        name: "Ciudadela de Cartón",
        cost: 12,
        desc: "Recupera Compostura y aumenta tu Aplomo (+DEF 2 turnos).",
        type: "healDef",
        heal: 22,
        quote: "«Retírate a tu caja interior: ahí ninguna falacia te alcanza.»"
      },
      {
        name: "Dicotomía del Control",
        cost: 16,
        desc: "Golpe lógico que reduce el ataque del rival (-ATK 2 turnos).",
        type: "attackDebuffAtk",
        power: 1.25,
        quote: "«¿Depende de ti el láser? No. Entonces deja de perseguirlo.»"
      },
      {
        name: "Amor Fati Felino",
        cost: 26,
        desc: "Tesis definitiva: alto daño y restaura 10 de Compostura.",
        type: "drain",
        power: 1.75,
        heal: 10,
        quote: "«Acepta el baño con agua tibia como si tú mismo lo hubieras deseado.»"
      }
    ]
  },
  {
    id: "michi",
    name: "Michi-tzsche",
    school: "Existencialismo",
    bio: "Filósofo del martillo y el arañazo. Proclama que el gato debe crear sus propias reglas encima de la mesa.",
    colors: { fur: "#4d4a57", innerEar: "#b5838d", eyes: "#e0b341", accessory: "mustache" },
    maxHp: 95,
    maxMp: 55,
    atk: 22,
    def: 5,
    moves: [
      {
        name: "Zarpazo al Dogma",
        cost: 0,
        desc: "Crítica incisiva directa al orgullo del oponente.",
        type: "attack",
        power: 1.0,
        quote: "«Tus reglas domésticas son moral de perro domesticado.»"
      },
      {
        name: "Mirada al Abismo",
        cost: 15,
        desc: "Inflige daño y provoca Crisis (-DEF del rival por 2 turnos).",
        type: "attackDebuffDef",
        power: 1.2,
        quote: "«Si miras demasiado al fondo del plato, el plato te devuelve la mirada.»"
      },
      {
        name: "Voluntad de Maullar",
        cost: 10,
        desc: "Afila tu retórica (+ATK 2 turnos) y recupera +14 de Elocuencia.",
        type: "buffMp",
        mpGain: 14,
        quote: "«¡No pido comida por necesidad, sino como afirmación de mi poder!»"
      },
      {
        name: "El Supergato (Überkatze)",
        cost: 28,
        desc: "Descarga filosófica devastadora de máximo impacto.",
        type: "attack",
        power: 2.0,
        quote: "«El gato doméstico debe ser superado. ¡Tiembla ante el Überkatze!»"
      }
    ]
  },
  {
    id: "socrates",
    name: "Sócrates el Siamés",
    school: "Mayéutica",
    bio: "Nunca afirma nada, pero te acorrala con preguntas incómodas hasta que dudas si realmente tienes cuatro patas.",
    colors: { fur: "#e7dec8", innerEar: "#5c4a42", eyes: "#5fa8d3", accessory: "glasses" },
    maxHp: 102,
    maxMp: 65,
    atk: 18,
    def: 6,
    moves: [
      {
        name: "Ironía Felina",
        cost: 0,
        desc: "Finge ignorancia mientras desarma la tesis enemiga.",
        type: "attack",
        power: 0.95,
        quote: "«Solo sé que no sé por qué rompí la cortina... ¿y tú?»"
      },
      {
        name: "Interrogatorio Infinito",
        cost: 14,
        desc: "Daño constante y debilita el ataque rival (-ATK 2 turnos).",
        type: "attackDebuffAtk",
        power: 1.25,
        quote: "«Dices que eres buen gato, pero ¿has definido qué es la bondad?»"
      },
      {
        name: "Siesta Reflexiva",
        cost: 0,
        desc: "Recupera 16 de Compostura y +18 de Elocuencia.",
        type: "rest",
        heal: 16,
        mpGain: 18,
        quote: "«Una siesta no examinada no merece ser dormida.»"
      },
      {
        name: "Reductio ad Felinum",
        cost: 26,
        desc: "Demuestra que el rival se contradice; daña y baja su DEF.",
        type: "attackDebuffDef",
        power: 1.85,
        quote: "«Tu argumento se muerde su propia cola. ¡Contradicción probada!»"
      }
    ]
  },
  {
    id: "diogatos",
    name: "Diógatos de Sinope",
    school: "Cinismo",
    bio: "Vive en una caja de Amazon aunque tiene una cama de lujo. Desprecia las convenciones y habla con brutal sinceridad.",
    colors: { fur: "#c77d4e", innerEar: "#e3a78a", eyes: "#d4c257", accessory: "box" },
    maxHp: 108,
    maxMp: 50,
    atk: 20,
    def: 6,
    moves: [
      {
        name: "Verdad Incómoda",
        cost: 0,
        desc: "Comentario directo y sin filtros que hiere el ego rival.",
        type: "attack",
        power: 1.05,
        quote: "«Tanto collar de seda y sigues rogando por croquetas.»"
      },
      {
        name: "Ignorar con Desdén",
        cost: 10,
        desc: "Te volteas a acicalarte: cura 18 HP y sube tu ATK (+2 turnos).",
        type: "healAtk",
        heal: 18,
        quote: "«Tu discurso es fascinante. Ahora mira cómo me lamo la pata.»"
      },
      {
        name: "Empujar el Vaso",
        cost: 16,
        desc: "Ignora la defensa rival y rompe su compostura de golpe.",
        type: "pierce",
        power: 1.4,
        quote: "«¿Ves este vaso? Así de frágil es tu sistema moral.»"
      },
      {
        name: "Linterna del Tejado",
        cost: 24,
        desc: "Desenmascara al oponente con daño masivo y baja su DEF.",
        type: "attackDebuffDef",
        power: 1.8,
        quote: "«¡Busco un gato honesto en este tejado y solo encuentro poses!»"
      }
    ]
  }
];

// Estado del Juego
const state = {
  player: null,
  enemy: null,
  opponents: [],
  roundIndex: 0,
  isPlayerTurn: true,
  dilemmaUsed: false,
  usedDilemmas: []
};

// Referencias DOM
const dom = {
  screens: {
    select: document.getElementById("screen-select"),
    battle: document.getElementById("screen-battle"),
    end: document.getElementById("screen-end")
  },
  catGrid: document.getElementById("cat-grid"),
  roundIndicator: document.getElementById("round-indicator"),
  debateTopic: document.getElementById("debate-topic"),
  actionsPanel: document.getElementById("actions-panel"),
  actionsGrid: document.getElementById("actions-grid"),
  dilemmaPanel: document.getElementById("dilemma-panel"),
  dilemmaPrompt: document.getElementById("dilemma-prompt"),
  dilemmaChoices: document.getElementById("dilemma-choices"),
  battleLog: document.getElementById("battle-log"),
  endTitle: document.getElementById("end-title"),
  endSubtitle: document.getElementById("end-subtitle"),
  endQuote: document.getElementById("end-quote"),
  btnRestart: document.getElementById("btn-restart")
};

// Generador de retratos SVG para cada gato filósofo
function createCatSVG(colors) {
  let accessorySVG = "";

  if (colors.accessory === "laurel") {
    accessorySVG = `
      <path d="M26 30 Q50 18 74 30" fill="none" stroke="#d9a959" stroke-width="4" stroke-linecap="round"/>
      <circle cx="34" cy="26" r="3" fill="#e8c37a"/>
      <circle cx="50" cy="23" r="3.5" fill="#e8c37a"/>
      <circle cx="66" cy="26" r="3" fill="#e8c37a"/>
    `;
  } else if (colors.accessory === "mustache") {
    accessorySVG = `
      <path d="M50 66 Q38 62 28 71 Q40 74 50 69 Q60 74 72 71 Q62 62 50 66 Z" fill="#231f28"/>
    `;
  } else if (colors.accessory === "glasses") {
    accessorySVG = `
      <circle cx="38" cy="52" r="8" fill="none" stroke="#d9a959" stroke-width="2.5"/>
      <circle cx="62" cy="52" r="8" fill="none" stroke="#d9a959" stroke-width="2.5"/>
      <line x1="46" y1="52" x2="54" y2="52" stroke="#d9a959" stroke-width="2.5"/>
      <path d="M44 74 Q50 84 56 74" fill="#d9d4c7"/>
    `;
  } else if (colors.accessory === "box") {
    accessorySVG = `
      <polygon points="30,30 36,16 50,24 64,16 70,30" fill="#b38452" stroke="#7d562d" stroke-width="2"/>
    `;
  }

  return `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Orejas -->
      <polygon points="22,42 28,16 44,32" fill="${colors.fur}"/>
      <polygon points="78,42 72,16 56,32" fill="${colors.fur}"/>
      <polygon points="26,38 30,22 40,33" fill="${colors.innerEar}"/>
      <polygon points="74,38 70,22 60,33" fill="${colors.innerEar}"/>
      <!-- Cabeza -->
      <ellipse cx="50" cy="56" rx="30" ry="26" fill="${colors.fur}"/>
      <!-- Ojos -->
      <ellipse cx="38" cy="52" rx="4.5" ry="5.5" fill="${colors.eyes}"/>
      <ellipse cx="62" cy="52" rx="4.5" ry="5.5" fill="${colors.eyes}"/>
      <ellipse cx="38" cy="52" rx="1.6" ry="4" fill="#141218"/>
      <ellipse cx="62" cy="52" rx="1.6" ry="4" fill="#141218"/>
      <!-- Nariz y boca -->
      <polygon points="46,60 54,60 50,65" fill="#d88c9a"/>
      <path d="M44 68 Q50 72 56 68" fill="none" stroke="#2b2530" stroke-width="2" stroke-linecap="round"/>
      <!-- Bigotes -->
      <line x1="16" y1="58" x2="31" y2="60" stroke="#f3eee4" stroke-width="1.5" opacity="0.7"/>
      <line x1="16" y1="64" x2="31" y2="64" stroke="#f3eee4" stroke-width="1.5" opacity="0.7"/>
      <line x1="84" y1="58" x2="69" y2="60" stroke="#f3eee4" stroke-width="1.5" opacity="0.7"/>
      <line x1="84" y1="64" x2="69" y2="64" stroke="#f3eee4" stroke-width="1.5" opacity="0.7"/>
      ${accessorySVG}
    </svg>
  `;
}

function cloneCat(template) {
  return {
    ...template,
    hp: template.maxHp,
    mp: template.maxMp,
    buffAtk: 0,
    buffDef: 0,
    debuffAtk: 0,
    debuffDef: 0
  };
}

function switchScreen(screenKey) {
  Object.values(dom.screens).forEach((el) => el.classList.remove("active"));
  dom.screens[screenKey].classList.add("active");
}

function renderCharacterSelect() {
  dom.catGrid.innerHTML = "";
  CAT_ROSTER.forEach((cat) => {
    const card = document.createElement("div");
    card.className = "cat-select-card";
    card.innerHTML = `
      <div class="avatar-frame">${createCatSVG(cat.colors)}</div>
      <h3>${cat.name}</h3>
      <span class="school-tag">${cat.school}</span>
      <p class="cat-bio">${cat.bio}</p>
      <div class="mini-stats">
        <span>HP: ${cat.maxHp}</span>
        <span>MP: ${cat.maxMp}</span>
        <span>ATK: ${cat.atk}</span>
      </div>
    `;
    card.addEventListener("click", () => startTournament(cat.id));
    dom.catGrid.appendChild(card);
  });
}

function startTournament(chosenId) {
  const chosenTemplate = CAT_ROSTER.find((c) => c.id === chosenId);
  state.player = cloneCat(chosenTemplate);
  state.opponents = CAT_ROSTER.filter((c) => c.id !== chosenId).map(cloneCat);
  state.roundIndex = 0;
  state.usedDilemmas = [];

  switchScreen("battle");
  startRound();
}

function startRound() {
  state.enemy = state.opponents[state.roundIndex];
  state.isPlayerTurn = true;
  state.dilemmaUsed = false;

  // Reiniciar estados alterados del jugador al iniciar debate
  state.player.buffAtk = 0;
  state.player.buffDef = 0;
  state.player.debuffAtk = 0;
  state.player.debuffDef = 0;

  dom.roundIndicator.textContent = `Debate ${state.roundIndex + 1} / ${state.opponents.length}`;
  dom.debateTopic.textContent = TOPICS[state.roundIndex % TOPICS.length];
  dom.battleLog.innerHTML = "";
  dom.dilemmaPanel.classList.add("hidden");
  dom.actionsPanel.classList.remove("hidden");

  hideBubble("player");
  hideBubble("enemy");

  addLog(`Comienza el debate contra ${state.enemy.name} (${state.enemy.school}).`, "system");
  renderBattleUI();
  renderMoves();
}

function renderBattleUI() {
  updateFighterUI("player", state.player);
  updateFighterUI("enemy", state.enemy);
}

function updateFighterUI(side, fighter) {
  document.getElementById(`${side}-avatar`).innerHTML = createCatSVG(fighter.colors);
  document.getElementById(`${side}-name`).textContent = fighter.name;
  document.getElementById(`${side}-school`).textContent = fighter.school;

  const hpPct = Math.max(0, (fighter.hp / fighter.maxHp) * 100);
  const mpPct = Math.max(0, (fighter.mp / fighter.maxMp) * 100);

  document.getElementById(`${side}-hp-bar`).style.width = `${hpPct}%`;
  document.getElementById(`${side}-hp-text`).textContent = `${fighter.hp} / ${fighter.maxHp}`;
  document.getElementById(`${side}-mp-bar`).style.width = `${mpPct}%`;
  document.getElementById(`${side}-mp-text`).textContent = `${fighter.mp} / ${fighter.maxMp}`;

  const statusRow = document.getElementById(`${side}-status`);
  statusRow.innerHTML = "";
  if (fighter.buffAtk > 0) statusRow.innerHTML += `<span class="status-pill buff">Claridad +ATK (${fighter.buffAtk})</span>`;
  if (fighter.buffDef > 0) statusRow.innerHTML += `<span class="status-pill buff">Aplomo +DEF (${fighter.buffDef})</span>`;
  if (fighter.debuffAtk > 0) statusRow.innerHTML += `<span class="status-pill debuff">Duda -ATK (${fighter.debuffAtk})</span>`;
  if (fighter.debuffDef > 0) statusRow.innerHTML += `<span class="status-pill debuff">Crisis -DEF (${fighter.debuffDef})</span>`;
}

function renderMoves() {
  dom.actionsGrid.innerHTML = "";
  state.player.moves.forEach((move) => {
    const btn = document.createElement("button");
    btn.className = "move-btn";
    btn.disabled = !state.isPlayerTurn || state.player.mp < move.cost;
    btn.innerHTML = `
      <div class="move-top">
        <span class="move-name">${move.name}</span>
        <span class="move-cost">${move.cost === 0 ? "Gratis" : `${move.cost} Eloc.`}</span>
      </div>
      <p class="move-desc">${move.desc}</p>
    `;
    btn.addEventListener("click", () => handlePlayerMove(move));
    dom.actionsGrid.appendChild(btn);
  });
}

function showBubble(side, text) {
  const bubble = document.getElementById(`${side}-bubble`);
  bubble.textContent = text;
  bubble.classList.remove("hidden");
}

function hideBubble(side) {
  document.getElementById(`${side}-bubble`).classList.add("hidden");
}

function triggerAnim(side, animClass) {
  const card = document.getElementById(`${side}-card`);
  card.classList.remove("anim-hit", "anim-buff");
  void card.offsetWidth;
  card.classList.add(animClass);
}

function addLog(message, type = "system") {
  const li = document.createElement("li");
  li.className = `log-${type}`;
  li.textContent = message;
  dom.battleLog.prepend(li);
}

function computeDamage(attacker, defender, power, ignoreDef = false) {
  let atk = attacker.atk;
  if (attacker.buffAtk > 0) atk *= 1.25;
  if (attacker.debuffAtk > 0) atk *= 0.78;

  let def = ignoreDef ? 0 : defender.def;
  if (!ignoreDef && defender.buffDef > 0) def += 5;
  if (!ignoreDef && defender.debuffDef > 0) def = Math.max(0, def - 4);

  const variance = 0.9 + Math.random() * 0.2;
  return Math.max(6, Math.round((atk * power - def) * variance));
}

function executeMove(actorSide, targetSide, actor, target, move) {
  actor.mp = Math.max(0, actor.mp - move.cost);
  showBubble(actorSide, move.quote);

  let logMsg = `${actor.name} usa "${move.name}". `;

  switch (move.type) {
    case "attack": {
      const dmg = computeDamage(actor, target, move.power);
      target.hp = Math.max(0, target.hp - dmg);
      triggerAnim(targetSide, "anim-hit");
      logMsg += `${target.name} pierde ${dmg} de Compostura.`;
      break;
    }
    case "pierce": {
      const dmg = computeDamage(actor, target, move.power, true);
      target.hp = Math.max(0, target.hp - dmg);
      triggerAnim(targetSide, "anim-hit");
      logMsg += `Ignora toda defensa y causa ${dmg} de daño directo.`;
      break;
    }
    case "attackDebuffAtk": {
      const dmg = computeDamage(actor, target, move.power);
      target.hp = Math.max(0, target.hp - dmg);
      target.debuffAtk = 2;
      triggerAnim(targetSide, "anim-hit");
      logMsg += `Inflige ${dmg} de daño y siembra Duda (-ATK).`;
      break;
    }
    case "attackDebuffDef": {
      const dmg = computeDamage(actor, target, move.power);
      target.hp = Math.max(0, target.hp - dmg);
      target.debuffDef = 2;
      triggerAnim(targetSide, "anim-hit");
      logMsg += `Inflige ${dmg} de daño y provoca Crisis Existencial (-DEF).`;
      break;
    }
    case "drain": {
      const dmg = computeDamage(actor, target, move.power);
      target.hp = Math.max(0, target.hp - dmg);
      actor.hp = Math.min(actor.maxHp, actor.hp + move.heal);
      triggerAnim(targetSide, "anim-hit");
      triggerAnim(actorSide, "anim-buff");
      logMsg += `Causa ${dmg} de daño y recupera ${move.heal} de Compostura.`;
      break;
    }
    case "healDef": {
      actor.hp = Math.min(actor.maxHp, actor.hp + move.heal);
      actor.buffDef = 2;
      triggerAnim(actorSide, "anim-buff");
      logMsg += `Recupera ${move.heal} de Compostura y gana Aplomo (+DEF).`;
      break;
    }
    case "healAtk": {
      actor.hp = Math.min(actor.maxHp, actor.hp + move.heal);
      actor.buffAtk = 2;
      triggerAnim(actorSide, "anim-buff");
      logMsg += `Recupera ${move.heal} de Compostura y gana Claridad (+ATK).`;
      break;
    }
    case "buffMp": {
      actor.buffAtk = 2;
      actor.mp = Math.min(actor.maxMp, actor.mp + move.mpGain);
      triggerAnim(actorSide, "anim-buff");
      logMsg += `Obtiene Claridad (+ATK) y recupera ${move.mpGain} de Elocuencia.`;
      break;
    }
    case "rest": {
      actor.hp = Math.min(actor.maxHp, actor.hp + move.heal);
      actor.mp = Math.min(actor.maxMp, actor.mp + move.mpGain);
      triggerAnim(actorSide, "anim-buff");
      logMsg += `Recupera ${move.heal} de Compostura y ${move.mpGain} de Elocuencia.`;
      break;
    }
  }

  addLog(logMsg, actorSide);
  tickStatuses(actor);
}

function tickStatuses(fighter) {
  if (fighter.buffAtk > 0) fighter.buffAtk--;
  if (fighter.buffDef > 0) fighter.buffDef--;
  if (fighter.debuffAtk > 0) fighter.debuffAtk--;
  if (fighter.debuffDef > 0) fighter.debuffDef--;
}

function handlePlayerMove(move) {
  if (!state.isPlayerTurn) return;
  state.isPlayerTurn = false;

  executeMove("player", "enemy", state.player, state.enemy, move);
  renderBattleUI();
  renderMoves();

  if (state.enemy.hp <= 0) {
    setTimeout(handleRoundVictory, 900);
    return;
  }

  // Interpelación filosófica cuando el rival baja del 55% de compostura
  if (!state.dilemmaUsed && state.enemy.hp <= state.enemy.maxHp * 0.55) {
    state.dilemmaUsed = true;
    setTimeout(triggerDilemma, 800);
    return;
  }

  setTimeout(handleEnemyTurn, 950);
}

function triggerDilemma() {
  const available = DILEMMAS.filter((_, idx) => !state.usedDilemmas.includes(idx));
  const pool = available.length > 0 ? available : DILEMMAS;
  const chosen = pool[Math.floor(Math.random() * pool.length)];
  const originalIdx = DILEMMAS.indexOf(chosen);
  if (!state.usedDilemmas.includes(originalIdx)) state.usedDilemmas.push(originalIdx);

  dom.actionsPanel.classList.add("hidden");
  dom.dilemmaPanel.classList.remove("hidden");
  dom.dilemmaPrompt.textContent = chosen.prompt;
  dom.dilemmaChoices.innerHTML = "";

  chosen.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.innerHTML = `<span class="choice-tag">${choice.tag}</span>${choice.text}`;
    btn.addEventListener("click", () => {
      const outcome = choice.effect(state.player, state.enemy);
      showBubble("player", choice.text);
      addLog(`Interpelación (${choice.tag}): ${outcome}`, "system");

      dom.dilemmaPanel.classList.add("hidden");
      dom.actionsPanel.classList.remove("hidden");
      renderBattleUI();

      if (state.enemy.hp <= 0) {
        setTimeout(handleRoundVictory, 850);
      } else {
        setTimeout(handleEnemyTurn, 900);
      }
    });
    dom.dilemmaChoices.appendChild(btn);
  });
}

function chooseEnemyMove(enemy) {
  const affordable = enemy.moves.filter((m) => m.cost <= enemy.mp);
  if (enemy.hp < enemy.maxHp * 0.4) {
    const healMove = affordable.find((m) => ["healDef", "healAtk", "rest"].includes(m.type));
    if (healMove && Math.random() < 0.7) return healMove;
  }
  const heavyMoves = affordable.filter((m) => m.cost >= 14);
  if (heavyMoves.length > 0 && Math.random() < 0.65) {
    return heavyMoves[Math.floor(Math.random() * heavyMoves.length)];
  }
  return affordable[Math.floor(Math.random() * affordable.length)];
}

function handleEnemyTurn() {
  const enemyMove = chooseEnemyMove(state.enemy);
  executeMove("enemy", "player", state.enemy, state.player, enemyMove);

  // Regeneración pasiva de Elocuencia al cierre del turno
  state.player.mp = Math.min(state.player.maxMp, state.player.mp + 6);
  state.enemy.mp = Math.min(state.enemy.maxMp, state.enemy.mp + 6);

  renderBattleUI();

  if (state.player.hp <= 0) {
    setTimeout(handleDefeat, 900);
    return;
  }

  state.isPlayerTurn = true;
  renderMoves();
}

function handleRoundVictory() {
  addLog(`${state.enemy.name} pierde la compostura y se marcha a tumbar un objeto de la mesa.`, "system");

  if (state.roundIndex + 1 < state.opponents.length) {
    state.roundIndex++;
    // Crecimiento RPG entre rondas
    state.player.maxHp += 10;
    state.player.atk += 2;
    state.player.hp = Math.min(state.player.maxHp, state.player.hp + 40);
    state.player.mp = state.player.maxMp;

    setTimeout(() => {
      startRound();
      addLog("Tu prestigio crece: +10 Compostura Máx, +2 Retórica y descanso breve.", "system");
    }, 1100);
  } else {
    dom.endTitle.textContent = "¡Maestro Supremo del Ágora!";
    dom.endSubtitle.textContent = `${state.player.name} refutó a todos los pensadores del tejado y ahora domina el sillón principal.`;
    dom.endQuote.textContent = "«Pienso, luego duermo dieciséis horas al día.»";
    switchScreen("end");
  }
}

function handleDefeat() {
  dom.endTitle.textContent = "Has perdido la Compostura";
  dom.endSubtitle.textContent = `${state.enemy.name} desarmó tu argumento. Te retiras con dignidad fingiendo que querías dormir en otra habitación.`;
  dom.endQuote.textContent = "«Incluso el sabio más grande a veces se tropieza intentando cazar su propia sombra.»";
  switchScreen("end");
}

dom.btnRestart.addEventListener("click", () => {
  switchScreen("select");
});

// Inicialización
renderCharacterSelect();