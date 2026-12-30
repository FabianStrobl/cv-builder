'use strict';

const I18N = {
  en: {
    tabEdit: 'Edit',
    tabDesign: 'Design',
    tabPreview: 'Preview',
    personal: 'Personal details',
    personalSide: 'Personal data',
    fullName: 'Full name',
    jobTitle: 'Professional title',
    email: 'Email',
    phone: 'Phone',
    location: 'Location',
    website: 'Website / LinkedIn',
    profile: 'Profile',
    profilePlaceholder: 'A short summary about yourself, your experience and your goals.',
    addSection: 'Add section',
    removeSection: 'Remove section',
    removeEntry: 'Remove entry',
    entryName: 'Name / Position',
    dateFrom: 'From',
    dateTo: 'To',
    present: 'Present',
    description: 'Description',
    descriptionPlaceholder: 'Short description…',
    designTitle: 'Choose a color design',
    designHint: 'The design is applied to the preview and the printed CV.',
    print: 'Print / Save as PDF',
    confirmRemoveSection: 'Remove this section and all its entries?',
    emptyPreviewHint: 'Fill in your details in the Edit tab to see your CV here.',
  },
  de: {
    tabEdit: 'Bearbeiten',
    tabDesign: 'Design',
    tabPreview: 'Vorschau',
    personal: 'Persönliche Daten',
    personalSide: 'Persönliche Daten',
    fullName: 'Vollständiger Name',
    jobTitle: 'Berufsbezeichnung',
    email: 'E-Mail-Adresse',
    phone: 'Telefonnummer',
    location: 'Adresse / Ort',
    website: 'Website / LinkedIn',
    profile: 'Profil',
    profilePlaceholder: 'Eine kurze Zusammenfassung über dich, deine Erfahrung und deine Ziele.',
    addSection: 'Abschnitt hinzufügen',
    removeSection: 'Abschnitt entfernen',
    removeEntry: 'Eintrag entfernen',
    entryName: 'Name / Position',
    dateFrom: 'Von',
    dateTo: 'Bis',
    present: 'Heute / derzeit',
    description: 'Beschreibung',
    descriptionPlaceholder: 'Kurze Beschreibung…',
    designTitle: 'Farbschema wählen',
    designHint: 'Das Design wird auf die Vorschau und den gedruckten Lebenslauf angewendet.',
    print: 'Drucken / Als PDF speichern',
    confirmRemoveSection: 'Diesen Abschnitt und alle seine Einträge entfernen?',
    emptyPreviewHint: 'Fülle deine Daten im Tab „Bearbeiten“ aus, um deinen Lebenslauf zu sehen.',
  },
};

const SECTION_TYPES = {
  education: {
    en: { title: 'Education', add: '+ Add school', item: 'New School' },
    de: { title: 'Schulwerdegang', add: '+ Schule hinzufügen', item: 'Neue Schule' },
  },
  work: {
    en: { title: 'Work experience', add: '+ Add position', item: 'New Position' },
    de: { title: 'Berufserfahrung', add: '+ Position hinzufügen', item: 'Neue Position' },
  },
  skills: {
    en: { title: 'Skills', add: '+ Add skill', item: 'New Skill' },
    de: { title: 'Kenntnisse und Fähigkeiten', add: '+ Fähigkeit hinzufügen', item: 'Neue Fähigkeit' },
  },
  languages: {
    en: { title: 'Languages', add: '+ Add language', item: 'New Language' },
    de: { title: 'Sprachen', add: '+ Sprache hinzufügen', item: 'Neue Sprache' },
  },
  certificates: {
    en: { title: 'Certificates', add: '+ Add certificate', item: 'New Certificate' },
    de: { title: 'Zertifikate', add: '+ Zertifikat hinzufügen', item: 'Neues Zertifikat' },
  },
  projects: {
    en: { title: 'Projects', add: '+ Add project', item: 'New Project' },
    de: { title: 'Projekte', add: '+ Projekt hinzufügen', item: 'Neues Projekt' },
  },
  volunteering: {
    en: { title: 'Volunteering', add: '+ Add activity', item: 'New Activity' },
    de: { title: 'Engagement', add: '+ Engagement hinzufügen', item: 'Neues Engagement' },
  },
  hobbies: {
    en: { title: 'Hobbies and interests', add: '+ Add hobby', item: 'New Hobby' },
    de: { title: 'Hobbys und Interessen', add: '+ Hobby hinzufügen', item: 'Neues Hobby' },
  },
  awards: {
    en: { title: 'Awards', add: '+ Add award', item: 'New Award' },
    de: { title: 'Auszeichnungen', add: '+ Auszeichnung hinzufügen', item: 'Neue Auszeichnung' },
  },
};

const THEMES = [
  { id: 'reference', band: '#3d0f1e', bandText: '#ffffff', accent: '#3f3f3f', sidebar: '#ececec', name: { en: 'Reference (maroon)', de: 'Referenz (Bordeaux)' } },
  { id: 'navy', band: '#1b2a41', bandText: '#ffffff', accent: '#1b2a41', sidebar: '#e8edf3', name: { en: 'Navy', de: 'Marine' } },
  { id: 'forest', band: '#1f3d2b', bandText: '#ffffff', accent: '#2f7d4f', sidebar: '#e9f2ec', name: { en: 'Forest green', de: 'Waldgrün' } },
  { id: 'burgundy', band: '#4a1f2b', bandText: '#ffffff', accent: '#8e2f46', sidebar: '#f3e9ec', name: { en: 'Burgundy', de: 'Bordeaux' } },
  { id: 'slate', band: '#37474f', bandText: '#ffffff', accent: '#546e7a', sidebar: '#eceff1', name: { en: 'Slate gray', de: 'Schiefergrau' } },
  { id: 'violet', band: '#3b2a5d', bandText: '#ffffff', accent: '#6d4db3', sidebar: '#efecf7', name: { en: 'Violet', de: 'Violett' } },
  { id: 'ocean', band: '#0d3b66', bandText: '#ffffff', accent: '#0e7490', sidebar: '#e6f0f5', name: { en: 'Ocean blue', de: 'Ozeanblau' } },
  { id: 'sunset', band: '#9a3412', bandText: '#ffffff', accent: '#ea580c', sidebar: '#fdf0e7', name: { en: 'Sunset orange', de: 'Sonnenuntergang' } },
  { id: 'mono', band: '#111111', bandText: '#ffffff', accent: '#333333', sidebar: '#f0f0f0', name: { en: 'Monochrome', de: 'Schwarz-Weiß' } },
  { id: 'rose', band: '#831843', bandText: '#ffffff', accent: '#be185d', sidebar: '#fceef3', name: { en: 'Rose', de: 'Rosé' } },
];

const STORAGE_KEY = 'cv-builder-v1';
const MISTRAL_API_KEY_STORAGE = 'cv-builder-mistral-key';
const MISTRAL_API_URL = 'https://api.mistral.ai/v1/chat/completions';

function defaultState() {
  return {
    lang: null,
    tab: 'edit',
    theme: 'reference',
    personal: { name: '', jobTitle: '', email: '', phone: '', location: '', website: '', profile: '' },
    sections: [],
  };
}

let state = defaultState();
let mistralApiKey = null;
let aiChatHistory = [];
let isAiProcessing = false;

function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
}

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

function T() {
  return I18N[state.lang] || I18N.en;
}

function newEntry(type, lang) {
  return {
    id: uid(),
    name: SECTION_TYPES[type][lang].item,
    from: '',
    to: '',
    present: false,
    description: '',
  };
}

function defaultSections(lang) {
  return ['education', 'work', 'skills'].map((type) => ({
    id: uid(),
    type: type,
    title: SECTION_TYPES[type][lang].title,
    entries: [newEntry(type, lang)],
  }));
}

function newSection(type) {
  return { id: uid(), type: type, title: SECTION_TYPES[type][state.lang].title, entries: [] };
}

function findSection(id) {
  return state.sections.find((s) => s.id === id);
}

function findEntry(sectionId, entryId) {
  const section = findSection(sectionId);
  return section ? section.entries.find((e) => e.id === entryId) : null;
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {}
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.lang) return;
    state = Object.assign(defaultState(), parsed);
    state.personal = Object.assign(defaultState().personal, parsed.personal || {});
  } catch (err) {}
}

function loadMistralKey() {
  try {
    mistralApiKey = localStorage.getItem(MISTRAL_API_KEY_STORAGE);
  } catch (err) {}
}

function saveMistralKey(key) {
  try {
    if (key) {
      localStorage.setItem(MISTRAL_API_KEY_STORAGE, key);
      mistralApiKey = key;
    } else {
      localStorage.removeItem(MISTRAL_API_KEY_STORAGE);
      mistralApiKey = null;
    }
  } catch (err) {}
}

function setActive(id, active) {
  document.getElementById(id).classList.toggle('active', active);
}

function render() {
  const builder = document.getElementById('builder');
  const start = document.getElementById('start-screen');
  if (!state.lang) {
    start.hidden = false;
    builder.hidden = true;
    document.body.classList.remove('building');
    return;
  }
  start.hidden = true;
  builder.hidden = false;
  document.body.classList.add('building');
  document.documentElement.lang = state.lang;
  const tr = T();
  document.getElementById('tab-edit').textContent = tr.tabEdit;
  document.getElementById('tab-design').textContent = tr.tabDesign;
  document.getElementById('tab-preview').textContent = tr.tabPreview;
  setActive('tab-edit', state.tab === 'edit');
  setActive('tab-design', state.tab === 'design');
  setActive('tab-preview', state.tab === 'preview');
  setActive('lang-en', state.lang === 'en');
  setActive('lang-de', state.lang === 'de');
  document.getElementById('panel-edit').hidden = state.tab !== 'edit';
  document.getElementById('panel-design').hidden = state.tab !== 'design';
  document.getElementById('panel-preview').hidden = state.tab !== 'preview';
  document.getElementById('ai-edit-btn').hidden = !mistralApiKey;
  renderEdit();
  renderDesign();
  renderPreview();
}

function fieldInput(type, label, key, value, sectionId, entryId, disabled) {
  return '<label class="field"><span class="field-label">' + esc(label) + '</span>' +
    '<input type="' + type + '" data-entry-field="' + key + '" data-section="' + sectionId + '" data-entry="' + entryId + '" value="' + esc(value) + '"' +
    (disabled ? ' disabled' : '') + '></label>';
}

function entryCardHtml(section, entry, tr) {
  const sid = section.id;
  const eid = entry.id;
  return '<div class="entry-card"><div class="entry-grid">' +
    fieldInput('text', tr.entryName, 'name', entry.name, sid, eid, false) +
    fieldInput('month', tr.dateFrom, 'from', entry.from, sid, eid, false) +
    fieldInput('month', tr.dateTo, 'to', entry.to, sid, eid, entry.present) +
    '<label class="field field-check"><input type="checkbox" data-entry-field="present" data-section="' + sid + '" data-entry="' + eid + '"' +
    (entry.present ? ' checked' : '') + '> <span class="field-label">' + esc(tr.present) + '</span></label>' +
    '<button type="button" class="btn-icon danger entry-remove" data-action="remove-entry" data-section="' + sid + '" data-entry="' + eid + '" title="' + esc(tr.removeEntry) + '">✕</button>' +
    '</div><label class="field"><span class="field-label">' + esc(tr.description) + '</span>' +
    '<textarea rows="2" data-entry-field="description" data-section="' + sid + '" data-entry="' + eid + '" placeholder="' + esc(tr.descriptionPlaceholder) + '">' +
    esc(entry.description) + '</textarea></label></div>';
}

function sectionCardHtml(section, tr) {
  const cfg = SECTION_TYPES[section.type];
  const addLabel = cfg ? cfg[state.lang].add : '+ ' + section.title;
  let html = '<div class="card section-card"><div class="section-head">' +
    '<input class="section-title-input" type="text" data-section-title data-section="' + section.id + '" value="' + esc(section.title) + '">' +
    '<button type="button" class="btn-icon danger" data-action="remove-section" data-section="' + section.id + '" title="' + esc(tr.removeSection) + '">✕</button>' +
    '</div><div class="entries">';
  for (const entry of section.entries) html += entryCardHtml(section, entry, tr);
  html += '</div><button type="button" class="btn btn-add" data-action="add-entry" data-section="' + section.id + '">' + esc(addLabel) + '</button></div>';
  return html;
}

function sectionTypeOptions() {
  return Object.keys(SECTION_TYPES).map((type) =>
    '<option value="' + type + '">' + esc(SECTION_TYPES[type][state.lang].title) + '</option>').join('');
}

function renderEdit() {
  const tr = T();
  const p = state.personal;
  const personalFields = [
    ['name', tr.fullName],
    ['jobTitle', tr.jobTitle],
    ['email', tr.email],
    ['phone', tr.phone],
    ['location', tr.location],
    ['website', tr.website],
  ];
  let html = '<div class="card"><h2 class="card-title">' + esc(tr.personal) + '</h2><div class="form-grid">';
  for (const pair of personalFields) {
    html += '<label class="field"><span class="field-label">' + esc(pair[1]) + '</span>' +
      '<input type="text" data-personal="' + pair[0] + '" value="' + esc(p[pair[0]]) + '"></label>';
  }
  html += '</div><label class="field"><span class="field-label">' + esc(tr.profile) + '</span>' +
    '<textarea rows="3" data-personal="profile" placeholder="' + esc(tr.profilePlaceholder) + '">' + esc(p.profile) + '</textarea></label></div>';
  for (const section of state.sections) html += sectionCardHtml(section, tr);
  html += '<div class="card add-section-card"><div class="add-section-row">' +
    '<select id="new-section-type">' + sectionTypeOptions() + '</select>' +
    '<button type="button" class="btn btn-primary" data-action="add-section">' + esc(tr.addSection) + '</button>' +
    '</div></div>';
  document.getElementById('panel-edit').innerHTML = html;
}

function renderDesign() {
  const tr = T();
  let html = '<div class="card"><h2 class="card-title">' + esc(tr.designTitle) + '</h2>' +
    '<p class="hint">' + esc(tr.designHint) + '</p><div class="theme-grid">';
  for (const theme of THEMES) {
    const selected = state.theme === theme.id;
    html += '<button type="button" class="theme-card' + (selected ? ' selected' : '') + '" data-action="select-theme" data-theme="' + theme.id + '">' +
      '<span class="theme-chips">' +
      '<span class="chip" style="background:' + theme.band + '"></span>' +
      '<span class="chip" style="background:' + theme.accent + '"></span>' +
      '<span class="chip" style="background:' + theme.sidebar + '"></span>' +
      '</span><span class="theme-name">' + esc(theme.name[state.lang]) + '</span>' +
      (selected ? '<span class="theme-check">✓</span>' : '') +
      '</button>';
  }
  html += '</div></div>';
  document.getElementById('panel-design').innerHTML = html;
}

function formatMonth(value, lang) {
  if (!value) return '';
  const parts = value.split('-');
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  if (!year || !month) return value;
  const date = new Date(year, month - 1, 1);
  return new Intl.DateTimeFormat(lang === 'de' ? 'de-DE' : 'en-GB', { month: 'short', year: 'numeric' }).format(date);
}

function dateRange(entry, lang) {
  const tr = T();
  const from = formatMonth(entry.from, lang);
  const to = entry.present ? tr.present : formatMonth(entry.to, lang);
  if (from && to) return from + ' – ' + to;
  return from || to || '';
}

function entryHasContent(entry) {
  return Boolean(entry.name || entry.description || entry.from || entry.to || entry.present);
}

function buildPreviewHtml() {
  const tr = T();
  const lang = state.lang;
  const theme = THEMES.find((th) => th.id === state.theme) || THEMES[0];
  const p = state.personal;
  const contact = [
    [tr.email, p.email],
    [tr.phone, p.phone],
    [tr.location, p.location],
    [tr.website, p.website],
  ].filter((pair) => pair[1]);
  let contactHtml = '';
  if (contact.length) {
    contactHtml = '<h2 class="side-title">' + esc(tr.personalSide) + '</h2>';
    for (const pair of contact) {
      contactHtml += '<div class="contact-item"><span class="contact-label">' + esc(pair[0]) + '</span>' +
        '<span class="contact-value">' + esc(pair[1]) + '</span></div>';
    }
  }
  let mainHtml = '';
  if (p.profile) mainHtml += '<p class="sheet-profile">' + esc(p.profile) + '</p>';
  for (const section of state.sections) {
    const entries = section.entries.filter(entryHasContent);
    if (!entries.length) continue;
    mainHtml += '<section class="cv-section"><h2 class="cv-section-title">' + esc(section.title) + '</h2>';
    for (const entry of entries) {
      const range = dateRange(entry, lang);
      mainHtml += '<div class="cv-entry"><div class="cv-entry-head"><span class="cv-entry-name">' + esc(entry.name) + '</span>' +
        (range ? '<span class="cv-entry-dates">' + esc(range) + '</span>' : '') + '</div>' +
        (entry.description ? '<p class="cv-entry-desc">' + esc(entry.description) + '</p>' : '') + '</div>';
    }
    mainHtml += '</section>';
  }
  if (!mainHtml && !contactHtml) mainHtml = '<p class="sheet-empty">' + esc(tr.emptyPreviewHint) + '</p>';
  const style = '--band:' + theme.band + ';--band-text:' + theme.bandText + ';--accent:' + theme.accent + ';--sidebar:' + theme.sidebar;
  return '<div class="sheet" style="' + style + '">' +
    '<header class="sheet-band"><h1 class="sheet-name">' + esc(p.name) + '</h1>' +
    (p.jobTitle ? '<div class="sheet-jobtitle">' + esc(p.jobTitle) + '</div>' : '') + '</header>' +
    '<div class="sheet-body' + (contactHtml ? '' : ' no-sidebar') + '">' +
    (contactHtml ? '<aside class="sheet-sidebar">' + contactHtml + '</aside>' : '') +
    '<div class="sheet-main">' + mainHtml + '</div></div>' +
    '<footer class="sheet-footer"></footer></div>';
}

function renderPreview() {
  const tr = T();
  document.getElementById('panel-preview').innerHTML =
    '<div class="preview-toolbar no-print"><button type="button" class="btn btn-primary" data-action="print">' +
    esc(tr.print) + '</button></div>' + buildPreviewHtml();
}

function focusEntry(sectionId, entryId) {
  const input = document.querySelector('[data-entry-field="name"][data-section="' + sectionId + '"][data-entry="' + entryId + '"]');
  if (input) {
    input.focus();
    input.select();
  }
}

function setLang(lang) {
  const old = state.lang;
  state.lang = lang;
  if (old && old !== lang) {
    for (const section of state.sections) {
      const cfg = SECTION_TYPES[section.type];
      if (cfg && section.title === cfg[old].title) section.title = cfg[lang].title;
    }
  }
  save();
  render();
}

function startApp(lang) {
  state.lang = lang;
  if (!state.sections.length) state.sections = defaultSections(lang);
  save();
  render();
}

/* ============ Mistral AI Integration ============ */

function openModal(modalId) {
  document.getElementById(modalId).hidden = false;
}

function closeModal(modalId) {
  document.getElementById(modalId).hidden = true;
}

function connectMistral() {
  const input = document.getElementById('mistral-api-key-input');
  input.value = mistralApiKey || '';
  openModal('mistral-modal');
  setTimeout(() => input.focus(), 100);
}

function saveMistralKeyFromInput() {
  const input = document.getElementById('mistral-api-key-input');
  const key = input.value.trim();
  if (!key) {
    alert('Please enter a valid API key.');
    return;
  }
  saveMistralKey(key);
  closeModal('mistral-modal');
  render();
  addAiMessage('system', state.lang === 'de' ? 'Mistral AI verbunden!' : 'Mistral AI connected!');
}

function disconnectMistral() {
  saveMistralKey(null);
  render();
}

function addAiMessage(role, content) {
  aiChatHistory.push({ role, content });
  renderAiChat();
}

function renderAiChat() {
  const container = document.getElementById('ai-chat-messages');
  if (!container) return;
  let html = '';
  for (const msg of aiChatHistory) {
    if (msg.role === 'system') {
      html += '<div class="ai-message system">' + esc(msg.content) + '</div>';
    } else if (msg.role === 'user') {
      html += '<div class="ai-message user">' + esc(msg.content) + '</div>';
    } else {
      html += '<div class="ai-message assistant">' + esc(msg.content) + '</div>';
    }
  }
  if (isAiProcessing) {
    html += '<div class="ai-message assistant"><span class="ai-loading"><span class="ai-loading-dot"></span><span class="ai-loading-dot"></span><span class="ai-loading-dot"></span></span></div>';
  }
  container.innerHTML = html;
  container.scrollTop = container.scrollHeight;
}

function openAiChat() {
  if (!mistralApiKey) {
    connectMistral();
    return;
  }
  if (aiChatHistory.length === 0) {
    addAiMessage('system', state.lang === 'de'
      ? 'Describe what you want to change in your CV, e.g. "Add a section about my projects" or "Make my profile summary more professional".'
      : 'Describe what you want to change in your CV, e.g. "Add a section about my projects" or "Make my profile summary more professional".');
  }
  renderAiChat();
  openModal('ai-chat-modal');
  setTimeout(() => document.getElementById('ai-chat-input').focus(), 100);
}

function cvToPrompt() {
  const p = state.personal;
  let prompt = 'Current CV data:\n';
  prompt += 'Personal: ' + JSON.stringify(p) + '\n';
  prompt += 'Sections:\n';
  for (const section of state.sections) {
    prompt += '- ' + section.title + ' (type: ' + section.type + '):\n';
    for (const entry of section.entries) {
      prompt += '  * ' + JSON.stringify({ name: entry.name, from: entry.from, to: entry.to, present: entry.present, description: entry.description }) + '\n';
    }
  }
  return prompt;
}

async function sendAiRequest() {
  if (isAiProcessing) return;
  const input = document.getElementById('ai-chat-input');
  const userMessage = input.value.trim();
  if (!userMessage) return;

  input.value = '';
  addAiMessage('user', userMessage);
  isAiProcessing = true;
  renderAiChat();

  try {
    const cvData = cvToPrompt();
    const systemPrompt = 'You are a CV/resume editing assistant. You help users modify their CV data. ' +
      'The user will describe changes they want. You must respond with a JSON object that describes the changes to make. ' +
      'The JSON should have this structure:\n' +
      '{\n' +
      '  "personal": { "field": "value", ... },  // optional, fields to update in personal details\n' +
      '  "sections": [  // optional, sections to add, remove, or modify\n' +
      '    { "action": "add", "type": "education|work|skills|languages|certificates|projects|volunteering|hobbies|awards", "title": "Section Title", "entries": [{"name": "...", "from": "YYYY-MM", "to": "YYYY-MM", "present": false, "description": "..."}] },\n' +
      '    { "action": "remove", "index": 0 },  // index of section to remove\n' +
      '    { "action": "update", "index": 0, "entries": [...] }  // update entries in section\n' +
      '  ]\n' +
      '}\n' +
      'Only include fields/actions that need to change. Respond with ONLY the JSON, no other text.';

    const response = await fetch(MISTRAL_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + mistralApiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'mistral-small-latest',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: cvData + '\n\nUser request: ' + userMessage },
        ],
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'API request failed: ' + response.status);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    // Try to parse the JSON response
    let changes;
    try {
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      changes = JSON.parse(jsonMatch ? jsonMatch[0] : aiResponse);
    } catch (e) {
      addAiMessage('assistant', state.lang === 'de'
        ? 'I could not understand the response. Please try rephrasing your request.'
        : 'I could not understand the response. Please try rephrasing your request.');
      return;
    }

    applyAiChanges(changes);
    addAiMessage('assistant', state.lang === 'de'
      ? 'Done! I have updated your CV based on your request.'
      : 'Done! I have updated your CV based on your request.');

  } catch (error) {
    console.error('AI request error:', error);
    addAiMessage('assistant', (state.lang === 'de' ? 'Error: ' : 'Error: ') + error.message);
  } finally {
    isAiProcessing = false;
    renderAiChat();
  }
}

function applyAiChanges(changes) {
  if (changes.personal) {
    for (const [key, value] of Object.entries(changes.personal)) {
      if (key in state.personal) {
        state.personal[key] = value;
      }
    }
  }

  if (changes.sections && Array.isArray(changes.sections)) {
    // Sort by action: removals first (highest index first), then updates, then adds
    const sorted = [...changes.sections].sort((a, b) => {
      if (a.action === 'remove' && b.action !== 'remove') return -1;
      if (a.action !== 'remove' && b.action === 'remove') return 1;
      if (a.action === 'remove' && b.action === 'remove') return (b.index || 0) - (a.index || 0);
      return 0;
    });

    for (const change of sorted) {
      if (change.action === 'add' && change.type && SECTION_TYPES[change.type]) {
        const section = {
          id: uid(),
          type: change.type,
          title: change.title || SECTION_TYPES[change.type][state.lang].title,
          entries: (change.entries || []).map((e) => ({
            id: uid(),
            name: e.name || '',
            from: e.from || '',
            to: e.to || '',
            present: e.present || false,
            description: e.description || '',
          })),
        };
        state.sections.push(section);
      } else if (change.action === 'remove' && typeof change.index === 'number') {
        if (change.index >= 0 && change.index < state.sections.length) {
          state.sections.splice(change.index, 1);
        }
      } else if (change.action === 'update' && typeof change.index === 'number') {
        const section = state.sections[change.index];
        if (section && change.entries && Array.isArray(change.entries)) {
          section.entries = change.entries.map((e) => ({
            id: uid(),
            name: e.name || '',
            from: e.from || '',
            to: e.to || '',
            present: e.present || false,
            description: e.description || '',
          }));
        }
      }
    }
  }

  save();
  render();
}

document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'start') {
    startApp(el.dataset.lang);
  } else if (action === 'set-lang') {
    setLang(el.dataset.lang);
  } else if (action === 'set-tab') {
    state.tab = el.dataset.tab;
    save();
    render();
  } else if (action === 'select-theme') {
    state.theme = el.dataset.theme;
    save();
    render();
  } else if (action === 'add-entry') {
    const section = findSection(el.dataset.section);
    if (!section) return;
    const entry = newEntry(section.type, state.lang);
    section.entries.push(entry);
    save();
    render();
    focusEntry(section.id, entry.id);
  } else if (action === 'remove-entry') {
    const section = findSection(el.dataset.section);
    if (!section) return;
    section.entries = section.entries.filter((e) => e.id !== el.dataset.entry);
    save();
    render();
  } else if (action === 'remove-section') {
    if (!window.confirm(T().confirmRemoveSection)) return;
    state.sections = state.sections.filter((s) => s.id !== el.dataset.section);
    save();
    render();
  } else if (action === 'add-section') {
    const select = document.getElementById('new-section-type');
    const type = select ? select.value : 'education';
    if (!SECTION_TYPES[type]) return;
    state.sections.push(newSection(type));
    save();
    render();
  } else if (action === 'print') {
    window.print();
  } else if (action === 'connect-mistral') {
    connectMistral();
  } else if (action === 'save-mistral-key') {
    saveMistralKeyFromInput();
  } else if (action === 'close-modal') {
    closeModal(el.dataset.modal);
  } else if (action === 'open-ai-chat') {
    openAiChat();
  } else if (action === 'send-ai-request') {
    sendAiRequest();
  }
});

document.addEventListener('input', (event) => {
  const el = event.target;
  if (el.dataset.personal) {
    state.personal[el.dataset.personal] = el.value;
    save();
  } else if (el.hasAttribute('data-section-title')) {
    const section = findSection(el.dataset.section);
    if (section) {
      section.title = el.value;
      save();
    }
  } else if (el.dataset.entryField && el.type !== 'checkbox') {
    const entry = findEntry(el.dataset.section, el.dataset.entry);
    if (entry) {
      entry[el.dataset.entryField] = el.value;
      save();
    }
  }
});

document.addEventListener('change', (event) => {
  const el = event.target;
  if (el.dataset.entryField === 'present' && el.type === 'checkbox') {
    const entry = findEntry(el.dataset.section, el.dataset.entry);
    if (!entry) return;
    entry.present = el.checked;
    const card = el.closest('.entry-card');
    const toInput = card ? card.querySelector('[data-entry-field="to"]') : null;
    if (toInput) toInput.disabled = el.checked;
    save();
  } else if (el.dataset.entryField && el.type !== 'checkbox') {
    const entry = findEntry(el.dataset.section, el.dataset.entry);
    if (entry) {
      entry[el.dataset.entryField] = el.value;
      save();
    }
  }
});

// Allow Enter key in AI chat input (Shift+Enter for newline)
document.addEventListener('keydown', (event) => {
  if (event.target.id === 'ai-chat-input' && event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendAiRequest();
  }
});

function init() {
  load();
  loadMistralKey();
  render();
}

init();
