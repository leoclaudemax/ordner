const ROOT_ID = "root";
const DB_NAME = "classeur-offline";
const DB_VERSION = 1;
const STORE = "items";

const STARTER_FOLDERS = [
  "Identité",
  "Santé",
  "Banque",
  "Logement",
  "Travail",
  "Impôts",
  "Assurances",
  "À classer",
  "Archives"
];

const ICONS = {
  archive: '<path d="M3 7h18"/><path d="M5 7l1.2 12h11.6L19 7"/><path d="M8 7V4h8v3"/><path d="M9 11h6"/>',
  bold: '<path d="M7 5h6a3 3 0 0 1 0 6H7z"/><path d="M7 11h7a3 3 0 0 1 0 6H7z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>',
  "file-plus": '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M12 18v-6"/><path d="M9 15h6"/>',
  "file-text": '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8"/><path d="M8 17h6"/>',
  "file-up": '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M12 18v-6"/><path d="m9 15 3-3 3 3"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  "folder-plus": '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 11v6"/><path d="M9 14h6"/>',
  "folder-tree": '<path d="M3 5a2 2 0 0 1 2-2h4l2 2h4a2 2 0 0 1 2 2v2H3z"/><path d="M3 9v4a2 2 0 0 0 2 2h6"/><path d="M13 14h8"/><path d="M17 10v8"/><path d="M13 20h8"/>',
  grid: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/>',
  heading: '<path d="M6 5v14"/><path d="M18 5v14"/><path d="M6 12h12"/>',
  image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="1.5"/><path d="m21 15-5-5L5 19"/>',
  italic: '<path d="M19 4h-9"/><path d="M14 20H5"/><path d="M15 4 9 20"/>',
  list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  more: '<circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>',
  ordered: '<path d="M10 6h11"/><path d="M10 12h11"/><path d="M10 18h11"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M4 14h2l-2 4h2"/>',
  paragraph: '<path d="M13 4v16"/><path d="M17 4v16"/><path d="M19 4H9a4 4 0 0 0 0 8h4"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  scan: '<path d="M7 3H5a2 2 0 0 0-2 2v2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4"/><path d="m15.4 6.5-6.8 4"/>',
  star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1-4.4-4.3 6.1-.9z"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 15h10l1-15"/>',
  underline: '<path d="M6 4v6a6 6 0 0 0 12 0V4"/><path d="M4 21h16"/>',
  upload: '<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M5 3h14"/>'
};

const state = {
  db: null,
  items: [],
  currentFolderId: localStorage.getItem("classeur.currentFolder") || ROOT_ID,
  selectedId: null,
  multiSelected: new Set(),
  currentView: "folder",
  query: "",
  viewMode: localStorage.getItem("classeur.viewMode") || "grid",
  deferredInstallPrompt: null,
  saveTimer: null,
  pendingImportParentId: null,
  addMenuOpen: false,
  draggingItemId: null,
  longPressTimer: null,
  longPressTriggered: false
};

const fileUrls = new Map();

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

document.addEventListener("DOMContentLoaded", boot);

async function boot() {
  injectIcons();
  wireEvents();
  await openDatabase();
  await ensureStarterContent();
  await loadItems();
  updateNetworkStatus();
  registerServiceWorker();
  render();
  requestPersistentStorage();
  updateStorageMeter();
}

function injectIcons(root = document) {
  $$("[data-icon]", root).forEach((el) => {
    el.innerHTML = icon(el.dataset.icon);
  });
}

function icon(name) {
  const body = ICONS[name] || ICONS.file;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

function wireEvents() {
  document.addEventListener("click", onClick);
  document.addEventListener("input", onInput);
  document.addEventListener("change", onChange);
  document.addEventListener("focusout", onFocusOut);
  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("contextmenu", onContextMenu);
  window.addEventListener("online", updateNetworkStatus);
  window.addEventListener("offline", updateNetworkStatus);
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    state.deferredInstallPrompt = event;
    $("#installButton").hidden = false;
  });
  $("#fileInput").addEventListener("change", (event) => importFiles(event.target.files));
  $("#scanInput").addEventListener("change", (event) => importFiles(event.target.files, true));
  $("#backupInput").addEventListener("change", (event) => importBackup(event.target.files?.[0]));
  setupDragAndDrop();
}

async function openDatabase() {
  state.db = await new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: "id" });
        store.createIndex("parentId", "parentId", { unique: false });
        store.createIndex("favorite", "favorite", { unique: false });
        store.createIndex("updatedAt", "updatedAt", { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function store(mode = "readonly") {
  return state.db.transaction(STORE, mode).objectStore(STORE);
}

function dbGet(id) {
  return new Promise((resolve, reject) => {
    const request = store().get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function dbGetAll() {
  return new Promise((resolve, reject) => {
    const request = store().getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function dbPut(item) {
  return new Promise((resolve, reject) => {
    const request = store("readwrite").put(item);
    request.onsuccess = () => resolve(item);
    request.onerror = () => reject(request.error);
  });
}

function dbPutMany(items) {
  return new Promise((resolve, reject) => {
    const tx = state.db.transaction(STORE, "readwrite");
    const objectStore = tx.objectStore(STORE);
    items.forEach((item) => objectStore.put(item));
    tx.oncomplete = () => resolve(items);
    tx.onerror = () => reject(tx.error);
  });
}

function dbDeleteMany(ids) {
  return new Promise((resolve, reject) => {
    const tx = state.db.transaction(STORE, "readwrite");
    const objectStore = tx.objectStore(STORE);
    ids.forEach((id) => objectStore.delete(id));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function ensureStarterContent() {
  const root = await dbGet(ROOT_ID);
  if (root) return;
  const now = Date.now();
  const items = [
    {
      id: ROOT_ID,
      type: "folder",
      name: "Mes documents",
      parentId: null,
      favorite: false,
      createdAt: now,
      updatedAt: now
    },
    ...STARTER_FOLDERS.map((name, index) => ({
      id: makeId(),
      type: "folder",
      name,
      parentId: ROOT_ID,
      favorite: false,
      createdAt: now + index,
      updatedAt: now + index
    }))
  ];
  await dbPutMany(items);
}

async function loadItems() {
  state.items = await dbGetAll();
  if (!byId(state.currentFolderId)) state.currentFolderId = ROOT_ID;
}

async function requestPersistentStorage() {
  try {
    if (navigator.storage?.persisted && navigator.storage?.persist) {
      const persisted = await navigator.storage.persisted();
      if (!persisted) await navigator.storage.persist();
    }
  } catch {}
}

async function updateStorageMeter() {
  if (!navigator.storage?.estimate) return;
  try {
    const estimate = await navigator.storage.estimate();
    const usage = estimate.usage || 0;
    const quota = estimate.quota || 0;
    const meter = $("#storageMeter");
    const fill = $("#storageMeterFill");
    const text = $("#storageMeterText");
    if (!quota) {
      meter.hidden = true;
      $("#storageStatus").textContent = `Hors ligne · ${formatBytes(usage)}`;
      return;
    }
    const ratio = Math.min(usage / quota, 1);
    meter.hidden = false;
    fill.style.width = `${(ratio * 100).toFixed(1)}%`;
    text.textContent = `${formatBytes(usage)} / ${formatBytes(quota)}`;
    meter.classList.toggle("is-warning", ratio > 0.7 && ratio <= 0.9);
    meter.classList.toggle("is-critical", ratio > 0.9);
    $("#storageStatus").textContent = ratio > 0.9 ? "Espace presque plein" : "Disponible hors ligne";
  } catch {}
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("./service-worker.js").catch(() => {
    toast("Le cache hors ligne n'a pas pu être activé.");
  });
}

function updateNetworkStatus() {
  document.body.classList.toggle("is-offline", !navigator.onLine);
}

function render() {
  validateSelection();
  renderNavigation();
  renderTree();
  renderHeader();
  renderItems();
  renderDetail();
  renderSelectionBar();
  document.body.classList.toggle("has-selection", Boolean(state.selectedId));
  document.body.classList.toggle("has-multi-selection", state.multiSelected.size > 0);
}

function validateSelection() {
  if (state.selectedId && !byId(state.selectedId)) state.selectedId = null;
  state.multiSelected.forEach((id) => {
    if (!byId(id)) state.multiSelected.delete(id);
  });
}

function renderNavigation() {
  $$(".nav-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === state.currentView);
  });
  $$(".view-tools .icon-button").forEach((button) => {
    const mode = button.dataset.action === "set-list" ? "list" : "grid";
    if (button.dataset.action === "set-grid" || button.dataset.action === "set-list") {
      button.classList.toggle("is-active", state.viewMode === mode);
    }
  });
  const addButton = $(".add-button");
  const addMenu = $("#addMenu");
  if (addButton && addMenu) {
    addButton.classList.toggle("is-active", state.addMenuOpen);
    addButton.setAttribute("aria-expanded", String(state.addMenuOpen));
    addMenu.hidden = !state.addMenuOpen;
  }
  const folderOptionsButton = $(".folder-options-button");
  if (folderOptionsButton) {
    folderOptionsButton.hidden = state.currentView !== "folder" || state.currentFolderId === ROOT_ID;
    folderOptionsButton.classList.toggle("is-active", state.selectedId === state.currentFolderId);
  }
}

function renderTree() {
  const tree = $("#folderTree");
  tree.innerHTML = renderFolderBranch(ROOT_ID);
  injectIcons(tree);
}

function renderFolderBranch(folderId) {
  const folder = byId(folderId);
  if (!folder) return "";
  const children = childItems(folderId).filter((item) => item.type === "folder");
  const count = childItems(folderId).filter((item) => item.id !== ROOT_ID).length;
  return `
    <ul>
      <li>
        <button class="${folderId === state.currentFolderId ? "is-active" : ""}" data-folder-id="${folderId}" data-drop-target="${folderId}">
          <span data-icon="folder"></span>
          <span class="tree-name">${escapeHTML(folder.name)}</span>
          <span class="tree-count">${count}</span>
        </button>
        ${children.map((child) => renderFolderBranch(child.id)).join("")}
      </li>
    </ul>
  `;
}

function renderHeader() {
  const title = $("#viewTitle");
  const breadcrumbs = $("#breadcrumbs");
  if (state.query) {
    title.textContent = "Recherche";
    breadcrumbs.innerHTML = `<span>${visibleItems().length} résultat${visibleItems().length > 1 ? "s" : ""} pour « ${escapeHTML(state.query)} »</span>`;
    return;
  }
  if (state.currentView === "favorites") {
    title.textContent = "Favoris";
    breadcrumbs.innerHTML = "<span>Éléments épinglés</span>";
    return;
  }
  if (state.currentView === "recent") {
    title.textContent = "Récents";
    breadcrumbs.innerHTML = "<span>Dernières modifications</span>";
    return;
  }
  const current = byId(state.currentFolderId) || byId(ROOT_ID);
  title.textContent = current?.name || "Mes documents";
  const path = folderPath(state.currentFolderId);
  breadcrumbs.innerHTML = path
    .map((item, index) => `
      ${index ? `<span>›</span>` : ""}
      <button class="crumb" data-folder-id="${item.id}" data-drop-target="${item.id}">${escapeHTML(item.name)}</button>
    `)
    .join("");
}

function renderItems() {
  const view = $("#itemsView");
  const items = visibleItems();
  view.className = state.viewMode === "list" ? "items-grid is-list" : "items-grid";
  if (!items.length) {
    view.innerHTML = `
      <div class="empty-state">
        <div>
          <span class="empty-icon">${icon(state.query ? "search" : "folder-plus")}</span>
          <strong>${state.query ? "Aucun résultat" : "Ce dossier est vide"}</strong>
          <span>${state.query ? "Essaie un autre mot-clé." : "Glisse-dépose un fichier, ou utilise le bouton +."}</span>
        </div>
      </div>
    `;
    injectIcons(view);
    return;
  }
  view.innerHTML = items.map(renderItemCard).join("");
  injectIcons(view);
}

function renderItemCard(item) {
  const isMultiSelected = state.multiSelected.has(item.id);
  const isSelected = item.id === state.selectedId && state.multiSelected.size === 0;
  const cls = [
    "item-card",
    isSelected ? "is-selected" : "",
    isMultiSelected ? "is-multi-selected" : ""
  ].filter(Boolean).join(" ");
  const draggable = item.id !== ROOT_ID ? "true" : "false";
  return `
    <div class="${cls}" data-item-id="${item.id}" data-drop-target="${item.type === "folder" ? item.id : ""}" draggable="${draggable}" tabindex="0">
      <span class="checkbox" data-action="toggle-multi" data-target-id="${item.id}" aria-label="Sélectionner">${icon("check")}</span>
      <button class="quick-menu" data-action="open-quick-menu" data-target-id="${item.id}" aria-label="Plus d'actions">${icon("more")}</button>
      ${renderItemThumb(item)}
      <span class="item-name">${escapeHTML(item.name)}</span>
      <span class="item-meta">
        <span>${itemTypeLabel(item)}</span>
        <span class="dot"></span>
        <span>${formatDate(item.updatedAt)}</span>
      </span>
    </div>
  `;
}

function renderItemThumb(item) {
  if (item.type === "folder") {
    return `<span class="item-thumb kind-folder">${icon("folder")}${item.favorite ? `<span class="favorite-pin">${icon("star")}</span>` : ""}</span>`;
  }
  if (item.type === "note") {
    return `<span class="item-thumb kind-note">${icon("file-text")}${item.favorite ? `<span class="favorite-pin">${icon("star")}</span>` : ""}</span>`;
  }
  if (item.mime?.startsWith("image/")) {
    const url = getFileUrl(item);
    if (url) {
      return `<span class="item-thumb kind-image">
        <img src="${escapeAttribute(url)}" alt="" loading="lazy" decoding="async" onerror="this.parentElement.classList.add('has-error');this.remove()">
        ${item.favorite ? `<span class="favorite-pin">${icon("star")}</span>` : ""}
      </span>`;
    }
  }
  if (item.mime === "application/pdf") {
    return `<span class="item-thumb kind-pdf">${icon("file-text")}<span class="badge">PDF</span>${item.favorite ? `<span class="favorite-pin">${icon("star")}</span>` : ""}</span>`;
  }
  const ext = (item.name.split(".").pop() || "").toUpperCase().slice(0, 4);
  return `<span class="item-thumb kind-file">${icon("file")}${ext && ext.length <= 4 ? `<span class="badge">${escapeHTML(ext)}</span>` : ""}${item.favorite ? `<span class="favorite-pin">${icon("star")}</span>` : ""}</span>`;
}

function renderSelectionBar() {
  const bar = $("#selectionBar");
  const count = state.multiSelected.size;
  $("#selectionCount").textContent = `${count} sélectionné${count > 1 ? "s" : ""}`;
  bar.hidden = count === 0;
}

function renderDetail() {
  const panel = $("#detailContent");
  const selected = byId(state.selectedId);
  if (!selected) {
    const current = byId(state.currentFolderId) || byId(ROOT_ID);
    const children = childItems(current?.id || ROOT_ID);
    panel.innerHTML = `
      <div class="panel-header">
        <div class="panel-title">
          <span>Dossier ouvert</span>
          <h2>${escapeHTML(current?.name || "Mes documents")}</h2>
        </div>
      </div>
      ${current?.id !== ROOT_ID ? nameField(current, "Nom du dossier") : ""}
      ${current?.id !== ROOT_ID ? moveField(current) : ""}
      ${current?.id !== ROOT_ID ? `
        <div class="action-row">
          <button class="text-button" data-action="toggle-favorite" data-target-id="${current.id}">
            <span data-icon="star"></span><span>${current.favorite ? "Retirer" : "Favori"}</span>
          </button>
          <button class="danger-button" data-action="delete-item" data-target-id="${current.id}">
            <span data-icon="trash"></span><span>Supprimer</span>
          </button>
        </div>
      ` : ""}
      <div class="meta-list">
        <div><span>Dossiers</span><strong>${children.filter((item) => item.type === "folder").length}</strong></div>
        <div><span>Documents</span><strong>${children.filter((item) => item.type === "note").length}</strong></div>
        <div><span>Fichiers</span><strong>${children.filter((item) => item.type === "file").length}</strong></div>
      </div>
      ${addActions(current?.id || ROOT_ID)}
    `;
    injectIcons(panel);
    return;
  }
  if (selected.type === "folder") renderFolderDetail(panel, selected);
  if (selected.type === "note") renderNoteDetail(panel, selected);
  if (selected.type === "file") renderFileDetail(panel, selected);
  injectIcons(panel);
}

function renderFolderDetail(panel, item) {
  panel.innerHTML = `
    ${panelHeader("Dossier", item.name)}
    ${nameField(item, "Nom")}
    ${item.id !== ROOT_ID ? moveField(item) : ""}
    ${addActions(item.id)}
    <div class="action-row">
      <button class="text-button" data-action="toggle-favorite" data-target-id="${item.id}">
        <span data-icon="star"></span><span>${item.favorite ? "Retirer" : "Favori"}</span>
      </button>
      <button class="text-button" data-action="open-folder" data-target-id="${item.id}">
        <span data-icon="folder"></span><span>Ouvrir</span>
      </button>
    </div>
    <div class="meta-list">
      <div><span>Contenu</span><strong>${childItems(item.id).length}</strong></div>
      <div><span>Créé</span><strong>${formatDate(item.createdAt)}</strong></div>
      <div><span>Modifié</span><strong>${formatDate(item.updatedAt)}</strong></div>
    </div>
    ${item.id !== ROOT_ID ? `<button class="danger-button" data-action="delete-item" data-target-id="${item.id}"><span data-icon="trash"></span><span>Supprimer</span></button>` : ""}
  `;
}

function renderNoteDetail(panel, item) {
  panel.innerHTML = `
    ${panelHeader("Document", item.name)}
    ${nameField(item, "Titre")}
    ${moveField(item)}
    <div class="editor-shell">
      <div class="editor-toolbar" aria-label="Mise en forme">
        <button class="tool-button" data-format="bold" aria-label="Gras"><span data-icon="bold"></span></button>
        <button class="tool-button" data-format="italic" aria-label="Italique"><span data-icon="italic"></span></button>
        <button class="tool-button" data-format="underline" aria-label="Souligner"><span data-icon="underline"></span></button>
        <button class="tool-button" data-format="formatBlock" data-value="h2" aria-label="Titre"><span data-icon="heading"></span></button>
        <button class="tool-button" data-format="insertUnorderedList" aria-label="Liste"><span data-icon="list"></span></button>
        <button class="tool-button" data-format="insertOrderedList" aria-label="Liste numérotée"><span data-icon="ordered"></span></button>
        <button class="tool-button" data-format="formatBlock" data-value="p" aria-label="Paragraphe"><span data-icon="paragraph"></span></button>
      </div>
      <div id="noteEditor" class="editor" contenteditable="true" role="textbox" aria-multiline="true">${item.body || ""}</div>
    </div>
    <div class="save-state" id="saveState">Enregistré localement</div>
    <div class="action-row">
      <button class="text-button" data-action="toggle-favorite" data-target-id="${item.id}">
        <span data-icon="star"></span><span>${item.favorite ? "Retirer" : "Favori"}</span>
      </button>
      <button class="text-button" data-action="download-note" data-target-id="${item.id}">
        <span data-icon="download"></span><span>Exporter</span>
      </button>
    </div>
    <button class="danger-button" data-action="delete-item" data-target-id="${item.id}">
      <span data-icon="trash"></span><span>Supprimer</span>
    </button>
  `;
}

function renderFileDetail(panel, item) {
  const url = getFileUrl(item);
  const preview = renderFilePreview(item, url);
  const canShare = navigator.canShare && navigator.share;
  panel.innerHTML = `
    ${panelHeader("Fichier", item.name)}
    ${nameField(item, "Nom")}
    ${moveField(item)}
    ${preview}
    <div class="action-row">
      <button class="text-button" data-action="toggle-favorite" data-target-id="${item.id}">
        <span data-icon="star"></span><span>${item.favorite ? "Retirer" : "Favori"}</span>
      </button>
      <a class="text-button" href="${url}" download="${escapeAttribute(item.name)}">
        ${icon("download")}<span>Télécharger</span>
      </a>
    </div>
    ${canShare ? `<div class="action-row">
      <button class="text-button" data-action="share-file" data-target-id="${item.id}">
        <span data-icon="share"></span><span>Partager</span>
      </button>
      <button class="text-button" data-action="open-lightbox" data-target-id="${item.id}" ${item.mime?.startsWith("image/") ? "" : "disabled"}>
        <span data-icon="image"></span><span>Plein écran</span>
      </button>
    </div>` : (item.mime?.startsWith("image/") ? `<div class="action-row">
      <button class="text-button" data-action="open-lightbox" data-target-id="${item.id}">
        <span data-icon="image"></span><span>Plein écran</span>
      </button>
    </div>` : "")}
    <div class="meta-list">
      <div><span>Type</span><strong>${escapeHTML(item.mime || "Fichier")}</strong></div>
      <div><span>Taille</span><strong>${formatBytes(item.size || 0)}</strong></div>
      <div><span>Modifié</span><strong>${formatDate(item.updatedAt)}</strong></div>
    </div>
    <button class="danger-button" data-action="delete-item" data-target-id="${item.id}">
      <span data-icon="trash"></span><span>Supprimer</span>
    </button>
  `;
}

function nameField(item, label) {
  return `
    <div class="field">
      <label for="detailName">${label}</label>
      <div class="inline-edit">
        <input id="detailName" data-edit="name" data-target-id="${item.id}" value="${escapeAttribute(item.name)}" ${item.id === ROOT_ID ? "disabled" : ""}>
        <button class="icon-button" data-action="save-name" data-target-id="${item.id}" aria-label="Enregistrer le nom" ${item.id === ROOT_ID ? "disabled" : ""}>
          <span data-icon="check"></span>
        </button>
      </div>
      <div class="save-state" id="nameSaveState">Nom enregistré</div>
    </div>
  `;
}

function addActions(parentId) {
  return `
    <div class="quick-add" aria-label="Ajouter dans ce dossier">
      <button class="text-button" data-action="new-folder" data-parent-id="${parentId}"><span data-icon="folder-plus"></span><span>Dossier</span></button>
      <button class="text-button" data-action="new-note" data-parent-id="${parentId}"><span data-icon="file-plus"></span><span>Document</span></button>
      <button class="text-button" data-action="import-file" data-parent-id="${parentId}"><span data-icon="upload"></span><span>Fichier</span></button>
      <button class="text-button" data-action="scan-file" data-parent-id="${parentId}"><span data-icon="scan"></span><span>Photo / scan</span></button>
    </div>
  `;
}

function renderFilePreview(item, url) {
  if (!url) return `<div class="file-preview"><div class="generic-file">${icon("file")}<p>Aperçu indisponible</p></div></div>`;
  if (item.mime?.startsWith("image/")) {
    return `<div class="file-preview"><img src="${url}" alt="${escapeAttribute(item.name)}" data-action="open-lightbox" data-target-id="${item.id}" loading="eager" decoding="sync" onerror="this.closest('.file-preview').classList.add('has-error')"></div>`;
  }
  if (item.mime === "application/pdf") {
    return `<div class="file-preview"><iframe src="${url}" title="${escapeAttribute(item.name)}"></iframe></div>`;
  }
  return `<div class="file-preview"><div class="generic-file">${icon("file")}<p>${escapeHTML(item.name)}</p></div></div>`;
}

function getFileUrl(item) {
  if (fileUrls.has(item.id)) return fileUrls.get(item.id);
  if (item.dataUrl) {
    fileUrls.set(item.id, item.dataUrl);
    return item.dataUrl;
  }
  if (item.blob instanceof Blob) {
    const url = URL.createObjectURL(item.blob);
    fileUrls.set(item.id, url);
    return url;
  }
  if (typeof item.blob === "string") {
    fileUrls.set(item.id, item.blob);
    return item.blob;
  }
  return "";
}

function revokeFileUrl(itemId) {
  const url = fileUrls.get(itemId);
  if (url && url.startsWith("blob:")) URL.revokeObjectURL(url);
  fileUrls.delete(itemId);
}

function panelHeader(kind, name) {
  return `
    <div class="panel-header">
      <div class="panel-title">
        <span>${kind}</span>
        <h2>${escapeHTML(name)}</h2>
      </div>
      <button class="icon-button panel-close" data-action="close-panel" aria-label="Fermer le détail">
        <span data-icon="close"></span>
      </button>
    </div>
  `;
}

function moveField(item) {
  const folders = folderOptions(item);
  return `
    <div class="field">
      <label for="moveSelect">Ranger dans</label>
      <select id="moveSelect" data-edit="parentId" data-target-id="${item.id}" ${item.id === ROOT_ID ? "disabled" : ""}>
        ${folders.map((folder) => `
          <option value="${folder.id}" ${folder.id === item.parentId ? "selected" : ""}>${escapeHTML(folder.label)}</option>
        `).join("")}
      </select>
    </div>
  `;
}

async function onClick(event) {
  if (event.target.closest("#contextMenu")) return;
  closeContextMenu();

  const actionButton = event.target.closest("[data-action]");
  const viewButton = event.target.closest("[data-view]");
  const folderButton = event.target.closest("[data-folder-id]");
  const itemButton = event.target.closest("[data-item-id]");
  const formatButton = event.target.closest("[data-format]");

  if (state.addMenuOpen && !event.target.closest(".add-menu-wrap") && !event.target.closest(".fab")) {
    state.addMenuOpen = false;
    renderNavigation();
  }

  if (formatButton) {
    event.preventDefault();
    formatNote(formatButton);
    return;
  }
  if (actionButton) {
    event.preventDefault();
    await handleAction(actionButton.dataset.action, actionButton, event);
    return;
  }
  if (viewButton) {
    event.preventDefault();
    setCurrentView(viewButton.dataset.view);
    return;
  }
  if (folderButton && !itemButton) {
    event.preventDefault();
    openFolder(folderButton.dataset.folderId);
    return;
  }
  if (itemButton) {
    event.preventDefault();
    if (state.longPressTriggered) {
      state.longPressTriggered = false;
      return;
    }
    if (state.multiSelected.size > 0) {
      toggleMultiSelect(itemButton.dataset.itemId);
      return;
    }
    selectItem(itemButton.dataset.itemId);
  }
}

function onContextMenu(event) {
  const itemEl = event.target.closest("[data-item-id]");
  if (!itemEl) return;
  event.preventDefault();
  const item = byId(itemEl.dataset.itemId);
  if (!item) return;
  openContextMenuFor(item, event.clientX, event.clientY);
}

function onInput(event) {
  if (event.target.id === "searchInput") {
    state.query = event.target.value.trim();
    $("#searchClear").classList.toggle("is-visible", Boolean(state.query));
    renderHeader();
    renderItems();
    return;
  }
  if (event.target.matches("[data-edit='name']")) {
    scheduleNameSave(event.target.dataset.targetId, event.target.value);
    return;
  }
  if (event.target.id === "noteEditor") {
    scheduleNoteSave();
  }
}

async function onChange(event) {
  if (event.target.matches("[data-edit='parentId']")) {
    const id = event.target.dataset.targetId || state.selectedId;
    await updateItem(id, { parentId: event.target.value });
    toast("Élément rangé.");
    await loadItems();
    render();
    return;
  }
  if (event.target.matches("[data-edit='name']")) {
    await saveNameNow(event.target.dataset.targetId, event.target.value);
  }
}

async function onFocusOut(event) {
  if (event.target.matches("[data-edit='name']")) {
    await saveNameNow(event.target.dataset.targetId, event.target.value);
  }
}

async function onKeyDown(event) {
  if (event.target.matches("[data-edit='name']") && event.key === "Enter") {
    event.preventDefault();
    await saveNameNow(event.target.dataset.targetId, event.target.value);
    event.target.blur();
  }
  if (event.key === "Escape") {
    if (state.addMenuOpen) {
      state.addMenuOpen = false;
      renderNavigation();
    }
    closeContextMenu();
    if ($("#lightbox").classList.contains("is-visible")) closeLightbox();
    if (state.multiSelected.size > 0) clearMultiSelect();
  }
  if ((event.key === "Delete" || event.key === "Backspace") && state.multiSelected.size > 0 && !event.target.matches("input, textarea, [contenteditable]")) {
    event.preventDefault();
    await bulkDelete();
  }
}

async function handleAction(action, button, event) {
  const id = button.dataset.targetId || state.selectedId;
  const parentId = button.dataset.parentId || activeParentId();
  switch (action) {
    case "toggle-sidebar":
      document.body.classList.toggle("sidebar-open");
      break;
    case "new-folder":
      await createFolder(parentId);
      break;
    case "new-note":
      await createNote(parentId);
      break;
    case "import-file":
      state.pendingImportParentId = parentId;
      $("#fileInput").click();
      break;
    case "scan-file":
      state.pendingImportParentId = parentId;
      $("#scanInput").click();
      break;
    case "toggle-add-menu":
      state.addMenuOpen = !state.addMenuOpen;
      renderNavigation();
      break;
    case "manage-current-folder":
      manageCurrentFolder();
      break;
    case "save-name":
      await saveNameNow(id, $(`[data-edit="name"][data-target-id="${id}"]`)?.value);
      break;
    case "import-backup":
      $("#backupInput").click();
      break;
    case "export-backup":
      await exportBackup();
      break;
    case "install-app":
      await installApp();
      break;
    case "set-grid":
      setViewMode("grid");
      break;
    case "set-list":
      setViewMode("list");
      break;
    case "open-folder":
      openFolder(id);
      break;
    case "toggle-favorite":
      await toggleFavorite(id);
      break;
    case "delete-item":
      await deleteItem(id);
      break;
    case "download-note":
      downloadNote(id);
      break;
    case "share-file":
      await shareFile(id);
      break;
    case "open-lightbox":
      openLightbox(id);
      break;
    case "close-lightbox":
      closeLightbox();
      break;
    case "close-panel":
      state.selectedId = null;
      document.body.classList.remove("panel-open", "has-selection");
      render();
      break;
    case "toggle-multi":
      event?.stopPropagation();
      toggleMultiSelect(id);
      break;
    case "open-quick-menu":
      event?.stopPropagation();
      openQuickMenuForButton(button);
      break;
    case "bulk-favorite":
      await bulkFavorite();
      break;
    case "bulk-move":
      await bulkMove();
      break;
    case "bulk-delete":
      await bulkDelete();
      break;
    case "clear-selection":
      clearMultiSelect();
      break;
    case "clear-search":
      $("#searchInput").value = "";
      state.query = "";
      $("#searchClear").classList.remove("is-visible");
      renderHeader();
      renderItems();
      break;
    default:
      break;
  }
}

function manageCurrentFolder() {
  const folder = byId(state.currentFolderId);
  if (!folder || folder.id === ROOT_ID) return;
  state.selectedId = folder.id;
  state.addMenuOpen = false;
  document.body.classList.add("panel-open", "has-selection");
  render();
}

function setViewMode(mode) {
  state.viewMode = mode;
  localStorage.setItem("classeur.viewMode", mode);
  renderNavigation();
  renderItems();
}

function setCurrentView(view) {
  state.currentView = view;
  state.selectedId = null;
  state.query = "";
  state.addMenuOpen = false;
  state.multiSelected.clear();
  $("#searchInput").value = "";
  $("#searchClear").classList.remove("is-visible");
  document.body.classList.remove("sidebar-open", "panel-open", "has-selection");
  render();
}

function selectItem(id) {
  const item = byId(id);
  if (!item) return;
  if (item.type === "folder") {
    openFolder(id);
    return;
  }
  state.selectedId = id;
  state.addMenuOpen = false;
  document.body.classList.add("panel-open");
  render();
}

function openFolder(id) {
  const folder = byId(id);
  if (!folder || folder.type !== "folder") return;
  state.currentFolderId = id;
  state.currentView = "folder";
  state.selectedId = null;
  state.query = "";
  state.addMenuOpen = false;
  state.multiSelected.clear();
  $("#searchInput").value = "";
  $("#searchClear").classList.remove("is-visible");
  localStorage.setItem("classeur.currentFolder", id);
  document.body.classList.remove("sidebar-open");
  render();
}

async function createFolder(parentId = activeParentId()) {
  const name = await openModal({
    title: "Nouveau dossier",
    withInput: true,
    placeholder: "Nom du dossier",
    defaultValue: "",
    confirmLabel: "Créer"
  });
  if (!name?.trim()) return;
  const item = {
    id: makeId(),
    type: "folder",
    name: name.trim(),
    parentId,
    favorite: false,
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
  await dbPut(item);
  await loadItems();
  state.selectedId = item.id;
  state.currentView = "folder";
  state.currentFolderId = item.parentId;
  state.addMenuOpen = false;
  toast("Dossier créé.");
  render();
}

async function createNote(parentId = activeParentId()) {
  const now = Date.now();
  const item = {
    id: makeId(),
    type: "note",
    name: "Nouveau document",
    parentId,
    body: "<p></p>",
    favorite: false,
    createdAt: now,
    updatedAt: now
  };
  await dbPut(item);
  await loadItems();
  state.selectedId = item.id;
  state.currentView = "folder";
  state.currentFolderId = item.parentId;
  state.addMenuOpen = false;
  toast("Document créé.");
  render();
  setTimeout(() => $("#noteEditor")?.focus(), 60);
}

async function importFiles(fileList, scanned = false) {
  const files = Array.from(fileList || []);
  if (!files.length) {
    state.pendingImportParentId = null;
    return;
  }
  const now = Date.now();
  const parentId = state.pendingImportParentId || activeParentId();
  const items = await Promise.all(files.map(async (file, index) => ({
    id: makeId(),
    type: "file",
    name: scanned ? `Scan - ${formatDateForName(now + index)}${extensionFor(file.name)}` : file.name,
    parentId,
    dataUrl: await blobToDataUrl(file),
    mime: file.type || "application/octet-stream",
    size: file.size,
    favorite: false,
    createdAt: now + index,
    updatedAt: now + index
  })));
  try {
    await dbPutMany(items);
  } catch (error) {
    toast("Espace insuffisant. Supprime des fichiers ou exporte une sauvegarde.");
    return;
  }
  await loadItems();
  state.selectedId = items.length === 1 ? items[0].id : null;
  state.currentView = "folder";
  state.currentFolderId = parentId;
  state.addMenuOpen = false;
  render();
  toast(`${items.length} fichier${items.length > 1 ? "s" : ""} importé${items.length > 1 ? "s" : ""}.`);
  state.pendingImportParentId = null;
  $("#fileInput").value = "";
  $("#scanInput").value = "";
  updateStorageMeter();
}

async function updateItem(id, patch) {
  const existing = byId(id);
  if (!existing || (id === ROOT_ID && patch.parentId)) return existing;
  const updated = { ...existing, ...patch, updatedAt: Date.now() };
  await dbPut(updated);
  return updated;
}

function scheduleNameSave(id, name) {
  clearTimeout(state.saveTimer);
  const cleaned = name.trim();
  const item = byId(id);
  if (item && cleaned) {
    item.name = cleaned;
    const titleEl = $(".panel-title h2");
    if (titleEl) titleEl.textContent = cleaned;
    renderHeader();
    renderItems();
    renderTree();
  }
  setNameStatus(cleaned ? "Enregistrement..." : "Le nom ne peut pas être vide.");
  state.saveTimer = setTimeout(async () => {
    await saveNameNow(id, name);
  }, 450);
}

async function saveNameNow(id, name) {
  clearTimeout(state.saveTimer);
  const cleaned = (name || "").trim();
  const item = byId(id);
  if (!item || item.id === ROOT_ID) return;
  if (!cleaned) {
    setNameStatus("Le nom ne peut pas être vide.");
    toast("Le nom ne peut pas être vide.");
    return;
  }
  item.name = cleaned;
  setNameStatus("Enregistrement...");
  await updateItem(id, { name: cleaned });
  await loadItems();
  renderHeader();
  renderItems();
  renderTree();
  const title = $(".panel-title h2");
  if (title) title.textContent = cleaned;
  const input = $(`[data-edit="name"][data-target-id="${id}"]`);
  if (input) input.value = cleaned;
  setNameStatus("Nom enregistré");
}

function setNameStatus(text) {
  const el = $("#nameSaveState");
  if (el) el.textContent = text;
}

function scheduleNoteSave() {
  clearTimeout(state.saveTimer);
  const saveState = $("#saveState");
  if (saveState) {
    saveState.textContent = "Enregistrement...";
    saveState.classList.add("is-saving");
  }
  state.saveTimer = setTimeout(async () => {
    const editor = $("#noteEditor");
    if (!state.selectedId || !editor) return;
    const body = sanitizeHTML(editor.innerHTML);
    await updateItem(state.selectedId, { body });
    await loadItems();
    if (saveState) {
      saveState.textContent = "Enregistré localement";
      saveState.classList.remove("is-saving");
    }
    renderItems();
  }, 500);
}

function formatNote(button) {
  const editor = $("#noteEditor");
  if (!editor) return;
  editor.focus();
  const command = button.dataset.format;
  const value = button.dataset.value || null;
  document.execCommand(command, false, value);
  scheduleNoteSave();
}

async function toggleFavorite(id) {
  const item = byId(id);
  if (!item) return;
  await updateItem(id, { favorite: !item.favorite });
  await loadItems();
  toast(!item.favorite ? "Ajouté aux favoris." : "Retiré des favoris.");
  render();
}

async function deleteItem(id) {
  const item = byId(id);
  if (!item || item.id === ROOT_ID) return;
  const descendants = collectDescendants(id);
  const deletedIds = new Set([id, ...descendants.map((child) => child.id)]);
  const nextFolderId = item.parentId || ROOT_ID;
  const count = descendants.length + 1;
  const ok = await openModal({
    title: "Supprimer ?",
    message: `« ${item.name} »${count > 1 ? ` et ${count - 1} élément${count > 2 ? "s" : ""} à l'intérieur` : ""} sera supprimé. Cette action est définitive.`,
    confirmLabel: "Supprimer",
    danger: true
  });
  if (!ok) return;
  await dbDeleteMany([...deletedIds]);
  deletedIds.forEach(revokeFileUrl);
  await loadItems();
  if (deletedIds.has(state.currentFolderId)) {
    state.currentFolderId = byId(nextFolderId) ? nextFolderId : ROOT_ID;
    localStorage.setItem("classeur.currentFolder", state.currentFolderId);
  }
  if (state.selectedId && deletedIds.has(state.selectedId)) state.selectedId = null;
  state.currentView = "folder";
  state.addMenuOpen = false;
  document.body.classList.remove("panel-open", "has-selection");
  toast("Supprimé.");
  render();
  updateStorageMeter();
}

function downloadNote(id) {
  const item = byId(id);
  if (!item || item.type !== "note") return;
  const html = `<!doctype html><html lang="fr"><meta charset="utf-8"><title>${escapeHTML(item.name)}</title><body>${sanitizeHTML(item.body || "")}</body></html>`;
  downloadBlob(new Blob([html], { type: "text/html" }), `${safeFilename(item.name)}.html`);
}

async function shareFile(id) {
  const item = byId(id);
  if (!item || item.type !== "file") return;
  try {
    let blob;
    if (item.blob instanceof Blob) blob = item.blob;
    else if (item.dataUrl) blob = dataUrlToBlob(item.dataUrl);
    else return;
    const file = new File([blob], item.name, { type: item.mime || "application/octet-stream" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: item.name });
    } else if (navigator.share) {
      const url = getFileUrl(item);
      await navigator.share({ title: item.name, url });
    }
  } catch (error) {
    if (error?.name !== "AbortError") toast("Partage indisponible.");
  }
}

async function exportBackup() {
  const items = await dbGetAll();
  const serializable = await Promise.all(items.map(async (item) => {
    if (item.type !== "file") return item;
    const copy = {
      ...item,
      dataUrl: item.dataUrl || (item.blob ? await blobToDataUrl(item.blob) : "")
    };
    delete copy.blob;
    return copy;
  }));
  const backup = {
    app: "Classeur",
    version: 1,
    exportedAt: new Date().toISOString(),
    items: serializable
  };
  downloadBlob(new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" }), `classeur-sauvegarde-${formatDateForName(Date.now())}.json`);
  toast("Sauvegarde exportée.");
}

async function importBackup(file) {
  if (!file) return;
  try {
    const text = await file.text();
    const backup = JSON.parse(text);
    if (!Array.isArray(backup.items)) throw new Error("Format invalide");
    const ok = await openModal({
      title: "Importer la sauvegarde ?",
      message: `${backup.items.length} élément${backup.items.length > 1 ? "s" : ""} seront ajoutés à ton classeur.`,
      confirmLabel: "Importer"
    });
    if (!ok) return;
    const existingIds = new Set(state.items.map((item) => item.id));
    const idMap = new Map();
    const now = Date.now();
    backup.items.forEach((item) => {
      const nextId = item.id === ROOT_ID ? ROOT_ID : (existingIds.has(item.id) ? makeId() : item.id);
      idMap.set(item.id, nextId);
    });
    const restored = await Promise.all(backup.items.map(async (item, index) => {
      const nextId = idMap.get(item.id);
      const parentId = item.parentId ? idMap.get(item.parentId) || item.parentId : item.parentId;
      const restoredItem = {
        ...item,
        id: nextId,
        parentId,
        createdAt: item.createdAt || now + index,
        updatedAt: now + index
      };
      if (restoredItem.type === "file" && typeof restoredItem.blob === "string") {
        restoredItem.dataUrl = restoredItem.blob;
        delete restoredItem.blob;
      }
      return restoredItem;
    }));
    const filtered = restored.filter((item) => item.id !== ROOT_ID || !existingIds.has(ROOT_ID));
    await dbPutMany(filtered);
    await loadItems();
    toast("Sauvegarde importée.");
    render();
    updateStorageMeter();
  } catch (error) {
    toast("Impossible d'importer cette sauvegarde.");
  } finally {
    $("#backupInput").value = "";
  }
}

async function installApp() {
  const promptEvent = state.deferredInstallPrompt;
  if (!promptEvent) {
    await openModal({
      title: "Installer sur l'écran d'accueil",
      message: "Sur iPhone : touche le bouton Partager dans Safari, puis « Sur l'écran d'accueil ». Sur Android : Menu › Installer l'application.",
      confirmLabel: "Compris",
      cancelLabel: ""
    });
    return;
  }
  promptEvent.prompt();
  await promptEvent.userChoice;
  state.deferredInstallPrompt = null;
  $("#installButton").hidden = true;
}

function activeParentId() {
  const current = byId(state.currentFolderId);
  return current?.type === "folder" ? current.id : ROOT_ID;
}

function visibleItems() {
  let items;
  const query = normalize(state.query);
  if (query) {
    items = state.items.filter((item) => item.id !== ROOT_ID && matchesQuery(item, query));
  } else if (state.currentView === "favorites") {
    items = state.items.filter((item) => item.id !== ROOT_ID && item.favorite);
  } else if (state.currentView === "recent") {
    items = state.items.filter((item) => item.id !== ROOT_ID && item.type !== "folder").sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 80);
  } else {
    items = childItems(state.currentFolderId);
  }
  return sortItems(items);
}

function sortItems(items) {
  return [...items].sort((a, b) => {
    if (state.currentView === "recent" && !state.query) return b.updatedAt - a.updatedAt;
    if (a.type === "folder" && b.type !== "folder") return -1;
    if (a.type !== "folder" && b.type === "folder") return 1;
    return a.name.localeCompare(b.name, "fr", { sensitivity: "base" });
  });
}

function byId(id) {
  return state.items.find((item) => item.id === id);
}

function childItems(parentId) {
  return state.items.filter((item) => item.parentId === parentId);
}

function folderPath(folderId) {
  const path = [];
  let current = byId(folderId);
  while (current) {
    path.unshift(current);
    current = current.parentId ? byId(current.parentId) : null;
  }
  return path;
}

function collectDescendants(parentId) {
  const children = childItems(parentId);
  return children.flatMap((child) => [child, ...collectDescendants(child.id)]);
}

function folderOptions(item) {
  const forbidden = new Set(item?.type === "folder" ? [item.id, ...collectDescendants(item.id).map((child) => child.id)] : []);
  return state.items
    .filter((candidate) => candidate.type === "folder" && !forbidden.has(candidate.id))
    .map((folder) => ({
      id: folder.id,
      label: folderPath(folder.id).map((part) => part.name).join(" / ")
    }))
    .sort((a, b) => a.label.localeCompare(b.label, "fr", { sensitivity: "base" }));
}

function matchesQuery(item, query) {
  const haystack = normalize(`${item.name} ${item.body ? stripHTML(item.body) : ""} ${item.mime || ""}`);
  return haystack.includes(query);
}

function itemTypeLabel(item) {
  if (item.type === "folder") {
    const count = childItems(item.id).length;
    return count ? `${count} élément${count > 1 ? "s" : ""}` : "Vide";
  }
  if (item.type === "note") return "Document";
  if (item.mime === "application/pdf") return "PDF";
  if (item.mime?.startsWith("image/")) return "Image";
  if (item.size) return formatBytes(item.size);
  return "Fichier";
}

function makeId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  const now = new Date();
  const sameDay = date.toDateString() === now.toDateString();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (sameDay) return `Aujourd'hui · ${new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }).format(date)}`;
  if (date.toDateString() === yesterday.toDateString()) return "Hier";
  const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
  if (diffDays < 7) return new Intl.DateTimeFormat("fr-FR", { weekday: "long" }).format(date);
  return new Intl.DateTimeFormat("fr-FR", { day: "2-digit", month: "short", year: now.getFullYear() === date.getFullYear() ? undefined : "numeric" }).format(date);
}

function formatDateForName(value) {
  const date = new Date(value);
  const pad = (number) => String(number).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}`;
}

function formatBytes(bytes) {
  if (!bytes) return "0 o";
  const units = ["o", "Ko", "Mo", "Go"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index ? 1 : 0)} ${units[index]}`;
}

function extensionFor(name) {
  const match = /\.[a-z0-9]+$/i.exec(name || "");
  return match?.[0] || ".jpg";
}

function safeFilename(name) {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9._-]+/gi, "-").replace(/^-+|-+$/g, "") || "document";
}

function escapeHTML(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value = "") {
  return escapeHTML(value).replaceAll("`", "&#096;");
}

function normalize(value = "") {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function stripHTML(html = "") {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.textContent || "";
}

function sanitizeHTML(html = "") {
  const template = document.createElement("template");
  template.innerHTML = html;
  template.content.querySelectorAll("script, style, iframe, object, embed, link, meta").forEach((node) => node.remove());
  template.content.querySelectorAll("*").forEach((node) => {
    [...node.attributes].forEach((attribute) => {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.trim().toLowerCase();
      if (name.startsWith("on") || value.startsWith("javascript:")) node.removeAttribute(attribute.name);
      if (name === "style") node.removeAttribute(attribute.name);
    });
  });
  return template.innerHTML;
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function dataUrlToBlob(dataUrl) {
  const [meta, data] = dataUrl.split(",");
  const mime = /data:(.*?);base64/.exec(meta)?.[1] || "application/octet-stream";
  const binary = atob(data);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

let toastTimer;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
}

function openModal({ title, message = "", withInput = false, defaultValue = "", placeholder = "", confirmLabel = "OK", cancelLabel = "Annuler", danger = false }) {
  return new Promise((resolve) => {
    const backdrop = $("#modalBackdrop");
    const content = $("#modalContent");
    const inputId = "modalInput-" + Math.random().toString(36).slice(2);
    content.innerHTML = `
      <h3 id="modalTitle">${escapeHTML(title)}</h3>
      ${message ? `<p>${escapeHTML(message)}</p>` : ""}
      ${withInput ? `<input id="${inputId}" type="text" value="${escapeAttribute(defaultValue)}" placeholder="${escapeAttribute(placeholder)}">` : ""}
      <div class="modal-actions">
        ${cancelLabel ? `<button data-modal-action="cancel">${escapeHTML(cancelLabel)}</button>` : ""}
        <button class="${danger ? "danger" : "primary"}" data-modal-action="confirm">${escapeHTML(confirmLabel)}</button>
      </div>
    `;
    backdrop.classList.add("is-visible");
    const input = withInput ? $(`#${inputId}`) : null;
    if (input) {
      requestAnimationFrame(() => {
        input.focus();
        input.select();
      });
    }
    const close = (result) => {
      backdrop.classList.remove("is-visible");
      backdrop.removeEventListener("click", onBackdrop);
      content.removeEventListener("click", onContentClick);
      document.removeEventListener("keydown", onKey, true);
      if (input) input.removeEventListener("keydown", onInputKey);
      resolve(result);
    };
    const onBackdrop = (e) => {
      if (e.target === backdrop) close(null);
    };
    const onContentClick = (e) => {
      const action = e.target.closest("[data-modal-action]")?.dataset.modalAction;
      if (action === "cancel") close(null);
      else if (action === "confirm") close(withInput ? (input?.value?.trim() || null) : true);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close(null);
      }
    };
    const onInputKey = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        close(input.value.trim() || null);
      }
    };
    backdrop.addEventListener("click", onBackdrop);
    content.addEventListener("click", onContentClick);
    document.addEventListener("keydown", onKey, true);
    if (input) input.addEventListener("keydown", onInputKey);
  });
}

function openContextMenuFor(item, x, y) {
  const items = [];
  items.push({ icon: "edit", label: "Renommer", action: () => renameItem(item.id) });
  items.push({ icon: "folder", label: "Ranger dans...", action: () => moveItemModal(item.id) });
  items.push({ icon: "star", label: item.favorite ? "Retirer des favoris" : "Ajouter aux favoris", action: () => toggleFavorite(item.id) });
  if (item.type === "file" && navigator.share) {
    items.push({ icon: "share", label: "Partager", action: () => shareFile(item.id) });
  }
  if (item.type === "file") {
    items.push({ icon: "download", label: "Télécharger", action: () => downloadFile(item.id) });
  }
  if (item.type === "note") {
    items.push({ icon: "download", label: "Exporter", action: () => downloadNote(item.id) });
  }
  if (item.type === "folder") {
    items.push({ icon: "folder", label: "Ouvrir", action: () => openFolder(item.id) });
  }
  items.push({ separator: true });
  items.push({ icon: "trash", label: "Supprimer", action: () => deleteItem(item.id), danger: true });
  openContextMenu(items, x, y);
}

function openQuickMenuForButton(button) {
  const card = button.closest(".item-card");
  if (!card) return;
  const item = byId(card.dataset.itemId);
  if (!item) return;
  const rect = button.getBoundingClientRect();
  openContextMenuFor(item, rect.right, rect.bottom + 4);
}

function openContextMenu(items, x, y) {
  closeContextMenu();
  const menu = $("#contextMenu");
  menu.innerHTML = items.map((entry, i) => {
    if (entry.separator) return `<hr>`;
    return `<button data-menu-index="${i}" class="${entry.danger ? "danger" : ""}">${icon(entry.icon)}<span>${escapeHTML(entry.label)}</span></button>`;
  }).join("");
  menu.hidden = false;
  const rect = menu.getBoundingClientRect();
  const adjustedX = Math.min(x, window.innerWidth - rect.width - 10);
  const adjustedY = Math.min(y, window.innerHeight - rect.height - 10);
  menu.style.left = `${Math.max(10, adjustedX)}px`;
  menu.style.top = `${Math.max(10, adjustedY)}px`;
  const handler = (e) => {
    const btn = e.target.closest("[data-menu-index]");
    if (btn) {
      const entry = items[Number(btn.dataset.menuIndex)];
      closeContextMenu();
      if (entry?.action) entry.action();
    }
  };
  menu.addEventListener("click", handler, { once: true });
}

function closeContextMenu() {
  const menu = $("#contextMenu");
  if (!menu.hidden) {
    menu.hidden = true;
    menu.innerHTML = "";
  }
}

async function renameItem(id) {
  const item = byId(id);
  if (!item || item.id === ROOT_ID) return;
  const name = await openModal({
    title: "Renommer",
    withInput: true,
    defaultValue: item.name,
    confirmLabel: "Enregistrer"
  });
  if (!name?.trim()) return;
  await updateItem(id, { name: name.trim() });
  await loadItems();
  toast("Renommé.");
  render();
}

async function moveItemModal(id) {
  const item = byId(id);
  if (!item || item.id === ROOT_ID) return;
  const folders = folderOptions(item);
  const inputId = "moveSelect-" + Math.random().toString(36).slice(2);
  const backdrop = $("#modalBackdrop");
  const content = $("#modalContent");
  content.innerHTML = `
    <h3>Ranger « ${escapeHTML(item.name)} »</h3>
    <div class="field" style="margin-bottom: 16px;">
      <label for="${inputId}">Dossier de destination</label>
      <select id="${inputId}">
        ${folders.map((folder) => `<option value="${folder.id}" ${folder.id === item.parentId ? "selected" : ""}>${escapeHTML(folder.label)}</option>`).join("")}
      </select>
    </div>
    <div class="modal-actions">
      <button data-modal-action="cancel">Annuler</button>
      <button class="primary" data-modal-action="confirm">Ranger</button>
    </div>
  `;
  backdrop.classList.add("is-visible");
  return new Promise((resolve) => {
    const select = $(`#${inputId}`);
    const close = async (confirmed) => {
      backdrop.classList.remove("is-visible");
      backdrop.removeEventListener("click", onBackdrop);
      content.removeEventListener("click", onClick);
      if (confirmed) {
        await updateItem(id, { parentId: select.value });
        await loadItems();
        toast("Déplacé.");
        render();
      }
      resolve();
    };
    const onBackdrop = (e) => { if (e.target === backdrop) close(false); };
    const onClick = (e) => {
      const action = e.target.closest("[data-modal-action]")?.dataset.modalAction;
      if (action === "cancel") close(false);
      else if (action === "confirm") close(true);
    };
    backdrop.addEventListener("click", onBackdrop);
    content.addEventListener("click", onClick);
  });
}

function downloadFile(id) {
  const item = byId(id);
  if (!item || item.type !== "file") return;
  const url = getFileUrl(item);
  if (!url) return;
  const link = document.createElement("a");
  link.href = url;
  link.download = item.name;
  document.body.append(link);
  link.click();
  link.remove();
}

function toggleMultiSelect(id) {
  if (id === ROOT_ID) return;
  if (state.multiSelected.has(id)) state.multiSelected.delete(id);
  else state.multiSelected.add(id);
  state.selectedId = null;
  document.body.classList.remove("panel-open");
  render();
}

function clearMultiSelect() {
  state.multiSelected.clear();
  render();
}

async function bulkFavorite() {
  const ids = [...state.multiSelected];
  if (!ids.length) return;
  const items = ids.map(byId).filter(Boolean);
  const allFav = items.every((item) => item.favorite);
  const updated = items.map((item) => ({ ...item, favorite: !allFav, updatedAt: Date.now() }));
  await dbPutMany(updated);
  await loadItems();
  toast(allFav ? "Retirés des favoris." : "Ajoutés aux favoris.");
  render();
}

async function bulkMove() {
  const ids = [...state.multiSelected];
  if (!ids.length) return;
  const sample = byId(ids[0]);
  const folders = folderOptions(sample);
  const inputId = "bulkMove-" + Math.random().toString(36).slice(2);
  const backdrop = $("#modalBackdrop");
  const content = $("#modalContent");
  content.innerHTML = `
    <h3>Ranger ${ids.length} élément${ids.length > 1 ? "s" : ""}</h3>
    <div class="field" style="margin-bottom: 16px;">
      <label for="${inputId}">Dossier de destination</label>
      <select id="${inputId}">
        ${folders.map((folder) => `<option value="${folder.id}">${escapeHTML(folder.label)}</option>`).join("")}
      </select>
    </div>
    <div class="modal-actions">
      <button data-modal-action="cancel">Annuler</button>
      <button class="primary" data-modal-action="confirm">Ranger</button>
    </div>
  `;
  backdrop.classList.add("is-visible");
  return new Promise((resolve) => {
    const select = $(`#${inputId}`);
    const close = async (confirmed) => {
      backdrop.classList.remove("is-visible");
      backdrop.removeEventListener("click", onBackdrop);
      content.removeEventListener("click", onClick);
      if (confirmed) {
        const targetId = select.value;
        const items = ids.map(byId).filter((item) => item && item.id !== ROOT_ID && item.id !== targetId);
        const updated = items.map((item) => ({ ...item, parentId: targetId, updatedAt: Date.now() }));
        await dbPutMany(updated);
        await loadItems();
        clearMultiSelect();
        toast(`${updated.length} élément${updated.length > 1 ? "s rangés" : " rangé"}.`);
      }
      resolve();
    };
    const onBackdrop = (e) => { if (e.target === backdrop) close(false); };
    const onClick = (e) => {
      const action = e.target.closest("[data-modal-action]")?.dataset.modalAction;
      if (action === "cancel") close(false);
      else if (action === "confirm") close(true);
    };
    backdrop.addEventListener("click", onBackdrop);
    content.addEventListener("click", onClick);
  });
}

async function bulkDelete() {
  const ids = [...state.multiSelected];
  if (!ids.length) return;
  const ok = await openModal({
    title: `Supprimer ${ids.length} élément${ids.length > 1 ? "s" : ""} ?`,
    message: "Cette action est définitive.",
    confirmLabel: "Supprimer",
    danger: true
  });
  if (!ok) return;
  const allDeleted = new Set();
  ids.forEach((id) => {
    if (id === ROOT_ID) return;
    allDeleted.add(id);
    collectDescendants(id).forEach((child) => allDeleted.add(child.id));
  });
  await dbDeleteMany([...allDeleted]);
  allDeleted.forEach(revokeFileUrl);
  await loadItems();
  state.multiSelected.clear();
  if (allDeleted.has(state.currentFolderId)) {
    state.currentFolderId = ROOT_ID;
    localStorage.setItem("classeur.currentFolder", ROOT_ID);
  }
  if (state.selectedId && allDeleted.has(state.selectedId)) state.selectedId = null;
  toast("Supprimés.");
  render();
  updateStorageMeter();
}

function openLightbox(id) {
  const item = byId(id);
  if (!item || !item.mime?.startsWith("image/")) return;
  const url = getFileUrl(item);
  const lightbox = $("#lightbox");
  $("#lightboxImage").src = url;
  $("#lightboxImage").alt = item.name;
  lightbox.classList.add("is-visible");
}

function closeLightbox() {
  const lightbox = $("#lightbox");
  lightbox.classList.remove("is-visible");
  $("#lightboxImage").src = "";
}

function setupDragAndDrop() {
  const library = $("#library");
  let dragCounter = 0;

  document.addEventListener("dragenter", (e) => {
    if (!e.dataTransfer.types.includes("Files")) return;
    e.preventDefault();
    dragCounter++;
    library.classList.add("is-drop-target");
  });
  document.addEventListener("dragover", (e) => {
    if (!e.dataTransfer.types.includes("Files")) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  });
  document.addEventListener("dragleave", (e) => {
    if (!e.dataTransfer.types.includes("Files")) return;
    dragCounter--;
    if (dragCounter <= 0) {
      dragCounter = 0;
      library.classList.remove("is-drop-target");
    }
  });
  document.addEventListener("drop", async (e) => {
    if (!e.dataTransfer.types.includes("Files")) return;
    e.preventDefault();
    dragCounter = 0;
    library.classList.remove("is-drop-target");
    const files = Array.from(e.dataTransfer.files);
    if (files.length) {
      state.pendingImportParentId = activeParentId();
      await importFiles(files);
    }
  });

  document.addEventListener("dragstart", (e) => {
    const card = e.target.closest("[data-item-id]");
    if (!card) return;
    const id = card.dataset.itemId;
    if (id === ROOT_ID) return;
    state.draggingItemId = id;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", id);
    requestAnimationFrame(() => card.classList.add("is-dragging"));
  });
  document.addEventListener("dragend", (e) => {
    state.draggingItemId = null;
    $$(".is-dragging").forEach((el) => el.classList.remove("is-dragging"));
    $$(".is-drop-target").forEach((el) => el.classList.remove("is-drop-target"));
  });
  document.addEventListener("dragover", (e) => {
    if (!state.draggingItemId) return;
    const target = e.target.closest("[data-drop-target]");
    if (target && target.dataset.dropTarget) {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      $$(".is-drop-target").forEach((el) => {
        if (el !== target) el.classList.remove("is-drop-target");
      });
      target.classList.add("is-drop-target");
    }
  });
  document.addEventListener("drop", async (e) => {
    if (!state.draggingItemId) return;
    const target = e.target.closest("[data-drop-target]");
    if (!target?.dataset.dropTarget) return;
    e.preventDefault();
    const sourceId = state.draggingItemId;
    const targetId = target.dataset.dropTarget;
    state.draggingItemId = null;
    $$(".is-drop-target").forEach((el) => el.classList.remove("is-drop-target"));
    if (sourceId === targetId) return;
    const source = byId(sourceId);
    const target_ = byId(targetId);
    if (!source || !target_ || target_.type !== "folder") return;
    if (source.type === "folder") {
      const descendants = collectDescendants(sourceId);
      if (descendants.some((d) => d.id === targetId)) {
        toast("Impossible : dossier contenant la cible.");
        return;
      }
    }
    await updateItem(sourceId, { parentId: targetId });
    await loadItems();
    toast(`Rangé dans « ${target_.name} ».`);
    render();
  });

  document.addEventListener("touchstart", (e) => {
    const card = e.target.closest(".item-card");
    if (!card) return;
    if (e.target.closest("[data-action]")) return;
    state.longPressTriggered = false;
    clearTimeout(state.longPressTimer);
    const startX = e.touches[0].clientX;
    const startY = e.touches[0].clientY;
    state.longPressTimer = setTimeout(() => {
      state.longPressTriggered = true;
      if (navigator.vibrate) navigator.vibrate(8);
      const item = byId(card.dataset.itemId);
      if (item) openContextMenuFor(item, startX, startY);
    }, 480);
  }, { passive: true });
  document.addEventListener("touchmove", () => clearTimeout(state.longPressTimer), { passive: true });
  document.addEventListener("touchend", () => clearTimeout(state.longPressTimer), { passive: true });
  document.addEventListener("touchcancel", () => clearTimeout(state.longPressTimer), { passive: true });

  $("#searchClear").addEventListener("click", () => {
    $("#searchInput").value = "";
    state.query = "";
    $("#searchClear").classList.remove("is-visible");
    renderHeader();
    renderItems();
    $("#searchInput").focus();
  });

  $("#lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox" || e.target.closest("[data-action='close-lightbox']")) closeLightbox();
  });
}
