const DB_NAME = 'cbse-class10-study-tracker';
const DB_VERSION = 1;
const STORE = 'app-state';

export function defaultState() {
  return {
    schemaVersion: 1,
    progress: {},
    tasks: [],
    planner: {},
    revisions: [],
    timeEntries: [],
    reports: {},
    customSubjects: [],
    theme: {accent:'#8b7bff',text:'#e9e8f4',background:'#0b1020',card:'#151d33',transparency:96},
    preferences: {motion:true},
    timer: null,
    updatedAt: new Date().toISOString()
  };
}

let dbPromise;
function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) return reject(new Error('IndexedDB is unavailable'));
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open local database'));
  });
  return dbPromise;
}

export async function loadState() {
  try {
    const db = await openDB();
    const saved = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).get('root');
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    if (saved) return { ...defaultState(), ...saved };
  } catch (error) {
    console.warn('IndexedDB read fallback:', error);
  }
  try {
    const saved = JSON.parse(localStorage.getItem('cbse-study-state') || 'null');
    return saved ? { ...defaultState(), ...saved } : defaultState();
  } catch {
    return defaultState();
  }
}

export async function saveState(state) {
  state.updatedAt = new Date().toISOString();
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(state, 'root');
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error || new Error('Database write failed'));
      tx.onabort = () => reject(tx.error || new Error('Database write aborted'));
    });
    return 'IndexedDB';
  } catch (error) {
    console.warn('IndexedDB write fallback:', error);
    localStorage.setItem('cbse-study-state', JSON.stringify(state));
    return 'Local storage fallback';
  }
}

export function validateBackup(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return 'The backup must be a JSON object.';
  if (data.schemaVersion !== 1) return 'Unsupported backup version. Import a backup exported by this app.';
  for (const key of ['progress','tasks','planner','revisions','timeEntries','reports','theme']) {
    if (!(key in data)) return `Backup is missing the “${key}” section.`;
  }
  if (!Array.isArray(data.tasks) || !Array.isArray(data.revisions) || !Array.isArray(data.timeEntries)) return 'Tasks, revisions and time entries must be arrays.';
  if (typeof data.progress !== 'object' || typeof data.planner !== 'object' || typeof data.reports !== 'object') return 'One or more backup sections have an invalid format.';
  return null;
}
