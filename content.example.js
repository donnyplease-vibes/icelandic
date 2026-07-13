/* =====================================================================
   content.example.js  —  template voor eigen / gegenereerd lesmateriaal.

   Zo gebruik je het:
   1. Vul dit bestand met jouw materiaal (of laat Sonnet het genereren).
   2. Hernoem/kopieer het naar  content.js  (naast index.html).
   3. Open index.html — de app gebruikt automatisch dit materiaal
      in plaats van de ingebouwde lessen.

   FORMAAT
   -------
   window.ICELANDIC_CONTENT is een array van "units" (thema's).
   Elke unit:
     id      : korte unieke tekst-id, bv. "greet"   (a-z, geen spaties)
     emoji   : één emoji voor het icoontje
     title   : { nl: "...", en: "..." }
     words   : array van items, elk:
                 { is: "IJslands", nl: "Nederlands", en: "English" }

   Regels waar de app op rekent:
   - Elke unit heeft minstens 4 words (voor multiple-choice afleiders).
   - "is" is het IJslands (mét juiste tekens: þ ð æ ö á é í ó ú ý).
   - Losse woorden of korte zinnen werken het best (max ~6 woorden per zin).
   - Leestekens ? ! . mogen in "is" — de app filtert ze bij "zin bouwen".
   ===================================================================== */

window.ICELANDIC_CONTENT = [
  {
    id: "greet",
    emoji: "👋",
    title: { nl: "Begroetingen", en: "Greetings" },
    words: [
      { is: "Halló", nl: "Hallo", en: "Hello" },
      { is: "Góðan dag", nl: "Goedendag", en: "Good day" },
      { is: "Bless", nl: "Doei", en: "Bye" },
      { is: "Takk fyrir", nl: "Bedankt", en: "Thank you" },
      { is: "Afsakið", nl: "Excuseer", en: "Excuse me" }
    ]
  },
  {
    id: "num",
    emoji: "🔢",
    title: { nl: "Getallen", en: "Numbers" },
    words: [
      { is: "einn", nl: "een", en: "one" },
      { is: "tveir", nl: "twee", en: "two" },
      { is: "þrír", nl: "drie", en: "three" },
      { is: "fjórir", nl: "vier", en: "four" }
    ]
  }
  // ... voeg zoveel units toe als je wilt
];
