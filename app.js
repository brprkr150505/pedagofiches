// PedagoFiche — logique de l'application

const state = {
  niveau: "",
  matiere: "",
  ficheNo: "01",
  anneeScolaire: "2026-2027",
  enseignant: "",
  etablissement: "",
  classe: "",
  groupe: "",
  duree: "55 minutes",
  date: new Date().toISOString().slice(0, 10),
  garcons: "",
  filles: "",
  themeNo: "01",
  semaine: "",
  intituleTheme: "",
  activite: "",
  domaine: "",
  titreLeçon: "",
  typeSupport: "",
  supportTexteContenu: "",
  supportTexteFichierNom: "",
  supportTexteFichierData: "",
  supportImageNom: "",
  supportImageData: "",
  supportAudioLien: "",
  supportVideoLien: "",
  prerequis: "",
  capacites: [{ capacite: "", contenu: "" }],
  competenceVisee: "",
  situationApprentissage: "",
  strategiePedagogique: "",
  phases: []
};

function makeNormalPhase(nom, obligatoire) {
  return { type: "normal", nom, obligatoire, duree: "", profActivite: "", eleveActivite: "", support: [], modalite: "" };
}
function makeInstitutionnalisationPhase() {
  return { type: "institutionnalisation", nom: "Trace écrite/Institutionnalisation", obligatoire: true, duree: "", activiteCommune: "", support: [], modalite: "" };
}
function makeEvaluationPhase() {
  return {
    type: "evaluation", nom: "Évaluation et remédiation", obligatoire: true, support: [], modalite: "",
    subLignes: [
      { titre: "Évaluation", duree: "", profActivite: "", eleveActivite: "" },
      { titre: "Bilan", duree: "", profActivite: "", eleveActivite: "" },
      { titre: "Exercice de maison", duree: "", profActivite: "", eleveActivite: "" }
    ]
  };
}
function defaultPhases() {
  return MANDATORY_PHASES.map(nom => {
    if (nom === "Trace écrite/Institutionnalisation") return makeInstitutionnalisationPhase();
    if (nom === "Évaluation et remédiation") return makeEvaluationPhase();
    return makeNormalPhase(nom, true);
  });
}
state.phases = defaultPhases();

const PHASE_SUPPORT_OPTIONS = ["Tableau", "Cahier de cours", "Cahier d'exercice", "Cahier de maison", "Document support"];

const STEPS = [
  { id: "accueil", label: "Accueil" },
  { id: "niveau", label: "1. Niveau & matière" },
  { id: "entete", label: "2. En-tête" },
  { id: "lecon", label: "3. Leçon" },
  { id: "elements", label: "4. Éléments" },
  { id: "situation", label: "5. Situation & stratégie" },
  { id: "deroulement", label: "6. Déroulement de la séance" },
  { id: "export", label: "7. Export" }
];

let currentStep = 0;

const stepContainer = document.getElementById("stepContainer");
const gotoSelect = document.getElementById("gotoStep");
const progressBar = document.getElementById("progressBar");
const progressPct = document.getElementById("progressPct");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");

STEPS.forEach((s, i) => {
  const opt = document.createElement("option");
  opt.value = i;
  opt.textContent = s.label;
  gotoSelect.appendChild(opt);
});

gotoSelect.addEventListener("change", () => {
  currentStep = parseInt(gotoSelect.value, 10);
  render();
});

btnPrev.addEventListener("click", () => {
  if (currentStep > 0) { currentStep--; render(); window.scrollTo(0, 0); }
});
btnNext.addEventListener("click", () => {
  if (currentStep < STEPS.length - 1) { currentStep++; render(); window.scrollTo(0, 0); }
});

function getClasses() {
  return state.niveau === "lycee" ? CLASSES.lycee : CLASSES.college;
}
function getMatieres() {
  return state.niveau === "lycee" ? MATIERES.lycee : MATIERES.college;
}

function field(labelText, inputHtml) {
  return `<div class="field"><label>${labelText}</label>${inputHtml}</div>`;
}

function renderPhrasesButton(targetKey, bankKey) {
  return `<button type="button" class="btn-phrases" data-phrases="${bankKey}" data-target="${targetKey}">Phrases types</button>
  <div class="phrases-list" id="phrases-${bankKey}" style="display:none;"></div>`;
}

function renderStep() {
  const s = STEPS[currentStep].id;
  if (s === "accueil") return renderAccueil();
  if (s === "niveau") return renderNiveau();
  if (s === "entete") return renderEntete();
  if (s === "lecon") return renderLecon();
  if (s === "elements") return renderElements();
  if (s === "situation") return renderSituation();
  if (s === "deroulement") return renderDeroulement();
  if (s === "export") return renderExport();
  return "";
}

function renderAccueil() {
  return `
  <h2 class="step-title">Bienvenue sur PedagoFiche</h2>
  <p class="step-desc">Générateur de fiches pédagogiques — toutes matières, Collège et Lycée</p>
  <div class="welcome-block">
    <div class="welcome-quote">« Enseigner, c'est semer aujourd'hui pour récolter demain. »</div>
    <h3>Qu'est-ce qu'un enseignant ?</h3>
    <p>L'enseignant est le professionnel chargé de transmettre des savoirs, savoir-faire et savoir-être à ses apprenants, de construire des situations d'apprentissage adaptées, et d'accompagner chaque élève dans la construction de ses compétences.</p>
    <h3>Sa mission</h3>
    <p>Instruire, éduquer et former des citoyens capables de raisonner, de s'exprimer et d'agir avec discernement, en veillant à l'équité et à la réussite de chaque élève.</p>
  </div>`;
}

function renderNiveau() {
  return `
  <h2 class="step-title">Niveau et matière</h2>
  <p class="step-desc">Choisis le type de fiche à générer.</p>
  <div class="field">
    <label>Niveau</label>
    <div class="choice-group">
      <button type="button" class="choice-btn ${state.niveau === 'college' ? 'active' : ''}" data-niveau="college">Collège</button>
      <button type="button" class="choice-btn ${state.niveau === 'lycee' ? 'active' : ''}" data-niveau="lycee">Lycée</button>
    </div>
  </div>
  <div class="field">
    <label>Matière</label>
    <select id="matiereSelect">
      <option value="">— Choisir —</option>
      ${getMatieres().map(m => `<option value="${m}" ${state.matiere === m ? 'selected' : ''}>${m}</option>`).join("")}
    </select>
  </div>`;
}

function renderEntete() {
  const total = (parseInt(state.garcons) || 0) + (parseInt(state.filles) || 0);
  return `
  <h2 class="step-title">En-tête</h2>
  <p class="step-desc">Informations administratives de la fiche.</p>
  <div class="field-row">
    ${field("N° fiche", `<input type="text" id="f-ficheNo" value="${state.ficheNo}">`)}
    ${field("Année scolaire", `<input type="text" id="f-anneeScolaire" value="${state.anneeScolaire}">`)}
  </div>
  <div class="field-row">
    ${field("Enseignant(e)", `<input type="text" id="f-enseignant" value="${state.enseignant}">`)}
    ${field("Établissement", `<input type="text" id="f-etablissement" value="${state.etablissement}">`)}
  </div>
  <div class="field-row">
    ${field("Classe", `<select id="f-classe"><option value="">—</option>${getClasses().map(c => `<option value="${c}" ${state.classe === c ? 'selected' : ''}>${c}</option>`).join("")}</select>`)}
    ${field("Groupe (libre)", `<input type="text" id="f-groupe" value="${state.groupe}">`)}
  </div>
  <div class="field-row">
    ${field("Durée", `<select id="f-duree">${DUREES.map(d => `<option value="${d}" ${state.duree === d ? 'selected' : ''}>${d}</option>`).join("")}</select>`)}
    ${field("Date", `<input type="date" id="f-date" value="${state.date}">`)}
  </div>
  <div class="field-row">
    ${field("Garçons", `<input type="number" min="0" id="f-garcons" value="${state.garcons}">`)}
    ${field("Filles", `<input type="number" min="0" id="f-filles" value="${state.filles}">`)}
  </div>
  <p class="effectif-total">Total effectif : <strong>${total}</strong></p>`;
}

function renderLecon() {
  const domaines = DOMAINES_PAR_MATIERE[state.matiere];
  return `
  <h2 class="step-title">Informations sur la leçon</h2>
  <p class="step-desc">Bloc intermédiaire entre l'en-tête et le corps.</p>
  <div class="field-row">
    ${field("Thème n°", `<input type="text" id="f-themeNo" value="${state.themeNo}">`)}
    ${field("Semaine n°", `<input type="text" id="f-semaine" value="${state.semaine}">`)}
  </div>
  ${field("Intitulé du thème", `<input type="text" id="f-intituleTheme" value="${state.intituleTheme}">`)}
  <div class="field-row">
    ${field("Activité", `<input type="text" id="f-activite" value="${state.activite}">`)}
    ${field("Titre de la leçon", `<input type="text" id="f-titreLecon" value="${state.titreLeçon}">`)}
  </div>
  ${domaines ? field(`Domaine (${state.matiere})`, `<select id="f-domaine"><option value="">— Choisir —</option>${domaines.map(d => `<option value="${d}" ${state.domaine === d ? 'selected' : ''}>${d}</option>`).join("")}</select>`) : ""}`;
}

function renderElements() {
  const capsHtml = state.capacites.map((c, i) => `
    <div class="cap-row" data-cap-index="${i}">
      <input type="text" class="cap-input" data-field="capacite" placeholder="Capacité" value="${c.capacite}">
      <input type="text" class="cap-input" data-field="contenu" placeholder="Contenu" value="${c.contenu}">
      <button type="button" class="remove-row" data-remove="${i}" ${state.capacites.length === 1 ? 'style="visibility:hidden"' : ''}>✕</button>
    </div>`).join("");

  return `
  <h2 class="step-title">Éléments de la fiche</h2>
  <p class="step-desc">Le contenu s'adapte automatiquement à la matière choisie (${state.matiere || '—'}).</p>
  <div class="field">
    <label>Type de support</label>
    <div class="choice-group">
      ${["Texte", "Image", "Audio", "Vidéo"].map(t => `<button type="button" class="choice-btn ${state.typeSupport === t ? 'active' : ''}" data-support="${t}">${t}</button>`).join("")}
    </div>
    ${renderSupportDetail()}
  </div>
  <div class="field">
    <label>Prérequis</label>
    <textarea id="f-prerequis">${state.prerequis}</textarea>
    ${renderPhrasesButton("f-prerequis", "prerequis")}
  </div>
  <div class="field">
    <label>Capacités / Contenus</label>
    ${capsHtml}
    <button type="button" id="addCapRow" class="add-row-btn">+ Ajouter une ligne</button>
  </div>
  <div class="field">
    <label>Compétence visée</label>
    <textarea id="f-competenceVisee">${state.competenceVisee}</textarea>
  </div>`;
}

function renderSupportDetail() {
  if (state.typeSupport === "Texte") {
    return `
    <div class="support-detail">
      <p class="support-hint">Tape le texte du support, ou joins un document (Word / PDF).</p>
      <textarea id="f-supportTexteContenu" placeholder="Texte du support...">${state.supportTexteContenu}</textarea>
      <label class="file-label">
        <input type="file" id="f-supportTexteFichier" accept=".pdf,.doc,.docx" hidden>
        📎 ${state.supportTexteFichierNom ? "Fichier : " + state.supportTexteFichierNom : "Joindre un document Word ou PDF"}
      </label>
    </div>`;
  }
  if (state.typeSupport === "Image") {
    return `
    <div class="support-detail">
      <p class="support-hint">Téléverse l'image à insérer sur la fiche.</p>
      <label class="file-label">
        <input type="file" id="f-supportImage" accept="image/*" hidden>
        🖼️ ${state.supportImageNom ? "Image : " + state.supportImageNom : "Choisir une image"}
      </label>
      ${state.supportImageData ? `<img src="${state.supportImageData}" class="support-preview">` : ""}
    </div>`;
  }
  if (state.typeSupport === "Audio") {
    return `
    <div class="support-detail">
      <p class="support-hint">Colle le lien de l'audio (seul le lien apparaîtra sur la fiche imprimée).</p>
      <input type="text" id="f-supportAudioLien" placeholder="https://..." value="${state.supportAudioLien}">
    </div>`;
  }
  if (state.typeSupport === "Vidéo") {
    return `
    <div class="support-detail">
      <p class="support-hint">Colle le lien de la vidéo (seul le lien apparaîtra sur la fiche imprimée).</p>
      <input type="text" id="f-supportVideoLien" placeholder="https://..." value="${state.supportVideoLien}">
    </div>`;
  }
  return "";
}

function renderSituation() {
  return `
  <h2 class="step-title">Situation & stratégie</h2>
  <p class="step-desc">Démarche pédagogique envisagée pour la séance.</p>
  <div class="field">
    <label>Situation d'apprentissage</label>
    <textarea id="f-situationApprentissage">${state.situationApprentissage}</textarea>
    ${renderPhrasesButton("f-situationApprentissage", "situation_apprentissage")}
  </div>
  <div class="field">
    <label>Stratégie pédagogique et choix didactiques</label>
    <textarea id="f-strategiePedagogique">${state.strategiePedagogique}</textarea>
    ${renderPhrasesButton("f-strategiePedagogique", "strategie_pedagogique")}
  </div>`;
}

function parseDureeTotal() {
  const match = state.duree.match(/(\d+)/);
  const base = match ? parseInt(match[1], 10) : 0;
  const mult = state.duree.includes("x 2") ? 2 : state.duree.includes("x 3") ? 3 : 1;
  return base * mult;
}

function parsePhaseMinutes(text) {
  const match = (text || "").match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

// ---------- ÉDITEUR DE TEXTE ENRICHI ----------
function renderRichEditor(id, htmlContent) {
  return `
  <div class="rte">
    <div class="rte-toolbar" data-rte-toolbar="${id}">
      <button type="button" data-cmd="bold" title="Gras"><b>G</b></button>
      <button type="button" data-cmd="italic" title="Italique"><i>I</i></button>
      <button type="button" data-cmd="underline" title="Souligné"><u>S</u></button>
      <select data-cmd="formatBlock" title="Style">
        <option value="p">Paragraphe</option>
        <option value="h3">Titre</option>
        <option value="h4">Sous-titre</option>
      </select>
      <select data-cmd="fontSize" title="Taille">
        <option value="">Taille</option>
        <option value="2">Petit</option>
        <option value="3">Normal</option>
        <option value="5">Grand</option>
        <option value="7">Très grand</option>
      </select>
      <input type="color" data-cmd="foreColor" title="Couleur" value="#000000">
      <button type="button" data-cmd="insertUnorderedList" title="Liste à puces">•≡</button>
      <button type="button" data-cmd="insertOrderedList" title="Liste numérotée">1≡</button>
      <button type="button" data-cmd="insertTable" title="Insérer un tableau">▦</button>
      <select data-cmd="lineHeight" title="Interligne">
        <option value="">Interligne</option>
        <option value="1">Simple</option>
        <option value="1.5">1,5</option>
        <option value="2">Double</option>
      </select>
    </div>
    <div class="rte-editor" contenteditable="true" id="rte-${id}">${htmlContent || ""}</div>
  </div>`;
}

function attachRichEditor(id, onChange) {
  const editor = document.getElementById("rte-" + id);
  const toolbar = document.querySelector(`[data-rte-toolbar="${id}"]`);
  if (!editor || !toolbar) return;
  toolbar.querySelectorAll("[data-cmd]").forEach(ctrl => {
    const cmd = ctrl.dataset.cmd;
    if (ctrl.tagName === "BUTTON") {
      ctrl.addEventListener("click", () => {
        editor.focus();
        if (cmd === "insertTable") {
          document.execCommand("insertHTML", false,
            '<table class="rte-table"><tr><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></table><p><br></p>');
        } else {
          document.execCommand(cmd, false, null);
        }
        onChange(editor.innerHTML);
      });
    } else {
      ctrl.addEventListener("change", () => {
        if (!ctrl.value) return;
        editor.focus();
        if (cmd === "lineHeight") {
          editor.style.lineHeight = ctrl.value;
        } else if (cmd === "foreColor") {
          document.execCommand("foreColor", false, ctrl.value);
        } else {
          document.execCommand(cmd, false, ctrl.value);
        }
        onChange(editor.innerHTML);
        ctrl.selectedIndex = 0;
      });
    }
  });
  editor.addEventListener("input", () => onChange(editor.innerHTML));
}

function rgbToHex(rgb) {
  const m = (rgb || "").match(/\d+/g);
  if (!m) return undefined;
  return m.slice(0, 3).map(n => parseInt(n, 10).toString(16).padStart(2, "0")).join("");
}

function htmlToDocxParagraphs(html, docxLib) {
  const { Paragraph, TextRun, Table, TableRow, TableCell, WidthType, HeadingLevel } = docxLib;
  const container = document.createElement("div");
  container.innerHTML = html || "";
  const blocks = [];

  function runsFromInline(node, st) {
    let runs = [];
    node.childNodes.forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        if (child.textContent) runs.push(new TextRun({ text: child.textContent, bold: st.bold, italics: st.italic, underline: st.underline ? {} : undefined, color: st.color }));
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        const tag = child.tagName.toLowerCase();
        if (tag === "br") { runs.push(new TextRun({ text: "", break: 1 })); return; }
        const ns = Object.assign({}, st);
        if (tag === "b" || tag === "strong") ns.bold = true;
        if (tag === "i" || tag === "em") ns.italic = true;
        if (tag === "u") ns.underline = true;
        if (tag === "font" && child.getAttribute("color")) ns.color = child.getAttribute("color").replace("#", "");
        if (child.style && child.style.color) { const hex = rgbToHex(child.style.color); if (hex) ns.color = hex; }
        runs = runs.concat(runsFromInline(child, ns));
      }
    });
    return runs;
  }

  function walk(node) {
    node.childNodes.forEach(child => {
      if (child.nodeType === Node.TEXT_NODE) {
        if (child.textContent.trim()) blocks.push(new Paragraph({ children: [new TextRun(child.textContent)] }));
        return;
      }
      if (child.nodeType !== Node.ELEMENT_NODE) return;
      const tag = child.tagName.toLowerCase();
      if (tag === "p" || tag === "div") {
        blocks.push(new Paragraph({ children: runsFromInline(child, {}) }));
      } else if (tag === "h3" || tag === "h4") {
        blocks.push(new Paragraph({ children: runsFromInline(child, { bold: true }), heading: tag === "h3" ? HeadingLevel.HEADING_3 : HeadingLevel.HEADING_4 }));
      } else if (tag === "ul") {
        child.querySelectorAll(":scope > li").forEach(li => {
          blocks.push(new Paragraph({ children: [new TextRun("•  ")].concat(runsFromInline(li, {})) }));
        });
      } else if (tag === "ol") {
        let n = 1;
        child.querySelectorAll(":scope > li").forEach(li => {
          blocks.push(new Paragraph({ children: [new TextRun(`${n}.  `)].concat(runsFromInline(li, {})) }));
          n++;
        });
      } else if (tag === "table") {
        const rows = [];
        child.querySelectorAll("tr").forEach(tr => {
          const cells = [];
          tr.querySelectorAll("td,th").forEach(td => {
            cells.push(new TableCell({ width: { size: 50, type: WidthType.PERCENTAGE }, children: [new Paragraph({ children: runsFromInline(td, {}) })] }));
          });
          if (cells.length) rows.push(new TableRow({ children: cells }));
        });
        if (rows.length) blocks.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows }));
      } else {
        walk(child);
      }
    });
  }
  walk(container);
  if (!blocks.length) blocks.push(new Paragraph({ text: "" }));
  return blocks;
}

function htmlToPlainText(html) {
  const container = document.createElement("div");
  container.innerHTML = html || "";
  container.querySelectorAll("li").forEach(li => li.prepend(document.createTextNode("• ")));
  container.querySelectorAll("br").forEach(br => br.replaceWith("\n"));
  const lines = [];
  container.childNodes.forEach(node => {
    const txt = (node.textContent || "").trim();
    if (txt) lines.push(txt);
  });
  return lines.join("\n") || container.textContent || "";
}

function renderPhaseCard(p, i) {
  const isFrancais = state.matiere === "Français";
  const head = `
    <div class="phase-card-head">
      <span class="phase-num">Phase ${i + 1}${p.obligatoire ? ' <span class="tag-obligatoire">obligatoire</span>' : ''}</span>
      <div class="phase-actions">
        <button type="button" class="mini-btn" data-move-up="${i}" ${i === 0 ? "disabled" : ""}>▲</button>
        <button type="button" class="mini-btn" data-move-down="${i}" ${i === state.phases.length - 1 ? "disabled" : ""}>▼</button>
        ${!p.obligatoire ? `<button type="button" class="mini-btn remove-phase" data-remove-phase="${i}">✕</button>` : ""}
      </div>
    </div>`;

  const nomField = `
    <div class="field">
      <label>Nom de la phase</label>
      <input type="text" class="phase-input" data-field="nom" list="phase-suggestions" value="${p.nom}" ${p.obligatoire ? "" : ""}>
    </div>`;

  const modaliteField = isFrancais ? `
    <div class="field">
      <label>Modalité</label>
      <div class="choice-group">
        ${["Individuel", "Collectif"].map(m => `<button type="button" class="choice-btn small ${p.modalite === m ? 'active' : ''}" data-modalite="${m}">${m}</button>`).join("")}
      </div>
    </div>` : "";

  const supportField = `
    <div class="field">
      <label>Support</label>
      <div class="checkbox-group">
        ${PHASE_SUPPORT_OPTIONS.map(opt => `
          <label class="checkbox-item">
            <input type="checkbox" class="phase-support-check" value="${opt}" ${p.support.includes(opt) ? "checked" : ""}>
            ${opt}
          </label>`).join("")}
      </div>
    </div>`;

  let bodyFields = "";
  if (p.type === "institutionnalisation") {
    bodyFields = `
      <div class="field">
        <label>Durée</label>
        <input type="text" class="phase-input" data-field="duree" placeholder="Ex : 10 min" value="${p.duree}">
      </div>
      <div class="field">
        <label>Activité (professeur et élève)</label>
        ${renderRichEditor(`inst-${i}`, p.activiteCommune)}
      </div>`;
  } else if (p.type === "evaluation") {
    bodyFields = p.subLignes.map((sl, si) => `
      <div class="sub-ligne" data-sub-index="${si}">
        <p class="sub-ligne-title">${sl.titre}</p>
        <div class="field">
          <label>Durée</label>
          <input type="text" class="sub-input" data-field="duree" placeholder="Ex : 5 min" value="${sl.duree}">
        </div>
        <div class="field">
          <label>Activité (professeur et élève)</label>
          ${renderRichEditor(`eval-${i}-${si}`, sl.profActivite)}
        </div>
      </div>`).join("");
  } else {
    bodyFields = `
      <div class="field">
        <label>Durée</label>
        <input type="text" class="phase-input" data-field="duree" placeholder="Ex : 10 min" value="${p.duree}">
      </div>
      <div class="field">
        <label>Activité du professeur</label>
        <textarea class="phase-input" data-field="profActivite" placeholder="Ce que fait l'enseignant durant cette phase">${p.profActivite}</textarea>
      </div>
      <div class="field">
        <label>Activité de l'élève</label>
        <textarea class="phase-input" data-field="eleveActivite" placeholder="Ce que font les élèves durant cette phase">${p.eleveActivite}</textarea>
      </div>`;
  }

  return `
    <div class="phase-card" data-phase-index="${i}">
      ${head}
      ${nomField}
      ${bodyFields}
      ${modaliteField}
      ${supportField}
      <button type="button" class="add-row-btn small" data-insert-after="${i}">+ Insérer une phase après celle-ci</button>
    </div>`;
}

function renderDeroulement() {
  const phasesHtml = state.phases.map((p, i) => renderPhaseCard(p, i)).join("");
  return `
  <h2 class="step-title">DÉROULEMENT DE LA SÉANCE</h2>
  <p class="step-desc">8 phases obligatoires (réordonnables, renommables) + phases libres au besoin.</p>
  <div id="dureeTracker"></div>
  <datalist id="phase-suggestions">
    ${PHASE_SUGGESTIONS.map(p => `<option value="${p}">`).join("")}
  </datalist>
  ${phasesHtml}
  <button type="button" id="addPhaseBtn" class="add-row-btn">+ Ajouter une phase à la fin</button>`;
}


function renderExport() {
  return `
  <h2 class="step-title">Aperçu & export</h2>
  <p class="step-desc">Génère la fiche finale une fois les informations complètes.</p>
  <div class="export-card">
    <p class="fiche-name">Fiche N° ${state.ficheNo} — ${state.matiere || "—"}</p>
    <p class="fiche-meta">${state.classe || "—"} · ${state.date} · ${state.duree}</p>
  </div>
  <button type="button" id="btnPreview" class="btn btn-export" style="margin-bottom:16px;">👁️ Prévisualiser la fiche</button>
  <p class="field-label-inline">Word (.docx)</p>
  <div class="export-buttons-row">
    <button type="button" id="btnExportWord" class="btn btn-export">📄 Télécharger</button>
    <button type="button" id="btnShareWord" class="btn btn-export">📤 Partager</button>
  </div>
  <p class="field-label-inline" style="margin-top:14px;">PDF</p>
  <div class="export-buttons-row">
    <button type="button" id="btnExportPdf" class="btn btn-export gold">🖨️ Télécharger</button>
    <button type="button" id="btnSharePdf" class="btn btn-export gold">📤 Partager</button>
  </div>`;
}

function render() {
  stepContainer.innerHTML = renderStep();
  gotoSelect.value = currentStep;
  const pct = Math.round((currentStep / (STEPS.length - 1)) * 100);
  progressBar.style.width = pct + "%";
  progressPct.textContent = pct + "%";
  btnPrev.disabled = currentStep === 0;
  btnNext.textContent = currentStep === STEPS.length - 1 ? "Terminé ✓" : "Suivant ▸";
  btnNext.disabled = currentStep === STEPS.length - 1;
  attachStepListeners();
}

function attachStepListeners() {
  const s = STEPS[currentStep].id;

  if (s === "niveau") {
    stepContainer.querySelectorAll("[data-niveau]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.niveau = btn.dataset.niveau;
        state.classe = "";
        state.matiere = "";
        render();
      });
    });
    const matiereSelect = document.getElementById("matiereSelect");
    if (matiereSelect) matiereSelect.addEventListener("change", async () => {
      state.matiere = matiereSelect.value;
      const tpl = await loadMatiereTemplate(state.matiere);
      if (tpl) {
        state.prerequis = tpl.prerequis || "";
        state.competenceVisee = tpl.competenceVisee || "";
        state.situationApprentissage = tpl.situationApprentissage || "";
        state.strategiePedagogique = tpl.strategiePedagogique || "";
        state.phases = tpl.phases && tpl.phases.length ? tpl.phases : defaultPhases();
      } else {
        state.phases = defaultPhases();
      }
      render();
    });
  }

  if (s === "entete") {
    bindInput("f-ficheNo", "ficheNo");
    bindInput("f-anneeScolaire", "anneeScolaire");
    bindInput("f-enseignant", "enseignant");
    bindInput("f-etablissement", "etablissement");
    bindInput("f-classe", "classe");
    bindInput("f-groupe", "groupe");
    bindInput("f-duree", "duree");
    bindInput("f-date", "date");
    const g = document.getElementById("f-garcons");
    const f = document.getElementById("f-filles");
    g.addEventListener("input", () => { state.garcons = g.value; updateTotalDisplay(); });
    f.addEventListener("input", () => { state.filles = f.value; updateTotalDisplay(); });
  }

  if (s === "lecon") {
    bindInput("f-themeNo", "themeNo");
    bindInput("f-semaine", "semaine");
    bindInput("f-intituleTheme", "intituleTheme");
    bindInput("f-activite", "activite");
    bindInput("f-titreLecon", "titreLeçon");
    bindInput("f-domaine", "domaine");
  }

  if (s === "elements") {
    stepContainer.querySelectorAll("[data-support]").forEach(btn => {
      btn.addEventListener("click", () => { state.typeSupport = btn.dataset.support; render(); });
    });
    bindInput("f-prerequis", "prerequis");
    bindInput("f-competenceVisee", "competenceVisee");
    bindPhrasesButton("prerequis");
    bindInput("f-supportTexteContenu", "supportTexteContenu");
    bindInput("f-supportAudioLien", "supportAudioLien");
    bindInput("f-supportVideoLien", "supportVideoLien");
    const texteFichierInput = document.getElementById("f-supportTexteFichier");
    if (texteFichierInput) texteFichierInput.addEventListener("change", () => {
      const file = texteFichierInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.supportTexteFichierNom = file.name;
        state.supportTexteFichierData = reader.result;
        render();
      };
      reader.readAsDataURL(file);
    });
    const imageInput = document.getElementById("f-supportImage");
    if (imageInput) imageInput.addEventListener("change", () => {
      const file = imageInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.supportImageNom = file.name;
        state.supportImageData = reader.result;
        render();
      };
      reader.readAsDataURL(file);
    });
    stepContainer.querySelectorAll(".cap-input").forEach(inp => {
      inp.addEventListener("input", () => {
        const idx = parseInt(inp.closest(".cap-row").dataset.capIndex, 10);
        state.capacites[idx][inp.dataset.field] = inp.value;
      });
    });
    stepContainer.querySelectorAll("[data-remove]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.capacites.splice(parseInt(btn.dataset.remove, 10), 1);
        render();
      });
    });
    const addBtn = document.getElementById("addCapRow");
    if (addBtn) addBtn.addEventListener("click", () => {
      state.capacites.push({ capacite: "", contenu: "" });
      render();
    });
  }

  if (s === "situation") {
    bindInput("f-situationApprentissage", "situationApprentissage");
    bindInput("f-strategiePedagogique", "strategiePedagogique");
    bindPhrasesButton("situation_apprentissage");
    bindPhrasesButton("strategie_pedagogique");
  }

  if (s === "deroulement") {
    updateDureeTracker();
    stepContainer.querySelectorAll(".phase-input").forEach(inp => {
      inp.addEventListener("input", () => {
        const idx = parseInt(inp.closest(".phase-card").dataset.phaseIndex, 10);
        state.phases[idx][inp.dataset.field] = inp.value;
        if (inp.dataset.field === "duree") updateDureeTracker();
        saveMatiereTemplate(state.matiere, state);
      });
    });
    stepContainer.querySelectorAll(".sub-input").forEach(inp => {
      inp.addEventListener("input", () => {
        const card = inp.closest(".phase-card");
        const idx = parseInt(card.dataset.phaseIndex, 10);
        const si = parseInt(inp.closest(".sub-ligne").dataset.subIndex, 10);
        const field = inp.dataset.field === "activite" ? "profActivite" : inp.dataset.field;
        state.phases[idx].subLignes[si][field] = inp.value;
        if (inp.dataset.field === "duree") updateDureeTracker();
        saveMatiereTemplate(state.matiere, state);
      });
    });
    state.phases.forEach((p, idx) => {
      if (p.type === "institutionnalisation") {
        attachRichEditor(`inst-${idx}`, html => {
          state.phases[idx].activiteCommune = html;
          saveMatiereTemplate(state.matiere, state);
        });
      } else if (p.type === "evaluation") {
        p.subLignes.forEach((sl, si) => {
          attachRichEditor(`eval-${idx}-${si}`, html => {
            state.phases[idx].subLignes[si].profActivite = html;
            saveMatiereTemplate(state.matiere, state);
          });
        });
      }
    });
    stepContainer.querySelectorAll(".phase-support-check").forEach(chk => {
      chk.addEventListener("change", () => {
        const idx = parseInt(chk.closest(".phase-card").dataset.phaseIndex, 10);
        const val = chk.value;
        const arr = state.phases[idx].support;
        if (chk.checked) { if (!arr.includes(val)) arr.push(val); }
        else { state.phases[idx].support = arr.filter(v => v !== val); }
        saveMatiereTemplate(state.matiere, state);
      });
    });
    stepContainer.querySelectorAll("[data-modalite]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.closest(".phase-card").dataset.phaseIndex, 10);
        state.phases[idx].modalite = btn.dataset.modalite;
        render();
        saveMatiereTemplate(state.matiere, state);
      });
    });
    stepContainer.querySelectorAll("[data-remove-phase]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.phases.splice(parseInt(btn.dataset.removePhase, 10), 1);
        render();
        saveMatiereTemplate(state.matiere, state);
      });
    });
    stepContainer.querySelectorAll("[data-move-up]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.moveUp, 10);
        if (idx > 0) {
          [state.phases[idx - 1], state.phases[idx]] = [state.phases[idx], state.phases[idx - 1]];
          render();
          saveMatiereTemplate(state.matiere, state);
        }
      });
    });
    stepContainer.querySelectorAll("[data-move-down]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.moveDown, 10);
        if (idx < state.phases.length - 1) {
          [state.phases[idx + 1], state.phases[idx]] = [state.phases[idx], state.phases[idx + 1]];
          render();
          saveMatiereTemplate(state.matiere, state);
        }
      });
    });
    stepContainer.querySelectorAll("[data-insert-after]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.insertAfter, 10);
        state.phases.splice(idx + 1, 0, makeNormalPhase("", false));
        render();
        saveMatiereTemplate(state.matiere, state);
      });
    });
    const addPhaseBtn = document.getElementById("addPhaseBtn");
    if (addPhaseBtn) addPhaseBtn.addEventListener("click", () => {
      state.phases.push(makeNormalPhase("", false));
      render();
      saveMatiereTemplate(state.matiere, state);
    });
  }

  if (s === "export") {
    document.getElementById("btnPreview").addEventListener("click", openPreview);
    document.getElementById("btnExportWord").addEventListener("click", () => exportWord("download"));
    document.getElementById("btnShareWord").addEventListener("click", () => exportWord("share"));
    document.getElementById("btnExportPdf").addEventListener("click", () => exportPdf("download"));
    document.getElementById("btnSharePdf").addEventListener("click", () => exportPdf("share"));
  }
}

function updateDureeTracker() {
  const tracker = document.getElementById("dureeTracker");
  if (!tracker) return;
  const total = parseDureeTotal();
  const used = state.phases.reduce((sum, p) => {
    if (p.type === "evaluation") return sum + p.subLignes.reduce((s2, sl) => s2 + parsePhaseMinutes(sl.duree), 0);
    return sum + parsePhaseMinutes(p.duree);
  }, 0);
  const diff = total - used;
  let statusClass = "duree-ok";
  let message = `${used} min sur ${total} min utilisées — le compte est bon.`;
  if (diff > 0) { statusClass = "duree-under"; message = `${used} min sur ${total} min — il reste ${diff} min à répartir.`; }
  if (diff < 0) { statusClass = "duree-over"; message = `${used} min sur ${total} min — dépassement de ${-diff} min.`; }
  tracker.innerHTML = `<div class="duree-tracker ${statusClass}">${message}</div>`;
}

const AUTOSAVE_FIELDS = ["prerequis", "competenceVisee", "situationApprentissage", "strategiePedagogique"];

function bindInput(id, key) {
  const el = document.getElementById(id);
  if (el) el.addEventListener("input", () => {
    state[key] = el.value;
    if (AUTOSAVE_FIELDS.includes(key)) saveMatiereTemplate(state.matiere, state);
  });
}

function updateTotalDisplay() {
  const total = (parseInt(state.garcons) || 0) + (parseInt(state.filles) || 0);
  const el = document.querySelector(".effectif-total strong");
  if (el) el.textContent = total;
}

function bindPhrasesButton(bankKey) {
  const btn = stepContainer.querySelector(`[data-phrases="${bankKey}"]`);
  if (!btn) return;
  btn.addEventListener("click", () => {
    const listEl = document.getElementById(`phrases-${bankKey}`);
    if (listEl.style.display === "block") { listEl.style.display = "none"; return; }
    listEl.innerHTML = PHRASES_TYPES[bankKey].map(p => `<button type="button" data-phrase="${encodeURIComponent(p)}">${p}</button>`).join("");
    listEl.style.display = "block";
    listEl.querySelectorAll("button").forEach(pBtn => {
      pBtn.addEventListener("click", () => {
        const targetId = btn.dataset.target;
        const targetEl = document.getElementById(targetId);
        targetEl.value = decodeURIComponent(pBtn.dataset.phrase);
        targetEl.dispatchEvent(new Event("input"));
        listEl.style.display = "none";
      });
    });
  });
}

// ---------- EXPORT WORD ----------
function dataUrlToUint8Array(dataUrl) {
  const base64 = dataUrl.split(",")[1];
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function getImageDimensions(dataUrl) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve({ w: img.naturalWidth || 300, h: img.naturalHeight || 200 });
    img.onerror = () => resolve({ w: 300, h: 200 });
    img.src = dataUrl;
  });
}

async function buildSupportParagraphs(docx) {
  const { Paragraph, TextRun, ImageRun } = docx;
  const out = [];
  if (state.typeSupport === "Texte") {
    if (state.supportTexteContenu) {
      out.push(new Paragraph({ children: [new TextRun({ text: "Texte du support :", bold: true })] }));
      out.push(new Paragraph({ text: state.supportTexteContenu }));
    }
    if (state.supportTexteFichierNom) {
      out.push(new Paragraph({ children: [new TextRun({ text: `📎 Document joint : ${state.supportTexteFichierNom}`, italics: true })] }));
    }
  } else if (state.typeSupport === "Image" && state.supportImageData) {
    const dims = await getImageDimensions(state.supportImageData);
    const maxW = 380;
    const width = Math.min(maxW, dims.w);
    const height = Math.round(width * (dims.h / dims.w));
    out.push(new Paragraph({
      children: [new ImageRun({ data: dataUrlToUint8Array(state.supportImageData), transformation: { width, height } })]
    }));
  } else if (state.typeSupport === "Audio" && state.supportAudioLien) {
    out.push(new Paragraph({ children: [new TextRun({ text: `🔊 Lien audio : ${state.supportAudioLien}` })] }));
  } else if (state.typeSupport === "Vidéo" && state.supportVideoLien) {
    out.push(new Paragraph({ children: [new TextRun({ text: `🎬 Lien vidéo : ${state.supportVideoLien}` })] }));
  }
  return out;
}

async function exportWord(mode) {
  const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, HeadingLevel, ImageRun, BorderStyle, AlignmentType, ShadingType } = docx;

  const NAVY = "173A5E";
  const NAVY_LIGHT = "E4EBF3";
  const shadeFill = (color) => ({ type: ShadingType.CLEAR, color: "auto", fill: color });

  const cell = (text, opts = {}) => new TableCell({
    width: { size: 50, type: WidthType.PERCENTAGE },
    shading: opts.shade ? shadeFill(opts.shade) : undefined,
    children: [new Paragraph({ children: [new TextRun({ text, bold: opts.bold || false, color: opts.white ? "FFFFFF" : undefined })] })]
  });

  const noBorder = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
  const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder, insideHorizontal: noBorder, insideVertical: noBorder };
  const labelValue = (label, value, white) => new Paragraph({ children: [
    new TextRun({ text: `${label} : `, bold: true, color: white ? "FFFFFF" : undefined }), new TextRun({ text: String(value ?? ""), color: white ? "FFFFFF" : undefined })
  ]});
  const doubleRule = () => new Paragraph({
    spacing: { before: 60, after: 120 },
    border: { bottom: { style: BorderStyle.DOUBLE, size: 4, color: "000000" } },
    children: [new TextRun("")]
  });
  const totalEffectif = (parseInt(state.garcons) || 0) + (parseInt(state.filles) || 0);

  const enteteTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE }, borders: noBorders,
    rows: [
      new TableRow({ children: [
        new TableCell({ width:{size:50,type:WidthType.PERCENTAGE}, borders:noBorders, shading: shadeFill(NAVY), margins:{top:80,bottom:80,left:120,right:80}, children:[labelValue("FICHE N°", state.ficheNo, true)] }),
        new TableCell({ width:{size:50,type:WidthType.PERCENTAGE}, borders:noBorders, shading: shadeFill(NAVY), margins:{top:80,bottom:80,left:80,right:120}, children:[labelValue("ANNÉE SCOLAIRE", state.anneeScolaire, true)] })
      ]}),
      new TableRow({ children: [
        new TableCell({ width:{size:50,type:WidthType.PERCENTAGE}, borders:noBorders, shading: shadeFill(NAVY), margins:{top:80,bottom:80,left:120,right:80}, children:[labelValue("ENSEIGNANT(E)", state.enseignant, true)] }),
        new TableCell({ width:{size:50,type:WidthType.PERCENTAGE}, borders:noBorders, shading: shadeFill(NAVY), margins:{top:80,bottom:80,left:80,right:120}, children:[labelValue("ÉTABLISSEMENT", state.etablissement, true)] })
      ]}),
      new TableRow({ children: [
        new TableCell({ width:{size:50,type:WidthType.PERCENTAGE}, borders:noBorders, shading: shadeFill(NAVY), margins:{top:80,bottom:80,left:120,right:80}, children:[labelValue("CLASSE", state.classe, true)] }),
        new TableCell({ width:{size:50,type:WidthType.PERCENTAGE}, borders:noBorders, shading: shadeFill(NAVY), margins:{top:80,bottom:80,left:80,right:120}, children:[labelValue("EFFECTIF", `G=${state.garcons||0}   F=${state.filles||0}   T=${totalEffectif}`, true)] })
      ]}),
      new TableRow({ children: [
        new TableCell({ width:{size:50,type:WidthType.PERCENTAGE}, borders:noBorders, shading: shadeFill(NAVY), margins:{top:80,bottom:80,left:120,right:80}, children:[labelValue("DURÉE", state.duree, true)] }),
        new TableCell({ width:{size:50,type:WidthType.PERCENTAGE}, borders:noBorders, shading: shadeFill(NAVY), margins:{top:80,bottom:80,left:80,right:120}, children:[labelValue("DATE", state.date, true)] })
      ]})
    ]
  });

  const leconBlock = [
    labelValue("THÈME " + (state.themeNo || ""), state.intituleTheme),
    labelValue("SEMAINE", state.semaine),
    labelValue("ACTIVITÉ", state.activite),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "000000" } },
      spacing: { before: 100, after: 100 },
      children: [new TextRun({ text: `LEÇON : ${state.titreLeçon || ""}`, bold: true })]
    })
  ];

  const capsRows = [
    new TableRow({ children: [cell("CAPACITÉS", {bold:true, white:true, shade:NAVY}), cell("CONTENUS", {bold:true, white:true, shade:NAVY})] }),
    ...state.capacites.map(c => new TableRow({ children: [cell(c.capacite), cell(c.contenu)] }))
  ];
  const capsTable = new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: capsRows });

  const isFrancais = state.matiere === "Français";
  const nomAvecDuree = (nom, duree) => duree ? `${nom} (${duree})` : nom;

  // Largeurs de colonnes (%) : Phase et Support encore resserrés, Activités élargies
  const COLW = isFrancais
    ? { phase: 11, prof: 35, eleve: 35, modalite: 9, support: 10 }
    : { phase: 12, prof: 39, eleve: 39, support: 10 };
  const wCell = (w, children, opts = {}) => new TableCell({ width: { size: w, type: WidthType.PERCENTAGE }, shading: opts.shade ? shadeFill(opts.shade) : undefined, children });
  const wTextCell = (w, text, opts = {}) => wCell(w, [new Paragraph({ children: [new TextRun({ text: String(text || ""), bold: opts.bold || false, color: opts.white ? "FFFFFF" : undefined })] })], opts);

  const headerCells = [
    wTextCell(COLW.phase, "Phase / Moment didactique", {bold:true, white:true, shade:NAVY}),
    wTextCell(COLW.prof, "Activité du professeur", {bold:true, white:true, shade:NAVY}),
    wTextCell(COLW.eleve, "Activité de l'élève", {bold:true, white:true, shade:NAVY})
  ];
  if (isFrancais) headerCells.push(wTextCell(COLW.modalite, "Modalité", {bold:true, white:true, shade:NAVY}));
  headerCells.push(wTextCell(COLW.support, "Support", {bold:true, white:true, shade:NAVY}));
  const phaseHeaderRow = new TableRow({ children: headerCells });

  const phaseRows = [];
  state.phases.forEach(p => {
    const supportTxt = p.support.join(", ");
    if (p.type === "evaluation") {
      p.subLignes.forEach((sl, si) => {
        const rowCells = [];
        if (si === 0) rowCells.push(new TableCell({ rowSpan: p.subLignes.length, width: { size: COLW.phase, type: WidthType.PERCENTAGE }, shading: shadeFill(NAVY_LIGHT), children: [new Paragraph({ children: [new TextRun({ text: p.nom, bold: true })] })] }));
        rowCells.push(new TableCell({ columnSpan: 2, width: { size: COLW.prof + COLW.eleve, type: WidthType.PERCENTAGE }, shading: shadeFill(NAVY_LIGHT), children: [
          new Paragraph({ children: [new TextRun({ text: nomAvecDuree(sl.titre, sl.duree), bold: true })] }),
          ...htmlToDocxParagraphs(sl.profActivite, docx)
        ]}));
        if (isFrancais && si === 0) rowCells.push(new TableCell({ rowSpan: p.subLignes.length, width: { size: COLW.modalite, type: WidthType.PERCENTAGE }, shading: shadeFill(NAVY_LIGHT), children: [new Paragraph({ text: p.modalite || "" })] }));
        if (si === 0) rowCells.push(new TableCell({ rowSpan: p.subLignes.length, width: { size: COLW.support, type: WidthType.PERCENTAGE }, shading: shadeFill(NAVY_LIGHT), children: [new Paragraph({ text: supportTxt })] }));
        phaseRows.push(new TableRow({ children: rowCells }));
      });
    } else if (p.type === "institutionnalisation") {
      const rowCells = [wTextCell(COLW.phase, nomAvecDuree(p.nom, p.duree), {shade:NAVY_LIGHT})];
      rowCells.push(new TableCell({ columnSpan: 2, width: { size: COLW.prof + COLW.eleve, type: WidthType.PERCENTAGE }, shading: shadeFill(NAVY_LIGHT), children: htmlToDocxParagraphs(p.activiteCommune, docx) }));
      if (isFrancais) rowCells.push(wTextCell(COLW.modalite, p.modalite || "", {shade:NAVY_LIGHT}));
      rowCells.push(wTextCell(COLW.support, supportTxt, {shade:NAVY_LIGHT}));
      phaseRows.push(new TableRow({ children: rowCells }));
    } else {
      const rowCells = [wTextCell(COLW.phase, nomAvecDuree(p.nom, p.duree), {shade:NAVY_LIGHT}), wTextCell(COLW.prof, p.profActivite, {shade:NAVY_LIGHT}), wTextCell(COLW.eleve, p.eleveActivite, {shade:NAVY_LIGHT})];
      if (isFrancais) rowCells.push(wTextCell(COLW.modalite, p.modalite || "", {shade:NAVY_LIGHT}));
      rowCells.push(wTextCell(COLW.support, supportTxt, {shade:NAVY_LIGHT}));
      phaseRows.push(new TableRow({ children: rowCells }));
    }
  });
  const deroulementTable = new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: [phaseHeaderRow, ...phaseRows] });
  const supportParagraphs = await buildSupportParagraphs(docx);

  const doc = new Document({
    styles: {
      default: {
        document: { run: { font: "Times New Roman", size: 24, color: "000000" } }
      }
    },
    sections: [{
      children: [
        enteteTable,
        doubleRule(),
        ...leconBlock,
        doubleRule(),
        new Paragraph({ text: `Support : ${state.typeSupport || "—"}` }),
        ...supportParagraphs,
        new Paragraph({ text: `Prérequis : ${state.prerequis}` }),
        new Paragraph({ text: "" }),
        capsTable,
        new Paragraph({ text: "" }),
        new Paragraph({ children: [new TextRun({ text: "Compétence visée : ", bold: true }), new TextRun(state.competenceVisee)] }),
        new Paragraph({ children: [new TextRun({ text: "Situation d'apprentissage : ", bold: true }), new TextRun(state.situationApprentissage)] }),
        new Paragraph({ children: [new TextRun({ text: "Stratégie pédagogique et choix didactiques : ", bold: true }), new TextRun(state.strategiePedagogique)] }),
        doubleRule(),
        new Paragraph({ children: [new TextRun({ text: "DÉROULEMENT DE LA SÉANCE", bold: true })] }),
        new Paragraph({ text: "" }),
        deroulementTable,
        new Paragraph({ text: "" }),
        new Paragraph({ text: "PedagoFiche — +228 96 30 59 42 · leksservices@gmail.com", alignment: "center" })
      ]
    }]
  });

  const blob = await Packer.toBlob(doc);
  const filename = `${buildFicheFilename()}.docx`;
  await saveFiche(state);
  if (mode === "share") {
    await shareFile(blob, filename, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
  } else {
    downloadBlob(blob, filename);
  }
}

// ---------- EXPORT PDF ----------
async function exportPdf(mode) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFont("times", "normal");
  doc.setTextColor(0, 0, 0);
  let y = 18;
  const line = (text, size = 12, bold = false) => {
    doc.setFontSize(size);
    doc.setFont("times", bold ? "bold" : "normal");
    const split = doc.splitTextToSize(text, 180);
    doc.text(split, 15, y);
    y += 6 * split.length;
  };
  const labelAt = (label, value, x) => {
    doc.setFontSize(12);
    doc.setFont("times", "bold");
    const labelText = `${label} : `;
    doc.text(labelText, x, y);
    const w = doc.getTextWidth(labelText);
    doc.setFont("times", "normal");
    doc.text(String(value ?? ""), x + w, y);
  };
  const twoColRow = (l1, v1, l2, v2) => { labelAt(l1, v1, 15); labelAt(l2, v2, 108); y += 7; };
  const doubleRule = () => { doc.setLineWidth(0.3); doc.line(15, y, 195, y); doc.line(15, y + 1, 195, y + 1); y += 6; };
  const totalEff = (parseInt(state.garcons) || 0) + (parseInt(state.filles) || 0);

  twoColRow("FICHE N°", state.ficheNo, "ANNÉE SCOLAIRE", state.anneeScolaire);
  twoColRow("ENSEIGNANT(E)", state.enseignant, "ÉTABLISSEMENT", state.etablissement);
  twoColRow("CLASSE", state.classe, "EFFECTIF", `G=${state.garcons||0} F=${state.filles||0} T=${totalEff}`);
  twoColRow("DURÉE", state.duree, "DATE", state.date);
  doubleRule();
  labelAt("THÈME " + (state.themeNo || ""), state.intituleTheme, 15); y += 7;
  labelAt("SEMAINE", state.semaine, 15); y += 7;
  labelAt("ACTIVITÉ", state.activite, 15); y += 8;
  doc.setFont("times", "bold"); doc.setFontSize(12);
  const leconText = `LEÇON : ${state.titreLeçon || ""}`;
  doc.text(leconText, 105, y, { align: "center" });
  const tw = doc.getTextWidth(leconText);
  doc.line(105 - tw/2, y + 1.5, 105 + tw/2, y + 1.5);
  y += 8;
  doubleRule();
  line(`Support : ${state.typeSupport || "—"}`);
  if (state.typeSupport === "Texte" && state.supportTexteContenu) line(state.supportTexteContenu);
  if (state.typeSupport === "Texte" && state.supportTexteFichierNom) line(`📎 Document joint : ${state.supportTexteFichierNom}`);
  if (state.typeSupport === "Audio" && state.supportAudioLien) line(`🔊 Lien audio : ${state.supportAudioLien}`);
  if (state.typeSupport === "Vidéo" && state.supportVideoLien) line(`🎬 Lien vidéo : ${state.supportVideoLien}`);
  if (state.typeSupport === "Image" && state.supportImageData) {
    const dims = await getImageDimensions(state.supportImageData);
    const maxWmm = 120;
    const wMm = Math.min(maxWmm, dims.w / 4);
    const hMm = wMm * (dims.h / dims.w);
    if (y + hMm > 275) { doc.addPage(); y = 15; }
    const fmt = state.supportImageData.includes("image/png") ? "PNG" : "JPEG";
    doc.addImage(state.supportImageData, fmt, 15, y, wMm, hMm);
    y += hMm + 6;
  }
  line(`Prérequis : ${state.prerequis}`);
  y += 2;
  line("Capacités / Contenus :", 11, true);
  state.capacites.forEach(c => line(`- ${c.capacite}  →  ${c.contenu}`));
  y += 2;
  line(`Compétence visée : ${state.competenceVisee}`);
  line(`Situation d'apprentissage : ${state.situationApprentissage}`);
  line(`Stratégie pédagogique : ${state.strategiePedagogique}`);
  y += 4;
  line("DÉROULEMENT DE LA SÉANCE", 11, true);
  const isFrancaisPdf = state.matiere === "Français";
  state.phases.forEach((p, i) => {
    if (y > 265) { doc.addPage(); y = 15; }
    if (p.type === "evaluation") {
      line(`Phase ${i + 1} — ${p.nom}`, 10.5, true);
      p.subLignes.forEach(sl => {
        line(`${sl.titre}${sl.duree ? " (" + sl.duree + ")" : ""} : ${htmlToPlainText(sl.profActivite) || "—"}`);
      });
    } else if (p.type === "institutionnalisation") {
      line(`Phase ${i + 1} — ${p.nom}${p.duree ? " (" + p.duree + ")" : ""}`, 10.5, true);
      line(`${htmlToPlainText(p.activiteCommune) || "—"}`);
    } else {
      line(`Phase ${i + 1} — ${p.nom || "—"}${p.duree ? " (" + p.duree + ")" : ""}`, 10.5, true);
      line(`Professeur : ${p.profActivite || "—"}`);
      line(`Élève : ${p.eleveActivite || "—"}`);
    }
    if (isFrancaisPdf && p.modalite) line(`Modalité : ${p.modalite}`);
    line(`Support : ${p.support.join(", ") || "—"}`);
    y += 2;
  });
  y += 4;
  line("PedagoFiche — +228 96 30 59 42 · leksservices@gmail.com", 9);
  const filename = `${buildFicheFilename()}.pdf`;
  await saveFiche(state);
  if (mode === "share") {
    await shareFile(doc.output("blob"), filename, "application/pdf");
  } else {
    doc.save(filename);
  }
}

async function shareFile(blob, filename, mimeType) {
  const file = new File([blob], filename, { type: mimeType });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: filename });
      return;
    } catch (e) { /* utilisateur a annulé ou erreur : on retombe sur le téléchargement */ }
  }
  downloadBlob(blob, filename);
}

function sanitizeFilenamePart(text) {
  return (text || "")
    .trim()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // enlève les accents
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildFicheFilename() {
  const domainePart = state.domaine ? sanitizeFilenamePart(state.domaine) + "_" : "";
  const titrePart = sanitizeFilenamePart(state.titreLeçon);
  if (!titrePart) return `Fiche_${state.ficheNo || "sans-titre"}`;
  return `${domainePart}${titrePart}`;
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// ---------- PRÉVISUALISATION ----------
function openPreview() {
  const overlay = document.getElementById("previewOverlay");
  overlay.innerHTML = buildPreviewHTML();
  overlay.style.display = "block";
  document.getElementById("btnClosePreview").addEventListener("click", () => overlay.style.display = "none");
}

function buildPreviewHTML() {
  const isFrancais = state.matiere === "Français";
  const totalEff = (parseInt(state.garcons) || 0) + (parseInt(state.filles) || 0);
  const lv = (label, value) => `<p class="pv-lv"><strong>${label} :</strong> ${value || ""}</p>`;

  let supportHtml = "";
  if (state.typeSupport === "Texte") {
    if (state.supportTexteContenu) supportHtml += `<p><strong>Texte du support :</strong></p><p>${state.supportTexteContenu}</p>`;
    if (state.supportTexteFichierNom) supportHtml += `<p>📎 Document joint : ${state.supportTexteFichierNom}</p>`;
  } else if (state.typeSupport === "Image" && state.supportImageData) {
    supportHtml += `<img src="${state.supportImageData}" style="max-width:100%; margin:6px 0;">`;
  } else if (state.typeSupport === "Audio" && state.supportAudioLien) {
    supportHtml += `<p>🔊 Lien audio : ${state.supportAudioLien}</p>`;
  } else if (state.typeSupport === "Vidéo" && state.supportVideoLien) {
    supportHtml += `<p>🎬 Lien vidéo : ${state.supportVideoLien}</p>`;
  }

  const capsRows = state.capacites.map(c => `<tr><td>${c.capacite}</td><td>${c.contenu}</td></tr>`).join("");

  const phaseRows = state.phases.map(p => {
    const supportTxt = p.support.join(", ");
    if (p.type === "evaluation") {
      return p.subLignes.map((sl, si) => `
        <tr class="pv-phase-row">
          ${si === 0 ? `<td rowspan="${p.subLignes.length}"><strong>${p.nom}</strong></td>` : ""}
          <td colspan="2"><strong>${sl.titre}${sl.duree ? " (" + sl.duree + ")" : ""}</strong><br>${sl.profActivite || ""}</td>
          ${isFrancais && si === 0 ? `<td rowspan="${p.subLignes.length}">${p.modalite || ""}</td>` : ""}
          ${si === 0 ? `<td rowspan="${p.subLignes.length}">${supportTxt}</td>` : ""}
        </tr>`).join("");
    }
    if (p.type === "institutionnalisation") {
      return `<tr class="pv-phase-row">
        <td>${p.nom}${p.duree ? " (" + p.duree + ")" : ""}</td>
        <td colspan="2">${p.activiteCommune || ""}</td>
        ${isFrancais ? `<td>${p.modalite || ""}</td>` : ""}
        <td>${supportTxt}</td>
      </tr>`;
    }
    return `<tr class="pv-phase-row">
      <td>${p.nom || ""}${p.duree ? " (" + p.duree + ")" : ""}</td>
      <td>${p.profActivite || ""}</td>
      <td>${p.eleveActivite || ""}</td>
      ${isFrancais ? `<td>${p.modalite || ""}</td>` : ""}
      <td>${supportTxt}</td>
    </tr>`;
  }).join("");

  return `
  <div class="overlay-header">
    <h2>👁️ Prévisualisation</h2>
    <button id="btnClosePreview" class="overlay-close">← Retour</button>
  </div>
  <div class="overlay-body">
    <div class="pv-page">
      <table class="pv-entete">
        <tr><td>${lv("FICHE N°", state.ficheNo)}</td><td>${lv("ANNÉE SCOLAIRE", state.anneeScolaire)}</td></tr>
        <tr><td>${lv("ENSEIGNANT(E)", state.enseignant)}</td><td>${lv("ÉTABLISSEMENT", state.etablissement)}</td></tr>
        <tr><td>${lv("CLASSE", state.classe)}</td><td>${lv("EFFECTIF", `G=${state.garcons||0} F=${state.filles||0} T=${totalEff}`)}</td></tr>
        <tr><td>${lv("DURÉE", state.duree)}</td><td>${lv("DATE", state.date)}</td></tr>
      </table>
      <hr class="pv-double">
      ${lv("THÈME " + (state.themeNo || ""), state.intituleTheme)}
      ${lv("SEMAINE", state.semaine)}
      ${lv("ACTIVITÉ", state.activite)}
      <p class="pv-lecon">LEÇON : ${state.titreLeçon || ""}</p>
      <hr class="pv-double">
      <p><strong>Support :</strong> ${state.typeSupport || "—"}</p>
      ${supportHtml}
      <p><strong>Prérequis :</strong> ${state.prerequis || ""}</p>
      <table class="pv-table">
        <tr><th>Capacités</th><th>Contenus</th></tr>
        ${capsRows}
      </table>
      <p><strong>Compétence visée :</strong> ${state.competenceVisee || ""}</p>
      <p><strong>Situation d'apprentissage :</strong> ${state.situationApprentissage || ""}</p>
      <p><strong>Stratégie pédagogique et choix didactiques :</strong> ${state.strategiePedagogique || ""}</p>
      <hr class="pv-double">
      <p class="pv-titre-section">DÉROULEMENT DE LA SÉANCE</p>
      <table class="pv-table pv-deroulement">
        <colgroup>
          <col style="width:${isFrancais ? 14 : 15}%">
          <col style="width:${isFrancais ? 31 : 36}%">
          <col style="width:${isFrancais ? 31 : 36}%">
          ${isFrancais ? '<col style="width:11%">' : ""}
          <col style="width:${isFrancais ? 13 : 13}%">
        </colgroup>
        <tr>
          <th>Phase / Moment didactique</th><th>Activité du professeur</th><th>Activité de l'élève</th>
          ${isFrancais ? "<th>Modalité</th>" : ""}
          <th>Support</th>
        </tr>
        ${phaseRows}
      </table>
      <p class="pv-footer">PedagoFiche — +228 96 30 59 42 · leksservices@gmail.com</p>
    </div>
  </div>`;
}

// ---------- MES FICHES ----------
async function openMesFiches() {
  const overlay = document.getElementById("mesFichesOverlay");
  const fiches = await listFiches();
  overlay.innerHTML = renderMesFichesTree(fiches);
  overlay.style.display = "block";
  document.getElementById("btnCloseMesFiches").addEventListener("click", () => overlay.style.display = "none");
  overlay.querySelectorAll("[data-open-fiche]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const fiche = fiches.find(f => f.id === btn.dataset.openFiche);
      if (fiche) {
        Object.assign(state, fiche.state);
        state.ficheId = fiche.id;
        currentStep = STEPS.findIndex(s => s.id === "export");
        overlay.style.display = "none";
        render();
      }
    });
  });
  overlay.querySelectorAll("[data-del-fiche]").forEach(btn => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      await deleteFiche(btn.dataset.delFiche);
      openMesFiches();
    });
  });
}

function renderMesFichesTree(fiches) {
  let body;
  if (!fiches.length) {
    body = `<p class="empty-state">Aucune fiche enregistrée pour l'instant.<br>Les fiches exportées apparaîtront ici automatiquement.</p>`;
  } else {
    const tree = {};
    fiches.forEach(f => {
      const niveauLabel = f.niveau === "lycee" ? "Lycée" : "Collège";
      tree[niveauLabel] = tree[niveauLabel] || {};
      tree[niveauLabel][f.classe || "—"] = tree[niveauLabel][f.classe || "—"] || {};
      const matiereKey = f.domaine ? `${f.matiere} — ${f.domaine}` : (f.matiere || "—");
      tree[niveauLabel][f.classe || "—"][matiereKey] = tree[niveauLabel][f.classe || "—"][matiereKey] || [];
      tree[niveauLabel][f.classe || "—"][matiereKey].push(f);
    });
    body = Object.keys(tree).map(niveau => `
      <details class="tree-group" open>
        <summary>${niveau}</summary>
        ${Object.keys(tree[niveau]).map(classe => `
          <details class="tree-group">
            <summary style="margin-left:10px; font-weight:500;">${classe}</summary>
            ${Object.keys(tree[niveau][classe]).map(matiere => `
              <details class="tree-group" open>
                <summary style="margin-left:20px; font-weight:500;">${matiere}</summary>
                ${tree[niveau][classe][matiere].map(f => `
                  <div class="fiche-item">
                    <span>${f.titre}</span>
                    <span>
                      <button type="button" data-open-fiche="${f.id}">Ouvrir</button>
                      <button type="button" class="del-fiche" data-del-fiche="${f.id}">Suppr.</button>
                    </span>
                  </div>`).join("")}
              </details>`).join("")}
          </details>`).join("")}
      </details>`).join("");
  }
  return `
  <div class="overlay-header">
    <h2>📁 Mes fiches</h2>
    <button id="btnCloseMesFiches" class="overlay-close">✕ Fermer</button>
  </div>
  <div class="overlay-body">${body}</div>`;
}

document.getElementById("btnMesFiches").addEventListener("click", openMesFiches);

render();

// Enregistrement du service worker (mode hors ligne)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}
