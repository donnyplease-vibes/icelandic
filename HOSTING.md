# 🌍 Natuurlijke stem hosten (Azure, Europa)

Deze gids zet de app online op **Azure Static Web Apps** (regio **West-Europa**)
met een **neurale IJslandse stem** (Guðrún/Gunnar). Je gezin opent daarna
gewoon een **linkje** — geen sleutel, geen installatie, werkt op Android,
iPhone en desktop. Je Azure-sleutel blijft geheim op de server.

Kosten: binnen de **gratis tiers** (Static Web Apps Free + Speech F0 =
500.000 tekens/maand). Ruim voldoende voor een gezin.

Eenmalig ± 15 minuten.

---

## Stap 1 — Azure Speech-sleutel aanmaken

1. Ga naar <https://portal.azure.com> en log in (gratis account aanmaken kan).
2. Zoek bovenin op **"Speech services"** → **Create**.
3. Vul in:
   - **Resource group**: maak een nieuwe, bv. `islensku`.
   - **Region**: **West Europe**.
   - **Name**: bv. `islensku-speech`.
   - **Pricing tier**: **Free F0**.
4. **Review + create** → **Create**. Wacht tot het klaar is → **Go to resource**.
5. Links **Keys and Endpoint** openen. Noteer:
   - **KEY 1**  → dit wordt straks `SPEECH_KEY`
   - **Location/Region** (staat er als `westeurope`) → dit wordt `SPEECH_REGION`

## Stap 2 — Code op GitHub

De code staat al in je repo (`donnyplease-vibes/icelandic`), inclusief de
map `api/` (de proxy) en `staticwebapp.config.json`. Zorg dat de branch met de
laatste code beschikbaar is (bv. merge naar `main`, of gebruik de
`claude/icelandic-learning-app-...`-branch in de volgende stap).

## Stap 3 — Static Web App aanmaken

1. In de Azure portal: zoek **"Static Web Apps"** → **Create**.
2. Vul in:
   - **Resource group**: dezelfde (`islensku`).
   - **Name**: bv. `lera-islensku`.
   - **Plan type**: **Free**.
   - **Region** (voor de functies): **West Europe**.
   - **Source**: **GitHub** → autoriseer → kies je **organization/repo** en de
     **branch** met de code.
   - **Build Details → Build Presets**: **Custom**.
     - **App location**: `/`
     - **Api location**: `api`
     - **Output location**: *(leeg laten)*
3. **Review + create** → **Create**. Azure voegt automatisch een GitHub
   Actions-workflow toe en begint te deployen (te volgen op het **Actions**-
   tabblad van je GitHub-repo).

## Stap 4 — Sleutel als geheim instellen

1. Open je nieuwe **Static Web App** in Azure.
2. Ga naar **Settings → Environment variables** (of **Configuration**).
3. Voeg twee **application settings** toe:
   - `SPEECH_KEY` = *(KEY 1 uit stap 1)*
   - `SPEECH_REGION` = `westeurope`
4. **Save**. (De proxy in `api/tts` leest deze; ze staan nooit in de browser.)

## Stap 5 — Openen & delen

1. Wacht tot de GitHub Action groen is.
2. Open de URL van je Static Web App (iets als
   `https://lera-islensku.azurestaticapps.net`).
3. Tik in een les op 🔊 — je hoort nu de **neurale IJslandse stem**.
   Rechtsboven staat een **✨-knop** om de natuurlijke stem aan/uit te zetten
   (uit = de gewone browserstem, bv. om quota te sparen).
4. **Deel de link** met je gezin. Klaar. 🎉

---

## Hoe het werkt / terugval

- De app roept `POST /api/tts` aan met de tekst; de functie
  (`api/tts/index.js`) vraagt de audio op bij Azure Speech met jouw geheime
  sleutel en stuurt alleen de **mp3** terug.
- Werkt de proxy niet (of open je het losse `IJslands-leren.html` offline),
  dan valt de app **automatisch terug** op de browserstem — er gaat dus nooit
  iets "stuk".
- Audio per zin wordt in het geheugen gecachet, dus herhaald afspelen kost
  geen extra quota.

## Alternatieve Europese host

Wil je liever een onafhankelijke Europese provider dan Azure voor de hosting?
Dan werkt de proxy net zo goed op **Scaleway Serverless Functions** of
**Clever Cloud** (beide Frans). Vraag me om een variant, dan lever ik de
functie in het formaat van die provider.
