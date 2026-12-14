# Inhoud van de oefen-apps

De apps (`frans/`, later ook `latijn/` en andere vakken) gebruiken één gedeelde
engine (`engine/overhoor.js`). De woorden en de grammatica staan hier, per vak
en per boek:

```
inhoud/frans/taal.js                          taalregels (accenten, lidwoorden, uitspraak)
inhoud/frans/libre-service-1havo/unite-1.js   één bestand per unité
```

## Een nieuwe unité toevoegen

1. Kopieer `unite-2.js` naar `unite-3.js` en zet de woorden erin. Gebruik één
   regel per woord: `nederlands = frans`.
   - `||` scheidt gelijkwaardige antwoorden: `le fils unique||la fille unique`
   - `,` scheidt synoniemen. Zet `s: 1` bij een lijst met zinnen; dan geldt dat niet.
   - `(e)` geeft beide vormen: `français(e)`
   - Andere `(…)` is toelichting en telt niet mee: `l'ami (m)`
   - `soort: 'lire'` (of thema, grammaire, ecouter, parler, ecrire, lexique)
     geeft de kleur van de vaardigheid.
   - `richting: 'fn'` als het boek bij die Apprendre-lijst alleen "FN" zet.
     Zonder richting is het "FN - NF" (beide kanten op).
   - `s: 1` bij zinnen: dan worden ze bij meerkeuze "zin bouwen".
   - Bij grammatica: `uitleg:` een korte uitleg in eigen woorden (html).
     Neem geen tekst letterlijk uit het boek over.
2. Geef elke lijst een vaste `id` (bijvoorbeeld `u3a1`). Verander id's en
   woorden van bestaande lijsten liever niet: de voortgang hangt eraan.
3. Zet in `frans/index.html` één regel `<script src="…/unite-3.js"></script>`
   erbij, en in `frans/sw.js` het bestand in `FILES` (voor offline gebruik).

Vanaf foto's of scans: geef Claude de foto's en vraag om een `unite-3.js` in
dit formaat. Kijk de woorden daarna zelf na tegen het boek.

## Let op

De woordenlijsten komen uit lesboeken met auteursrecht en zijn alleen voor
eigen gebruik.
