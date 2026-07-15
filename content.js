/* =====================================================================
   content.js  —  lesmateriaal voor de Læra íslensku app.

   De app leest window.ICELANDIC_DATA automatisch in (rijk formaat met
   categorieën, uitspraak-hints en dialoogjes). Vervang dit bestand om
   eigen materiaal te gebruiken.
   ===================================================================== */
window.ICELANDIC_DATA = {
  "meta": {
    "language": "is",
    "translations": ["en", "nl"],
    "note": "Icelandic numbers 1-4 and some adjectives change form by grammatical gender (masculine/feminine/neuter). Nouns are tagged with gender (m/f/n) where useful. The masculine form of numbers is used by default when counting aloud.",
    "version": "3.0",
    "hint_legend": "De 'hint' is een vereenvoudigde uitspraakgids voor NL/EN-sprekers, geen IPA. HOOFDLETTERS = klemtoon (IJslands legt de klemtoon vrijwel altijd op de eerste lettergreep). Conventies: th = þ of ð (als in 'thin'/'this'); kv = hv; ow = á (als in 'cow'); ai = æ (als in 'aisle'); oy = au; ay = ei/ey; ee = í/ý; oo = ú; ur = ö (als in 'fur'); y = j (als in 'yes'); tl/dl = de 'll'-klank in woorden als fjall, gull, allt."
  },
  "categories": [
    {
      "id": "pronouns",
      "title": { "en": "Pronouns", "nl": "Voornaamwoorden" },
      "items": [
        { "is": "ég", "en": "I", "nl": "ik", "hint": "yeh", "example": { "is": "{Ég} heiti Anna.", "nl": "Ik heet Anna.", "en": "I am called Anna.", "options": ["Ég", "Þú", "Hann"], "hint": "yeh HAY-ti AH-na" } },
        { "is": "þú", "en": "you (singular)", "nl": "jij", "hint": "thoo", "example": { "is": "Hvað heitir {þú}?", "nl": "Hoe heet jij?", "en": "What is your name?", "options": ["þú", "hann", "hún"], "hint": "kvath HAY-tir thoo" } },
        { "is": "hann", "en": "he", "nl": "hij", "hint": "hahn", "example": { "is": "{Hann} er stór.", "nl": "Hij is groot.", "en": "He is big.", "options": ["Hann", "Hún", "Ég"], "hint": "hahn er stohr" } },
        { "is": "hún", "en": "she", "nl": "zij", "hint": "hoon", "example": { "is": "{Hún} er lítil.", "nl": "Zij is klein.", "en": "She is small.", "options": ["Hún", "Hann", "Það"], "hint": "hoon er LEE-til" } },
        { "is": "það", "en": "it", "nl": "het", "hint": "thath" },
        { "is": "við", "en": "we", "nl": "wij", "hint": "vith", "example": { "is": "{Við} erum hér.", "nl": "Wij zijn hier.", "en": "We are here.", "options": ["Við", "Þið", "Þeir"], "hint": "vith EH-rum hyer" } },
        { "is": "þið", "en": "you (plural)", "nl": "jullie", "hint": "thith" },
        { "is": "þeir", "en": "they (masculine)", "nl": "zij (m.)", "hint": "thay-r" },
        { "is": "þær", "en": "they (feminine)", "nl": "zij (v.)", "hint": "thai-r" },
        { "is": "þau", "en": "they (neuter/mixed)", "nl": "zij (gemengd)", "hint": "thoy" },
        { "is": "minn", "en": "my (with a masculine noun)", "nl": "mijn (bij mannelijk woord)", "hint": "min" },
        { "is": "mín", "en": "my (with a feminine noun)", "nl": "mijn (bij vrouwelijk woord)", "hint": "meen" },
        { "is": "mitt", "en": "my (with a neuter noun)", "nl": "mijn (bij onzijdig woord)", "hint": "mit" },
        { "is": "þinn", "en": "your (with a masculine noun)", "nl": "jouw (bij mannelijk woord)", "hint": "thin" },
        { "is": "þín", "en": "your (with a feminine noun)", "nl": "jouw (bij vrouwelijk woord)", "hint": "theen" },
        { "is": "þitt", "en": "your (with a neuter noun)", "nl": "jouw (bij onzijdig woord)", "hint": "thit" },
        { "is": "hans", "en": "his", "nl": "zijn", "hint": "hahns" },
        { "is": "hennar", "en": "her", "nl": "haar", "hint": "HEN-nar" },
        { "is": "okkar", "en": "our", "nl": "ons/onze", "hint": "OHK-kar" },
        { "is": "ykkar", "en": "your (plural)", "nl": "jullie (bezittelijk)", "hint": "IK-kar" }
      ]
    },
    {
      "id": "question_words",
      "title": { "en": "Question words", "nl": "Vraagwoorden" },
      "items": [
        { "is": "hvað", "en": "what", "nl": "wat", "hint": "kvath" },
        { "is": "hver", "en": "who", "nl": "wie", "hint": "kver" },
        { "is": "hvar", "en": "where", "nl": "waar", "hint": "kvar" },
        { "is": "af hverju", "en": "why", "nl": "waarom", "hint": "av KVER-yu" },
        { "is": "hvernig", "en": "how", "nl": "hoe", "hint": "KVER-nikh" },
        { "is": "hvor", "en": "which (of two)", "nl": "welke (van twee)", "hint": "kvor" },
        { "is": "hvaða", "en": "which / what kind of", "nl": "welk(e)", "hint": "KVA-tha" },
        { "is": "hvenær", "en": "when", "nl": "wanneer", "hint": "KVEH-nair" },
        { "is": "hversu / hve", "en": "how (+adjective, e.g. how big)", "nl": "hoe (+bijvoeglijk naamwoord)", "hint": "KVER-su / kveh" },
        { "is": "hve mikið", "en": "how much", "nl": "hoeveel", "hint": "kveh MI-kith" },
        { "is": "hve margir", "en": "how many", "nl": "hoeveel (aantal)", "hint": "kveh MAR-yir" },
        { "is": "ef", "en": "if", "nl": "als", "hint": "ef" },
        { "is": "en", "en": "but", "nl": "maar", "hint": "en" },
        { "is": "af því að", "en": "because", "nl": "omdat", "hint": "av THEE-ah" },
        { "is": "ekki", "en": "not", "nl": "niet", "hint": "EH-ki" }
      ]
    },
    {
      "id": "numbers",
      "title": { "en": "Numbers", "nl": "Getallen" },
      "items": [
        { "is": "núll", "en": "zero", "nl": "nul", "hint": "noodl" },
        { "is": "einn", "en": "one", "nl": "een", "notes": "feminine: ein, neuter: eitt", "hint": "aydn" },
        { "is": "tveir", "en": "two", "nl": "twee", "notes": "feminine: tvær, neuter: tvö", "hint": "tvay-r" },
        { "is": "þrír", "en": "three", "nl": "drie", "notes": "feminine: þrjár, neuter: þrjú", "hint": "threer" },
        { "is": "fjórir", "en": "four", "nl": "vier", "notes": "feminine: fjórar, neuter: fjögur", "hint": "FYOH-rir" },
        { "is": "fimm", "en": "five", "nl": "vijf", "hint": "fim" },
        { "is": "sex", "en": "six", "nl": "zes", "hint": "sex" },
        { "is": "sjö", "en": "seven", "nl": "zeven", "hint": "syur" },
        { "is": "átta", "en": "eight", "nl": "acht", "hint": "OW-ta" },
        { "is": "níu", "en": "nine", "nl": "negen", "hint": "NEE-u" },
        { "is": "tíu", "en": "ten", "nl": "tien", "hint": "TEE-u" },
        { "is": "ellefu", "en": "eleven", "nl": "elf", "hint": "ET-le-vu" },
        { "is": "tólf", "en": "twelve", "nl": "twaalf", "hint": "tolv" },
        { "is": "þrettán", "en": "thirteen", "nl": "dertien", "hint": "THREH-town" },
        { "is": "fjórtán", "en": "fourteen", "nl": "veertien", "hint": "FYOHR-town" },
        { "is": "fimmtán", "en": "fifteen", "nl": "vijftien", "hint": "FIM-town" },
        { "is": "sextán", "en": "sixteen", "nl": "zestien", "hint": "SEX-town" },
        { "is": "sautján", "en": "seventeen", "nl": "zeventien", "hint": "SUR-tyown" },
        { "is": "átján", "en": "eighteen", "nl": "achttien", "hint": "OW-tyown" },
        { "is": "nítján", "en": "nineteen", "nl": "negentien", "hint": "NEE-tyown" },
        { "is": "tuttugu", "en": "twenty", "nl": "twintig", "hint": "TUH-tu-ghu" },
        { "is": "tuttugu og einn", "en": "twenty-one", "nl": "eenentwintig", "hint": "TUH-tu-ghu oh AYDN" },
        { "is": "þrjátíu", "en": "thirty", "nl": "dertig", "hint": "THRYOW-tee-u" },
        { "is": "fjörutíu", "en": "forty", "nl": "veertig", "hint": "FYUR-u-tee-u" },
        { "is": "fimmtíu", "en": "fifty", "nl": "vijftig", "hint": "FIM-tee-u" },
        { "is": "sextíu", "en": "sixty", "nl": "zestig", "hint": "SEX-tee-u" },
        { "is": "sjötíu", "en": "seventy", "nl": "zeventig", "hint": "SYUR-tee-u" },
        { "is": "áttatíu", "en": "eighty", "nl": "tachtig", "hint": "OW-ta-tee-u" },
        { "is": "níutíu", "en": "ninety", "nl": "negentig", "hint": "NEE-u-tee-u" },
        { "is": "hundrað", "en": "one hundred", "nl": "honderd", "hint": "HUN-drath" },
        { "is": "þúsund", "en": "one thousand", "nl": "duizend", "hint": "THOO-sund" },
        { "is": "fyrsti", "en": "first", "nl": "eerste", "hint": "FIR-sti" },
        { "is": "annar", "en": "second", "nl": "tweede", "hint": "AH-nar" },
        { "is": "þriðji", "en": "third", "nl": "derde", "hint": "THRITH-yi" },
        { "is": "fjórði", "en": "fourth", "nl": "vierde", "hint": "FYOHR-thi" },
        { "is": "fimmti", "en": "fifth", "nl": "vijfde", "hint": "FIM-ti" },
        { "is": "sjötti", "en": "sixth", "nl": "zesde", "hint": "SYUR-ti" },
        { "is": "sjöundi", "en": "seventh", "nl": "zevende", "hint": "SYUR-un-di" },
        { "is": "áttundi", "en": "eighth", "nl": "achtste", "hint": "OW-tun-di" },
        { "is": "níundi", "en": "ninth", "nl": "negende", "hint": "NEE-un-di" },
        { "is": "tíundi", "en": "tenth", "nl": "tiende", "hint": "TEE-un-di" }
      ]
    },
    {
      "id": "greetings",
      "title": { "en": "Greetings & basics", "nl": "Begroetingen & basis" },
      "items": [
        { "is": "Já", "en": "Yes", "nl": "Ja", "hint": "yow" },
        { "is": "Nei", "en": "No", "nl": "Nee", "hint": "nay" },
        { "is": "Halló / Hæ", "en": "Hello / Hi", "nl": "Hallo / Hoi", "hint": "hah-LOH / hi" },
        { "is": "Góðan dag", "en": "Good day", "nl": "Goedendag", "hint": "GO-than dahg" },
        { "is": "Góðan morgun", "en": "Good morning", "nl": "Goedemorgen", "hint": "GO-than MOR-gun" },
        { "is": "Gott kvöld", "en": "Good evening", "nl": "Goedenavond", "hint": "goht KVURLD" },
        { "is": "Góða nótt", "en": "Good night", "nl": "Goedenacht", "hint": "GO-tha noht" },
        { "is": "Bless / Bæ", "en": "Bye / Goodbye", "nl": "Doei / Tot ziens", "hint": "bless / bai" },
        { "is": "Við sjáumst", "en": "See you", "nl": "Tot ziens / We zien elkaar", "hint": "vith SYOW-umst" },
        { "is": "Takk fyrir", "en": "Thank you", "nl": "Dank je wel", "hint": "tahk FI-rir" },
        { "is": "Takk sömuleiðis", "en": "Thank you, likewise", "nl": "Dank je, insgelijks", "hint": "tahk SUR-mu-lay-this" },
        { "is": "Ekkert að þakka", "en": "You're welcome", "nl": "Graag gedaan", "hint": "EH-kert ath THAH-ka" },
        { "is": "Gjörðu svo vel", "en": "Here you go / please (offering)", "nl": "Alsjeblieft (bij aanbieden)", "hint": "GYUR-thu svo vel" },
        { "is": "Fyrirgefðu", "en": "Excuse me / Sorry", "nl": "Excuseer / Sorry", "hint": "FI-rir-gev-thu" },
        { "is": "Já takk", "en": "Yes please", "nl": "Ja graag", "hint": "yow tahk" },
        { "is": "Nei takk", "en": "No thank you", "nl": "Nee, dank je", "hint": "nay tahk" },
        { "is": "Ég heiti...", "en": "My name is...", "nl": "Ik heet...", "hint": "yeh HAY-ti" },
        { "is": "Hvað heitir þú?", "en": "What is your name?", "nl": "Hoe heet jij?", "hint": "kvath HAY-tir thoo" },
        { "is": "Hvernig hefur þú það?", "en": "How are you?", "nl": "Hoe gaat het met je?", "hint": "KVER-nikh HEH-vur thoo thath" },
        { "is": "Bara fínt, takk", "en": "Just fine, thanks", "nl": "Prima, dank je", "hint": "BAH-ra feent, tahk" },
        { "is": "Ég tala ekki íslensku", "en": "I don't speak Icelandic", "nl": "Ik spreek geen IJslands", "hint": "yeh TAH-la EH-ki EES-len-sku" },
        { "is": "Talar þú ensku?", "en": "Do you speak English?", "nl": "Spreek je Engels?", "hint": "TAH-lar thoo EN-sku" },
        { "is": "Ég skil ekki", "en": "I don't understand", "nl": "Ik begrijp het niet", "hint": "yeh skil EH-ki" },
        { "is": "Getur þú endurtekið það?", "en": "Can you repeat that?", "nl": "Kun je dat herhalen?", "hint": "GEH-tur thoo EN-dur-teh-kith thath" },
        { "is": "Hægar, takk", "en": "Slower, please", "nl": "Langzamer, alsjeblieft", "hint": "HAI-gar, tahk" },
        { "is": "Velkomin/n", "en": "Welcome", "nl": "Welkom", "hint": "VEL-koh-min" }
      ]
    },
    {
      "id": "colors",
      "title": { "en": "Colors", "nl": "Kleuren" },
      "items": [
        { "is": "rauður", "en": "red", "nl": "rood", "hint": "ROY-thur" },
        { "is": "blár", "en": "blue", "nl": "blauw", "hint": "blowr" },
        { "is": "grænn", "en": "green", "nl": "groen", "hint": "GRAI-dn" },
        { "is": "gulur", "en": "yellow", "nl": "geel", "hint": "GU-lur" },
        { "is": "svartur", "en": "black", "nl": "zwart", "hint": "SVAR-tur" },
        { "is": "hvítur", "en": "white", "nl": "wit", "hint": "KVEE-tur" },
        { "is": "brúnn", "en": "brown", "nl": "bruin", "hint": "BROO-dn" },
        { "is": "bleikur", "en": "pink", "nl": "roze", "hint": "BLAY-kur" },
        { "is": "fjólublár", "en": "purple", "nl": "paars", "hint": "FYOH-lu-blowr" },
        { "is": "appelsínugulur", "en": "orange", "nl": "oranje", "hint": "AH-pel-see-nu-gu-lur" },
        { "is": "grár", "en": "grey", "nl": "grijs", "hint": "growr" }
      ]
    },
    {
      "id": "family",
      "title": { "en": "Family", "nl": "Familie" },
      "items": [
        { "is": "fjölskylda", "en": "family", "nl": "familie", "hint": "FYURL-skil-da" },
        { "is": "móðir / mamma", "en": "mother / mom", "nl": "moeder / mama", "hint": "MOH-thir / MAH-ma" },
        { "is": "faðir / pabbi", "en": "father / dad", "nl": "vader / papa", "hint": "FAH-thir / PAH-bi" },
        { "is": "foreldrar", "en": "parents", "nl": "ouders", "hint": "FOR-eld-rar" },
        { "is": "sonur", "en": "son", "nl": "zoon", "hint": "SOH-nur" },
        { "is": "dóttir", "en": "daughter", "nl": "dochter", "hint": "DOHT-tir" },
        { "is": "barn / börn", "en": "child / children", "nl": "kind / kinderen", "hint": "barn / byurdn" },
        { "is": "bróðir", "en": "brother", "nl": "broer", "hint": "BROH-thir" },
        { "is": "systir", "en": "sister", "nl": "zus", "hint": "SIS-tir" },
        { "is": "amma", "en": "grandmother", "nl": "oma", "hint": "AH-ma" },
        { "is": "afi", "en": "grandfather", "nl": "opa", "hint": "AH-vi" },
        { "is": "frænka", "en": "aunt / female cousin", "nl": "tante / nicht", "hint": "FRAI-ka" },
        { "is": "frændi", "en": "uncle / male cousin", "nl": "oom / neef", "hint": "FRAI-di" },
        { "is": "eiginkona", "en": "wife", "nl": "echtgenote", "hint": "AY-gin-koh-na" },
        { "is": "eiginmaður", "en": "husband", "nl": "echtgenoot", "hint": "AY-gin-mah-thur" },
        { "is": "maki", "en": "partner / spouse", "nl": "partner", "hint": "MAH-ki" },
        { "is": "vinur / vinkona", "en": "friend (m/f)", "nl": "vriend / vriendin", "hint": "VI-nur / VIN-koh-na" }
      ]
    },
    {
      "id": "body_parts",
      "title": { "en": "Body parts", "nl": "Lichaamsdelen" },
      "items": [
        { "is": "höfuð", "en": "head", "nl": "hoofd", "hint": "HUR-vuth" },
        { "is": "hár", "en": "hair", "nl": "haar", "hint": "howr" },
        { "is": "andlit", "en": "face", "nl": "gezicht", "hint": "AHND-lit" },
        { "is": "auga / augu", "en": "eye / eyes", "nl": "oog / ogen", "hint": "OY-ga / OY-gu" },
        { "is": "nef", "en": "nose", "nl": "neus", "hint": "nef" },
        { "is": "munnur", "en": "mouth", "nl": "mond", "hint": "MUN-nur" },
        { "is": "eyra / eyru", "en": "ear / ears", "nl": "oor / oren", "hint": "AY-ra / AY-ru" },
        { "is": "háls", "en": "neck / throat", "nl": "hals / keel", "hint": "howls" },
        { "is": "öxl", "en": "shoulder", "nl": "schouder", "hint": "urksl" },
        { "is": "handleggur", "en": "arm", "nl": "arm", "hint": "HAND-leh-gur" },
        { "is": "hönd", "en": "hand", "nl": "hand", "hint": "hurnd" },
        { "is": "fingur", "en": "finger", "nl": "vinger", "hint": "FIN-gur" },
        { "is": "magi", "en": "stomach", "nl": "buik", "hint": "MAH-yi" },
        { "is": "bak", "en": "back", "nl": "rug", "hint": "bahk" },
        { "is": "fótur", "en": "leg / foot", "nl": "been / voet", "hint": "FOH-tur" },
        { "is": "tá", "en": "toe", "nl": "teen", "hint": "tow" },
        { "is": "hné", "en": "knee", "nl": "knie", "hint": "nyeh" },
        { "is": "hjarta", "en": "heart", "nl": "hart", "hint": "YAR-ta" },
        { "is": "húð", "en": "skin", "nl": "huid", "hint": "hooth" }
      ]
    },
    {
      "id": "clothing",
      "title": { "en": "Clothing", "nl": "Kleding" },
      "items": [
        { "is": "föt", "en": "clothes", "nl": "kleren", "hint": "furt" },
        { "is": "skyrta", "en": "shirt", "nl": "overhemd", "hint": "SKIR-ta" },
        { "is": "bolur", "en": "t-shirt", "nl": "t-shirt", "hint": "BOH-lur" },
        { "is": "buxur", "en": "pants", "nl": "broek", "hint": "BUK-sur" },
        { "is": "pils", "en": "skirt", "nl": "rok", "hint": "pils" },
        { "is": "kjóll", "en": "dress", "nl": "jurk", "hint": "kyohtl" },
        { "is": "jakki", "en": "jacket", "nl": "jas", "hint": "YAH-ki" },
        { "is": "peysa", "en": "sweater", "nl": "trui", "hint": "PAY-sa" },
        { "is": "úlpa", "en": "winter coat", "nl": "winterjas", "hint": "OOL-pa" },
        { "is": "regnjakki", "en": "raincoat", "nl": "regenjas", "hint": "REGN-yah-ki" },
        { "is": "skór", "en": "shoes", "nl": "schoenen", "hint": "skohr" },
        { "is": "gönguskór", "en": "hiking boots", "nl": "wandelschoenen", "hint": "GURN-gu-skohr" },
        { "is": "sokkar", "en": "socks", "nl": "sokken", "hint": "SOH-kar" },
        { "is": "húfa", "en": "beanie / hat", "nl": "muts", "hint": "HOO-va" },
        { "is": "vettlingar", "en": "gloves", "nl": "handschoenen", "hint": "VET-ling-ar" },
        { "is": "trefill", "en": "scarf", "nl": "sjaal", "hint": "TREH-vitl" },
        { "is": "sundföt", "en": "swimwear", "nl": "zwemkleding", "hint": "SUND-furt" }
      ]
    },
    {
      "id": "house_home",
      "title": { "en": "House & home", "nl": "Huis & wonen" },
      "items": [
        { "is": "hús", "en": "house", "nl": "huis", "hint": "hoos" },
        { "is": "íbúð", "en": "apartment", "nl": "appartement", "hint": "EE-booth" },
        { "is": "eldhús", "en": "kitchen", "nl": "keuken", "hint": "ELD-hoos" },
        { "is": "baðherbergi", "en": "bathroom", "nl": "badkamer", "hint": "BATH-her-ber-yi" },
        { "is": "svefnherbergi", "en": "bedroom", "nl": "slaapkamer", "hint": "SVEB-ner-ber-yi" },
        { "is": "stofa", "en": "living room", "nl": "woonkamer", "hint": "STOH-va" },
        { "is": "gluggi", "en": "window", "nl": "raam", "hint": "GLUH-gi" },
        { "is": "hurð", "en": "door", "nl": "deur", "hint": "hurth" },
        { "is": "borð", "en": "table", "nl": "tafel", "hint": "borth" },
        { "is": "stóll", "en": "chair", "nl": "stoel", "hint": "stohtl" },
        { "is": "rúm", "en": "bed", "nl": "bed", "hint": "room" },
        { "is": "sturta", "en": "shower", "nl": "douche", "hint": "STUR-ta" },
        { "is": "sápa", "en": "soap", "nl": "zeep", "hint": "SOW-pa" },
        { "is": "handklæði", "en": "towel", "nl": "handdoek", "hint": "HAND-klai-thi" }
      ]
    },
    {
      "id": "food_drink",
      "title": { "en": "Food & drink", "nl": "Eten & drinken" },
      "items": [
        { "is": "matur", "en": "food", "nl": "eten", "hint": "MAH-tur" },
        { "is": "drykkur", "en": "drink", "nl": "drankje", "hint": "DRIH-kur" },
        { "is": "morgunmatur", "en": "breakfast", "nl": "ontbijt", "hint": "MOR-gun-mah-tur" },
        { "is": "hádegismatur", "en": "lunch", "nl": "lunch", "hint": "HOW-deh-gis-mah-tur" },
        { "is": "kvöldmatur", "en": "dinner", "nl": "avondeten", "hint": "KVURLD-mah-tur" },
        { "is": "brauð", "en": "bread", "nl": "brood", "hint": "broyth" },
        { "is": "ostur", "en": "cheese", "nl": "kaas", "hint": "OHS-tur" },
        { "is": "smjör", "en": "butter", "nl": "boter", "hint": "smyur" },
        { "is": "mjólk", "en": "milk", "nl": "melk", "hint": "myohlk" },
        { "is": "skyr", "en": "skyr (Icelandic dairy product)", "nl": "skyr (IJslands zuivelproduct)", "hint": "skir" },
        { "is": "egg", "en": "egg", "nl": "ei", "hint": "eg" },
        { "is": "fiskur", "en": "fish", "nl": "vis", "hint": "FIS-kur" },
        { "is": "kjöt", "en": "meat", "nl": "vlees", "hint": "kyurt" },
        { "is": "lambakjöt", "en": "lamb", "nl": "lamsvlees", "hint": "LAHM-ba-kyurt" },
        { "is": "kjúklingur", "en": "chicken", "nl": "kip", "hint": "KYOOK-ling-ur" },
        { "is": "pylsa", "en": "hot dog (famous Icelandic street food)", "nl": "hotdog (bekend IJslands straatvoedsel)", "hint": "PIL-sa" },
        { "is": "súpa", "en": "soup", "nl": "soep", "hint": "SOO-pa" },
        { "is": "salat", "en": "salad", "nl": "salade", "hint": "SAH-lat" },
        { "is": "ávöxtur", "en": "fruit", "nl": "fruit", "hint": "OW-vurx-tur" },
        { "is": "grænmeti", "en": "vegetables", "nl": "groenten", "hint": "GRAIN-meh-ti" },
        { "is": "epli", "en": "apple", "nl": "appel", "hint": "EHP-li" },
        { "is": "banani", "en": "banana", "nl": "banaan", "hint": "bah-NAH-ni" },
        { "is": "kartafla", "en": "potato", "nl": "aardappel", "hint": "KAR-tah-fla" },
        { "is": "sykur", "en": "sugar", "nl": "suiker", "hint": "SI-kur" },
        { "is": "salt", "en": "salt", "nl": "zout", "hint": "sahlt" },
        { "is": "pipar", "en": "pepper", "nl": "peper", "hint": "PI-par" },
        { "is": "te", "en": "tea", "nl": "thee", "hint": "teh" },
        { "is": "safi", "en": "juice", "nl": "sap", "hint": "SAH-vi" },
        { "is": "vín", "en": "wine", "nl": "wijn", "hint": "veen" }
      ]
    },
    {
      "id": "animals",
      "title": { "en": "Animals", "nl": "Dieren" },
      "items": [
        { "is": "dýr", "en": "animal", "nl": "dier", "hint": "deer" },
        { "is": "hundur", "en": "dog", "nl": "hond", "hint": "HUN-dur" },
        { "is": "köttur", "en": "cat", "nl": "kat", "hint": "KUR-tur" },
        { "is": "hestur", "en": "horse (Icelandic horse)", "nl": "paard (IJslands paard)", "hint": "HES-tur" },
        { "is": "kind / sauðfé", "en": "sheep", "nl": "schaap", "hint": "kind / SOYTH-fyeh" },
        { "is": "fugl", "en": "bird", "nl": "vogel", "hint": "FIH-kl" },
        { "is": "lundi", "en": "puffin", "nl": "papegaaiduiker", "hint": "LUN-di" },
        { "is": "hvalur", "en": "whale", "nl": "walvis", "hint": "KVAH-lur" },
        { "is": "selur", "en": "seal", "nl": "zeehond", "hint": "SEH-lur" },
        { "is": "refur", "en": "(arctic) fox", "nl": "(poolvos)", "hint": "REH-vur" },
        { "is": "mús", "en": "mouse", "nl": "muis", "hint": "moos" },
        { "is": "kanína", "en": "rabbit", "nl": "konijn", "hint": "kah-NEE-na" }
      ]
    },
    {
      "id": "nature_iceland",
      "title": { "en": "Nature & Icelandic landscape", "nl": "Natuur & IJslands landschap" },
      "items": [
        { "is": "norðurljós", "en": "northern lights", "nl": "noorderlicht", "hint": "NOR-thur-lyohs" },
        { "is": "jökull", "en": "glacier", "nl": "gletsjer", "hint": "YUR-kutl" },
        { "is": "eldfjall", "en": "volcano", "nl": "vulkaan", "hint": "ELD-fyatl" },
        { "is": "hver", "en": "hot spring", "nl": "hete bron", "hint": "kver" },
        { "is": "foss", "en": "waterfall", "nl": "waterval", "hint": "fohs" },
        { "is": "fjall", "en": "mountain", "nl": "berg", "hint": "fyatl" },
        { "is": "hraun", "en": "lava field", "nl": "lavaveld", "hint": "hroyn" },
        { "is": "strönd", "en": "beach", "nl": "strand", "hint": "strurnd" },
        { "is": "haf / sjór", "en": "sea / ocean", "nl": "zee / oceaan", "hint": "hahv / syohr" },
        { "is": "á", "en": "river", "nl": "rivier", "hint": "ow" },
        { "is": "vatn", "en": "lake (also 'water')", "nl": "meer (ook 'water')", "hint": "vahtn" },
        { "is": "hellir", "en": "cave", "nl": "grot", "hint": "HEH-tlir" },
        { "is": "eyja", "en": "island", "nl": "eiland", "hint": "AY-ya" },
        { "is": "sveitin", "en": "the countryside", "nl": "het platteland", "hint": "SVAY-tin" }
      ]
    },
    {
      "id": "weather_seasons",
      "title": { "en": "Weather & seasons", "nl": "Weer & seizoenen" },
      "items": [
        { "is": "veður", "en": "weather", "nl": "weer", "hint": "VEH-thur" },
        { "is": "Það er kalt", "en": "It's cold", "nl": "Het is koud", "hint": "thath er kahlt" },
        { "is": "Það er hlýtt", "en": "It's warm", "nl": "Het is warm", "hint": "thath er hleet" },
        { "is": "Það er rok", "en": "It's windy", "nl": "Het is winderig", "hint": "thath er rohk" },
        { "is": "Það rignir", "en": "It's raining", "nl": "Het regent", "hint": "thath RIG-nir" },
        { "is": "Það snjóar", "en": "It's snowing", "nl": "Het sneeuwt", "hint": "thath SNYOH-ar" },
        { "is": "Sólin skín", "en": "The sun is shining", "nl": "De zon schijnt", "hint": "SOH-lin skeen" },
        { "is": "skýjað", "en": "cloudy", "nl": "bewolkt", "hint": "SKEE-yath" },
        { "is": "þoka", "en": "fog", "nl": "mist", "hint": "THOH-ka" },
        { "is": "stormur", "en": "storm", "nl": "storm", "hint": "STOR-mur" },
        { "is": "sumar", "en": "summer", "nl": "zomer", "hint": "SU-mar" },
        { "is": "vetur", "en": "winter", "nl": "winter", "hint": "VEH-tur" },
        { "is": "vor", "en": "spring", "nl": "lente", "hint": "vor" },
        { "is": "haust", "en": "autumn", "nl": "herfst", "hint": "hoyst" }
      ]
    },
    {
      "id": "months",
      "title": { "en": "Months", "nl": "Maanden" },
      "items": [
        { "is": "janúar", "en": "January", "nl": "januari", "hint": "YAH-noo-ar" },
        { "is": "febrúar", "en": "February", "nl": "februari", "hint": "FEB-roo-ar" },
        { "is": "mars", "en": "March", "nl": "maart", "hint": "mars" },
        { "is": "apríl", "en": "April", "nl": "april", "hint": "AH-preel" },
        { "is": "maí", "en": "May", "nl": "mei", "hint": "MAH-ee" },
        { "is": "júní", "en": "June", "nl": "juni", "hint": "YOO-nee" },
        { "is": "júlí", "en": "July", "nl": "juli", "hint": "YOO-lee" },
        { "is": "ágúst", "en": "August", "nl": "augustus", "hint": "OW-goost" },
        { "is": "september", "en": "September", "nl": "september", "hint": "sep-TEM-ber" },
        { "is": "október", "en": "October", "nl": "oktober", "hint": "ohk-TOH-ber" },
        { "is": "nóvember", "en": "November", "nl": "november", "hint": "noh-VEM-ber" },
        { "is": "desember", "en": "December", "nl": "december", "hint": "deh-SEM-ber" }
      ]
    },
    {
      "id": "days_time",
      "title": { "en": "Days & time", "nl": "Dagen & tijd" },
      "items": [
        { "is": "mánudagur", "en": "Monday", "nl": "maandag", "hint": "MOW-nu-dah-gur" },
        { "is": "þriðjudagur", "en": "Tuesday", "nl": "dinsdag", "hint": "THRITH-yu-dah-gur" },
        { "is": "miðvikudagur", "en": "Wednesday", "nl": "woensdag", "hint": "MITH-vi-ku-dah-gur" },
        { "is": "fimmtudagur", "en": "Thursday", "nl": "donderdag", "hint": "FIM-tu-dah-gur" },
        { "is": "föstudagur", "en": "Friday", "nl": "vrijdag", "hint": "FURS-tu-dah-gur" },
        { "is": "laugardagur", "en": "Saturday", "nl": "zaterdag", "hint": "LOY-gar-dah-gur" },
        { "is": "sunnudagur", "en": "Sunday", "nl": "zondag", "hint": "SUH-nu-dah-gur" },
        { "is": "í dag", "en": "today", "nl": "vandaag", "hint": "ee dahg" },
        { "is": "á morgun", "en": "tomorrow", "nl": "morgen", "hint": "ow MOR-gun" },
        { "is": "í gær", "en": "yesterday", "nl": "gisteren", "hint": "ee gair" },
        { "is": "í kvöld", "en": "tonight", "nl": "vanavond", "hint": "ee kvurld" },
        { "is": "í vikunni", "en": "this week", "nl": "deze week", "hint": "ee VI-ku-ni" },
        { "is": "Hvað er klukkan?", "en": "What time is it?", "nl": "Hoe laat is het?", "hint": "kvath er KLUH-kan" },
        { "is": "klukkutími", "en": "hour", "nl": "uur", "hint": "KLUH-ku-tee-mi" },
        { "is": "mínúta", "en": "minute", "nl": "minuut", "hint": "mee-NOO-ta" },
        { "is": "vika", "en": "week", "nl": "week", "hint": "VI-ka" }
      ]
    },
    {
      "id": "common_verbs",
      "title": { "en": "Common verbs", "nl": "Veelvoorkomende werkwoorden" },
      "items": [
        { "is": "að vera", "en": "to be", "nl": "zijn", "hint": "ath VEH-ra" },
        { "is": "að hafa", "en": "to have", "nl": "hebben", "hint": "ath HAH-va" },
        { "is": "að fara", "en": "to go", "nl": "gaan", "hint": "ath FAH-ra" },
        { "is": "að koma", "en": "to come", "nl": "komen", "hint": "ath KOH-ma" },
        { "is": "að borða", "en": "to eat", "nl": "eten", "hint": "ath BOR-tha" },
        { "is": "að drekka", "en": "to drink", "nl": "drinken", "hint": "ath DREH-ka" },
        { "is": "að sofa", "en": "to sleep", "nl": "slapen", "hint": "ath SOH-va" },
        { "is": "að tala", "en": "to speak", "nl": "spreken", "hint": "ath TAH-la" },
        { "is": "að skilja", "en": "to understand", "nl": "begrijpen", "hint": "ath SKIL-ya" },
        { "is": "að sjá", "en": "to see", "nl": "zien", "hint": "ath syow" },
        { "is": "að heyra", "en": "to hear", "nl": "horen", "hint": "ath HAY-ra" },
        { "is": "að kaupa", "en": "to buy", "nl": "kopen", "hint": "ath KOY-pa" },
        { "is": "að borga", "en": "to pay", "nl": "betalen", "hint": "ath BOR-ga" },
        { "is": "að ferðast", "en": "to travel", "nl": "reizen", "hint": "ath FER-thast" },
        { "is": "að keyra", "en": "to drive", "nl": "rijden", "hint": "ath KAY-ra" },
        { "is": "að ganga", "en": "to walk", "nl": "lopen", "hint": "ath GAHN-ga" },
        { "is": "að vilja", "en": "to want", "nl": "willen", "hint": "ath VIL-ya" },
        { "is": "að þurfa", "en": "to need", "nl": "nodig hebben", "hint": "ath THUR-va" },
        { "is": "að geta", "en": "to be able to / can", "nl": "kunnen", "hint": "ath GEH-ta" },
        { "is": "að vita", "en": "to know", "nl": "weten", "hint": "ath VI-ta" },
        { "is": "að finna", "en": "to find", "nl": "vinden", "hint": "ath FIH-na" },
        { "is": "að byrja", "en": "to start", "nl": "beginnen", "hint": "ath BIR-ya" }
      ]
    },
    {
      "id": "common_adjectives",
      "title": { "en": "Common adjectives", "nl": "Veelvoorkomende bijvoeglijke naamwoorden" },
      "items": [
        { "is": "stór", "en": "big", "nl": "groot", "hint": "stohr" },
        { "is": "lítill", "en": "small", "nl": "klein", "hint": "LEE-titl" },
        { "is": "góður", "en": "good", "nl": "goed", "hint": "GOH-thur" },
        { "is": "slæmur", "en": "bad", "nl": "slecht", "hint": "SLAI-mur" },
        { "is": "fallegur", "en": "beautiful", "nl": "mooi", "hint": "FAH-leh-gur" },
        { "is": "ljótur", "en": "ugly", "nl": "lelijk", "hint": "LYOH-tur" },
        { "is": "heitur", "en": "hot", "nl": "heet", "hint": "HAY-tur" },
        { "is": "kaldur", "en": "cold", "nl": "koud", "hint": "KAHL-dur" },
        { "is": "nýr", "en": "new", "nl": "nieuw", "hint": "neer" },
        { "is": "gamall", "en": "old", "nl": "oud", "hint": "GAH-matl" },
        { "is": "dýr", "en": "expensive", "nl": "duur", "hint": "deer" },
        { "is": "ódýr", "en": "cheap", "nl": "goedkoop", "hint": "OH-deer" },
        { "is": "hraður", "en": "fast", "nl": "snel", "hint": "HRAH-thur" },
        { "is": "hægur", "en": "slow", "nl": "langzaam", "hint": "HAI-gur" },
        { "is": "auðveldur", "en": "easy", "nl": "makkelijk", "hint": "OYTH-vel-dur" },
        { "is": "erfiður", "en": "difficult", "nl": "moeilijk", "hint": "ER-vi-thur" },
        { "is": "langur", "en": "long", "nl": "lang", "hint": "LAHN-gur" },
        { "is": "stuttur", "en": "short", "nl": "kort", "hint": "STUH-tur" }
      ]
    },
    {
      "id": "feelings",
      "title": { "en": "Feelings", "nl": "Gevoelens" },
      "items": [
        { "is": "glaður", "en": "happy", "nl": "blij", "hint": "GLAH-thur", "example": { "is": "Ég er {glaður}.", "nl": "Ik ben blij.", "en": "I am happy.", "options": ["glaður", "leiður", "þreyttur"], "hint": "yeh er GLAH-thur" } },
        { "is": "leiður", "en": "sad", "nl": "verdrietig", "hint": "LAY-thur", "example": { "is": "Ég er {leiður}.", "nl": "Ik ben verdrietig.", "en": "I am sad.", "options": ["leiður", "glaður", "reiður"], "hint": "yeh er LAY-thur" } },
        { "is": "hræddur", "en": "scared", "nl": "bang", "hint": "HRAI-dur", "example": { "is": "Ég er {hræddur}.", "nl": "Ik ben bang.", "en": "I am scared.", "options": ["hræddur", "reiður", "glaður"], "hint": "yeh er HRAI-dur" } },
        { "is": "reiður", "en": "angry", "nl": "boos", "hint": "RAY-thur", "example": { "is": "Ég er {reiður}.", "nl": "Ik ben boos.", "en": "I am angry.", "options": ["reiður", "glaður", "leiður"], "hint": "yeh er RAY-thur" } },
        { "is": "spenntur", "en": "excited", "nl": "opgewonden", "hint": "SPEN-tur", "example": { "is": "Ég er {spenntur}.", "nl": "Ik ben opgewonden.", "en": "I am excited.", "options": ["spenntur", "þreyttur", "glaður"], "hint": "yeh er SPEN-tur" } },
        { "is": "þreyttur", "en": "tired", "nl": "moe", "hint": "THRAY-tur", "example": { "is": "Ég er {þreyttur}.", "nl": "Ik ben moe.", "en": "I am tired.", "options": ["þreyttur", "svangur", "glaður"], "hint": "yeh er THRAY-tur" } },
        { "is": "svangur", "en": "hungry", "nl": "hongerig", "hint": "SVAHN-gur", "example": { "is": "Ég er {svangur}.", "nl": "Ik ben hongerig.", "en": "I am hungry.", "options": ["svangur", "þyrstur", "þreyttur"], "hint": "yeh er SVAHN-gur" } },
        { "is": "þyrstur", "en": "thirsty", "nl": "dorstig", "hint": "THIR-stur", "example": { "is": "Ég er {þyrstur}.", "nl": "Ik ben dorstig.", "en": "I am thirsty.", "options": ["þyrstur", "svangur", "þreyttur"], "hint": "yeh er THIR-stur" } },
        { "is": "stressaður", "en": "stressed", "nl": "gestrest", "hint": "STRESS-ath-ur", "example": { "is": "Ég er {stressaður}.", "nl": "Ik ben gestrest.", "en": "I am stressed.", "options": ["stressaður", "afslappaður", "þreyttur"], "hint": "yeh er STRESS-ath-ur" } },
        { "is": "afslappaður", "en": "relaxed", "nl": "ontspannen", "hint": "AV-slah-path-ur", "example": { "is": "Ég er {afslappaður}.", "nl": "Ik ben ontspannen.", "en": "I am relaxed.", "options": ["afslappaður", "stressaður", "glaður"], "hint": "yeh er AV-slah-path-ur" } }
      ]
    },
    {
      "id": "prepositions",
      "title": { "en": "Prepositions & connectors", "nl": "Voorzetsels & voegwoorden" },
      "items": [
        { "is": "og", "en": "and", "nl": "en", "hint": "ohg" },
        { "is": "eða", "en": "or", "nl": "of", "hint": "EH-tha" },
        { "is": "af", "en": "of / from", "nl": "van", "hint": "ahv" },
        { "is": "til", "en": "to", "nl": "naar", "hint": "til" },
        { "is": "frá", "en": "from", "nl": "vanaf / vanuit", "hint": "frow" },
        { "is": "í", "en": "in", "nl": "in", "hint": "ee" },
        { "is": "á", "en": "on", "nl": "op", "hint": "ow" },
        { "is": "með", "en": "with", "nl": "met", "hint": "meth" },
        { "is": "fyrir", "en": "for / before", "nl": "voor", "hint": "FI-rir" },
        { "is": "án", "en": "without", "nl": "zonder", "hint": "own" },
        { "is": "eftir", "en": "after", "nl": "na", "hint": "EF-tir" },
        { "is": "yfir", "en": "over", "nl": "over", "hint": "I-vir" },
        { "is": "undir", "en": "under", "nl": "onder", "hint": "UN-dir" },
        { "is": "hjá", "en": "at / by (someone's place)", "nl": "bij", "hint": "yow" }
      ]
    },
    {
      "id": "restaurant",
      "title": { "en": "Restaurant & food ordering", "nl": "Restaurant & bestellen" },
      "items": [
        { "is": "Ég vil gjarnan panta", "en": "I would like to order", "nl": "Ik wil graag bestellen", "hint": "yeh vil GYAR-nan PAHN-ta" },
        { "is": "Get ég fengið matseðilinn?", "en": "Can I get the menu?", "nl": "Mag ik het menu?", "hint": "get yeh FEN-gith MAHT-seh-thi-lin" },
        { "is": "Hvað mælir þú með?", "en": "What do you recommend?", "nl": "Wat raad je aan?", "hint": "kvath MAI-lir thoo meth" },
        { "is": "Borð fyrir tvo, takk", "en": "A table for two, please", "nl": "Een tafel voor twee, alstublieft", "hint": "borth FI-rir tvoh, tahk" },
        { "is": "Vatn, takk", "en": "Water, please", "nl": "Water, alsjeblieft", "hint": "vahtn, tahk" },
        { "is": "Kaffi", "en": "Coffee", "nl": "Koffie", "hint": "KAH-fi" },
        { "is": "Bjór", "en": "Beer", "nl": "Bier", "hint": "byohr" },
        { "is": "Ég er með ofnæmi fyrir...", "en": "I'm allergic to...", "nl": "Ik ben allergisch voor...", "hint": "yeh er meth OHV-nai-mi FI-rir" },
        { "is": "Ég er grænmetisæta", "en": "I'm vegetarian", "nl": "Ik ben vegetariër", "hint": "yeh er GRAIN-meh-tis-ai-ta" },
        { "is": "Er þetta sterkt?", "en": "Is this spicy?", "nl": "Is dit pittig?", "hint": "er THEH-ta sterkt" },
        { "is": "Þetta var mjög gott", "en": "That was very good", "nl": "Dat was heel lekker", "hint": "THEH-ta var myurgh goht" },
        { "is": "Ég er saddur/södd", "en": "I'm full", "nl": "Ik zit vol", "hint": "yeh er SAH-dur / surdh" },
        { "is": "Reikninginn, takk", "en": "The bill, please", "nl": "De rekening, alsjeblieft", "hint": "RAYK-ning-in, tahk" },
        { "is": "Get ég borgað með korti?", "en": "Can I pay by card?", "nl": "Kan ik met kaart betalen?", "hint": "get yeh BOR-gath meth KOR-ti" },
        { "is": "Getum við skipt reikningnum?", "en": "Can we split the bill?", "nl": "Kunnen we de rekening splitsen?", "hint": "GEH-tum vith skift RAYK-ning-num" },
        { "is": "Skál!", "en": "Cheers!", "nl": "Proost!", "hint": "skowl" },
        { "is": "Verði þér að góðu", "en": "Enjoy your meal", "nl": "Eet smakelijk", "hint": "VER-thi thyer ath GOH-thu" }
      ]
    },
    {
      "id": "directions_transport",
      "title": { "en": "Directions & transport", "nl": "Wegwijs & vervoer" },
      "items": [
        { "is": "Hvar er klósettið?", "en": "Where is the bathroom?", "nl": "Waar is het toilet?", "hint": "kvar er KLOH-seh-tith" },
        { "is": "Hvar er...?", "en": "Where is...?", "nl": "Waar is...?", "hint": "kvar er..." },
        { "is": "Hvernig kemst ég til...?", "en": "How do I get to...?", "nl": "Hoe kom ik bij...?", "hint": "KVER-nikh kemst yeh til..." },
        { "is": "Er þetta langt?", "en": "Is it far?", "nl": "Is het ver?", "hint": "er THEH-ta lahngt" },
        { "is": "Til vinstri", "en": "To the left", "nl": "Naar links", "hint": "til VIN-stri" },
        { "is": "Til hægri", "en": "To the right", "nl": "Naar rechts", "hint": "til HAI-gri" },
        { "is": "Beint áfram", "en": "Straight ahead", "nl": "Rechtdoor", "hint": "baynt OW-fram" },
        { "is": "Hvar get ég leigt bíl?", "en": "Where can I rent a car?", "nl": "Waar kan ik een auto huren?", "hint": "kvar get yeh laykt beel" },
        { "is": "Er bensínstöð nálægt?", "en": "Is there a gas station nearby?", "nl": "Is er een tankstation in de buurt?", "hint": "er ben-SEEN-sturth NOW-laikt" },
        { "is": "Hvenær fer næsta rúta?", "en": "When does the next bus leave?", "nl": "Wanneer vertrekt de volgende bus?", "hint": "KVEH-nair fer NICE-ta ROO-ta" },
        { "is": "Ég er týnd/ur", "en": "I'm lost", "nl": "Ik ben verdwaald", "hint": "yeh er teend/tir" },
        { "is": "flugvöllur", "en": "airport", "nl": "vliegveld", "hint": "FLUG-vur-tlur" },
        { "is": "flug", "en": "flight", "nl": "vlucht", "hint": "flug" },
        { "is": "farangur", "en": "luggage", "nl": "bagage", "hint": "FAH-rahn-gur" },
        { "is": "vegur", "en": "road", "nl": "weg", "hint": "VEH-gur" },
        { "is": "malarvegur", "en": "gravel road", "nl": "grindweg", "hint": "MAH-lar-veh-gur" },
        { "is": "einbreið brú", "en": "single-lane bridge", "nl": "eenrichtingsbrug", "hint": "AYN-brayth broo" },
        { "is": "hringvegurinn", "en": "the Ring Road (Route 1)", "nl": "de Ringweg (Route 1)", "hint": "HRING-veh-gu-rin" }
      ]
    },
    {
      "id": "accommodation",
      "title": { "en": "Accommodation", "nl": "Verblijf" },
      "items": [
        { "is": "Ég er með bókun", "en": "I have a reservation", "nl": "Ik heb een reservering", "hint": "yeh er meth BOH-kun" },
        { "is": "Er herbergi laust?", "en": "Is there a room available?", "nl": "Is er een kamer beschikbaar?", "hint": "er HER-ber-yi loyst" },
        { "is": "Hvað kostar nóttin?", "en": "How much is it per night?", "nl": "Wat kost het per nacht?", "hint": "kvath KOHS-tar NOH-tin" },
        { "is": "Hvenær er innritun?", "en": "When is check-in?", "nl": "Wanneer is de check-in?", "hint": "KVEH-nair er IN-ri-tun" },
        { "is": "Hvenær er útritun?", "en": "When is check-out?", "nl": "Wanneer is de check-out?", "hint": "KVEH-nair er OOT-ri-tun" },
        { "is": "Er morgunmatur innifalinn?", "en": "Is breakfast included?", "nl": "Is ontbijt inbegrepen?", "hint": "er MOR-gun-mah-tur IN-i-fah-lin" },
        { "is": "Er heitur pottur hér?", "en": "Is there a hot tub here?", "nl": "Is er hier een hot tub?", "hint": "er HAY-tur POH-tur hyer" },
        { "is": "Er wifi hér?", "en": "Is there wifi here?", "nl": "Is er hier wifi?", "hint": "er wifi hyer" },
        { "is": "Lykillinn minn virkar ekki", "en": "My key doesn't work", "nl": "Mijn sleutel werkt niet", "hint": "LI-ki-tlin min VIR-kar EH-ki" },
        { "is": "Get ég fengið aukakodda?", "en": "Can I get an extra pillow?", "nl": "Mag ik een extra kussen?", "hint": "get yeh FEN-gith OY-ka-koh-da" },
        { "is": "tjaldsvæði", "en": "campsite", "nl": "camping", "hint": "TYAHLD-svai-thi" }
      ]
    },
    {
      "id": "shopping",
      "title": { "en": "Shopping", "nl": "Winkelen" },
      "items": [
        { "is": "Hvað kostar þetta?", "en": "How much does this cost?", "nl": "Wat kost dit?", "hint": "kvath KOHS-tar THEH-ta" },
        { "is": "Það er of dýrt", "en": "That's too expensive", "nl": "Dat is te duur", "hint": "thath er ohv deert" },
        { "is": "Get ég fengið kvittun?", "en": "Can I get a receipt?", "nl": "Mag ik een bonnetje?", "hint": "get yeh FEN-gith KVI-tun" },
        { "is": "Ég er bara að skoða", "en": "I'm just looking", "nl": "Ik kijk alleen even", "hint": "yeh er BAH-ra ath SKOH-tha" },
        { "is": "Eigið þið þetta í annarri stærð?", "en": "Do you have this in another size?", "nl": "Hebben jullie dit in een andere maat?", "hint": "AY-gith thith THEH-ta ee AH-nar-ri stairth" },
        { "is": "Hvar er næsti hraðbanki?", "en": "Where is the nearest ATM?", "nl": "Waar is de dichtstbijzijnde geldautomaat?", "hint": "kvar er NICE-ti HRATH-bahn-ki" },
        { "is": "opnunartími", "en": "opening hours", "nl": "openingstijden", "hint": "OHP-nun-ar-tee-mi" },
        { "is": "lokað", "en": "closed", "nl": "gesloten", "hint": "LOH-kath" },
        { "is": "opið", "en": "open", "nl": "open", "hint": "OH-pith" },
        { "is": "minjagripur", "en": "souvenir", "nl": "souvenir", "hint": "MIN-ya-gri-pur" },
        { "is": "afsláttur", "en": "discount", "nl": "korting", "hint": "AV-slow-tur" }
      ]
    },
    {
      "id": "emergency_health",
      "title": { "en": "Emergency & health", "nl": "Noodgeval & gezondheid" },
      "items": [
        { "is": "Hjálp!", "en": "Help!", "nl": "Help!", "hint": "hyowlp" },
        { "is": "Hringdu á sjúkrabíl", "en": "Call an ambulance", "nl": "Bel een ambulance", "hint": "HRING-du ow SYOOK-ra-beel" },
        { "is": "Ég þarf lækni", "en": "I need a doctor", "nl": "Ik heb een dokter nodig", "hint": "yeh tharv LAIK-ni" },
        { "is": "Neyðarnúmerið er 112", "en": "The emergency number is 112", "nl": "Het alarmnummer is 112", "hint": "NAY-thar-noo-meh-rith er AYDN AYDN TVAY-r" },
        { "is": "Mér líður ekki vel", "en": "I don't feel well", "nl": "Ik voel me niet goed", "hint": "myer LEE-thur EH-ki vel" },
        { "is": "Ég er með verk hér", "en": "I have pain here", "nl": "Ik heb hier pijn", "hint": "yeh er meth verk hyer" },
        { "is": "Hvar er næsta apótek?", "en": "Where is the nearest pharmacy?", "nl": "Waar is de dichtstbijzijnde apotheek?", "hint": "kvar er NICE-ta AH-poh-tek" },
        { "is": "Hvar er sjúkrahúsið?", "en": "Where is the hospital?", "nl": "Waar is het ziekenhuis?", "hint": "kvar er SYOOK-ra-hoo-sith" },
        { "is": "Ég er með tryggingu", "en": "I have insurance", "nl": "Ik heb een verzekering", "hint": "yeh er meth TRIH-ging-u" },
        { "is": "lögregla", "en": "police", "nl": "politie", "hint": "LUR-greh-la" },
        { "is": "slys", "en": "accident", "nl": "ongeluk", "hint": "slis" },
        { "is": "Ég týndi vegabréfinu mínu", "en": "I lost my passport", "nl": "Ik ben mijn paspoort kwijt", "hint": "yeh TEEN-di VEH-ga-bryeh-fi-nu MEE-nu" }
      ]
    },
    {
      "id": "conversation",
      "title": { "en": "Small talk & conversation", "nl": "Small talk & gesprek" },
      "items": [
        { "is": "Hvað er að frétta?", "en": "What's new?", "nl": "Wat is er nieuw?", "hint": "kvath er ath FRYEH-ta" },
        { "is": "Ekkert mikið", "en": "Not much", "nl": "Niet veel", "hint": "EH-kert MI-kith" },
        { "is": "Hvaðan ert þú?", "en": "Where are you from?", "nl": "Waar kom je vandaan?", "hint": "KVAH-than ert thoo" },
        { "is": "Ég er frá Hollandi", "en": "I'm from the Netherlands", "nl": "Ik kom uit Nederland", "hint": "yeh er frow HOH-lahn-di" },
        { "is": "Þetta er flott", "en": "This is cool / nice", "nl": "Dit is gaaf / mooi", "hint": "THEH-ta er floht" },
        { "is": "Til hamingju", "en": "Congratulations", "nl": "Gefeliciteerd", "hint": "til HAH-ming-yu" },
        { "is": "Gangi þér vel", "en": "Good luck", "nl": "Veel succes", "hint": "GAHN-gi thyer vel" },
        { "is": "Njóttu dagsins", "en": "Enjoy your day", "nl": "Fijne dag", "hint": "NYOH-tu DAHG-sins" },
        { "is": "Vertu í sambandi", "en": "Stay in touch", "nl": "Blijf in contact", "hint": "VER-tu ee SAHM-bahn-di" },
        { "is": "Það var gaman að hitta þig", "en": "It was nice to meet you", "nl": "Leuk je ontmoet te hebben", "hint": "thath var GAH-man ath HIH-ta thig" }
      ]
    }
  ],
  "dialogues": [
    {
      "id": "checkin",
      "title": { "en": "Hotel check-in", "nl": "Inchecken bij het hotel" },
      "turns": [
        { "speaker": "staff", "is": "Góðan dag, get ég aðstoðað?", "en": "Good day, can I help you?", "nl": "Goedendag, kan ik u helpen?", "hint": "GO-than dahg, get yeh ATH-stoh-thath?" },
        { "speaker": "you", "is": "Góðan dag, ég er með bókun.", "en": "Good day, I have a reservation.", "nl": "Goedendag, ik heb een reservering.", "hint": "GO-than dahg, yeh er meth BOH-kun" },
        { "speaker": "staff", "is": "Má ég sjá vegabréfið þitt?", "en": "May I see your passport?", "nl": "Mag ik uw paspoort zien?", "hint": "mow yeh syow VEH-ga-bryeh-fith thit?" },
        { "speaker": "you", "is": "Já, hérna er það.", "en": "Yes, here it is.", "nl": "Ja, hier is het.", "hint": "yow, HYER-na er thath" },
        { "speaker": "staff", "is": "Þú ert í herbergi 12, á annarri hæð.", "en": "You're in room 12, on the second floor.", "nl": "U zit in kamer 12, op de tweede verdieping.", "hint": "thoo ert ee HER-ber-yi tolv, ow AH-nar-ri haith" },
        { "speaker": "staff", "is": "Útritun er fyrir klukkan 12.", "en": "Check-out is before 12 o'clock.", "nl": "Uitchecken is voor 12 uur.", "hint": "OOT-ri-tun er FI-rir KLUH-kan tolv" },
        { "speaker": "you", "is": "Er morgunmatur innifalinn?", "en": "Is breakfast included?", "nl": "Is het ontbijt inbegrepen?", "hint": "er MOR-gun-mah-tur IN-i-fah-lin?" },
        { "speaker": "staff", "is": "Já, morgunmatur er frá sjö til tíu.", "en": "Yes, breakfast is from 7 to 10.", "nl": "Ja, ontbijt is van 7 tot 10 uur.", "hint": "yow, MOR-gun-mah-tur er frow syur til TEE-u" },
        { "speaker": "you", "is": "Frábært, takk fyrir.", "en": "Great, thank you.", "nl": "Geweldig, dank u wel.", "hint": "FROW-bairt, tahk FI-rir" }
      ]
    },
    {
      "id": "ordering",
      "title": { "en": "Ordering at a restaurant", "nl": "Bestellen in een restaurant" },
      "turns": [
        { "speaker": "staff", "is": "Halló, get ég fengið að taka við pöntun?", "en": "Hello, can I take your order?", "nl": "Hallo, mag ik uw bestelling opnemen?", "hint": "hah-LOH, get yeh FEN-gith ath TAH-ka vith PURN-tun?" },
        { "speaker": "you", "is": "Já takk, ég vil gjarnan fá lambakjötið.", "en": "Yes please, I'd like the lamb.", "nl": "Ja graag, ik wil graag het lamsvlees.", "hint": "yow tahk, yeh vil GYAR-nan fow LAHM-ba-kyur-tith" },
        { "speaker": "staff", "is": "Og hvað viltu drekka?", "en": "And what would you like to drink?", "nl": "En wat wilt u drinken?", "hint": "ohg kvath VIL-tu DREH-ka?" },
        { "speaker": "you", "is": "Vatn er fínt, takk.", "en": "Water is fine, thanks.", "nl": "Water is prima, dank u.", "hint": "vahtn er feent, tahk" },
        { "speaker": "staff", "is": "Er allt gott?", "en": "Is everything good?", "nl": "Is alles naar wens?", "hint": "er ahtlt goht?" },
        { "speaker": "you", "is": "Já, þetta er mjög gott.", "en": "Yes, this is very good.", "nl": "Ja, dit is heel lekker.", "hint": "yow, THEH-ta er myurgh goht" },
        { "speaker": "you", "is": "Get ég fengið reikninginn?", "en": "Can I get the bill?", "nl": "Mag ik de rekening?", "hint": "get yeh FEN-gith RAYK-ning-in?" },
        { "speaker": "staff", "is": "Auðvitað, augnablik.", "en": "Of course, one moment.", "nl": "Natuurlijk, een ogenblik.", "hint": "OYTH-vi-tath, OYGN-ah-blik" }
      ]
    },
    {
      "id": "gas_station",
      "title": { "en": "At the gas station", "nl": "Bij het tankstation" },
      "turns": [
        { "speaker": "you", "is": "Góðan dag, ég þarf að fylla bílinn.", "en": "Good day, I need to fill up the car.", "nl": "Goedendag, ik moet de auto voltanken.", "hint": "GO-than dahg, yeh tharv ath FIH-la BEE-lin" },
        { "speaker": "staff", "is": "Sjálfsafgreiðsla, dæla númer þrjú.", "en": "Self-service, pump number three.", "nl": "Zelfbediening, pomp nummer drie.", "hint": "SYOWLFS-av-grayth-sla, DAI-la NOO-mer thryoo" },
        { "speaker": "you", "is": "Tekur þetta kort?", "en": "Does this take card?", "nl": "Kan ik hier met kaart betalen?", "hint": "TEH-kur THEH-ta kort?" },
        { "speaker": "staff", "is": "Já, bæði kort og reiðufé.", "en": "Yes, both card and cash.", "nl": "Ja, zowel kaart als contant.", "hint": "yow, BAI-thi kort ohg RAY-thu-fyeh" },
        { "speaker": "you", "is": "Er klósett hér líka?", "en": "Is there also a bathroom here?", "nl": "Is hier ook een toilet?", "hint": "er KLOH-seht hyer LEE-ka?" },
        { "speaker": "staff", "is": "Já, hinum megin við búðina.", "en": "Yes, on the other side of the shop.", "nl": "Ja, aan de andere kant van de winkel.", "hint": "yow, HI-num MAY-in vith BOO-thi-na" },
        { "speaker": "you", "is": "Takk fyrir hjálpina.", "en": "Thanks for the help.", "nl": "Bedankt voor de hulp.", "hint": "tahk FI-rir HYOWLP-i-na" }
      ]
    }
  ],
  "sentences": [
    { "is": "Bróðir {minn} er stór.", "nl": "Mijn broer is groot.", "en": "My brother is big.", "options": ["minn", "mín", "mitt"], "hint": "BROH-thir min er stohr" },
    { "is": "Hún er {systir} mín.", "nl": "Zij is mijn zus.", "en": "She is my sister.", "options": ["systir", "bróðir", "mamma"], "hint": "hoon er SIS-tir meen" },
    { "is": "Það er {kalt} í dag.", "nl": "Het is koud vandaag.", "en": "It is cold today.", "options": ["kalt", "heitt", "gott"], "hint": "thath er kahlt ee dahg" },
    { "is": "Ég er {þreyttur}.", "nl": "Ik ben moe.", "en": "I am tired.", "options": ["þreyttur", "svangur", "glaður"], "hint": "yeh er THRAY-tur" },
    { "is": "Má ég fá {kaffi}?", "nl": "Mag ik koffie?", "en": "May I have coffee?", "options": ["kaffi", "vatn", "bjór"], "hint": "mow yeh fow KAH-fi" },
    { "is": "Hvar er {klósettið}?", "nl": "Waar is het toilet?", "en": "Where is the toilet?", "options": ["klósettið", "hótelið", "rútan"], "hint": "kvar er KLOH-seh-tith" },
    { "is": "Þetta er {mjög} gott.", "nl": "Dit is heel lekker.", "en": "This is very good.", "options": ["mjög", "ekki", "bara"], "hint": "THEH-ta er myurgh goht" },
    { "is": "Ég tala {ekki} íslensku.", "nl": "Ik spreek geen IJslands.", "en": "I do not speak Icelandic.", "options": ["ekki", "já", "og"], "hint": "yeh TAH-la EH-ki EES-len-sku" },
    { "is": "Hvað {kostar} þetta?", "nl": "Wat kost dit?", "en": "How much is this?", "options": ["kostar", "heitir", "er"], "hint": "kvath KOHS-tar THEH-ta" },
    { "is": "Ég þarf {lækni}.", "nl": "Ik heb een dokter nodig.", "en": "I need a doctor.", "options": ["lækni", "kort", "lykil"], "hint": "yeh tharv LAIK-ni" },
    { "is": "Einn {bjór}, takk.", "nl": "Eén bier, alsjeblieft.", "en": "One beer, please.", "options": ["bjór", "kaffi", "vatn"], "hint": "aydn byohr, tahk" },
    { "is": "Ég ætla að {borða}.", "nl": "Ik ga eten.", "en": "I am going to eat.", "options": ["borða", "drekka", "sofa"], "hint": "yeh AI-tla ath BOR-tha" },
    { "is": "Klukkan er {tíu}.", "nl": "Het is tien uur.", "en": "It is ten o'clock.", "options": ["tíu", "fimm", "þrír"], "hint": "KLUH-kan er TEE-u" },
    { "is": "Ég kem {á morgun}.", "nl": "Ik kom morgen.", "en": "I am coming tomorrow.", "options": ["á morgun", "í dag", "í gær"], "hint": "yeh kem ow MOR-gun" }
  ]
};
