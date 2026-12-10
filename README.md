# 🇮🇸 Læra íslensku — IJslands leren

Een kleine, Duolingo-achtige app om handig IJslands te leren voor je vakantie.
Uitleg in **Nederlands of Engels** (knop rechtsboven). Eén bestand, geen
installatie, werkt **offline** — ideaal onderweg.

## Openen

Dubbelklik op `index.html`, of open het in je browser.

**Op je telefoon:** stuur `index.html` (en eventueel `content.js`) naar je
toestel, of host de map ergens. In de browser kun je via "Toevoegen aan
beginscherm" er een app-icoon van maken die ook offline werkt.

## Wat kun je ermee?

- **25 thema's / ~416 woorden & zinnen** (via `content.js`): voornaamwoorden,
  vraagwoorden, getallen, begroetingen, kleuren, familie, lichaam, kleding,
  huis, eten & drinken, dieren, natuur, weer, maanden, dagen & tijd,
  werkwoorden, bijvoeglijke naamwoorden, gevoelens, voorzetsels, restaurant,
  wegwijs & vervoer, verblijf, winkelen, noodgeval, en small talk.
- **Uitspraak-hints** (fonetisch, NL-vriendelijk) bij elk antwoord en op de
  spreekoefening — IJslands klinkt immers niet zoals het geschreven staat.
- **💬 Gesprekjes-modus**: complete dialoogjes (inchecken, bestellen, tanken)
  om mee te lezen en te beluisteren, met een "alles afspelen"-knop.
- **5 oefentypes**, willekeurig gemixt per les:
  - 🔤 Vertaal IJslands → NL/EN (meerkeuze)
  - 🔤 Vertaal NL/EN → IJslands (meerkeuze)
  - 🔊 **Luisteren** — wat hoor je? (met IJslandse text-to-speech)
  - 🧩 **Zin bouwen** met woordblokken
  - 🎤 **Uitspreken** — spreek de zin in, de app herkent je uitspraak
  - 🔁 **Paren koppelen**
- **Geluid**: tik op 🔊 om elk woord/zin in het IJslands te horen.
- **Spraakherkenning**: bij de spreek-oefening (zie hieronder).
- **Voortgang**: XP, harten, dag-streak en per-thema voortgang, opgeslagen in
  je browser (localStorage).

## Geluid & uitspraak — belangrijk

- **Text-to-speech** (de app leest IJslands voor) gebruikt de stemmen van je
  apparaat. IJslands (`is-IS`) zit standaard in **iOS/Safari** en meestal in
  **Chrome op desktop**. Zit er geen IJslandse stem op je toestel, dan hoor je
  een benadering met een andere stem. Op iPhone kun je een IJslandse stem los
  downloaden via *Instellingen → Toegankelijkheid → Gesproken materiaal →
  Stemmen*.
- **Spraakherkenning** (de app luistert naar jóú) gebruikt de Web Speech API.
  Dit werkt het best in **Chrome** en heeft internet nodig. IJslandse
  herkenning wordt **niet door elke browser/OS ondersteund** — daarom:
  - De spreek-oefening verschijnt **alleen** als je browser herkenning
    ondersteunt.
  - Je kunt een spreek-oefening **altijd overslaan**; een mislukte herkenning
    kost géén hart. Zie het als extra oefening, niet als examen.

  **Microfoon geweigerd in Chrome?** Chrome staat de microfoon niet toe voor
  bestanden die je rechtstreeks opent (`file://`). Serveer de app dan lokaal:
  open een terminal in de map en draai `python3 -m http.server 8000` (of
  `npx serve`), en ga vervolgens naar **`http://localhost:8000/IJslands-leren.html`**.
  Klik bij de eerste keer op **Toestaan** in de microfoon-prompt (of via 🔒 in
  de adresbalk → Microfoon → Toestaan). Op een gehost https-adres werkt het ook.

## Eigen of gegenereerd materiaal toevoegen

De app gebruikt ingebouwde lessen, maar je kunt die volledig vervangen door je
eigen materiaal — **zonder de HTML aan te raken**.

1. Kopieer `content.example.js` naar **`content.js`** (naast `index.html`).
2. Vul het met je woorden/zinnen in het beschreven formaat.
3. Open `index.html` — de app gebruikt automatisch jouw `content.js`.

### Formaat

```js
window.ICELANDIC_CONTENT = [
  {
    id: "greet",                                   // korte unieke id
    emoji: "👋",
    title: { nl: "Begroetingen", en: "Greetings" },
    words: [
      { is: "Halló",       nl: "Hallo",    en: "Hello" },
      { is: "Takk fyrir",  nl: "Bedankt",  en: "Thank you" }
      // ... minstens 4 per thema
    ]
  }
  // ... meer thema's
];
```

Regels: elk thema ≥ 4 woorden; `is` is IJslands mét de juiste tekens
(þ ð æ ö á é í ó ú ý); losse woorden of korte zinnen (≤ ~6 woorden) werken het
best.

### Prompt om materiaal te laten genereren (Sonnet)

Plak dit in een Sonnet-query om direct een geldig `content.js` te krijgen:

> Genereer een JavaScript-bestand dat begint met `window.ICELANDIC_CONTENT =`
> en een array van thema's bevat voor een IJslands-leer-app, gericht op een
> vakantie in IJsland. Gebruik exact dit item-formaat:
> `{ is: "<IJslands>", nl: "<Nederlands>", en: "<English>" }`.
> Elk thema is een object met `id` (kort, a-z), `emoji`, `title: {nl, en}` en
> `words` (minstens 6 items). Maak thema's voor o.a.: begroetingen, getallen,
> tijd & dagen, eten & drinken/restaurant, onderweg & richtingen, overnachten,
> winkelen & geld, noodgevallen, weer, en natuur/bezienswaardigheden. Gebruik
> correcte IJslandse spelling met alle speciale tekens (þ ð æ ö á é í ó ú ý).
> Houd zinnen kort (max ~6 woorden). Geef alleen de JavaScript-code terug, geen
> uitleg.

## Rijk formaat (met hints & dialogen)

De meegeleverde `content.js` gebruikt het uitgebreide formaat
`window.ICELANDIC_DATA`:

```js
window.ICELANDIC_DATA = {
  meta: { hint_legend: "uitleg van de uitspraakgids…" },
  categories: [
    { id: "greetings", title: { en, nl }, items: [
      { is: "Takk fyrir", en: "Thank you", nl: "Dank je wel", hint: "tahk FI-rir" }
    ]}
  ],
  dialogues: [
    { id: "checkin", title: { en, nl }, turns: [
      { speaker: "staff", is: "…", en: "…", nl: "…", hint: "…" },
      { speaker: "you",   is: "…", en: "…", nl: "…", hint: "…" }
    ]}
  ]
};
```

De app kiest automatisch: `ICELANDIC_DATA` (rijk) → `ICELANDIC_CONTENT`
(simpel) → ingebouwde lessen. Een emoji per categorie zit in de app zelf
(`CATEGORY_EMOJI`); onbekende id's krijgen 📘.

### Niveaus per thema

Elk thema wordt automatisch opgedeeld in levels van 5 woorden, in de volgorde
van de `items`. Zet woorden dus in een logische leervolgorde (bij getallen:
núll, einn, tveir, … zodat level 1 = 0–4). Levels ontgrendelen één voor één.

### Woorden in een zin (`example`)

Elk item mag een `example` hebben: een voorbeeldzin met het doelwoord tussen
accolades. De app toont die zin in de intro (woord in context) en maakt er een
invuloefening van.

```js
{ "is": "glaður", "nl": "blij", "en": "happy", "hint": "GLAH-thur",
  "example": {
    "is": "Ég er {glaður}.", "nl": "Ik ben blij.", "en": "I am happy.",
    "options": ["glaður", "leiður", "þreyttur"], "hint": "yeh er GLAH-thur"
  }
}
```

### Sonnet-prompt om `example` overal toe te voegen

> Ik geef je een JSON-bestand met IJslandse woordenschat (`window.ICELANDIC_DATA`).
> Voeg aan **elk** item in elke categorie een veld `example` toe, zonder de
> bestaande velden te wijzigen. Elke `example` is een korte, natuurlijke,
> grammaticaal correcte IJslandse zin waarin het woord voorkomt, met het
> doelwoord (in de juiste verbogen vorm) tussen accolades `{...}`. Structuur:
> `{ "is": "...{woord}...", "nl": "<Nederlandse vertaling>", "en": "<English>",
> "options": ["<juiste vorm>", "<afleider1>", "<afleider2>"], "hint": "<uitspraak
> van de hele zin, zelfde stijl als bestaande hints>" }`.
> Regels: houd zinnen kort (max ~6 woorden); `options` bevat exact 3 keuzes
> inclusief het juiste antwoord, alle 3 aannemelijk maar met één juist antwoord
> dat uit de vertaling volgt; gebruik correcte IJslandse spelling en verbuiging
> (þ ð æ ö á é í ó ú ý); bij naamwoorden een correcte naamval. Geef het volledige
> bijgewerkte JavaScript-bestand terug, beginnend met `window.ICELANDIC_DATA =`.

## Latijn-app (GitHub Pages)

De Latijn-trainer staat in de map `latijn/` (`index.html` + manifest, service worker en iconen).
Online via GitHub Pages: **https://donnyplease-vibes.github.io/icelandic/latijn/**.
Elke push naar de branch `claude/icelandic-learning-app-cup0a3` zet automatisch de nieuwste versie online.
De app is als app te installeren (Android/Chrome: "Installeer als app"; iPhone: Deel → Zet op beginscherm) en werkt daarna ook offline.
