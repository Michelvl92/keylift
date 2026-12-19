const catalog = [
  ["Windows", "windows.svg", [
    ["Kopiëren", "Ctrl+C"], ["Plakken", "Ctrl+V"], ["Knippen", "Ctrl+X"],
    ["Ongedaan maken", "Ctrl+Z"], ["Alles selecteren", "Ctrl+A"],
    ["Wisselen tussen vensters", "Alt+Tab"], ["Actief venster sluiten", "Alt+F4"],
    ["Pc vergrendelen", "Win+L"], ["Instellingen openen", "Win+I"],
    ["Verkenner openen", "Win+E"], ["Bureaublad tonen of verbergen", "Win+D"],
    ["Schermgebied vastleggen", "Win+Shift+S"], ["Taakbeheer openen", "Ctrl+Shift+Esc"],
    ["Klembordgeschiedenis openen", "Win+V"], ["Taakweergave openen", "Win+Tab"],
    ["Nieuw virtueel bureaublad", "Win+Ctrl+D"], ["Zoeken", "Win+S"],
    ["Venster links vastmaken", "Win+←"], ["Venster rechts vastmaken", "Win+→"],
    ["Uitvoeren openen", "Win+R"], ["Snelle instellingen openen", "Win+A"],
    ["Meldingscentrum openen (Windows 11)", "Win+N"], ["Scherm projecteren", "Win+P"],
    ["Emoji invoegen", "Win+."], ["Alle vensters minimaliseren", "Win+M"],
    ["Geminimaliseerde vensters herstellen", "Win+Shift+M"], ["Systeemmenu openen", "Win+X"],
    ["Naar volgend virtueel bureaublad", "Win+Ctrl+→"], ["Naar vorig virtueel bureaublad", "Win+Ctrl+←"],
    ["Virtueel bureaublad sluiten", "Win+Ctrl+F4"], ["Dicteren", "Win+H"],
    ["Venster naar volgend beeldscherm", "Win+Shift+→"], ["Vergrootglas afsluiten", "Win+Esc"],
    ["Startmenu openen", "Ctrl+Esc"], ["Venster maximaliseren", "Win+↑"],
    ["Venster naar vorig beeldscherm", "Win+Shift+←"], ["Venster herstellen of minimaliseren", "Win+↓"],
    ["Overige vensters minimaliseren of herstellen", "Win+Home"], ["Uitlijningsindelingen tonen (Windows 11)", "Win+Z"],
    ["Draadloos beeldscherm kiezen", "Win+K"], ["Beveiligingsopties tonen", "Ctrl+Alt+Delete"],
    ["Focus op systeemvak zetten", "Win+B"], ["Door taakbalkapps bladeren", "Win+T"],
    ["Eerste vastgemaakte taakbalkapp activeren", "Win+1"], ["Nieuw venster van eerste taakbalkapp", "Win+Shift+1"],
    ["Toegankelijkheidsinstellingen openen", "Win+U"], ["Schermtoetsenbord in- of uitschakelen", "Win+Ctrl+O"],
    ["Verteller starten of stoppen", "Win+Ctrl+Enter"], ["Vergrootglas openen of inzoomen", "Win++"],
    ["Uitzoomen met Vergrootglas", "Win+-"], ["Game Bar openen", "Win+G"],
    ["Opname via Game Bar starten of stoppen", "Win+Alt+R"], ["Microfoon wisselen bij Game Bar-opname", "Win+Alt+M"],
    ["Invoertaal of toetsenbordindeling wisselen", "Win+Spatie"], ["Actief venster naar klembord kopiëren", "Alt+PrintScreen"],
    ["Schermafbeelding als bestand opslaan", "Win+PrintScreen"], ["Systeeminformatie openen", "Win+Pause"],
    ["Snelmenu voor selectie openen", "Shift+F10"], ["Venstermenu openen", "Alt+Spatie"],
    ["Door schermonderdelen bladeren", "F6"], ["Taakwisselaar openhouden", "Ctrl+Alt+Tab"],
    ["Tijdelijk naar het bureaublad kijken (ingedrukt houden)", "Win+,"],
    ["Widgets openen (Windows 11)", "Win+W"], ["Quick Assist openen", "Win+Ctrl+Q"],
    ["Schermgebied kiezen voor video-opname (Windows 11)", "Win+Shift+R"],
    ["Geluidsuitvoer kiezen via Snelle instellingen (Windows 11)", "Win+Ctrl+V"],
    ["Microfoon dempen of inschakelen in ondersteunde apps", "Win+Alt+K"],
    ["HDR wisselen op een geschikt scherm", "Win+Alt+B"],
    ["Kleurfilters wisselen (indien ingeschakeld)", "Win+Ctrl+C"],
    ["Venster aan de bovenste schermhelft vastmaken (Windows 11)", "Win+Alt+↑"],
    ["Venster aan de onderste schermhelft vastmaken (Windows 11)", "Win+Alt+↓"],
    ["Venster uitrekken tot de volledige schermhoogte", "Win+Shift+↑"],
    ["Vensters doorlopen in de volgorde waarin ze zijn geopend", "Alt+Esc"],
    ["Jump List van eerste taakbalkapp openen", "Win+Alt+1"],
    ["Laatste actieve venster van eerste taakbalkapp openen", "Win+Ctrl+1"],
    ["Vorige invoermethode herstellen", "Win+Ctrl+Spatie"], ["Actief venster vernieuwen", "F5"],
    ["Dialoogvenster: volgend tabblad", "Ctrl+Tab"], ["Dialoogvenster: vorig tabblad", "Ctrl+Shift+Tab"],
    ["Dialoogvenster: volgende optie", "Tab"], ["Dialoogvenster: vorige optie", "Shift+Tab"],
    ["Tekst plakken zonder opmaak in ondersteunde apps", "Ctrl+Shift+V"],
    ["Ongedaan gemaakte tekstbewerking opnieuw uitvoeren", "Ctrl+Y"],
    ["Tekst: vorig woord verwijderen", "Ctrl+Backspace"], ["Tekst: volgend woord verwijderen", "Ctrl+Delete"],
    ["Tekst: naar vorig woord", "Ctrl+←"], ["Tekst: naar volgend woord", "Ctrl+→"],
    ["Tekst: naar vorige alinea", "Ctrl+↑"], ["Tekst: naar volgende alinea", "Ctrl+↓"],
    ["Tekst: vorig woord selecteren", "Ctrl+Shift+←"], ["Tekst: volgend woord selecteren", "Ctrl+Shift+→"],
    ["Tekst: selecteren tot begin van regel", "Shift+Home"], ["Tekst: selecteren tot einde van regel", "Shift+End"],
    ["Tekst: selecteren tot begin van document", "Ctrl+Shift+Home"],
    ["Tekst: selecteren tot einde van document", "Ctrl+Shift+End"]
  ]],
  ["macOS", "apple.svg", [
    ["Kopiëren", "Cmd+C"], ["Plakken", "Cmd+V"], ["Knippen", "Cmd+X"],
    ["Ongedaan maken", "Cmd+Z"], ["Alles selecteren", "Cmd+A"],
    ["Wisselen tussen apps", "Cmd+Tab"], ["Actieve app stoppen", "Cmd+Q"],
    ["Voorste venster of tabblad sluiten", "Cmd+W"], ["Scherm vergrendelen", "Ctrl+Cmd+Q"],
    ["Spotlight openen", "Cmd+Spatie"], ["Volledig scherm vastleggen", "Shift+Cmd+3"],
    ["Schermgebied vastleggen", "Shift+Cmd+4"], ["Schermafbeelding en opname openen", "Shift+Cmd+5"],
    ["Forceer stop openen", "Option+Cmd+Esc"], ["Actieve app verbergen", "Cmd+H"],
    ["Venster minimaliseren", "Cmd+M"], ["Mission Control openen", "Ctrl+↑"],
    ["Nieuwe map in Finder", "Shift+Cmd+N"], ["Naar prullenmand verplaatsen in Finder", "Cmd+Delete"],
    ["Emoji en symbolen openen", "Ctrl+Cmd+Spatie"], ["Opnieuw uitvoeren", "Shift+Cmd+Z"],
    ["Volledig scherm in- of uitschakelen", "Ctrl+Cmd+F"], ["Andere apps verbergen", "Option+Cmd+H"],
    ["App-instellingen openen", "Cmd+,"], ["Geselecteerd bestand snel bekijken in Finder", "Spatie"],
    ["Info van selectie in Finder", "Cmd+I"], ["In Finder naar map gaan", "Shift+Cmd+G"],
    ["Downloads in Finder openen", "Option+Cmd+L"], ["Thuismap in Finder openen", "Shift+Cmd+H"],
    ["Programma’s in Finder openen", "Shift+Cmd+A"], ["Bestand dupliceren in Finder", "Cmd+D"],
    ["Bovenliggende map in Finder", "Cmd+↑"], ["Volgende Space", "Ctrl+→"],
    ["Vorige Space", "Ctrl+←"], ["Alle vensters van actieve app tonen", "Ctrl+↓"],
    ["Actieve app: volgend venster", "Cmd+`"], ["Dock tonen of verbergen", "Option+Cmd+D"],
    ["Forceer stop voor de voorste app (ingedrukt houden)", "Option+Shift+Cmd+Esc"],
    ["Uitloggen met bevestiging", "Shift+Cmd+Q"], ["Toegankelijkheidsopties openen", "Option+Cmd+F5"],
    ["VoiceOver in- of uitschakelen", "Cmd+F5"], ["Scherm naar klembord kopiëren", "Ctrl+Shift+Cmd+3"],
    ["Schermgebied naar klembord kopiëren", "Ctrl+Shift+Cmd+4"], ["Bestanden zoeken vanuit Finder", "Cmd+F"],
    ["Nieuw Finder-venster", "Cmd+N"], ["Nieuw tabblad in Finder", "Cmd+T"],
    ["Finder: bureaubladmap openen", "Shift+Cmd+D"], ["Finder: documentenmap openen", "Shift+Cmd+O"],
    ["Finder: hulpprogramma’s openen", "Shift+Cmd+U"], ["Finder: computer openen", "Shift+Cmd+C"],
    ["Finder: verbinding maken met server", "Cmd+K"], ["Finder: verborgen bestanden wisselen", "Shift+Cmd+."],
    ["Finder: symbolenweergave", "Cmd+1"], ["Finder: lijstweergave", "Cmd+2"],
    ["Finder: kolomweergave", "Cmd+3"], ["Finder: galerijweergave", "Cmd+4"],
    ["Finder: vorige map in geschiedenis", "Cmd+["], ["Finder: volgende map in geschiedenis", "Cmd+]"],
    ["Finder: gekopieerde bestanden hierheen verplaatsen", "Option+Cmd+V"],
    ["Finder: schijf uitwerpen", "Cmd+E"], ["Finder: alias maken", "Ctrl+Cmd+A"],
    ["Snelle notitie maken", "Fn+Q"], ["Finder: recente bestanden openen", "Shift+Cmd+F"],
    ["Finder: iCloud Drive openen", "Shift+Cmd+I"], ["Finder: AirDrop openen", "Shift+Cmd+R"],
    ["Finder: netwerk openen", "Shift+Cmd+K"], ["Finder: origineel van een alias tonen", "Cmd+R"],
    ["Finder: slimme map maken", "Option+Cmd+N"], ["Finder: weergaveopties tonen", "Cmd+J"],
    ["Finder: voorvertoningspaneel wisselen", "Shift+Cmd+P"], ["Finder: padbalk wisselen", "Option+Cmd+P"],
    ["Finder: zijbalk wisselen", "Option+Cmd+S"], ["Finder: statusbalk wisselen", "Cmd+/"],
    ["Finder: tabbladbalk wisselen", "Shift+Cmd+T"], ["Finder: selectie aan zijbalk toevoegen", "Ctrl+Cmd+T"],
    ["Finder: selectie aan Dock toevoegen", "Ctrl+Shift+Cmd+T"],
    ["Finder: diavoorstelling van selectie starten met Snelle weergave", "Option+Cmd+Y"],
    ["Tekst: definitie van geselecteerd woord tonen", "Ctrl+Cmd+D"],
    ["Tekst: volgend verkeerd gespeld woord zoeken", "Cmd+;"],
    ["Tekst: vorig woord verwijderen", "Option+Delete"], ["Tekst: teken rechts van de cursor wissen", "Fn+Delete"],
    ["Tekst: naar begin van regel", "Cmd+←"], ["Tekst: naar einde van regel", "Cmd+→"],
    ["Tekst: naar begin van vorig woord", "Option+←"], ["Tekst: naar einde van volgend woord", "Option+→"],
    ["Tekst: vorig woord selecteren", "Option+Shift+←"], ["Tekst: volgend woord selecteren", "Option+Shift+→"],
    ["Tekst: selecteren tot begin van regel", "Shift+Cmd+←"], ["Tekst: selecteren tot einde van regel", "Shift+Cmd+→"],
    ["Tekst: selecteren tot begin van alinea", "Option+Shift+↑"],
    ["Tekst: selecteren tot einde van alinea", "Option+Shift+↓"],
    ["Tekst: selecteren tot begin van document", "Shift+Cmd+↑"],
    ["Tekst: selecteren tot einde van document", "Shift+Cmd+↓"],
    ["Een pagina omhoog scrollen", "Fn+↑"], ["Een pagina omlaag scrollen", "Fn+↓"]
  ]],
  ["Word", "word.png", [
    ["Document opslaan", "Ctrl+S"], ["Pagina-einde invoegen", "Ctrl+Enter"],
    ["Hyperlink invoegen", "Ctrl+K"], ["Lettertype kiezen", "Ctrl+D"], ["Afdrukken", "Ctrl+P"]
  ]],
  ["PowerPoint", "powerpoint.png", [
    ["Nieuwe dia", "Ctrl+M"], ["Diavoorstelling vanaf het begin", "F5"],
    ["Diavoorstelling vanaf huidige dia", "Shift+F5"], ["Diavoorstelling beëindigen", "Esc"],
    ["Selectie dupliceren", "Ctrl+D"]
  ]],
  ["Microsoft Copilot (web)", "copilot.ico", [
    ["Prompt verzenden", "Enter"], ["Nieuwe regel in prompt", "Shift+Enter"],
    ["Tekst in prompt plakken", "Ctrl+V"], ["Alle tekst in het invoerveld selecteren", "Ctrl+A"]
  ]],
  ["Microsoft Terminal", "terminal.png", [
    ["Nieuw tabblad", "Ctrl+Shift+T"], ["Actief deelvenster sluiten", "Ctrl+Shift+W"],
    ["Opdrachtenpalet openen", "Ctrl+Shift+P"], ["Tekst plakken", "Ctrl+Shift+V"],
    ["Volgend tabblad", "Ctrl+Tab"]
  ]],
  ["Microsoft Outlook", "outlook.png", [
    ["Nieuwe e-mail in Mail", "Ctrl+N"], ["Beantwoorden", "Ctrl+R"],
    ["Allen beantwoorden", "Ctrl+Shift+R"], ["Doorsturen", "Ctrl+F"], ["Verzenden", "Ctrl+Enter"]
  ]],
  ["Microsoft Teams", "teams.png", [
    ["Microfoon in- of uitschakelen", "Ctrl+Shift+M"], ["Camera in- of uitschakelen", "Ctrl+Shift+O"],
    ["Nieuwe chat", "Ctrl+N"], ["Zoeken", "Ctrl+E"], ["Sneltoetsen tonen", "Ctrl+."]
  ]],
  ["Microsoft Edge", "edge.png", [
    ["Nieuw tabblad", "Ctrl+T"], ["Gesloten tabblad heropenen", "Ctrl+Shift+T"],
    ["Adresbalk selecteren", "Ctrl+L"], ["InPrivate-venster openen", "Ctrl+Shift+N"],
    ["Zoeken op pagina", "Ctrl+F"]
  ]],
  ["Windows Verkenner", "explorer.png", [
    ["Nieuwe map", "Ctrl+Shift+N"], ["Naam wijzigen", "F2"], ["Bovenliggende map openen", "Alt+↑"],
    ["Eigenschappen tonen", "Alt+Enter"], ["Voorbeeldvenster in- of uitschakelen", "Alt+P"]
  ]],
  ["Microsoft Copilot App", "copilot.ico", [
    ["Snelweergave openen (indien ingeschakeld)", "Alt+Spatie"],
    ["Prompt verzenden", "Enter"], ["Nieuwe regel in prompt", "Shift+Enter"],
    ["Tekst in prompt plakken", "Ctrl+V"]
  ]],
  ["Notion", "notion.png", [
    ["Nieuwe pagina", "Ctrl+N"], ["Zoeken", "Ctrl+P"], ["Blok dupliceren", "Ctrl+D"],
    ["Inschakelen of uitschakelen van donkere modus", "Ctrl+Shift+L"]
  ]],
  ["Obsidian", "obsidian.png", [
    ["Nieuwe notitie", "Ctrl+N"], ["Snelle wisselaar", "Ctrl+O"],
    ["Opdrachtenpalet openen", "Ctrl+P"], ["Zoeken in alle notities", "Ctrl+Shift+F"]
  ]],
  ["Visual Studio Code", "vscode.png", [
    ["Opdrachtenpalet openen", "Ctrl+Shift+P"], ["Bestand snel openen", "Ctrl+P"],
    ["Terminal tonen of verbergen", "Ctrl+`"], ["Regel omlaag verplaatsen", "Alt+↓"],
    ["Symbool hernoemen", "F2"]
  ]],
  ["Microsoft PowerToys", "powertoys.png", [
    ["PowerToys Run openen", "Alt+Spatie"], ["Color Picker starten", "Win+Shift+C"],
    ["Venster altijd op voorgrond zetten of losmaken", "Win+Ctrl+T"],
    ["Text Extractor starten", "Win+Shift+T"]
  ]],
  ["WhatsApp", "whatsapp.ico", []],
  ["Spotify", "spotify.ico", []],
  ["Readwise Reader", "reader.png", []],
  ["Safari", "safari.png", []],
  ["Zotero", "zotero.ico", []],
  ["Shazam", "shazam.png", []],
  ["DeepL", "deepl.ico", []],
  ["Apple Herinneringen", "reminders.png", []],
  ["Apple Agenda", "calendar.png", []],
  ["Apple Foto’s", "photos.png", []],
  ["Apple Mail", "mail.png", []],
  ["YouTube (site)", "youtube.png", []]
];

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
const defaults = catalog.flatMap(([app,, entries]) =>
  entries.map(([action, keys]) => ({ app, action, keys, system: app === "macOS" ? "macOS" : "Windows" })));

// Each row lists the action, Windows keys and macOS keys. A missing binding is not inferred.
function bindings(app, rows) {
  for (const [action, windows, mac] of rows) {
    if (windows) defaults.push({ app, action, keys: windows, system: "Windows" });
    if (mac) defaults.push({ app, action, keys: mac, system: "macOS" });
  }
}
bindings("Word", [
  ["Document opslaan", null, "Cmd+S"], ["Pagina-einde invoegen", null, "Cmd+Enter"],
  ["Hyperlink invoegen", null, "Cmd+K"], ["Lettertype kiezen", null, "Cmd+D"],
  ["Afdrukken", null, "Cmd+P"], ["Document openen", "Ctrl+O", "Cmd+O"],
  ["Nieuw document", "Ctrl+N", "Cmd+N"], ["Document sluiten", "Ctrl+W", "Cmd+W"],
  ["Zoeken in document", "Ctrl+F", "Cmd+F"], ["Vet", "Ctrl+B", "Cmd+B"],
  ["Cursief", "Ctrl+I", "Cmd+I"], ["Onderstrepen", "Ctrl+U", "Cmd+U"],
  ["Alinea centreren", "Ctrl+E", "Cmd+E"], ["Links uitlijnen", "Ctrl+L", "Cmd+L"],
  ["Rechts uitlijnen", "Ctrl+R", "Cmd+R"], ["Uitvullen", "Ctrl+J", "Cmd+J"],
  ["Opmerking toevoegen", "Ctrl+Alt+M", "Cmd+Option+M"],
  ["Wijzigingen bijhouden", "Ctrl+Shift+E", "Cmd+Shift+E"],
  ["Enkele regelafstand", "Ctrl+1", "Cmd+1"], ["Dubbele regelafstand", "Ctrl+2", "Cmd+2"],
  ["Regelafstand anderhalf", "Ctrl+5", "Cmd+5"], ["Regel afbreken zonder nieuwe alinea", "Shift+Enter", "Shift+Enter"],
  ["Vaste spatie invoegen", "Ctrl+Shift+Spatie", "Option+Spatie"],
  ["Naar begin van document", "Ctrl+Home", "Cmd+Home"], ["Naar einde van document", "Ctrl+End", "Cmd+End"],
  ["Naar volgend woord", "Ctrl+→", "Option+→"], ["Naar vorig woord", "Ctrl+←", "Option+←"],
  ["Volgend woord selecteren", "Ctrl+Shift+→", "Option+Shift+→"],
  ["Vorig woord selecteren", "Ctrl+Shift+←", "Option+Shift+←"],
  ["Hoofdletters en kleine letters wisselen", "Shift+F3", "Shift+F3"],
  ["Spelling en grammatica controleren", "F7", "F7"], ["Synoniemenlijst openen", "Shift+F7", "Shift+F7"],
  ["Voetnoot invoegen", "Ctrl+Alt+F", "Cmd+Option+F"], ["Eindnoot invoegen", "Ctrl+Alt+D", "Cmd+Option+E"],
  ["Opmaaktekens tonen of verbergen", "Ctrl+Shift+8", "Cmd+8"],
  ["Naar volgende tabelcel", "Tab", "Tab"], ["Naar vorige tabelcel", "Shift+Tab", "Shift+Tab"],
  ["Tabteken in tabelcel invoegen", "Ctrl+Tab", "Option+Tab"],
  ["Zoeken en vervangen", "Ctrl+H"], ["Opslaan als", "F12"],
  ["Alinea als Kop 1 opmaken", "Ctrl+Alt+1"], ["Alinea als Kop 2 opmaken", "Ctrl+Alt+2"],
  ["Alinea als Kop 3 opmaken", "Ctrl+Alt+3"], ["Alinea als standaardtekst opmaken", "Ctrl+Shift+N"],
  ["Lettergrootte met één punt verhogen", "Ctrl+]", "Cmd+]"],
  ["Lettergrootte met één punt verlagen", "Ctrl+[", "Cmd+["],
  ["Lijst met opsommingstekens maken", "Ctrl+Shift+L", "Cmd+Shift+L"],
  ["Tekst in kleinkapitalen zetten", "Ctrl+Shift+K", "Cmd+Shift+K"],
  ["Alinea laten inspringen", "Ctrl+M", "Ctrl+Shift+M"],
  ["Verkeerd-om inspringen (vanaf de tweede regel)", "Ctrl+T", "Cmd+T"],
  ["Verkeerd-om inspringen opheffen", "Ctrl+Shift+T", "Cmd+Shift+T"],
  ["Naar laatste wijziging springen", "Shift+F5", "Shift+F5"],
  ["Dialoogvenster Bladwijzer openen", "Ctrl+Shift+F5", "Cmd+Shift+F5"],
  ["Datumveld invoegen", "Alt+Shift+D", "Ctrl+Shift+D"], ["Tijdveld invoegen", "Alt+Shift+T", "Ctrl+Shift+T"],
  ["Geselecteerde velden bijwerken", "F9", "F9"], ["Veldcode of resultaat tonen voor huidig veld", "Shift+F9", "Shift+F9"],
  ["Alle veldcodes tonen of verbergen", "Alt+F9", "Option+F9"],
  ["Afdrukweergave openen", "Ctrl+Alt+P"], ["Overzichtsweergave openen", "Ctrl+Alt+O"]
]);
bindings("PowerPoint", [
  ["Nieuwe dia", null, "Cmd+Shift+N"], ["Diavoorstelling beëindigen", null, "Esc"],
  ["Selectie dupliceren", null, "Cmd+D"], ["Presentatie opslaan", "Ctrl+S", "Cmd+S"],
  ["Presentatie openen", "Ctrl+O", "Cmd+O"], ["Nieuwe presentatie", "Ctrl+N", "Cmd+N"],
  ["Hyperlink invoegen", "Ctrl+K", "Cmd+K"], ["Groeperen", "Ctrl+G", "Cmd+Option+G"],
  ["Groep opheffen", "Ctrl+Shift+G", "Cmd+Option+Shift+G"],
  ["Zwart scherm tijdens presentatie", "B", "B"], ["Wit scherm tijdens presentatie", "W", "W"],
  ["Volgende animatie of dia", "→", "→"], ["Vorige animatie of dia", "←", "←"],
  ["Pen tijdens presentatie", "Ctrl+P", "Cmd+P"], ["Inkt op huidige dia wissen", "E", "E"],
  ["Volgend object selecteren", "Tab", "Tab"], ["Vorig object selecteren", "Shift+Tab", "Shift+Tab"],
  ["Presentatie sluiten", "Ctrl+W", "Cmd+W"], ["Tekst zoeken", "Ctrl+F", "Cmd+F"],
  ["Tekst vet maken", "Ctrl+B", "Cmd+B"], ["Tekst cursief maken", "Ctrl+I", "Cmd+I"],
  ["Tekst onderstrepen", "Ctrl+U", "Cmd+U"], ["Tekst centreren", "Ctrl+E", "Cmd+E"],
  ["Tekst links uitlijnen", "Ctrl+L", "Cmd+L"], ["Tekst rechts uitlijnen", "Ctrl+R", "Cmd+R"],
  ["Regel afbreken binnen opsommingspunt", "Shift+Enter", "Shift+Enter"],
  ["Eerste dia tijdens presentatie", "Home", "Home"], ["Laatste dia tijdens presentatie", "End", "End"],
  ["Presentatie vanaf het begin (Mac)", null, "Cmd+Shift+Enter"],
  ["Presentatie vanaf huidige dia (Mac)", null, "Cmd+Enter"],
  ["Opmerking invoegen", "Ctrl+Alt+M", "Cmd+Shift+M"],
  ["Opmaak van selectie kopiëren", "Ctrl+Shift+C", "Cmd+Shift+C"],
  ["Gekopieerde opmaak toepassen", "Ctrl+Shift+V", "Cmd+Shift+V"],
  ["Plakken speciaal openen", "Ctrl+Alt+V", "Cmd+Ctrl+V"],
  ["Object één laag naar voren", "Ctrl+Shift+]", "Cmd+Option+Shift+F"],
  ["Object één laag naar achteren", "Ctrl+Shift+[", "Cmd+Option+Shift+B"],
  ["Alle objecten op de dia selecteren", "Ctrl+A", "Cmd+A"],
  ["Geselecteerde dia omhoog verplaatsen", "Ctrl+↑", "Cmd+↑"],
  ["Geselecteerde dia omlaag verplaatsen", "Ctrl+↓", "Cmd+↓"],
  ["Geselecteerde dia naar het begin verplaatsen", "Ctrl+Shift+↑", "Cmd+Shift+↑"],
  ["Geselecteerde dia naar het einde verplaatsen", "Ctrl+Shift+↓", "Cmd+Shift+↓"],
  ["Selectievenster openen", "Alt+F10"], ["Lint in- of uitklappen", "Ctrl+F1"],
  ["Wisselen tussen diaminiaturen en overzicht", "Ctrl+Shift+Tab"],
  ["Achtergrond van dia opmaken", null, "Cmd+Shift+2"], ["Geselecteerd object opmaken", null, "Cmd+Shift+1"],
  ["Objecten opnieuw groeperen", null, "Cmd+Option+J"], ["Zoeken en vervangen", "Ctrl+H", "Cmd+Shift+H"]
]);
const promptKeys = [
  ["Prompt verzenden", null, "Enter"], ["Nieuwe regel in prompt", null, "Shift+Enter"],
  ["Tekst in prompt plakken", null, "Cmd+V"], ["Tekst in prompt kopiëren", "Ctrl+C", "Cmd+C"],
  ["Tekst in prompt knippen", "Ctrl+X", "Cmd+X"], ["Bewerking van prompt herstellen", "Ctrl+Z", "Cmd+Z"],
  ["Naar vorig woord in prompt", "Ctrl+←", "Option+←"], ["Naar volgend woord in prompt", "Ctrl+→", "Option+→"],
  ["Vorig woord verwijderen", "Ctrl+Backspace", "Option+Delete"],
  ["Selectie een woord naar rechts uitbreiden", "Ctrl+Shift+→", "Option+Shift+→"],
  ["Selectie een woord naar links uitbreiden", "Ctrl+Shift+←", "Option+Shift+←"],
  ["Volgende bediening kiezen", "Tab", "Tab"], ["Vorige bediening kiezen", "Shift+Tab", "Shift+Tab"]
];
bindings("Microsoft Copilot (web)", [
  ...promptKeys, ["Alle tekst in het invoerveld selecteren", null, "Cmd+A"],
  ["Zoeken in de geopende chat via de browser", "Ctrl+F", "Cmd+F"]
]);
bindings("Microsoft Copilot App", [
  ["Alle tekst in het invoerveld selecteren", "Ctrl+A"],
  ...promptKeys.map(([action, keys]) => [action, keys])
]);
bindings("Microsoft Terminal", [
  ["Vorig tabblad", "Ctrl+Shift+Tab"], ["Nieuw venster", "Ctrl+Shift+N"],
  ["Instellingen openen", "Ctrl+,"], ["Tekst kopiëren", "Ctrl+Shift+C"],
  ["Zoeken in uitvoer", "Ctrl+Shift+F"], ["Tabblad dupliceren", "Alt+Shift+D"],
  ["Verticaal splitsen", "Alt+Shift+="], ["Horizontaal splitsen", "Alt+Shift+-"],
  ["Focus naar links", "Alt+←"], ["Focus naar rechts", "Alt+→"],
  ["Focus omhoog", "Alt+↑"], ["Focus omlaag", "Alt+↓"],
  ["Eerste profiel openen", "Ctrl+Shift+1"], ["Tekstgrootte herstellen", "Ctrl+0"],
  ["Volledig scherm wisselen", "Alt+Enter"],
  ["Deelvenster vergroten naar links", "Alt+Shift+←"], ["Deelvenster vergroten naar rechts", "Alt+Shift+→"],
  ["Deelvenster aanpassen naar boven", "Alt+Shift+↑"], ["Deelvenster aanpassen naar beneden", "Alt+Shift+↓"],
  ["Naar eerste tabblad", "Ctrl+Alt+1"], ["Naar laatste tabblad", "Ctrl+Alt+9"],
  ["Lettergrootte verkleinen", "Ctrl+-"], ["Tabbladmenu openen", "Ctrl+Shift+Spatie"]
]);
bindings("Microsoft Outlook", [
  ["Nieuwe e-mail in Mail", null, "Cmd+N"], ["Beantwoorden", null, "Cmd+R"],
  ["Allen beantwoorden", null, "Cmd+Shift+R"], ["Doorsturen", null, "Cmd+J"],
  ["Verzenden", null, "Cmd+Enter"], ["Naar e-mail", "Ctrl+1", "Cmd+1"],
  ["Naar agenda", "Ctrl+2", "Cmd+2"], ["Naar personen", "Ctrl+3", "Cmd+3"],
  ["Markeren als gelezen", "Ctrl+Q", "Cmd+T"], ["Markeren als ongelezen", "Ctrl+U", "Cmd+Shift+T"],
  ["Bericht afdrukken", "Ctrl+P", "Cmd+P"], ["Bericht opslaan", "Ctrl+S", "Cmd+S"],
  ["Bericht verwijderen", "Delete", "Delete"], ["Hyperlink invoegen bij opstellen", "Ctrl+K", "Cmd+K"],
  ["Zoeken in e-mail", "Ctrl+E", "Cmd+Option+F"], ["Nieuwe afspraak (klassiek)", "Ctrl+Shift+A"],
  ["Bericht in apart venster openen (nieuwe Outlook)", "Shift+Enter"],
  ["Sneltoetsen tonen (nieuwe Outlook)", "?"], ["Zoekopdracht annuleren (nieuwe Outlook)", "Esc"],
  ["Selectie in berichtenlijst naar beneden uitbreiden", "Shift+↓"],
  ["Selectie in berichtenlijst naar boven uitbreiden", "Shift+↑"],
  ["Agenda: naar vandaag (nieuwe Outlook)", "Alt+Shift+Y"],
  ["Agenda: dagweergave (nieuwe Outlook)", "Ctrl+Alt+1"],
  ["Agenda: maandweergave (nieuwe Outlook)", "Ctrl+Alt+4"],
  ["Adresboek openen (klassiek)", "Ctrl+Shift+B"], ["Nieuwe contactpersoon (klassiek)", "Ctrl+Shift+C"],
  ["Nieuwe vergaderaanvraag (klassiek)", "Ctrl+Shift+Q"], ["Nieuwe taak (klassiek)", "Ctrl+Shift+K"],
  ["Nieuwe notitie (klassiek)", "Ctrl+Shift+N"], ["Nieuwe map (klassiek)", "Ctrl+Shift+E"],
  ["Controleren op nieuwe berichten (klassiek)", "F9"],
  ["Bericht als bijlage doorsturen (klassiek)", "Ctrl+Alt+F"],
  ["Bericht naar een map verplaatsen (klassiek)", "Ctrl+Shift+V"],
  ["Bericht naar een map kopiëren (klassiek)", "Ctrl+Shift+Y"],
  ["Tekst zoeken in geopend bericht (klassiek)", "F4"],
  ["Bericht als niet-ongewenst markeren (klassiek)", "Ctrl+Alt+J"],
  ["Bijlage toevoegen aan geopend bericht", null, "Cmd+E"],
  ["Bericht in apart venster openen", null, "Cmd+O"], ["Bericht archiveren", null, "Ctrl+E"],
  ["Alle berichten in map als gelezen markeren", null, "Option+Cmd+T"],
  ["Bericht als ongewenst markeren", null, "Cmd+Shift+J"],
  ["Bericht als niet-ongewenst markeren", null, "Cmd+Option+Shift+J"],
  ["Vorig bericht tonen", null, "Ctrl+["], ["Volgend bericht tonen", null, "Ctrl+]"],
  ["Nieuwe map in mappenvenster", null, "Cmd+Shift+N"],
  ["Bericht naar een map verplaatsen", null, "Cmd+Shift+M"],
  ["Bericht naar een map kopiëren", null, "Cmd+Shift+C"],
  ["Alle berichten verzenden en ontvangen", null, "Ctrl+Cmd+K"],
  ["Alleen berichten uit Postvak UIT verzenden", null, "Shift+Cmd+K"],
  ["Leesvenster rechts tonen of verbergen", null, "Cmd+\\"],
  ["Leesvenster onderaan tonen of verbergen", null, "Cmd+Shift+\\"],
  ["Agenda: vorige periode", null, "Cmd+Option+←"], ["Agenda: volgende periode", null, "Cmd+Option+→"],
  ["Plakken met de opmaak van de bestemming", null, "Cmd+Option+Shift+V"]
]);
bindings("Microsoft Teams", [
  ["Microfoon in- of uitschakelen", null, "Cmd+Shift+M"], ["Camera in- of uitschakelen", null, "Cmd+Shift+O"],
  ["Nieuwe chat", null, "Cmd+N"], ["Zoeken", null, "Cmd+E"], ["Sneltoetsen tonen", null, "Cmd+."],
  ["Hand opsteken of laten zakken", "Ctrl+Shift+K", "Cmd+Shift+K"],
  ["Delen starten of stoppen", "Ctrl+Shift+E", "Cmd+Shift+E"],
  ["Audiogesprek starten", "Ctrl+Shift+C", "Cmd+Shift+C"],
  ["Videogesprek starten", "Ctrl+Shift+U", "Cmd+Shift+U"],
  ["Oproep weigeren", "Ctrl+Shift+D", "Cmd+Shift+D"],
  ["Zoeken in huidige chat", "Ctrl+F", "Cmd+F"], ["Instellingen openen", "Ctrl+,", "Cmd+,"],
  ["Opmaakvenster wisselen", "Ctrl+Shift+X", "Cmd+Shift+X"],
  ["Nieuwe regel in bericht", "Shift+Enter", "Shift+Enter"], ["Bericht verzenden", "Enter", "Enter"],
  ["Filter openen", "Ctrl+Shift+F", "Cmd+Shift+F"], ["Alle filters wissen", "Ctrl+Alt+Z", "Cmd+Option+Z"],
  ["Alleen ongelezen chats tonen", "Ctrl+Alt+U", "Cmd+Option+U"],
  ["Alle vergaderchats tonen", "Ctrl+Alt+B", "Cmd+Option+B"],
  ["Naar een specifieke chat of een kanaal gaan", "Ctrl+G", "Cmd+G"],
  ["Nieuwe chat in apart venster starten", "Ctrl+Shift+N", "Cmd+Shift+N"],
  ["Bestaand gesprek in apart venster openen", "Ctrl+O", "Cmd+O"],
  ["Naar de lijst met chats en kanalen", "Ctrl+L", "Cmd+L"],
  ["Naar het berichtenvenster", "Ctrl+M", "Cmd+P"], ["Naar het invoerveld", "Ctrl+R", "Cmd+R"],
  ["Geschiedenismenu openen", "Ctrl+H", "Cmd+Y"],
  ["Naar laatst gelezen of nieuwste bericht springen", "Ctrl+J", "Cmd+J"],
  ["Laatste bericht beantwoorden", "Alt+Shift+R", "Cmd+Shift+R"],
  ["Emoji-reactie geven op laatste bericht", "Ctrl+Alt+R", "Cmd+Option+R"],
  ["Bestand bijvoegen", "Alt+Shift+O", "Cmd+Option+O"],
  ["Link invoegen", "Ctrl+K", "Cmd+K"], ["Codeblok invoegen", "Ctrl+Shift+B", "Cmd+Shift+B"],
  ["Bericht als belangrijk markeren", "Ctrl+Shift+I", "Cmd+Shift+I"],
  ["Bericht verzenden vanuit uitgebreid invoerveld", "Ctrl+Enter", "Cmd+Enter"],
  ["Bericht herschrijven met Copilot (indien beschikbaar)", "Alt+A", "Ctrl+Cmd+A"],
  ["Audiogesprek aannemen", "Ctrl+Shift+S", "Cmd+Shift+A"],
  ["Videogesprek aannemen", "Ctrl+Shift+A", "Cmd+Shift+V"],
  ["Gesprek beëindigen", "Ctrl+Shift+H", "Cmd+Shift+H"],
  ["Tijdelijk spreken bij gedempte microfoon (ingeschakeld, ingedrukt houden)", "Ctrl+Spatie", "Option+Spatie"],
  ["Naar de werkbalk voor schermdelen", "Ctrl+Shift+Spatie", "Cmd+Shift+Spatie"],
  ["Deelnemers toelaten vanuit de wachtruimtemelding", "Ctrl+Shift+Y", "Cmd+Shift+Y"]
]);
const browserKeys = [
  ["Nieuw venster", "Ctrl+N", "Cmd+N"], ["Tabblad sluiten", "Ctrl+W", "Cmd+W"],
  ["Pagina opnieuw laden", "Ctrl+R", "Cmd+R"], ["Pagina afdrukken", "Ctrl+P", "Cmd+P"],
  ["Bladwijzer toevoegen", "Ctrl+D", "Cmd+D"], ["Volgend tabblad", "Ctrl+Tab", "Ctrl+Tab"],
  ["Vorig tabblad", "Ctrl+Shift+Tab", "Ctrl+Shift+Tab"], ["Terug in geschiedenis", "Alt+←", "Cmd+["],
  ["Vooruit in geschiedenis", "Alt+→", "Cmd+]"], ["Uitzoomen", "Ctrl+-", "Cmd+-"],
  ["Standaardzoom herstellen", "Ctrl+0", "Cmd+0"], ["Pagina opslaan", "Ctrl+S", "Cmd+S"]
];
bindings("Microsoft Edge", [
  ...browserKeys, ["Nieuw tabblad", null, "Cmd+T"], ["Gesloten tabblad heropenen", null, "Cmd+Shift+T"],
  ["Adresbalk selecteren", null, "Cmd+L"], ["InPrivate-venster openen", null, "Cmd+Shift+N"],
  ["Zoeken op pagina", null, "Cmd+F"], ["Downloads openen", "Ctrl+J", "Cmd+Shift+J"],
  ["Browsegegevens wissen", "Ctrl+Shift+Delete", "Cmd+Shift+Delete"],
  ["Eerste tabblad activeren", "Ctrl+1", "Cmd+1"], ["Laatste tabblad activeren", "Ctrl+9", "Cmd+9"],
  ["Inzoomen", "Ctrl++", "Cmd++"], ["Pagina opnieuw laden zonder cache", "Ctrl+Shift+R", "Cmd+Shift+R"],
  ["Alle tabbladen aan favorieten toevoegen", "Ctrl+Shift+D", "Cmd+Shift+D"],
  ["Favorietenbalk wisselen", "Ctrl+Shift+B", "Cmd+Shift+B"],
  ["Volgend zoekresultaat op pagina", "Ctrl+G", "Cmd+G"], ["Vorig zoekresultaat op pagina", "Ctrl+Shift+G", "Cmd+Shift+G"],
  ["Lokaal bestand openen", "Ctrl+O", "Cmd+O"], ["Huidig venster sluiten", "Ctrl+Shift+W", "Cmd+Shift+W"],
  ["Laden van pagina stoppen", "Esc", "Esc"], ["Volledig scherm wisselen", "F11", "Ctrl+Cmd+F"],
  ["Geschiedenis openen", "Ctrl+H", "Cmd+Y"], ["Edge-taakbeheer openen", "Shift+Esc"],
  ["Tabblad dempen of geluid herstellen", "Ctrl+M"], ["Insluitende lezer wisselen", "F9"],
  ["Pagina laten voorlezen", "Ctrl+Shift+U"], ["Profielmenu openen", "Ctrl+Shift+M"]
]);
bindings("Windows Verkenner", [
  ["Nieuw venster", "Ctrl+N"], ["Nieuw tabblad (Windows 11)", "Ctrl+T"],
  ["Tabblad of venster sluiten", "Ctrl+W"], ["Adresbalk selecteren", "Ctrl+L"],
  ["Zoekvak activeren", "Ctrl+E"], ["Terug", "Alt+←"], ["Vooruit", "Alt+→"],
  ["Vernieuwen", "F5"], ["Detailvenster wisselen", "Alt+Shift+P"],
  ["Alles selecteren", "Ctrl+A"], ["Selectie kopiëren", "Ctrl+C"], ["Selectie knippen", "Ctrl+X"],
  ["Bestanden plakken", "Ctrl+V"], ["Eerste bestand kiezen", "Home"], ["Laatste bestand kiezen", "End"],
  ["Bestandspad kopiëren (Windows 11)", "Ctrl+Shift+C"], ["Volgend tabblad (Windows 11)", "Ctrl+Tab"],
  ["Vorig tabblad (Windows 11)", "Ctrl+Shift+Tab"], ["Bestand naar prullenbak", "Delete"],
  ["Laatste bestandsactie ongedaan maken", "Ctrl+Z"], ["Laatste bestandsactie opnieuw uitvoeren", "Ctrl+Y"],
  ["Snelmenu van selectie openen", "Shift+F10"], ["Map in nieuw venster openen", "Ctrl+Enter"],
  ["Extra grote pictogrammen", "Ctrl+Shift+1"], ["Grote pictogrammen", "Ctrl+Shift+2"],
  ["Normale pictogrammen", "Ctrl+Shift+3"], ["Kleine pictogrammen", "Ctrl+Shift+4"],
  ["Lijstweergave", "Ctrl+Shift+5"], ["Details tonen als kolommen", "Ctrl+Shift+6"],
  ["Tegelweergave", "Ctrl+Shift+7"], ["Inhoudsweergave", "Ctrl+Shift+8"],
  ["Mappenstructuur uitvouwen in het navigatievenster", "Ctrl+Shift+E"],
  ["Navigatievenster: map uitvouwen of eerste submap selecteren", "→"],
  ["Navigatievenster: map inklappen of bovenliggende map selecteren", "←"],
  ["Alle kolommen passend maken (plus op numeriek toetsenblok)", "Ctrl++"],
  ["Eerste tabblad activeren (Windows 11)", "Ctrl+1"], ["Door vensteronderdelen bladeren", "F6"]
]);
bindings("Notion", [
  ["Nieuwe pagina", null, "Cmd+N"], ["Zoeken", null, "Cmd+P"], ["Blok dupliceren", null, "Cmd+D"],
  ["Donkere modus wisselen", null, "Cmd+Shift+L"], ["Zijbalk wisselen", "Ctrl+\\", "Cmd+\\"],
  ["Opmerking maken", "Ctrl+Shift+M", "Cmd+Shift+M"], ["Blok omhoog verplaatsen", "Ctrl+Shift+↑", "Cmd+Shift+↑"],
  ["Blok omlaag verplaatsen", "Ctrl+Shift+↓", "Cmd+Shift+↓"], ["Blok inspringen", "Tab", "Tab"],
  ["Blok uitspringen", "Shift+Tab", "Shift+Tab"], ["Opdrachtenmenu openen", "/", "/"],
  ["Blok omzetten naar tekst", "Ctrl+Shift+0", "Cmd+Option+0"],
  ["Kop van niveau 1", "Ctrl+Shift+1", "Cmd+Option+1"], ["Kop van niveau 2", "Ctrl+Shift+2", "Cmd+Option+2"],
  ["Link invoegen", "Ctrl+K", "Cmd+K"], ["Inline code", "Ctrl+E", "Cmd+E"],
  ["Kop van niveau 3", "Ctrl+Shift+3", "Cmd+Option+3"], ["Taakblok maken", "Ctrl+Shift+4", "Cmd+Option+4"],
  ["Opsomming maken", "Ctrl+Shift+5", "Cmd+Option+5"], ["Genummerde lijst maken", "Ctrl+Shift+6", "Cmd+Option+6"],
  ["Uitklaplijst maken", "Ctrl+Shift+7", "Cmd+Option+7"], ["Codeblok maken", "Ctrl+Shift+8", "Cmd+Option+8"],
  ["Blok naar pagina omzetten", "Ctrl+Shift+9", "Cmd+Option+9"],
  ["Naar bovenliggende pagina", "Ctrl+Shift+U", "Cmd+Shift+U"],
  ["Nieuwe regel binnen een blok", "Shift+Enter", "Shift+Enter"], ["Nieuw tekstblok", "Enter", "Enter"],
  ["Tekst vet maken", "Ctrl+B", "Cmd+B"], ["Tekst cursief maken", "Ctrl+I", "Cmd+I"],
  ["Tekst onderstrepen", "Ctrl+U", "Cmd+U"], ["Tekst doorhalen", "Ctrl+Shift+S", "Cmd+Shift+S"],
  ["Tabelselectie naar rechts vullen", "Ctrl+R", "Cmd+R"], ["Uitzoomen", "Ctrl+-", "Cmd+-"],
  ["Inzoomen", "Ctrl++", "Cmd++"], ["Zoeken binnen de huidige pagina", "Ctrl+F", "Cmd+F"],
  ["Link naar de huidige pagina kopiëren", "Ctrl+L", "Cmd+L"],
  ["Terug naar vorige pagina", "Ctrl+[", "Cmd+["], ["Vooruit naar volgende pagina", "Ctrl+]", "Cmd+]"],
  ["Desktopapp: nieuw venster", "Ctrl+Shift+N", "Cmd+Shift+N"],
  ["Desktopapp: nieuw tabblad", "Ctrl+T", "Cmd+T"],
  ["Desktopapp: laatst gesloten tabblad heropenen", "Ctrl+Shift+T", "Cmd+Shift+T"],
  ["Desktopapp: vorige werkruimte", "Alt+Shift+[", "Ctrl+Shift+["],
  ["Desktopapp: volgende werkruimte", "Alt+Shift+]", "Ctrl+Shift+]"]
]);
bindings("Obsidian", [
  ["Nieuwe notitie", null, "Cmd+N"], ["Snelle wisselaar", null, "Cmd+O"],
  ["Opdrachtenpalet openen", null, "Cmd+P"], ["Zoeken in alle notities", null, "Cmd+Shift+F"],
  ["Leesweergave wisselen", "Ctrl+E", "Cmd+E"], ["Nieuw tabblad", "Ctrl+T", "Cmd+T"],
  ["Tabblad sluiten", "Ctrl+W", "Cmd+W"], ["Zoeken in notitie", "Ctrl+F", "Cmd+F"],
  ["Grafiekweergave openen", "Ctrl+G", "Cmd+G"], ["Instellingen openen", "Ctrl+,", "Cmd+,"],
  ["Vet", "Ctrl+B", "Cmd+B"], ["Cursief", "Ctrl+I", "Cmd+I"], ["Externe link", "Ctrl+K", "Cmd+K"],
  ["Takenlijst wisselen", "Ctrl+Enter", "Cmd+Enter"], ["Notitie opslaan", "Ctrl+S", "Cmd+S"]
]);
bindings("Visual Studio Code", [
  ["Opdrachtenpalet openen", null, "Cmd+Shift+P"], ["Bestand snel openen", null, "Cmd+P"],
  ["Terminal tonen of verbergen", null, "Ctrl+`"], ["Regel omlaag verplaatsen", null, "Option+↓"],
  ["Symbool hernoemen", null, "F2"], ["Zoeken in project", "Ctrl+Shift+F", "Cmd+Shift+F"],
  ["Regel omhoog verplaatsen", "Alt+↑", "Option+↑"], ["Regel dupliceren", "Shift+Alt+↓", "Shift+Option+↓"],
  ["Document opmaken", "Shift+Alt+F", "Shift+Option+F"], ["Regelcommentaar wisselen", "Ctrl+/", "Cmd+/"],
  ["Zijbalk wisselen", "Ctrl+B", "Cmd+B"], ["Volgende overeenkomst selecteren", "Ctrl+D", "Cmd+D"],
  ["Naar definitie", "F12", "F12"], ["Naar regel", "Ctrl+G", "Ctrl+G"],
  ["Editor splitsen", "Ctrl+\\", "Cmd+\\"], ["Problemen tonen", "Ctrl+Shift+M", "Cmd+Shift+M"],
  ["Verkenner openen", "Ctrl+Shift+E", "Cmd+Shift+E"], ["Instellingen openen", "Ctrl+,", "Cmd+,"],
  ["Debuggen starten", "F5", "F5"], ["Onderbrekingspunt wisselen", "F9", "F9"],
  ["Regel verwijderen", "Ctrl+Shift+K", "Cmd+Shift+K"], ["Regel hieronder invoegen", "Ctrl+Enter", "Cmd+Enter"],
  ["Regel hierboven invoegen", "Ctrl+Shift+Enter", "Cmd+Shift+Enter"],
  ["Regel naar boven kopiëren", "Shift+Alt+↑", "Shift+Option+↑"],
  ["Laatste cursoractie herstellen", "Ctrl+U", "Cmd+U"], ["Huidige regel selecteren", "Ctrl+L", "Cmd+L"],
  ["Cursor aan het einde van elke geselecteerde regel", "Shift+Alt+I", "Shift+Option+I"],
  ["Alle overeenkomsten van selectie kiezen", "Ctrl+Shift+L", "Cmd+Shift+L"],
  ["Alle instanties van het huidige woord selecteren", "Ctrl+F2", "Cmd+F2"],
  ["Extra cursor erboven plaatsen", "Ctrl+Alt+↑", "Option+Cmd+↑"],
  ["Extra cursor eronder plaatsen", "Ctrl+Alt+↓", "Option+Cmd+↓"],
  ["Bijbehorend haakje opzoeken", "Ctrl+Shift+\\", "Cmd+Shift+\\"],
  ["Regel inspringen", "Ctrl+]", "Cmd+]"], ["Inspringing verminderen", "Ctrl+[", "Cmd+["],
  ["Naar begin van bestand", "Ctrl+Home", "Cmd+↑"], ["Naar einde van bestand", "Ctrl+End", "Cmd+↓"],
  ["Codeblok inklappen", "Ctrl+Shift+[", "Option+Cmd+["], ["Codeblok uitklappen", "Ctrl+Shift+]", "Option+Cmd+]"],
  ["Bestand opslaan", "Ctrl+S", "Cmd+S"], ["Bestand openen", "Ctrl+O", "Cmd+O"],
  ["Zoeken in bestand", "Ctrl+F", "Cmd+F"], ["Naar symbool in bestand", "Ctrl+Shift+O", "Cmd+Shift+O"],
  ["Debuggen stoppen", "Shift+F5", "Shift+F5"], ["Debuggen: stap over", "F10", "F10"],
  ["Debuggen: stap in", "F11", "F11"], ["Debuggen: stap uit", "Shift+F11", "Shift+F11"],
  ["Snelle oplossing tonen", "Ctrl+.", "Cmd+."], ["Verwijzingen naar symbool tonen", "Shift+F12", "Shift+F12"],
  ["Definitie bekijken zonder bestand te verlaten", "Alt+F12", "Option+F12"],
  ["Definitie in editor ernaast openen", "Ctrl+K, F12", "Cmd+K, F12"],
  ["Alle symbolen in de werkruimte zoeken", "Ctrl+T", "Cmd+T"],
  ["Code-aanvullingen oproepen", "Ctrl+Spatie", "Ctrl+Spatie"],
  ["Parameterhulp tonen", "Ctrl+Shift+Spatie", "Cmd+Shift+Spatie"],
  ["Informatie bij de cursor tonen", "Ctrl+K, Ctrl+I", "Cmd+K, Cmd+I"],
  ["Alleen de selectie opmaken", "Ctrl+K, Ctrl+F", "Cmd+K, Cmd+F"],
  ["Spaties aan regeleinden verwijderen", "Ctrl+K, Ctrl+X", "Cmd+K, Cmd+X"],
  ["Taalmodus van bestand wijzigen", "Ctrl+K, M", "Cmd+K, M"],
  ["Automatische regelterugloop wisselen", "Alt+Z", "Option+Z"],
  ["Zoeken: alle gevonden resultaten selecteren", "Alt+Enter", "Option+Enter"],
  ["Zoeken: hoofdlettergevoeligheid wisselen", "Alt+C", "Cmd+Option+C"],
  ["Zoeken: alleen hele woorden wisselen", "Alt+W", "Cmd+Option+W"],
  ["Zoeken: reguliere expressies wisselen", "Alt+R", "Cmd+Option+R"],
  ["Laatste selectie naar volgende overeenkomst verplaatsen", "Ctrl+K, Ctrl+D", "Cmd+K, Cmd+D"]
]);
bindings("Microsoft PowerToys", [
  ["Schermliniaal openen", "Win+Shift+M"], ["Hosts File Editor openen", "Win+Ctrl+H"],
  ["Peek voor geselecteerd bestand", "Ctrl+Spatie"], ["Shortcut Guide tonen", "Win+Shift+/"],
  ["Advanced Paste openen", "Win+Shift+V"], ["Plakken als tekst", "Win+Ctrl+Alt+V"],
  ["FancyZones-indelingseditor openen", "Win+Shift+`"], ["Muisklikken markeren", "Win+Shift+H"],
  ["Kruisdraden bij muisaanwijzer", "Win+Alt+P"], ["Muissprong activeren", "Win+Shift+D"],
  ["PowerToys Workspaces openen", "Win+Ctrl+`"], ["Command Palette openen", "Win+Alt+Spatie"]
]);
bindings("WhatsApp", [
  ["Nieuwe chat in desktopapp", "Ctrl+N", "Cmd+N"], ["Nieuwe groep in desktopapp", "Ctrl+Shift+N", "Cmd+Shift+N"],
  ["Chat zoeken", "Ctrl+F", "Cmd+F"], ["Zoeken in gesprek", "Ctrl+Shift+F", "Cmd+Shift+F"],
  ["Chat archiveren", "Ctrl+Shift+E", "Cmd+Shift+E"], ["Chat dempen", "Ctrl+Shift+M", "Cmd+Shift+M"],
  ["Chat als ongelezen markeren", "Ctrl+Shift+U", "Cmd+Shift+U"],
  ["Volgende chat", "Ctrl+Tab", "Ctrl+Tab"], ["Vorige chat", "Ctrl+Shift+Tab", "Ctrl+Shift+Tab"],
  ["Bericht verzenden", "Enter", "Enter"], ["Nieuwe regel", "Shift+Enter", "Shift+Enter"],
  ["Geopende weergave sluiten", "Esc", "Esc"], ["Afbeelding uit klembord plakken", "Ctrl+V", "Cmd+V"]
]);
bindings("Spotify", [
  ["Zoeken openen", "Ctrl+K", "Cmd+K"], ["Sneltoetsen tonen", "Ctrl+/", "Cmd+/"],
  ["Filteren", "Ctrl+F", "Cmd+F"], ["Afspelen of pauzeren", "Spatie", "Spatie"],
  ["Shuffle wisselen", "Ctrl+S", "Option+S"], ["Herhalen wisselen", "Ctrl+R", "Option+R"],
  ["Bibliotheek openen", "Alt+Shift+0", "Option+Shift+0"], ["Playlists openen", "Alt+Shift+1", "Option+Shift+1"],
  ["Podcasts openen", "Alt+Shift+2", "Option+Shift+2"], ["Artiesten openen", "Alt+Shift+3", "Option+Shift+3"],
  ["Albums openen", "Alt+Shift+4", "Option+Shift+4"], ["Audioboeken openen", "Alt+Shift+5", "Option+Shift+5"],
  ["Naar Home", "Alt+Shift+H", "Option+Shift+H"], ["Instellingen openen", "Ctrl+,", "Cmd+,"],
  ["Naar gelikete nummers", "Alt+Shift+S", "Option+Shift+S"], ["Huidig nummer tonen", "Alt+Shift+J", "Option+Shift+J"],
  ["Volgend nummer", "Ctrl+→", "Cmd+→"], ["Vorig nummer", "Ctrl+←", "Cmd+←"],
  ["Speciaal voor jou openen", "Alt+Shift+M", "Option+Shift+M"],
  ["Nieuwe releases openen", "Alt+Shift+N", "Option+Shift+N"], ["Hitlijsten openen", "Alt+Shift+C", "Option+Shift+C"],
  ["Wachtrij openen", "Alt+Shift+Q", "Option+Shift+Q"], ["Contextmenu openen", "Alt+J", "Option+J"],
  ["Zijbalk Huidig nummer wisselen", "Alt+Shift+R", "Option+Shift+R"],
  ["Zijbalk Bibliotheek wisselen", "Alt+Shift+L", "Option+Shift+L"], ["Geluid dempen of herstellen", "M", "M"],
  ["Alle nummers in lijst selecteren", "Ctrl+A", "Cmd+A"], ["Nummer liken of like intrekken", "Alt+Shift+B", "Option+Shift+B"]
]);
bindings("Readwise Reader", [
  ["URL toevoegen", "A", "A"], ["Bestand uploaden", "U", "U"], ["Origineel artikel openen", "O", "O"],
  ["Linkerpaneel wisselen", "[", "["], ["Rechterpaneel wisselen", "]", "]"],
  ["Notitie bij markering", "N", "N"], ["Documentnotitie toevoegen", "Shift+N", "Shift+N"],
  ["Document taggen in lijst", "T", "T"], ["Document taggen tijdens lezen", "Shift+T", "Shift+T"],
  ["Artikel afdrukken", "Ctrl+P", "Cmd+P"], ["Verdeling van gefilterde weergave wijzigen", "\\", "\\"],
  ["Volgend document in lijst", "J", "J"], ["Vorig document in lijst", "K", "K"],
  ["Document openen", "Enter", "Enter"], ["Markering maken", "H", "H"],
  ["Sneltoetsen tonen", "?", "?"], ["Nieuwe regel in notitie", "Shift+Enter", "Shift+Enter"],
  ["Opdrachtenpalet openen", "Ctrl+K", "Cmd+K"], ["Metadata bewerken", "Shift+M", "Shift+M"],
  ["Feed toevoegen", "Shift+A", "Shift+A"], ["Automatisch markeren wisselen", "Shift+H", "Shift+H"],
  ["Gefilterde weergave maken", "Shift+F", "Shift+F"], ["Bulkactie kiezen", "Shift+B", "Shift+B"],
  ["Document bovenaan zetten", "B", "B"], ["Leesvoortgang op huidige positie zetten", "Shift+R", "Shift+R"],
  ["Actie ongedaan maken", "Z", "Z"], ["Document verwijderen", "D", "D"],
  ["Pdf met aantekeningen downloaden", "Shift+D", "Shift+D"], ["Ghostreader voor document openen", "Shift+G", "Shift+G"],
  ["Documentlink kopiëren", "Shift+C", "Shift+C"]
]);
bindings("Zotero", [
  ["Opslaan via Zotero Connector", "Ctrl+Shift+S", "Cmd+Shift+S"],
  ["Nieuw item maken", "Ctrl+Shift+N", "Cmd+Shift+N"], ["Nieuwe notitie", "Ctrl+Shift+O", "Cmd+Shift+O"],
  ["Importeren", "Ctrl+Shift+I", "Cmd+Shift+I"], ["Importeren van klembord", "Ctrl+Shift+Alt+I", "Cmd+Option+Shift+I"],
  ["Extra auteur tijdens bewerken", "Shift+Enter", "Shift+Enter"],
  ["Citatie kopiëren", "Ctrl+Shift+A", "Cmd+Shift+A"], ["Bibliografische vermelding kopiëren", "Ctrl+Shift+C", "Cmd+Shift+C"],
  ["Bibliotheekpaneel activeren", "Ctrl+Shift+L", "Cmd+Shift+L"], ["Snel zoeken", "Ctrl+Shift+K", "Cmd+Shift+K"],
  ["Volgend veld", "Tab", "Tab"], ["Vorig veld", "Shift+Tab", "Shift+Tab"],
  ["Item uit collectie verwijderen", "Delete", "Delete"], ["Tabblad sluiten", "Ctrl+W", "Cmd+W"],
  ["Overzicht van alle tabbladen", "Ctrl+;", "Cmd+;"], ["Naar bibliotheektabblad", "Ctrl+1", "Cmd+1"],
  ["Tagkiezer wisselen", "Ctrl+Shift+T", "Cmd+Shift+T"], ["Collectienaam bewerken", "F2", "Enter"],
  ["Alle items in lijst selecteren en tellen", "Ctrl+A", "Cmd+A"],
  ["Alle feeditems als gelezen of ongelezen markeren", "Ctrl+Shift+R", "Cmd+Shift+R"],
  ["Feed als gelezen of ongelezen markeren", "Ctrl+Shift+\\", "Cmd+Shift+\\"],
  ["Lezer: markeerstift wisselen", "Alt+1", "Option+1"], ["Lezer: onderstrepen wisselen", "Alt+2", "Option+2"],
  ["Lezer: notitiegereedschap wisselen", "Alt+3", "Option+3"],
  ["Pdf: tekstgereedschap wisselen", "Alt+4", "Option+4"], ["Pdf: gebied selecteren", "Alt+5", "Option+5"],
  ["Pdf: tekengereedschap wisselen", "Alt+6", "Option+6"], ["Pdf: gum wisselen", "Alt+7", "Option+7"],
  ["Pdf: volgende annotatiekleur", "Alt+8", "Option+8"], ["Pdf: aanwijzer kiezen", "S", "S"],
  ["Pdf: handje kiezen om te verschuiven", "H", "H"], ["Geselecteerde tekst markeren", "Ctrl+Alt+1", "Ctrl+Option+1"],
  ["Geselecteerde tekst onderstrepen", "Ctrl+Alt+2", "Ctrl+Option+2"],
  ["Notitie bij geselecteerde tekst maken", "Ctrl+Alt+3", "Ctrl+Option+3"]
]);
bindings("DeepL", [
  ["Geselecteerde tekst vertalen met desktopapp (tweemaal kopiëren)", "Ctrl+C, Ctrl+C", "Cmd+C, Cmd+C"],
  ["Alle brontekst selecteren", "Ctrl+A", "Cmd+A"], ["Brontaaltekst kopiëren", "Ctrl+C", "Cmd+C"],
  ["Tekst plakken om te vertalen", "Ctrl+V", "Cmd+V"], ["Brontaaltekst knippen", "Ctrl+X", "Cmd+X"],
  ["Tekstwijziging ongedaan maken", "Ctrl+Z", "Cmd+Z"], ["Naar vorig woord", "Ctrl+←", "Option+←"],
  ["Naar volgend woord", "Ctrl+→", "Option+→"], ["Vorig woord wissen", "Ctrl+Backspace", "Option+Delete"],
  ["Volgend woord selecteren", "Ctrl+Shift+→", "Option+Shift+→"],
  ["Vorig woord selecteren", "Ctrl+Shift+←", "Option+Shift+←"],
  ["Volgende bediening kiezen", "Tab", "Tab"], ["Vorige bediening kiezen", "Shift+Tab", "Shift+Tab"]
]);
bindings("Shazam", [
  ["Web: naar volgende bediening", "Tab", "Tab"], ["Web: naar vorige bediening", "Shift+Tab", "Shift+Tab"],
  ["Web: geselecteerde herkenningsknop activeren", "Enter", "Enter"],
  ["Browser: nummer op de hitlijst zoeken", "Ctrl+F", "Cmd+F"],
  ["Browser: volgend zoekresultaat op de pagina", "Ctrl+G", "Cmd+G"],
  ["Browser: vorig zoekresultaat op de pagina", "Ctrl+Shift+G", "Cmd+Shift+G"],
  ["Browser: nummerpagina als bladwijzer bewaren", "Ctrl+D", "Cmd+D"],
  ["Browser: adres van nummerpagina selecteren", "Ctrl+L", "Cmd+L"],
  ["Browser: terug naar vorige nummerpagina", "Alt+←", "Cmd+["]
]);
function macBindings(app, rows) {
  bindings(app, rows.map(([action, keys]) => [action, null, keys]));
}
macBindings("Safari", [
  ...browserKeys.map(([action,, mac]) => [action, mac]),
  ["Nieuw tabblad", "Cmd+T"], ["Laatst gesloten tabblad heropenen", "Cmd+Shift+T"],
  ["Adresveld selecteren", "Cmd+L"], ["Nieuw privévenster", "Cmd+Shift+N"],
  ["Zoeken op pagina", "Cmd+F"], ["Leeslijst aanvullen", "Cmd+Shift+D"],
  ["Reader wisselen", "Cmd+Shift+R"], ["Downloads tonen", "Cmd+Option+L"],
  ["Geschiedenis tonen", "Cmd+Y"], ["Zijbalk wisselen", "Cmd+Shift+L"],
  ["Eerste tabblad activeren", "Cmd+1"], ["Laatste tabblad activeren", "Cmd+9"],
  ["Volgend zoekresultaat", "Cmd+G"], ["Vorig zoekresultaat", "Cmd+Shift+G"],
  ["Inzoomen", "Cmd++"], ["Favorietenbalk wisselen", "Cmd+Shift+B"],
  ["Pagina zonder cache opnieuw laden", "Cmd+Option+R"], ["Bestand openen", "Cmd+O"],
  ["Venster sluiten", "Cmd+Shift+W"], ["Volledig scherm wisselen", "Ctrl+Cmd+F"],
  ["Laden stoppen", "Esc"], ["Tabbladoverzicht wisselen", "Cmd+Shift+\\"]
]);
macBindings("Apple Herinneringen", [
  ["Nieuwe herinnering", "Cmd+N"], ["Nieuwe lijst", "Cmd+Shift+N"],
  ["Informatie van herinnering tonen", "Cmd+I"], ["Markeren als voltooid of open", "Cmd+Shift+C"],
  ["Herinnering inspringen", "Cmd+]"], ["Herinnering uitspringen", "Cmd+["],
  ["Zoeken", "Cmd+F"], ["Herinnering verwijderen", "Delete"], ["Afdrukken", "Cmd+P"],
  ["Herinnering kopiëren", "Cmd+C"], ["Herinnering plakken", "Cmd+V"],
  ["Wijziging ongedaan maken", "Cmd+Z"], ["Alle herinneringen in lijst selecteren", "Cmd+A"],
  ["Nieuwe sectie of kolom maken", "Option+Cmd+N"], ["Nieuwe sectie maken met selectie", "Ctrl+Cmd+N"],
  ["Alle subtaken tonen", "Cmd+E"], ["Alle subtaken verbergen", "Shift+Cmd+E"],
  ["Vlag toevoegen of verwijderen", "Shift+Cmd+F"], ["Zijbalk tonen of verbergen", "Option+Cmd+S"],
  ["Voltooide herinneringen tonen of verbergen", "Shift+Cmd+H"],
  ["Herinnering voor vandaag plannen", "Cmd+T"], ["Herinnering voor morgen plannen", "Option+Cmd+T"],
  ["Alle verlopen herinneringen naar vandaag verplaatsen", "Ctrl+Cmd+T"],
  ["Herinnering voor het weekend plannen", "Cmd+K"], ["Herinnering voor volgende week plannen", "Option+Cmd+K"]
]);
macBindings("Apple Agenda", [
  ["Nieuwe activiteit", "Cmd+N"], ["Nieuwe agenda", "Cmd+Option+N"], ["Dagweergave", "Cmd+1"],
  ["Weekweergave", "Cmd+2"], ["Maandweergave", "Cmd+3"], ["Jaarweergave", "Cmd+4"],
  ["Naar vandaag", "Cmd+T"], ["Naar datum", "Cmd+Shift+T"], ["Volgende periode", "Cmd+→"],
  ["Vorige periode", "Cmd+←"], ["Agenda’s vernieuwen", "Cmd+R"], ["Activiteit dupliceren", "Cmd+D"],
  ["Activiteitinfo tonen", "Cmd+I"], ["Zoeken", "Cmd+F"], ["Afdrukken", "Cmd+P"],
  ["Activiteit verwijderen", "Delete"]
]);
macBindings("Apple Foto’s", [
  ["Foto’s importeren", "Cmd+Shift+I"], ["Foto’s exporteren", "Cmd+Shift+E"],
  ["Nieuw album", "Cmd+N"], ["Nieuw slim album", "Cmd+Option+N"], ["Foto dupliceren", "Cmd+D"],
  ["Foto als favoriet markeren", "."], ["Foto verbergen", "Cmd+L"], ["Foto linksom draaien", "Cmd+R"],
  ["Foto rechtsom draaien", "Cmd+Option+R"], ["Informatie tonen", "Cmd+I"],
  ["Bewerkingsmodus wisselen", "Enter"], ["Automatisch verbeteren", "Cmd+E"],
  ["Terug naar origineel", "Cmd+Shift+R"], ["Volgende foto", "→"], ["Vorige foto", "←"],
  ["Foto afdrukken", "Cmd+P"], ["Zoeken", "Cmd+F"]
]);
macBindings("Apple Mail", [
  ["Nieuw bericht", "Cmd+N"], ["Bericht versturen", "Cmd+Shift+D"], ["Beantwoorden", "Cmd+R"],
  ["Allen beantwoorden", "Cmd+Shift+R"], ["Doorsturen", "Cmd+Shift+F"], ["Post ophalen", "Cmd+Shift+N"],
  ["Bijlage toevoegen", "Cmd+Shift+A"], ["Gelezen of ongelezen markeren", "Cmd+Shift+U"],
  ["Vlag wisselen", "Cmd+Shift+L"], ["Archiveren", "Ctrl+Cmd+A"], ["Ongewenste reclame markeren", "Cmd+Shift+J"],
  ["Bericht verwijderen", "Delete"], ["Concept bewaren", "Cmd+S"], ["Bericht afdrukken", "Cmd+P"],
  ["Zoeken in bericht", "Cmd+F"], ["Zoeken in postbussen", "Cmd+Option+F"], ["Naar inkomende post", "Cmd+1"]
]);
bindings("Microsoft Edge", [
  ["AdGuard-extensie: zoeken in de regelbewerker", "Ctrl+F", "Cmd+F"],
  ["Readwise Reader-extensie: pagina opslaan", "Alt+R", "Option+R"],
  ["Zotero Connector: pagina opslaan (indien toegewezen)", "Ctrl+Shift+S", "Cmd+Shift+S"],
  ["Dark Reader-extensie: aan of uit", "Alt+Shift+D", "Option+Shift+D"],
  ["Dark Reader-extensie: huidige site wisselen", "Alt+Shift+A", "Option+Shift+A"]
]);
macBindings("Safari", [
  ["Readwise Reader-extensie: pagina opslaan (indien toegewezen)", "Option+R"],
  ["Zotero Connector: pagina opslaan (indien toegewezen)", "Cmd+Shift+S"]
]);
bindings("YouTube (site)", [
  ["Afspelen of pauzeren", "K", "K"], ["Geluid dempen of herstellen", "M", "M"],
  ["Tien seconden terug", "J", "J"], ["Tien seconden vooruit", "L", "L"],
  ["Vorig hoofdstuk", "Ctrl+←", "Option+←"], ["Volgend hoofdstuk", "Ctrl+→", "Option+→"],
  ["Vorig beeld tijdens pauze", ",", ","], ["Volgend beeld tijdens pauze", ".", "."],
  ["Sneller afspelen", ">", ">"], ["Langzamer afspelen", "<", "<"],
  ["Naar begin van video", "0", "0"], ["Naar halverwege de video", "5", "5"],
  ["Zoekvak activeren", "/", "/"], ["Volledig scherm wisselen", "F", "F"],
  ["Ondertiteling wisselen", "C", "C"], ["Minispeler openen", "I", "I"],
  ["Volgende video", "Shift+N", "Shift+N"], ["Vorige video in afspeellijst", "Shift+P", "Shift+P"],
  ["Vijf seconden terug op de tijdlijn", "←", "←"], ["Vijf seconden vooruit op de tijdlijn", "→", "→"],
  ["Volume 5% hoger op tijdlijn", "↑", "↑"], ["Volume 5% lager op tijdlijn", "↓", "↓"]
]);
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
