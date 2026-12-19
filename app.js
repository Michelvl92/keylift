const byId = id => document.getElementById(id);
function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}
function button(text, onClick, className) {
  const node = element("button", text, className);
  node.type = "button";
  node.onclick = onClick;
  return node;
}

const storageKey = "toetswijs.custom";
let custom = [];
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
  if (!Array.isArray(saved) || !saved.every(item => item && catalog.some(([name]) => name === item.app)
    && typeof item.action === "string" && typeof item.keys === "string")) {
    throw new Error("Ongeldig opslagformaat");
  }
  custom = saved;
} catch (error) {
  byId("warning").hidden = false;
  byId("warning").textContent = `Eigen sneltoetsen niet beschikbaar: ${error.message}`;
  byId("add").disabled = true;
}
const allCards = () => [...custom, ...defaults];
const normalize = text => text.toLowerCase().replace(/\s/g, "");
const settingsKey = "toetswijs.settings";
const appNames = catalog.map(([name]) => name);
const variants = { mixed: "Gemengde vragen", keys: "Raad de toetsen", action: "Raad de actie" };
const levels = ["Laag", "Medium", "Hoog"];
let settings = { apps: appNames, size: 10, direction: "mixed", weights: {}, skipLearned: false };
try {
  const raw = localStorage.getItem(settingsKey);
  if (raw !== null) {
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved?.apps) || !saved.apps.length || !saved.apps.every(name => appNames.includes(name))
      || !Number.isSafeInteger(saved.size) || saved.size < 1 || !Object.hasOwn(variants, saved.direction)
      || (saved.skipLearned !== undefined && typeof saved.skipLearned !== "boolean")
      || (saved.weights !== undefined && (!saved.weights || typeof saved.weights !== "object"
        || Array.isArray(saved.weights) || Object.values(saved.weights).some(value => ![1, 2, 4].includes(value))))) {
      throw new Error("Ongeldige oefeninstellingen");
    }
    const original = appNames.slice(0, saved.version === 2 ? 26 : 15);
    const wasAll = (!saved.version || saved.version === 2) && saved.apps.length === original.length && original.every(name => saved.apps.includes(name));
    settings = { ...settings, ...saved, apps: wasAll ? appNames : saved.apps };
  }
} catch (error) {
  byId("warning").hidden = false;
  byId("warning").append(` Standaardinstellingen actief: ${error.message}`);
}
const systems = ["Windows", "macOS"];
const browserApps = ["Microsoft Edge", "Safari"];
const systemOf = card => card.system ?? defaults.find(entry => entry.app === card.app).system;
const pool = (apps, system) => allCards().filter(card => apps.includes(card.app) && systemOf(card) === system);
const learnedKey = "toetswijs.learned";
const cardId = card => JSON.stringify([systemOf(card), card.app, normalize(card.action), normalize(card.keys)]);
const learned = new Set();
let progressAvailable = true;
try {
  const saved = JSON.parse(localStorage.getItem(learnedKey) ?? "[]");
  if (!Array.isArray(saved) || saved.some(id => typeof id !== "string")) {
    throw new Error("Ongeldige leergegevens");
  }
  for (const id of saved) learned.add(id);
} catch (error) {
  progressAvailable = false;
  byId("warning").hidden = false;
  byId("warning").append(` Voortgang niet beschikbaar: ${error.message}`);
}
const isLearned = card => learned.has(cardId(card));
function markLearned(card, known, message) {
  if (!progressAvailable) {
    message.textContent = "Voortgang niet beschikbaar. Je keuze kan niet worden opgeslagen.";
    return false;
  }
  if (isLearned(card) === known) return true;
  const id = cardId(card);
  if (known) learned.add(id);
  else learned.delete(id);
  if (!store(learnedKey, [...learned], message)) {
    if (known) learned.delete(id);
    else learned.add(id);
    return false;
  }
  updateSummary();
  return true;
}
function updateSummary() {
  const { size, direction } = settings;
  const count = allCards().filter(isLearned).length;
  byId("summary").replaceChildren(element("span", `Max. ${size} ${size === 1 ? "kaart" : "kaarten"}`),
    element("span", variants[direction]), element("span", `${count} geleerd`));
}
let selected = "";
function detectPlatform(browser) {
  const platform = browser.userAgentData?.platform || browser.platform || browser.userAgent;
  if (/^Win|Windows NT/i.test(platform)) return "Windows";
  if (/^Mac|Macintosh/i.test(platform) && !(browser.maxTouchPoints > 1)) return "macOS";
  return "";
}
const deviceSystem = detectPlatform(navigator);
const filterOS = byId("filterOS");
filterOS.value = deviceSystem;
filterOS.onchange = render;
const modal = byId("modal");
const choices = [];
const sliders = new Map();
const icons = new Map(catalog.map(([name, file]) => [name, file]));
function icon(name) {
  const node = document.createElement("img");
  node.className = "icon";
  node.src = `icons/${icons.get(name)}`;
  node.alt = "";
  return node;
}
for (const name of ["", ...appNames]) {
  const filter = button(name || "Alles", () => {
    selected = name;
    render();
  });
  if (name) filter.prepend(icon(name));
  filter.append(element("span", "", "appCount"));
  filter.value = name;
  byId("apps").append(filter);
  if (!name) continue;
  byId("app").add(new Option(name, name));
  const label = element("label", name);
  const check = document.createElement("input");
  check.type = "checkbox";
  check.value = name;
  check.onchange = updateSelection;
  choices.push(check);
  label.prepend(check, icon(name));
  const row = element("div", "", "frequency");
  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = "0";
  slider.max = "2";
  slider.setAttribute("aria-label", `Frequentie ${name}`);
  const output = element("output", "");
  slider.oninput = () => {
    output.value = levels[slider.valueAsNumber];
    slider.setAttribute("aria-valuetext", output.value);
  };
  sliders.set(name, slider);
  row.append(label, slider, output);
  byId("choices").append(row);
}
const keyAliases = new Map([
  ["control", "ctrl"], ["⌃", "ctrl"], ["command", "cmd"], ["⌘", "cmd"], ["⌥", "option"],
  ["⇧", "shift"], ["windows", "win"], ["⊞", "win"], ["space", "spatie"], ["spacebar", "spatie"],
  ["return", "enter"], ["escape", "esc"], ["del", "delete"], ["plus", "+"], ["min", "-"],
  ["prtsc", "printscreen"], ["prtscn", "printscreen"], ["spatiebalk", "spatie"],
  ["links", "←"], ["left", "←"], ["arrowleft", "←"], ["rechts", "→"], ["right", "→"], ["arrowright", "→"],
  ["omhoog", "↑"], ["up", "↑"], ["arrowup", "↑"], ["omlaag", "↓"], ["down", "↓"], ["arrowdown", "↓"]
]);
function splitSteps(keys) {
  // Keep a trailing comma as a key (Cmd+,), but split sequences like Ctrl+C, Ctrl+C.
  return keys.trim().split(/\s*,\s*(?=\S)/);
}
function splitKeys(keys) {
  return keys.trim().split(/\s*\+\s*(?=[^+\s]|\+$)/);
}
function shortcutId(text, system) {
  const steps = splitSteps(text.trim().toLowerCase().replace(/\s+→\s+/g, ","));
  return JSON.stringify(steps.map(step => {
    const spaced = step.replace(/\bprint\s+screen\b/g, "printscreen")
      .replace(/\bpijl\s*(links|rechts|omhoog|omlaag)\b/g, "$1")
      .replace(/([⌘⌥⇧⌃⊞])/gu, "$1 ").trim().replace(/\s*\+\s*/g, "+");
    const keys = splitKeys(spaced.replace(/\s+/g, "+")).map(key => {
      if (system === "macOS" && key === "alt") return "option";
      return keyAliases.get(key) ?? key;
    });
    const modifiers = keys.slice(0, -1);
    if (modifiers.every(key => ["ctrl", "shift", "alt", "win", "cmd", "option"].includes(key))) {
      return [...modifiers.sort(), keys.at(-1)];
    }
    return keys;
  }));
}
function combo(keys, onComplete) {
  const node = element("span", "", "combo");
  const parts = splitSteps(keys);
  for (const [step, part] of parts.entries()) {
    if (step) node.append("→");
    for (const [index, key] of splitKeys(part).entries()) {
      if (index) node.append("+");
      const cap = element("kbd", key);
      if (!onComplete) {
        node.append(cap);
        continue;
      }
      const keyButton = button("", () => {
        keyButton.disabled = true;
        keyButton.classList.add("selectedKey");
        const next = keyButton.nextElementSibling;
        if (next) {
          next.disabled = false;
          next.focus();
        } else {
          onComplete();
        }
      }, "practiceKey");
      keyButton.disabled = node.childElementCount > 0;
      keyButton.append(cap);
      node.append(keyButton);
    }
  }
  return node;
}
function render() {
  const all = allCards();
  byId("libraryTotal").textContent = `${all.length} sneltoetsen in totaal`;
  const platformCards = filterOS.value ? all.filter(card => systemOf(card) === filterOS.value) : all;
  const available = new Set(platformCards.map(card => card.app));
  if (!available.has(selected)) selected = "";
  const terms = byId("search").value.trim().toLowerCase().replace(/\s*\+\s*/g, "+").split(/\s+/);
  const matches = platformCards.filter(card => {
    const fields = [card.app, card.action, card.keys, systemOf(card)].map(normalize);
    return terms.every(term => fields.some(value => value.includes(term)));
  });
  const counts = new Map();
  for (const card of matches) counts.set(card.app, (counts.get(card.app) ?? 0) + 1);
  for (const filter of byId("apps").children) {
    filter.hidden = !!filter.value && !available.has(filter.value);
    filter.setAttribute("aria-pressed", String(filter.value === selected));
    filter.lastElementChild.textContent = filter.value ? counts.get(filter.value) ?? 0 : matches.length;
  }
  const cards = selected ? matches.filter(card => card.app === selected) : matches;
  byId("count").textContent = cards.length;
  const list = byId("list");
  list.replaceChildren();
  const browsers = browserApps.filter(app => !selected || selected === app);
  if (browsers.length && (selected || terms.some(term => ["adguard", "chatgpt"].includes(term)))) {
    const hint = browsers.includes("Microsoft Edge")
      ? " Controleer in Edge de toewijzing via edge://extensions/shortcuts."
      : "";
    list.append(element("p", `Geen vaste toets bevestigd voor het openen van AdGuard of ChatGPT.${hint} Voeg een eigen combinatie toe onder de browser.`, "note"));
  }
  if (!cards.length) list.append(element("p", "Geen sneltoetsen gevonden. Probeer een andere zoekterm.", "note"));
  for (const card of cards) {
    const row = element("div", "", "row");
    const detail = element("div", "", "detail");
    const name = element("div", systems.includes(card.app) ? card.app : `${card.app} · ${systemOf(card)}`, "name");
    name.prepend(icon(card.app));
    if (isLearned(card)) name.append(element("span", "✓ Geleerd", "learned"));
    detail.append(element("strong", card.action), name);
    row.append(detail, combo(card.keys));
    if (custom.includes(card)) {
      row.append(button("Verwijder", () => {
        if (confirm(`‘${card.action}’ verwijderen?`)) {
          if (save(custom.filter(item => item !== card), byId("warning"))) render();
        }
      }, "link"));
    }
    list.append(row);
  }
}
byId("search").oninput = render;
function navigate() {
  const library = location.hash === "#bibliotheek";
  const preferences = location.hash === "#instellingen";
  modal.close();
  byId("landing").hidden = library || preferences;
  byId("browse").hidden = library;
  byId("library").hidden = !library;
  byId("home").hidden = !library && !preferences;
  byId("settings").hidden = preferences;
  byId("setup").hidden = !preferences;
  if (preferences) loadSettings();
  if (library) render();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", navigate);
updateSummary();

function openPanel(id, title) {
  byId("heading").textContent = title;
  modal.classList.toggle("studying", id === "quiz");
  for (const panel of ["editor", "quiz", "platform"]) byId(panel).hidden = panel !== id;
  if (!modal.open) modal.showModal();
}
document.querySelector(".close").onclick = () => modal.close();
function store(key, value, message) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    message.hidden = false;
    message.textContent = `Opslaan mislukt: ${error.message}`;
    return false;
  }
  message.textContent = "";
  return true;
}
function save(items, message) {
  if (!store(storageKey, items, message)) return false;
  custom = items;
  updateSummary();
  return true;
}
byId("add").onclick = () => {
  byId("editor").reset();
  for (const option of byId("app").options) {
    option.disabled = !!filterOS.value && !defaults.some(card => card.app === option.value && card.system === filterOS.value);
  }
  byId("app").value = selected || filterOS.value || "Windows";
  byId("error").textContent = "";
  openPanel("editor", "Sneltoets toevoegen");
  byId("action").focus();
};
byId("editor").onsubmit = event => {
  event.preventDefault();
  const app = byId("app").value;
  const action = byId("action").value.trim();
  const keys = byId("keys").value.trim();
  if (!action || !keys) {
    byId("error").textContent = "Vul een actie en een sneltoets in.";
    return;
  }
  const system = filterOS.value || defaults.find(card => card.app === app).system;
  if (allCards().some(card => card.app === app && systemOf(card) === system && normalize(card.action) === normalize(action)
    && shortcutId(card.keys, system) === shortcutId(keys, system))) {
    byId("error").textContent = "Deze sneltoets staat al in de lijst.";
    return;
  }
  if (save([{ app, action, keys, system }, ...custom], byId("error"))) {
    selected = app;
    byId("search").value = "";
    render();
    modal.close();
  }
};

const selectedApps = () => choices.filter(c => c.checked).map(c => c.value);
function setWeights(weights) {
  for (const [name, slider] of sliders) {
    slider.value = Math.log2(weights[name] ?? 2);
    slider.oninput();
  }
}
byId("resetWeights").onclick = () => {
  setWeights({});
  byId("saved").textContent = "";
};
byId("setup").oninput = () => byId("saved").textContent = "";
function updateSelection() {
  byId("saved").textContent = "";
  for (const check of choices) sliders.get(check.value).disabled = !check.checked;
  byId("toggle").textContent = choices.every(c => c.checked) ? "Alles uitzetten" : "Alles selecteren";
  const apps = selectedApps();
  byId("go").disabled = !apps.length;
  byId("available").textContent = apps.length
    ? systems.map(system => `${system}: ${pool(apps, system).length}`).join(" · ")
    : "Selecteer minstens één categorie om op te slaan.";
}
byId("toggle").onclick = () => {
  const checked = !choices.every(c => c.checked);
  choices.forEach(c => c.checked = checked);
  updateSelection();
};
function loadSettings() {
  choices.forEach(c => c.checked = settings.apps.includes(c.value));
  setWeights(settings.weights);
  byId("skipLearned").checked = settings.skipLearned;
  byId("size").value = settings.size;
  byId("direction").value = settings.direction;
  byId("settingsError").textContent = "";
  updateSelection();
}
navigate();
byId("setup").onsubmit = event => {
  event.preventDefault();
  const size = byId("size").valueAsNumber;
  const apps = selectedApps();
  if (!Number.isSafeInteger(size) || size < 1 || !apps.length) {
    byId("settingsError").textContent = "Kies minstens één categorie en een geldig aantal kaartjes.";
    return;
  }
  const weights = Object.fromEntries([...sliders].map(([name, slider]) => [name, 2 ** slider.valueAsNumber]));
  const next = { version: 3, apps, size, direction: byId("direction").value, weights, skipLearned: byId("skipLearned").checked };
  if (!store(settingsKey, next, byId("settingsError"))) return;
  settings = next;
  updateSummary();
  byId("saved").textContent = "Opgeslagen";
};
const quiz = byId("quiz");
const typeKeys = byId("typeKeys");
function updateFormatHint() {
  byId("formatHint").textContent = typeKeys.checked
    ? "Typ de toetsnamen als tekst. Voor Edge en Safari krijg je altijd meerkeuze."
    : "Kies uit vier antwoorden.";
}
byId("testFormat").onchange = updateFormatHint;
byId("start").onclick = () => chooseSystem("practice");
byId("test").onclick = () => chooseSystem("test");
byId("practiceFirst").onclick = () => chooseSystem("practice");
byId("tryTest").onclick = () => chooseSystem("demo");
function setupSession(options, mode) {
  const demo = mode === "demo";
  const form = byId("practiceSetup");
  const size = byId("sessionSize");
  const list = byId("sessionApps");
  const toggle = byId("sessionToggle");
  const begin = byId("begin");
  const customize = byId("customize");
  const details = byId("sessionOptions");
  function setExpanded(expanded) {
    details.hidden = !expanded;
    customize.setAttribute("aria-expanded", String(expanded));
    customize.textContent = expanded ? "Opties verbergen" : "Sessie aanpassen";
    update();
  }
  customize.onclick = () => setExpanded(details.hidden);
  const selections = new Map(systems.map(system => [system, new Set(demo ? appNames : settings.apps)]));
  let system = deviceSystem || systems.find(name => pool(settings.apps, name).length);
  let cards = [];
  size.value = demo ? 5 : settings.size;

  function update() {
    const checks = [...list.querySelectorAll("input:enabled")];
    const apps = checks.filter(check => check.checked).map(check => check.value);
    const available = cards.filter(card => apps.includes(card.app)).length;
    byId("sessionCount").textContent = `Systemen en apps (${apps.length})`;
    toggle.textContent = apps.length === checks.length ? "Alles uitzetten" : "Alles selecteren";
    toggle.disabled = !checks.length;
    begin.disabled = !available || !size.validity.valid;
    const count = Math.min(size.valueAsNumber, available);
    const unit = demo ? (count === 1 ? "vraag" : "vragen") : (count === 1 ? "kaart" : "kaarten");
    begin.textContent = begin.disabled ? "Start sessie" : `Start met ${count} ${unit}`;
    const info = byId("sessionInfo");
    info.hidden = details.hidden && !begin.disabled;
    byId("adjust").hidden = checks.length > 0;
    if (!checks.length) info.textContent = "Alle kaarten zijn geleerd. Pas ‘Geleerde kaarten overslaan’ aan in Instellingen.";
    else if (!available) info.textContent = details.hidden ? "Kies via ‘Sessie aanpassen’ een systeem of app." : "Kies minstens één systeem of app.";
    else if (!size.validity.valid) info.textContent = "Vul een heel aantal vanaf 1 in.";
    else info.textContent = `${available} ${available === 1 ? "kaart" : "kaarten"} beschikbaar · Geen herhalingen`;
  }

  function selectSystem(name) {
    system = name;
    for (const option of options.children) option.setAttribute("aria-pressed", String(option.value === system));
    const all = pool(appNames, system);
    cards = all.filter(card => demo || !settings.skipLearned || !isLearned(card));
    const selected = selections.get(system);
    list.replaceChildren();
    for (const app of appNames) {
      if (!all.some(card => card.app === app)) continue;
      const count = cards.filter(card => card.app === app).length;
      const check = document.createElement("input");
      check.type = "checkbox";
      check.value = app;
      check.disabled = count === 0;
      check.checked = count > 0 && selected.has(app);
      check.onchange = () => {
        if (check.checked) selected.add(app);
        else selected.delete(app);
        update();
      };
      const label = element("label", app);
      label.prepend(check, icon(app));
      label.append(element("small", count));
      list.append(label);
    }
    list.scrollTop = 0;
    update();
  }
  for (const option of options.children) option.onclick = () => selectSystem(option.value);
  toggle.onclick = () => {
    const checks = [...list.querySelectorAll("input:enabled")];
    const select = checks.some(check => !check.checked);
    const selected = selections.get(system);
    for (const check of checks) {
      check.checked = select;
      if (select) selected.add(check.value);
      else selected.delete(check.value);
    }
    update();
  };
  size.oninput = update;
  form.onsubmit = event => {
    event.preventDefault();
    if (begin.disabled) return;
    const selected = selections.get(system);
    startSession(mode, system, cards.filter(card => selected.has(card.app)), size.valueAsNumber);
  };
  selectSystem(system);
  setExpanded(false);
}
function chooseSystem(mode) {
  const options = byId("systems");
  options.replaceChildren();
  const learnedOnly = mode === "test";
  const demo = mode === "demo";
  byId("testFormat").hidden = mode === "practice";
  updateFormatHint();
  byId("platformHint").textContent = demo ? "Je voortgang verandert niet." : learnedOnly
    ? "Kies je antwoordvorm en daarna je platform."
    : "Klik de toetsen op de oefenkaart van links naar rechts aan om verder te gaan.";
  byId("adjust").hidden = !learnedOnly;
  byId("practiceSetup").hidden = learnedOnly;
  byId("empty").hidden = !learnedOnly;
  byId("tryTest").hidden = !learnedOnly;
  const excluded = [];
  for (const system of systems) {
    const option = button(system, null);
    option.value = system;
    option.prepend(icon(system));
    if (system === deviceSystem) option.append(element("small", "Dit apparaat", "device"));
    if (learnedOnly) {
      const cards = pool(settings.apps, system).filter(isLearned);
      option.onclick = () => startSession(mode, system, cards, settings.size);
      option.disabled = !cards.length;
      if (option.disabled) excluded.push(system);
      const count = Math.min(settings.size, cards.length);
      option.append(element("small", count ? `${count} ${count === 1 ? "vraag" : "vragen"}` : "Niet beschikbaar"));
    }
    options.append(option);
  }
  if (learnedOnly) {
    byId("empty").textContent = excluded.length
      ? `Nog geen geleerde sneltoetsen voor ${excluded.join(" en ")} binnen je selectie. Vink tijdens het oefenen kaarten aan voor je test.`
      : "Je test bevat alleen sneltoetsen die je als geleerd hebt aangevinkt.";
  } else {
    setupSession(options, mode);
  }
  openPanel("platform", demo ? "Proeftest" : learnedOnly ? "Nieuwe test" : "Nieuwe oefensessie");
  const needsPractice = learnedOnly && excluded.length === systems.length;
  byId("practiceFirst").hidden = !needsPractice;
  if (needsPractice) {
    byId("empty").textContent = "Nog geen testvragen in je selectie. Vink tijdens het oefenen een kaart aan voor je test.";
  }
  modal.scrollTop = 0;
  const preferred = options.querySelector('[aria-pressed="true"],button:enabled:has(.device)');
  (preferred ?? options.querySelector("button:enabled") ?? byId("practiceFirst")).focus({ preventScroll: true });
}
function shuffle(cards) {
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
function testAnswers(card, reverse, onAnswer) {
  // Distractors still need to exist when only one card has been learned.
  const cards = pool([card.app], systemOf(card));
  const [prompt, answer] = reverse ? ["keys", "action"] : ["action", "keys"];
  const valueId = (field, value) => field === "keys" ? shortcutId(value, systemOf(card)) : normalize(value);
  const promptId = valueId(prompt, card[prompt]);
  const valid = new Set(cards.filter(other => valueId(prompt, other[prompt]) === promptId)
    .map(other => valueId(answer, other[answer])));
  const options = [card[answer]];
  const group = element("div", "", "answers");
  for (const other of shuffle(cards)) {
    const value = other[answer];
    const id = valueId(answer, value);
    if (valid.has(id)) continue;
    options.push(value);
    valid.add(id);
    if (options.length === 4) break;
  }
  let correctOption;
  for (const value of shuffle(options)) {
    const option = button(reverse ? value : "", () => {
      for (const choice of group.children) choice.disabled = true;
      correctOption.classList.add("correct");
      correctOption.append(element("span", "✓ Juiste antwoord"));
      if (option !== correctOption) {
        option.classList.add("incorrect");
        option.append(element("span", "× Jouw antwoord"));
      }
      onAnswer(option === correctOption);
    });
    if (value === card[answer]) correctOption = option;
    if (!reverse) option.append(combo(value));
    group.append(option);
  }
  return group;
}
function typedAnswer(card, onAnswer) {
  const form = element("form", "", "typedAnswer");
  const input = document.createElement("input");
  const system = systemOf(card);
  input.placeholder = "Typ de toetsnamen";
  input.setAttribute("aria-label", "Typ de sneltoets");
  input.setAttribute("aria-describedby", "typeHint");
  input.autocomplete = "off";
  input.spellcheck = false;
  input.maxLength = 120;
  const submit = element("button", "Controleer");
  submit.disabled = true;
  input.oninput = () => submit.disabled = !input.value.trim();
  const help = element("p", "Typ de namen met een + of spatie ertussen, niet de sneltoets zelf. Gebruik voor pijlen bijvoorbeeld ‘links’ of ‘omhoog’.");
  if (splitSteps(card.keys).length > 1) help.append(" Zet een komma tussen combinaties.");
  help.id = "typeHint";
  form.append(input, submit, help);
  form.onsubmit = event => {
    event.preventDefault();
    if (input.disabled || !input.value.trim()) return;
    const typed = shortcutId(input.value, system);
    const match = pool([card.app], system).find(other => normalize(other.action) === normalize(card.action)
      && shortcutId(other.keys, system) === typed);
    input.disabled = true;
    input.classList.add(match ? "correct" : "incorrect");
    submit.remove();
    help.textContent = "Juiste antwoord";
    form.append(combo((match ?? card).keys));
    onAnswer(!!match);
  };
  return form;
}
function practiceDeck(cards, size, weights) {
  const groups = new Map();
  for (const card of shuffle([...cards])) {
    if (!groups.has(card.app)) groups.set(card.app, []);
    groups.get(card.app).push(card);
  }
  const weight = app => weights[app] ?? 2;
  let total = [...groups.keys()].reduce((sum, app) => sum + weight(app), 0);
  const deck = [];
  while (groups.size && deck.length < size) {
    let draw = Math.random() * total;
    for (const [app, remaining] of groups) {
      draw -= weight(app);
      if (draw >= 0) continue;
      deck.push(remaining.pop());
      if (!remaining.length) {
        groups.delete(app);
        total -= weight(app);
      }
      break;
    }
  }
  return deck;
}
modal.addEventListener("keydown", event => {
  if (event.isComposing) return;
  if (event.key === "Escape") {
    event.preventDefault();
    modal.close();
    return;
  }
  if (event.repeat && event.key === "Enter") {
    event.preventDefault();
    return;
  }
  if (quiz.hidden || event.target instanceof HTMLInputElement || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const direction = event.key === "ArrowLeft" ? ".previous" : event.key === "ArrowRight" ? ".forward" : null;
  if (!direction) return;
  const control = quiz.querySelector(direction);
  if (!control) return;
  event.preventDefault();
  if (!event.repeat) control.click();
});
function startSession(mode, system, cards, size) {
  const demo = mode === "demo";
  const test = mode !== "practice";
  const typing = test && typeKeys.checked;
  const testTitle = demo ? "Proeftest" : "Test";
  const deck = test ? shuffle(cards).slice(0, size) : practiceDeck(cards, size, settings.weights);
  const reversed = deck.map(() => settings.direction === "mixed" ? Math.random() < 0.5 : settings.direction === "action");
  let index = 0;
  let score = 0;
  const missed = [];
  function next() {
    index++;
    show();
  }
  function show() {
    if (index === deck.length) {
      openPanel("quiz", test ? `${testTitle} afgerond` : "Sessie afgerond");
      const result = element("div", "", "result");
      result.append(element("strong", test ? `${score} / ${deck.length}` : deck.length),
        element("span", test ? "goed beantwoord" : deck.length === 1 ? "kaart bekeken" : "kaarten bekeken"));
      quiz.replaceChildren(result,
        button(demo ? "Nog een proeftest" : test ? "Nieuwe test" : "Nieuwe oefensessie", () => chooseSystem(mode)),
        button("Sluiten", () => modal.close(), "link"));
      if (!test) result.append(element("small", `${deck.filter(isLearned).length} van ${deck.length} gemarkeerd als geleerd`));
      if (missed.length) quiz.append(element("p", "Nog even oefenen"));
      for (const card of missed) quiz.append(element("strong", `${card.app} · ${card.action}`), combo(card.keys));
    } else {
      const card = deck[index];
      const {app, action, keys} = card;
      const typed = typing && !browserApps.includes(app);
      const reverse = !typed && reversed[index];
      openPanel("quiz", `${test ? `${testTitle} · ` : ""}${index + 1} van ${deck.length}`);
      const progress = element("progress", "");
      progress.max = deck.length;
      progress.value = index + 1;
      progress.setAttribute("aria-label", "Voortgang");
      const question = element("div", "", "question");
      const description = element("h3", action);
      const title = element("div", "", "questionApp");
      const identity = element("div", "");
      identity.append(element("strong", app));
      if (app !== system) {
        const platform = element("small", system);
        platform.prepend(icon(system));
        identity.append(platform);
      }
      title.append(icon(app), identity);
      quiz.replaceChildren(progress, title, question);
      if (test) {
        const questionText = reverse ? "Wat doet deze sneltoets?" : "Welke toetsen gebruik je?";
        question.append(element("p", questionText), reverse ? combo(keys) : description);
        function giveFeedback(correct) {
          if (correct) score++;
          else missed.push(card);
          const feedback = element("div", "", "feedback");
          const verdict = element("strong", correct ? "Goed!" : "Niet goed", correct ? "correct" : "incorrect");
          verdict.setAttribute("role", "status");
          const forward = button(index === deck.length - 1 ? "Bekijk score →" : "Volgende →", next, "forward");
          feedback.append(verdict, forward);
          quiz.append(feedback);
          forward.focus();
        }
        quiz.append(typed ? typedAnswer(card, giveFeedback) : testAnswers(card, reverse, giveFeedback));
      } else {
        const error = element("p", "");
        error.setAttribute("role", "alert");
        question.classList.add("review");
        const shortcut = combo(keys, next);
        if (reverse) question.append(shortcut, description);
        else question.append(description, shortcut);
        const learnedToggle = button("✓", () => {
          if (markLearned(card, !isLearned(card), error)) updateToggle();
        }, "learnedToggle");
        function updateToggle() {
          learnedToggle.setAttribute("aria-pressed", String(isLearned(card)));
          learnedToggle.title = isLearned(card) ? "Uit je tests verwijderen" : "Als geleerd markeren voor je tests";
        }
        learnedToggle.setAttribute("aria-label", "Geleerd");
        updateToggle();
        const controls = element("div", "", "cardNav");
        const previous = button("← Vorige", () => { index--; show(); }, "previous");
        previous.disabled = index === 0;
        controls.append(previous, learnedToggle, button(index === deck.length - 1 ? "Afronden →" : "Volgende →", next, "forward"));
        quiz.append(controls, error);
      }
    }
    modal.scrollTop = 0;
    (quiz.querySelector("input, .practiceKey:enabled") ?? quiz.querySelector("button")).focus({ preventScroll: true });
  }
  show();
}
