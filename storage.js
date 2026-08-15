// PedagoFiche — stockage interne (IndexedDB)
// Deux magasins : "fiches" (fiches enregistrées, arborescence virtuelle)
// et "matiereTemplates" (dernier contenu réutilisable par matière).

const DB_NAME = "pedagofiche-db";
const DB_VERSION = 1;
let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains("fiches")) {
        db.createObjectStore("fiches", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("matiereTemplates")) {
        db.createObjectStore("matiereTemplates", { keyPath: "matiere" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

async function idbPut(storeName, value) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readwrite");
    tx.objectStore(storeName).put(value);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

async function idbGet(storeName, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readonly");
    const req = tx.objectStore(storeName).get(key);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function idbGetAll(storeName) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readonly");
    const req = tx.objectStore(storeName).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

async function idbDelete(storeName, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readwrite");
    tx.objectStore(storeName).delete(key);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

// ---- API métier ----

// Champs réutilisables d'une matière à l'autre (au retour sur la même matière)
const TEMPLATE_FIELDS = [
  "prerequis", "competenceVisee", "situationApprentissage",
  "strategiePedagogique", "phases"
];

async function saveMatiereTemplate(matiere, state) {
  if (!matiere) return;
  const data = { matiere };
  TEMPLATE_FIELDS.forEach(f => data[f] = JSON.parse(JSON.stringify(state[f])));
  await idbPut("matiereTemplates", data);
}

async function loadMatiereTemplate(matiere) {
  if (!matiere) return null;
  return idbGet("matiereTemplates", matiere);
}

async function saveFiche(state) {
  const id = state.ficheId || (Date.now() + "-" + Math.random().toString(36).slice(2, 8));
  const record = {
    id,
    niveau: state.niveau,
    classe: state.classe,
    matiere: state.matiere,
    domaine: state.domaine || "",
    titre: state.titreLeçon || "(sans titre)",
    savedAt: new Date().toISOString(),
    state: JSON.parse(JSON.stringify(state))
  };
  await idbPut("fiches", record);
  return id;
}

async function listFiches() {
  return idbGetAll("fiches");
}

async function deleteFiche(id) {
  return idbDelete("fiches", id);
}
