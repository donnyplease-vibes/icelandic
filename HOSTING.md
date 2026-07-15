# 🌍 Natuurlijke stem hosten (Azure, Europa) — concrete checklist

Doel: de app online op **Azure Static Web Apps** (regio **West-Europa**) met een
**neurale IJslandse stem**. Je gezin opent daarna een **link** — geen sleutel,
geen installatie, werkt op Android/iPhone/desktop. Je Azure-sleutel blijft
geheim op de server.

Kosten: binnen de **gratis tiers** (Static Web Apps Free + Speech **F0** =
500.000 tekens/maand). Eenmalig ± 15 minuten.

> Wat ik al voor je deed: de map `api/` (de proxy), `staticwebapp.config.json`
> en alle app-code staan deploy-klaar in de repo. Jij hoeft alleen in Azure te
> klikken en 2 geheimen in te vullen.

---

## Alle waarden die je nodig hebt (kopieer-klaar)

| Waar | Veld | Waarde |
|---|---|---|
| Speech | Resource group | `islensku` |
| Speech | Name | `islensku-speech` |
| Speech | Region | **West Europe** |
| Speech | Pricing tier | **Free F0** |
| Static Web App | Name | `lera-islensku` |
| Static Web App | Plan type | **Free** |
| Static Web App | Region | **West Europe** |
| Static Web App | Branch | `claude/icelandic-learning-app-cup0a3` *(is de default — al voorgeselecteerd)* |
| Static Web App | **App location** | `/` |
| Static Web App | **Api location** | `api` |
| Static Web App | **Output location** | *(leeg laten)* |
| App setting 1 | Name / Value | `SPEECH_KEY` / *(KEY 1 uit stap 1)* |
| App setting 2 | Name / Value | `SPEECH_REGION` / `westeurope` |

---

## ✅ Stap 0 — (aanrader) test je sleutel meteen

Doe dit direct na stap 1, vóór al het andere, zodat je zeker weet dat je
sleutel + regio werken. Plak in een terminal (Mac/Linux/WSL), vul je KEY in:

```bash
curl -X POST "https://westeurope.tts.speech.microsoft.com/cognitiveservices/v1" \
  -H "Ocp-Apim-Subscription-Key: JOUW_KEY_HIER" \
  -H "Content-Type: application/ssml+xml" \
  -H "X-Microsoft-OutputFormat: audio-24khz-48kbitrate-mono-mp3" \
  -H "User-Agent: test" \
  --data "<speak version='1.0' xml:lang='is-IS'><voice name='is-IS-GudrunNeural'>Halló, góðan dag</voice></speak>" \
  --output test.mp3
```

Open daarna `test.mp3`. Hoor je een natuurlijke IJslandse stem → je sleutel is
goed en de rest is puur klikwerk. (Krijg je een foutmelding i.p.v. audio: zie
**Problemen oplossen** onderaan.)

---

## ✅ Stap 1 — Azure Speech-sleutel

- [ ] Ga naar <https://portal.azure.com> (gratis account aanmaken kan hier ook).
- [ ] Zoek bovenin op **Speech services** → **Create**.
- [ ] Vul in volgens de tabel (Resource group `islensku`, Region **West Europe**,
      Name `islensku-speech`, Pricing **Free F0**).
- [ ] **Review + create** → **Create** → **Go to resource**.
- [ ] Open links **Keys and Endpoint**. Kopieer **KEY 1** en check dat de region
      `westeurope` is.
- [ ] (Doe **Stap 0** hierboven met deze KEY.)

## ✅ Stap 2 — Static Web App aanmaken

- [ ] Zoek in de portal op **Static Web Apps** → **Create**.
- [ ] Vul in volgens de tabel (Name `lera-islensku`, Plan **Free**, Region
      **West Europe**).
- [ ] **Source: GitHub** → **Sign in / authorize** → kies je **Organization**,
      **Repository** (`icelandic`) en **Branch**
      (`claude/icelandic-learning-app-cup0a3`).
- [ ] **Build Presets: Custom**, en zet exact:
      **App location** `/` · **Api location** `api` · **Output location** *(leeg)*.
- [ ] **Review + create** → **Create**.
- [ ] Azure maakt automatisch een GitHub Actions-workflow in je repo en start de
      deploy. Volg 'm op het **Actions**-tabblad van GitHub (± 2 min).

## ✅ Stap 3 — De 2 geheimen invullen

- [ ] Open je **Static Web App** → **Settings → Environment variables**
      (heet soms **Configuration**).
- [ ] **+ Add**: `SPEECH_KEY` = *(KEY 1)*.
- [ ] **+ Add**: `SPEECH_REGION` = `westeurope`.
- [ ] **Save**.

## ✅ Stap 4 — Testen & delen

- [ ] Wacht tot de GitHub Action **groen** is.
- [ ] Open de URL van je Static Web App (staat op de overzichtspagina, iets als
      `https://lera-islensku.azurestaticapps.net`).
- [ ] Test de proxy los (vervang de URL):

```bash
curl -X POST "https://JOUW-APP.azurestaticapps.net/api/tts" \
  -H "Content-Type: application/json" \
  --data '{"text":"Halló, hvernig hefur þú það?"}' \
  --output proxy.mp3
```

- [ ] Open `proxy.mp3` → hoor je de stem, dan werkt alles.
- [ ] Open de app-URL in Chrome, tik in een les op 🔊 → natuurlijke stem.
      (Rechtsboven zet de **✨-knop** de natuurlijke stem aan/uit.)
- [ ] **Deel de link met je gezin.** Klaar. 🎉

---

## Problemen oplossen

| Symptoom | Oorzaak / oplossing |
|---|---|
| `curl` in stap 0 geeft **401** | Verkeerde KEY, of region klopt niet (moet `westeurope` zijn en matchen met je Speech-resource). |
| Proxy geeft **500 "TTS not configured"** | `SPEECH_KEY`/`SPEECH_REGION` ontbreken of typefout in de app settings. Opnieuw opslaan. |
| Proxy geeft **502 TTS error 401** | KEY of REGION in de app settings klopt niet. |
| GitHub Action **faalt** | Controleer dat App location `/`, Api location `api`, Output location leeg is. |
| Geluid werkt niet maar **geen** foutmelding | Autoplay-blokkade: tik eerst ergens in de app, daarna op 🔊. Of de ✨-knop staat uit. |
| Stem is nog de robotstem | Je opent het **losse** `IJslands-leren.html` (offline). Gebruik de gehoste `…azurestaticapps.net`-link. |

## Onafhankelijke Europese host (optioneel)

Liever geen Azure voor de hosting? De proxy draait net zo goed op **Scaleway
Serverless Functions** of **Clever Cloud** (beide Frans). Vraag me om die
variant, dan lever ik de functie in dat formaat + een aangepaste gids.
