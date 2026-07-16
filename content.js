/* =====================================================================
   content.js  —  lesmateriaal voor de Læra íslensku app.

   De app leest window.ICELANDIC_DATA automatisch in (rijk formaat met
   categorieën, uitspraak-hints, voorbeeldzinnen en dialoogjes).
   ===================================================================== */
window.ICELANDIC_DATA = {
  "meta": {
    "language": "is",
    "translations": [
      "en",
      "nl"
    ],
    "note": "Icelandic numbers 1-4 and some adjectives change form by grammatical gender (masculine/feminine/neuter). Nouns are tagged with gender (m/f/n) where useful. The masculine form of numbers is used by default when counting aloud.",
    "version": "4.0-nl",
    "hint_legend": "De 'hint' is een vereenvoudigde uitspraakgids voor Nederlandstaligen (geen IPA). Lees de klanken zoals in het Nederlands. HOOFDLETTERS = klemtoon (IJslands legt de klemtoon vrijwel altijd op de eerste lettergreep). Afspraken: au = á (als in 'koud'); ai = æ (als in Engelse 'eye'); ui = au (als in 'huis'); ei = ei/ey (als in 'eiland'); ie = í/ý (als in 'niet'); oo = ó (als in 'boot'); oe = ú (als in 'boek'); eu = ö (als in 'deur'); u = korte u (als in 'hut'); j = j (als in 'ja'); kv = hv; th = þ/ð (de Engelse 'th' in thin/this — die klank bestaat niet in het Nederlands, tong tussen de tanden); tl/dl = de 'll'-klank in woorden als fjall en gull."
  },
  "categories": [
    {
      "id": "pronouns",
      "title": {
        "en": "Pronouns",
        "nl": "Voornaamwoorden"
      },
      "items": [
        {
          "is": "ég",
          "en": "I",
          "nl": "ik",
          "hint": "yeh",
          "example": {
            "is": "{Ég} heiti Anna.",
            "nl": "Ik heet Anna.",
            "en": "I am called Anna.",
            "options": [
              "Ég",
              "Þú",
              "Hann"
            ],
            "hint": "yeh HAY-ti AH-na"
          }
        },
        {
          "is": "þú",
          "en": "you (singular)",
          "nl": "jij",
          "hint": "thoo",
          "example": {
            "is": "Hvað heitir {þú}?",
            "nl": "Hoe heet jij?",
            "en": "What is your name?",
            "options": [
              "þú",
              "hann",
              "hún"
            ],
            "hint": "kvath HAY-tir thoo"
          }
        },
        {
          "is": "hann",
          "en": "he",
          "nl": "hij",
          "hint": "hahn",
          "example": {
            "is": "{Hann} er stór.",
            "nl": "Hij is groot.",
            "en": "He is big.",
            "options": [
              "Hann",
              "Hún",
              "Ég"
            ],
            "hint": "hahn er stohr"
          }
        },
        {
          "is": "hún",
          "en": "she",
          "nl": "zij",
          "hint": "hoon",
          "example": {
            "is": "{Hún} er lítil.",
            "nl": "Zij is klein.",
            "en": "She is small.",
            "options": [
              "Hún",
              "Hann",
              "Það"
            ],
            "hint": "hoon er LEE-til"
          }
        },
        {
          "is": "það",
          "en": "it",
          "nl": "het",
          "hint": "thath",
          "example": {
            "is": "{Það} er kalt í dag.",
            "nl": "Het is koud vandaag.",
            "en": "It is cold today.",
            "options": [
              "Það",
              "Hann",
              "Hún"
            ],
            "hint": "thath er kahlt ee dahg"
          }
        },
        {
          "is": "við",
          "en": "we",
          "nl": "wij",
          "hint": "vith",
          "example": {
            "is": "{Við} erum hér.",
            "nl": "Wij zijn hier.",
            "en": "We are here.",
            "options": [
              "Við",
              "Þið",
              "Þeir"
            ],
            "hint": "vith EH-rum hyer"
          }
        },
        {
          "is": "þið",
          "en": "you (plural)",
          "nl": "jullie",
          "hint": "thith",
          "example": {
            "is": "{Þið} eruð hér.",
            "nl": "Jullie zijn hier.",
            "en": "You (all) are here.",
            "options": [
              "Þið",
              "Þeir",
              "Þær"
            ],
            "hint": "thith EH-ru-uth hyer"
          }
        },
        {
          "is": "þeir",
          "en": "they (masculine)",
          "nl": "zij (m.)",
          "hint": "thay-r",
          "example": {
            "is": "{Þeir} eru hér.",
            "nl": "Zij (m.) zijn hier.",
            "en": "They are here.",
            "options": [
              "Þeir",
              "Þær",
              "Þau"
            ],
            "hint": "thay-r EH-ru hyer"
          }
        },
        {
          "is": "þær",
          "en": "they (feminine)",
          "nl": "zij (v.)",
          "hint": "thai-r",
          "example": {
            "is": "{Þær} eru hér.",
            "nl": "Zij (v.) zijn hier.",
            "en": "They are here.",
            "options": [
              "Þær",
              "Þeir",
              "Þau"
            ],
            "hint": "thai-r EH-ru hyer"
          }
        },
        {
          "is": "þau",
          "en": "they (neuter/mixed)",
          "nl": "zij (gemengd)",
          "hint": "thoy",
          "example": {
            "is": "{Þau} eru hér.",
            "nl": "Zij (gemengd) zijn hier.",
            "en": "They are here.",
            "options": [
              "Þau",
              "Þeir",
              "Þær"
            ],
            "hint": "thoy EH-ru hyer"
          }
        },
        {
          "is": "minn",
          "en": "my (with a masculine noun)",
          "nl": "mijn (bij mannelijk woord)",
          "hint": "min",
          "example": {
            "is": "Þetta er hundurinn {minn}.",
            "nl": "Dit is mijn hond.",
            "en": "This is my dog.",
            "options": [
              "minn",
              "mín",
              "mitt"
            ],
            "hint": "THEH-ta er HUN-du-rin min"
          }
        },
        {
          "is": "mín",
          "en": "my (with a feminine noun)",
          "nl": "mijn (bij vrouwelijk woord)",
          "hint": "meen",
          "example": {
            "is": "Þetta er systir {mín}.",
            "nl": "Dit is mijn zus.",
            "en": "This is my sister.",
            "options": [
              "mín",
              "minn",
              "mitt"
            ],
            "hint": "THEH-ta er SIS-tir meen"
          }
        },
        {
          "is": "mitt",
          "en": "my (with a neuter noun)",
          "nl": "mijn (bij onzijdig woord)",
          "hint": "mit",
          "example": {
            "is": "Þetta er húsið {mitt}.",
            "nl": "Dit is mijn huis.",
            "en": "This is my house.",
            "options": [
              "mitt",
              "minn",
              "mín"
            ],
            "hint": "THEH-ta er HOO-sith mit"
          }
        },
        {
          "is": "þinn",
          "en": "your (with a masculine noun)",
          "nl": "jouw (bij mannelijk woord)",
          "hint": "thin",
          "example": {
            "is": "Er þetta bíllinn {þinn}?",
            "nl": "Is dit jouw auto?",
            "en": "Is this your car?",
            "options": [
              "þinn",
              "þín",
              "þitt"
            ],
            "hint": "er THEH-ta BEE-tlin thin?"
          }
        },
        {
          "is": "þín",
          "en": "your (with a feminine noun)",
          "nl": "jouw (bij vrouwelijk woord)",
          "hint": "theen",
          "example": {
            "is": "Er þetta taskan {þín}?",
            "nl": "Is dit jouw tas?",
            "en": "Is this your bag?",
            "options": [
              "þín",
              "þinn",
              "þitt"
            ],
            "hint": "er THEH-ta TAHS-kan theen?"
          }
        },
        {
          "is": "þitt",
          "en": "your (with a neuter noun)",
          "nl": "jouw (bij onzijdig woord)",
          "hint": "thit",
          "example": {
            "is": "Er þetta rúmið {þitt}?",
            "nl": "Is dit jouw bed?",
            "en": "Is this your bed?",
            "options": [
              "þitt",
              "þinn",
              "þín"
            ],
            "hint": "er THEH-ta ROO-mith thit?"
          }
        },
        {
          "is": "hans",
          "en": "his",
          "nl": "zijn",
          "hint": "hahns",
          "example": {
            "is": "Þetta er bíllinn {hans}.",
            "nl": "Dit is zijn auto.",
            "en": "This is his car.",
            "options": [
              "hans",
              "hennar",
              "þeirra"
            ],
            "hint": "THEH-ta er BEE-tlin hahns"
          }
        },
        {
          "is": "hennar",
          "en": "her",
          "nl": "haar",
          "hint": "HEN-nar",
          "example": {
            "is": "Þetta er bíllinn {hennar}.",
            "nl": "Dit is haar auto.",
            "en": "This is her car.",
            "options": [
              "hennar",
              "hans",
              "þeirra"
            ],
            "hint": "THEH-ta er BEE-tlin HEN-nar"
          }
        },
        {
          "is": "okkar",
          "en": "our",
          "nl": "ons/onze",
          "hint": "OHK-kar",
          "example": {
            "is": "Þetta er hundurinn {okkar}.",
            "nl": "Dit is onze hond.",
            "en": "This is our dog.",
            "options": [
              "okkar",
              "ykkar",
              "þeirra"
            ],
            "hint": "THEH-ta er HUN-du-rin OHK-kar"
          }
        },
        {
          "is": "ykkar",
          "en": "your (plural)",
          "nl": "jullie (bezittelijk)",
          "hint": "IK-kar",
          "example": {
            "is": "Er þetta húsið {ykkar}?",
            "nl": "Is dit jullie huis?",
            "en": "Is this your (plural) house?",
            "options": [
              "ykkar",
              "okkar",
              "þeirra"
            ],
            "hint": "er THEH-ta HOO-sith IK-kar?"
          }
        }
      ]
    },
    {
      "id": "question_words",
      "title": {
        "en": "Question words",
        "nl": "Vraagwoorden"
      },
      "items": [
        {
          "is": "hvað",
          "en": "what",
          "nl": "wat",
          "hint": "kvath",
          "example": {
            "is": "{Hvað} er þetta?",
            "nl": "Wat is dit?",
            "en": "What is this?",
            "options": [
              "Hvað",
              "Hver",
              "Hvar"
            ],
            "hint": "kvath er THEH-ta?"
          }
        },
        {
          "is": "hver",
          "en": "who",
          "nl": "wie",
          "hint": "kver",
          "example": {
            "is": "{Hver} er þetta?",
            "nl": "Wie is dit?",
            "en": "Who is this?",
            "options": [
              "Hver",
              "Hvað",
              "Hvar"
            ],
            "hint": "kver er THEH-ta?"
          }
        },
        {
          "is": "hvar",
          "en": "where",
          "nl": "waar",
          "hint": "kvar",
          "example": {
            "is": "{Hvar} er hótelið?",
            "nl": "Waar is het hotel?",
            "en": "Where is the hotel?",
            "options": [
              "Hvar",
              "Hvenær",
              "Hvernig"
            ],
            "hint": "kvar er HOH-teh-lith?"
          }
        },
        {
          "is": "af hverju",
          "en": "why",
          "nl": "waarom",
          "hint": "av KVER-yu",
          "example": {
            "is": "{Af hverju} ertu hér?",
            "nl": "Waarom ben je hier?",
            "en": "Why are you here?",
            "options": [
              "Af hverju",
              "Hvenær",
              "Hvernig"
            ],
            "hint": "av KVER-yu ER-tu hyer?"
          }
        },
        {
          "is": "hvernig",
          "en": "how",
          "nl": "hoe",
          "hint": "KVER-nikh",
          "example": {
            "is": "{Hvernig} er veðrið?",
            "nl": "Hoe is het weer?",
            "en": "How is the weather?",
            "options": [
              "Hvernig",
              "Hvað",
              "Hvar"
            ],
            "hint": "KVER-nikh er VEH-thrith?"
          }
        },
        {
          "is": "hvor",
          "en": "which (of two)",
          "nl": "welke (van twee)",
          "hint": "kvor",
          "example": {
            "is": "{Hvor} er stærri?",
            "nl": "Welke (van twee) is groter?",
            "en": "Which (of two) is bigger?",
            "options": [
              "Hvor",
              "Hver",
              "Hvað"
            ],
            "hint": "kvor er STAI-ri?"
          }
        },
        {
          "is": "hvaða",
          "en": "which / what kind of",
          "nl": "welk(e)",
          "hint": "KVA-tha",
          "example": {
            "is": "{Hvaða} lit viltu?",
            "nl": "Welke kleur wil je?",
            "en": "What color do you want?",
            "options": [
              "Hvaða",
              "Hvað",
              "Hvor"
            ],
            "hint": "KVA-tha lit VIL-tu?"
          }
        },
        {
          "is": "hvenær",
          "en": "when",
          "nl": "wanneer",
          "hint": "KVEH-nair",
          "example": {
            "is": "{Hvenær} kemur þú?",
            "nl": "Wanneer kom je?",
            "en": "When are you coming?",
            "options": [
              "Hvenær",
              "Hvar",
              "Hvernig"
            ],
            "hint": "KVEH-nair KEH-mur thoo?"
          }
        },
        {
          "is": "hversu / hve",
          "en": "how (+adjective, e.g. how big)",
          "nl": "hoe (+bijvoeglijk naamwoord)",
          "hint": "KVER-su / kveh",
          "example": {
            "is": "{Hversu} langt er þangað?",
            "nl": "Hoe ver is het daarheen?",
            "en": "How far is it there?",
            "options": [
              "Hversu",
              "Hvað",
              "Hvenær"
            ],
            "hint": "KVER-su lahngt er THAHN-gath?"
          }
        },
        {
          "is": "hve mikið",
          "en": "how much",
          "nl": "hoeveel",
          "hint": "kveh MI-kith",
          "example": {
            "is": "{Hve mikið} kostar þetta?",
            "nl": "Hoeveel kost dit?",
            "en": "How much does this cost?",
            "options": [
              "Hve mikið",
              "Hve margir",
              "Hvenær"
            ],
            "hint": "kveh MI-kith KOHS-tar THEH-ta?"
          }
        },
        {
          "is": "hve margir",
          "en": "how many",
          "nl": "hoeveel (aantal)",
          "hint": "kveh MAR-yir",
          "example": {
            "is": "{Hve margir} eru í hópnum?",
            "nl": "Hoeveel mensen zijn er in de groep?",
            "en": "How many are in the group?",
            "options": [
              "Hve margir",
              "Hve mikið",
              "Hverjir"
            ],
            "hint": "kveh MAR-yir EH-ru ee HOHP-num?"
          }
        },
        {
          "is": "ef",
          "en": "if",
          "nl": "als",
          "hint": "ef",
          "example": {
            "is": "{Ef} þú vilt, komdu.",
            "nl": "Als je wilt, kom dan.",
            "en": "If you want, come.",
            "options": [
              "Ef",
              "En",
              "Af því að"
            ],
            "hint": "ef thoo vilt, KOHM-du"
          }
        },
        {
          "is": "en",
          "en": "but",
          "nl": "maar",
          "hint": "en",
          "example": {
            "is": "Þetta er gott {en} dýrt.",
            "nl": "Dit is goed maar duur.",
            "en": "This is good but expensive.",
            "options": [
              "en",
              "ef",
              "og"
            ],
            "hint": "THEH-ta er goht en deert"
          }
        },
        {
          "is": "af því að",
          "en": "because",
          "nl": "omdat",
          "hint": "av THEE-ah",
          "example": {
            "is": "Ég fór {af því að} hann kom.",
            "nl": "Ik ging omdat hij kwam.",
            "en": "I left because he came.",
            "options": [
              "af því að",
              "en",
              "ef"
            ],
            "hint": "yeh fohr av THEE-ah hahn kohm"
          }
        },
        {
          "is": "ekki",
          "en": "not",
          "nl": "niet",
          "hint": "EH-ki",
          "example": {
            "is": "Ég er {ekki} þreyttur.",
            "nl": "Ik ben niet moe.",
            "en": "I am not tired.",
            "options": [
              "ekki",
              "mjög",
              "bara"
            ],
            "hint": "yeh er EH-ki THRAY-tur"
          }
        }
      ]
    },
    {
      "id": "numbers",
      "title": {
        "en": "Numbers",
        "nl": "Getallen"
      },
      "items": [
        {
          "is": "núll",
          "en": "zero",
          "nl": "nul",
          "hint": "noodl",
          "example": {
            "is": "Talan er {núll}.",
            "nl": "Het getal is nul.",
            "en": "The number is zero.",
            "options": [
              "núll",
              "einn",
              "tveir"
            ],
            "hint": "TAH-lan er noodl"
          }
        },
        {
          "is": "einn",
          "en": "one",
          "nl": "een",
          "notes": "feminine: ein, neuter: eitt",
          "hint": "aydn",
          "example": {
            "is": "Talan er {ein}.",
            "nl": "Het getal is een.",
            "en": "The number is one.",
            "options": [
              "ein",
              "einn",
              "eitt"
            ],
            "hint": "TAH-lan er ayn"
          }
        },
        {
          "is": "tveir",
          "en": "two",
          "nl": "twee",
          "notes": "feminine: tvær, neuter: tvö",
          "hint": "tvay-r",
          "example": {
            "is": "Talan er {tvær}.",
            "nl": "Het getal is twee.",
            "en": "The number is two.",
            "options": [
              "tvær",
              "tveir",
              "tvö"
            ],
            "hint": "TAH-lan er tvair"
          }
        },
        {
          "is": "þrír",
          "en": "three",
          "nl": "drie",
          "notes": "feminine: þrjár, neuter: þrjú",
          "hint": "threer",
          "example": {
            "is": "Talan er {þrjár}.",
            "nl": "Het getal is drie.",
            "en": "The number is three.",
            "options": [
              "þrjár",
              "þrír",
              "þrjú"
            ],
            "hint": "TAH-lan er thryowr"
          }
        },
        {
          "is": "fjórir",
          "en": "four",
          "nl": "vier",
          "notes": "feminine: fjórar, neuter: fjögur",
          "hint": "FYOH-rir",
          "example": {
            "is": "Talan er {fjórar}.",
            "nl": "Het getal is vier.",
            "en": "The number is four.",
            "options": [
              "fjórar",
              "fjórir",
              "fjögur"
            ],
            "hint": "TAH-lan er FYOH-rar"
          }
        },
        {
          "is": "fimm",
          "en": "five",
          "nl": "vijf",
          "hint": "fim",
          "example": {
            "is": "Talan er {fimm}.",
            "nl": "Het getal is vijf.",
            "en": "The number is five.",
            "options": [
              "fimm",
              "sex",
              "fjórar"
            ],
            "hint": "TAH-lan er fim"
          }
        },
        {
          "is": "sex",
          "en": "six",
          "nl": "zes",
          "hint": "sex",
          "example": {
            "is": "Talan er {sex}.",
            "nl": "Het getal is zes.",
            "en": "The number is six.",
            "options": [
              "sex",
              "sjö",
              "fimm"
            ],
            "hint": "TAH-lan er sex"
          }
        },
        {
          "is": "sjö",
          "en": "seven",
          "nl": "zeven",
          "hint": "syur",
          "example": {
            "is": "Talan er {sjö}.",
            "nl": "Het getal is zeven.",
            "en": "The number is seven.",
            "options": [
              "sjö",
              "átta",
              "sex"
            ],
            "hint": "TAH-lan er syur"
          }
        },
        {
          "is": "átta",
          "en": "eight",
          "nl": "acht",
          "hint": "OW-ta",
          "example": {
            "is": "Talan er {átta}.",
            "nl": "Het getal is acht.",
            "en": "The number is eight.",
            "options": [
              "átta",
              "níu",
              "sjö"
            ],
            "hint": "TAH-lan er OW-ta"
          }
        },
        {
          "is": "níu",
          "en": "nine",
          "nl": "negen",
          "hint": "NEE-u",
          "example": {
            "is": "Talan er {níu}.",
            "nl": "Het getal is negen.",
            "en": "The number is nine.",
            "options": [
              "níu",
              "tíu",
              "átta"
            ],
            "hint": "TAH-lan er NEE-u"
          }
        },
        {
          "is": "tíu",
          "en": "ten",
          "nl": "tien",
          "hint": "TEE-u",
          "example": {
            "is": "Talan er {tíu}.",
            "nl": "Het getal is tien.",
            "en": "The number is ten.",
            "options": [
              "tíu",
              "ellefu",
              "níu"
            ],
            "hint": "TAH-lan er TEE-u"
          }
        },
        {
          "is": "ellefu",
          "en": "eleven",
          "nl": "elf",
          "hint": "ET-le-vu",
          "example": {
            "is": "Talan er {ellefu}.",
            "nl": "Het getal is elf.",
            "en": "The number is eleven.",
            "options": [
              "ellefu",
              "tólf",
              "tíu"
            ],
            "hint": "TAH-lan er ET-le-vu"
          }
        },
        {
          "is": "tólf",
          "en": "twelve",
          "nl": "twaalf",
          "hint": "tolv",
          "example": {
            "is": "Talan er {tólf}.",
            "nl": "Het getal is twaalf.",
            "en": "The number is twelve.",
            "options": [
              "tólf",
              "ellefu",
              "þrettán"
            ],
            "hint": "TAH-lan er tolv"
          }
        },
        {
          "is": "þrettán",
          "en": "thirteen",
          "nl": "dertien",
          "hint": "THREH-town",
          "example": {
            "is": "Talan er {þrettán}.",
            "nl": "Het getal is dertien.",
            "en": "The number is thirteen.",
            "options": [
              "þrettán",
              "fjórtán",
              "tólf"
            ],
            "hint": "TAH-lan er THREH-town"
          }
        },
        {
          "is": "fjórtán",
          "en": "fourteen",
          "nl": "veertien",
          "hint": "FYOHR-town",
          "example": {
            "is": "Talan er {fjórtán}.",
            "nl": "Het getal is veertien.",
            "en": "The number is fourteen.",
            "options": [
              "fjórtán",
              "fimmtán",
              "þrettán"
            ],
            "hint": "TAH-lan er FYOHR-town"
          }
        },
        {
          "is": "fimmtán",
          "en": "fifteen",
          "nl": "vijftien",
          "hint": "FIM-town",
          "example": {
            "is": "Talan er {fimmtán}.",
            "nl": "Het getal is vijftien.",
            "en": "The number is fifteen.",
            "options": [
              "fimmtán",
              "sextán",
              "fjórtán"
            ],
            "hint": "TAH-lan er FIM-town"
          }
        },
        {
          "is": "sextán",
          "en": "sixteen",
          "nl": "zestien",
          "hint": "SEX-town",
          "example": {
            "is": "Talan er {sextán}.",
            "nl": "Het getal is zestien.",
            "en": "The number is sixteen.",
            "options": [
              "sextán",
              "sautján",
              "fimmtán"
            ],
            "hint": "TAH-lan er SEX-town"
          }
        },
        {
          "is": "sautján",
          "en": "seventeen",
          "nl": "zeventien",
          "hint": "SUR-tyown",
          "example": {
            "is": "Talan er {sautján}.",
            "nl": "Het getal is zeventien.",
            "en": "The number is seventeen.",
            "options": [
              "sautján",
              "átján",
              "sextán"
            ],
            "hint": "TAH-lan er SUR-tyown"
          }
        },
        {
          "is": "átján",
          "en": "eighteen",
          "nl": "achttien",
          "hint": "OW-tyown",
          "example": {
            "is": "Talan er {átján}.",
            "nl": "Het getal is achttien.",
            "en": "The number is eighteen.",
            "options": [
              "átján",
              "nítján",
              "sautján"
            ],
            "hint": "TAH-lan er OW-tyown"
          }
        },
        {
          "is": "nítján",
          "en": "nineteen",
          "nl": "negentien",
          "hint": "NEE-tyown",
          "example": {
            "is": "Talan er {nítján}.",
            "nl": "Het getal is negentien.",
            "en": "The number is nineteen.",
            "options": [
              "nítján",
              "tuttugu",
              "átján"
            ],
            "hint": "TAH-lan er NEE-tyown"
          }
        },
        {
          "is": "tuttugu",
          "en": "twenty",
          "nl": "twintig",
          "hint": "TUH-tu-ghu",
          "example": {
            "is": "Talan er {tuttugu}.",
            "nl": "Het getal is twintig.",
            "en": "The number is twenty.",
            "options": [
              "tuttugu",
              "tíu",
              "hundrað"
            ],
            "hint": "TAH-lan er TUH-tu-ghu"
          }
        },
        {
          "is": "tuttugu og einn",
          "en": "twenty-one",
          "nl": "eenentwintig",
          "hint": "TUH-tu-ghu oh AYDN",
          "example": {
            "is": "Talan er {tuttugu og ein}.",
            "nl": "Het getal is eenentwintig.",
            "en": "The number is twenty-one.",
            "options": [
              "tuttugu og ein",
              "tuttugu",
              "þrjátíu"
            ],
            "hint": "TAH-lan er TUH-tu-ghu oh ayn"
          }
        },
        {
          "is": "þrjátíu",
          "en": "thirty",
          "nl": "dertig",
          "hint": "THRYOW-tee-u",
          "example": {
            "is": "Talan er {þrjátíu}.",
            "nl": "Het getal is dertig.",
            "en": "The number is thirty.",
            "options": [
              "þrjátíu",
              "tuttugu",
              "fjörutíu"
            ],
            "hint": "TAH-lan er THRYOW-tee-u"
          }
        },
        {
          "is": "fjörutíu",
          "en": "forty",
          "nl": "veertig",
          "hint": "FYUR-u-tee-u",
          "example": {
            "is": "Talan er {fjörutíu}.",
            "nl": "Het getal is veertig.",
            "en": "The number is forty.",
            "options": [
              "fjörutíu",
              "þrjátíu",
              "fimmtíu"
            ],
            "hint": "TAH-lan er FYUR-u-tee-u"
          }
        },
        {
          "is": "fimmtíu",
          "en": "fifty",
          "nl": "vijftig",
          "hint": "FIM-tee-u",
          "example": {
            "is": "Talan er {fimmtíu}.",
            "nl": "Het getal is vijftig.",
            "en": "The number is fifty.",
            "options": [
              "fimmtíu",
              "fjörutíu",
              "sextíu"
            ],
            "hint": "TAH-lan er FIM-tee-u"
          }
        },
        {
          "is": "sextíu",
          "en": "sixty",
          "nl": "zestig",
          "hint": "SEX-tee-u",
          "example": {
            "is": "Talan er {sextíu}.",
            "nl": "Het getal is zestig.",
            "en": "The number is sixty.",
            "options": [
              "sextíu",
              "fimmtíu",
              "sjötíu"
            ],
            "hint": "TAH-lan er SEX-tee-u"
          }
        },
        {
          "is": "sjötíu",
          "en": "seventy",
          "nl": "zeventig",
          "hint": "SYUR-tee-u",
          "example": {
            "is": "Talan er {sjötíu}.",
            "nl": "Het getal is zeventig.",
            "en": "The number is seventy.",
            "options": [
              "sjötíu",
              "sextíu",
              "áttatíu"
            ],
            "hint": "TAH-lan er SYUR-tee-u"
          }
        },
        {
          "is": "áttatíu",
          "en": "eighty",
          "nl": "tachtig",
          "hint": "OW-ta-tee-u",
          "example": {
            "is": "Talan er {áttatíu}.",
            "nl": "Het getal is tachtig.",
            "en": "The number is eighty.",
            "options": [
              "áttatíu",
              "sjötíu",
              "níutíu"
            ],
            "hint": "TAH-lan er OW-ta-tee-u"
          }
        },
        {
          "is": "níutíu",
          "en": "ninety",
          "nl": "negentig",
          "hint": "NEE-u-tee-u",
          "example": {
            "is": "Talan er {níutíu}.",
            "nl": "Het getal is negentig.",
            "en": "The number is ninety.",
            "options": [
              "níutíu",
              "áttatíu",
              "hundrað"
            ],
            "hint": "TAH-lan er NEE-u-tee-u"
          }
        },
        {
          "is": "hundrað",
          "en": "one hundred",
          "nl": "honderd",
          "hint": "HUN-drath",
          "example": {
            "is": "Talan er {hundrað}.",
            "nl": "Het getal is honderd.",
            "en": "The number is one hundred.",
            "options": [
              "hundrað",
              "þúsund",
              "níutíu"
            ],
            "hint": "TAH-lan er HUN-drath"
          }
        },
        {
          "is": "þúsund",
          "en": "one thousand",
          "nl": "duizend",
          "hint": "THOO-sund",
          "example": {
            "is": "Talan er {þúsund}.",
            "nl": "Het getal is duizend.",
            "en": "The number is one thousand.",
            "options": [
              "þúsund",
              "hundrað",
              "milljón"
            ],
            "hint": "TAH-lan er THOO-sund"
          }
        },
        {
          "is": "fyrsti",
          "en": "first",
          "nl": "eerste",
          "hint": "FIR-sti",
          "example": {
            "is": "Þetta er {fyrsta} skiptið.",
            "nl": "Dit is de eerste keer.",
            "en": "This is the first time.",
            "options": [
              "fyrsta",
              "annað",
              "þriðja"
            ],
            "hint": "THEH-ta er FIR-sta SKIF-tith"
          }
        },
        {
          "is": "annar",
          "en": "second",
          "nl": "tweede",
          "hint": "AH-nar",
          "example": {
            "is": "Þetta er {annað} skiptið.",
            "nl": "Dit is de tweede keer.",
            "en": "This is the second time.",
            "options": [
              "annað",
              "fyrsta",
              "þriðja"
            ],
            "hint": "THEH-ta er AH-nath SKIF-tith"
          }
        },
        {
          "is": "þriðji",
          "en": "third",
          "nl": "derde",
          "hint": "THRITH-yi",
          "example": {
            "is": "Þetta er {þriðja} skiptið.",
            "nl": "Dit is de derde keer.",
            "en": "This is the third time.",
            "options": [
              "þriðja",
              "annað",
              "fjórða"
            ],
            "hint": "THEH-ta er THRITH-ya SKIF-tith"
          }
        },
        {
          "is": "fjórði",
          "en": "fourth",
          "nl": "vierde",
          "hint": "FYOHR-thi",
          "example": {
            "is": "Þetta er {fjórða} skiptið.",
            "nl": "Dit is de vierde keer.",
            "en": "This is the fourth time.",
            "options": [
              "fjórða",
              "þriðja",
              "fimmta"
            ],
            "hint": "THEH-ta er FYOHR-tha SKIF-tith"
          }
        },
        {
          "is": "fimmti",
          "en": "fifth",
          "nl": "vijfde",
          "hint": "FIM-ti",
          "example": {
            "is": "Þetta er {fimmta} skiptið.",
            "nl": "Dit is de vijfde keer.",
            "en": "This is the fifth time.",
            "options": [
              "fimmta",
              "fjórða",
              "sjötta"
            ],
            "hint": "THEH-ta er FIM-ta SKIF-tith"
          }
        },
        {
          "is": "sjötti",
          "en": "sixth",
          "nl": "zesde",
          "hint": "SYUR-ti",
          "example": {
            "is": "Þetta er {sjötta} skiptið.",
            "nl": "Dit is de zesde keer.",
            "en": "This is the sixth time.",
            "options": [
              "sjötta",
              "fimmta",
              "sjöunda"
            ],
            "hint": "THEH-ta er SYUR-ta SKIF-tith"
          }
        },
        {
          "is": "sjöundi",
          "en": "seventh",
          "nl": "zevende",
          "hint": "SYUR-un-di",
          "example": {
            "is": "Þetta er {sjöunda} skiptið.",
            "nl": "Dit is de zevende keer.",
            "en": "This is the seventh time.",
            "options": [
              "sjöunda",
              "sjötta",
              "áttunda"
            ],
            "hint": "THEH-ta er SYUR-un-da SKIF-tith"
          }
        },
        {
          "is": "áttundi",
          "en": "eighth",
          "nl": "achtste",
          "hint": "OW-tun-di",
          "example": {
            "is": "Þetta er {áttunda} skiptið.",
            "nl": "Dit is de achtste keer.",
            "en": "This is the eighth time.",
            "options": [
              "áttunda",
              "sjöunda",
              "níunda"
            ],
            "hint": "THEH-ta er OW-tun-da SKIF-tith"
          }
        },
        {
          "is": "níundi",
          "en": "ninth",
          "nl": "negende",
          "hint": "NEE-un-di",
          "example": {
            "is": "Þetta er {níunda} skiptið.",
            "nl": "Dit is de negende keer.",
            "en": "This is the ninth time.",
            "options": [
              "níunda",
              "áttunda",
              "tíunda"
            ],
            "hint": "THEH-ta er NEE-un-da SKIF-tith"
          }
        },
        {
          "is": "tíundi",
          "en": "tenth",
          "nl": "tiende",
          "hint": "TEE-un-di",
          "example": {
            "is": "Þetta er {tíunda} skiptið.",
            "nl": "Dit is de tiende keer.",
            "en": "This is the tenth time.",
            "options": [
              "tíunda",
              "níunda",
              "fyrsta"
            ],
            "hint": "THEH-ta er TEE-un-da SKIF-tith"
          }
        }
      ]
    },
    {
      "id": "greetings",
      "title": {
        "en": "Greetings & basics",
        "nl": "Begroetingen & basis"
      },
      "items": [
        {
          "is": "Já",
          "en": "Yes",
          "nl": "Ja",
          "hint": "yow",
          "example": {
            "is": "Ég segi \"{Já}\".",
            "nl": "Ik zeg \"Ja\".",
            "en": "I say \"Yes\".",
            "options": [
              "Já",
              "Nei",
              "Takk"
            ],
            "hint": "yeh SEH-yi \"yow\""
          }
        },
        {
          "is": "Nei",
          "en": "No",
          "nl": "Nee",
          "hint": "nay",
          "example": {
            "is": "Ég segi \"{Nei}\".",
            "nl": "Ik zeg \"Nee\".",
            "en": "I say \"No\".",
            "options": [
              "Nei",
              "Já",
              "Ekki"
            ],
            "hint": "yeh SEH-yi \"nay\""
          }
        },
        {
          "is": "Halló / Hæ",
          "en": "Hello / Hi",
          "nl": "Hallo / Hoi",
          "hint": "hah-LOH / hi",
          "example": {
            "is": "Hann segir \"{Halló}\".",
            "nl": "Hij zegt \"Hallo\".",
            "en": "He says \"Hello\".",
            "options": [
              "Halló",
              "Bless",
              "Takk"
            ],
            "hint": "hahn SEH-gir \"hah-LOH\""
          }
        },
        {
          "is": "Góðan dag",
          "en": "Good day",
          "nl": "Goedendag",
          "hint": "GO-than dahg",
          "example": {
            "is": "Hún segir \"{Góðan dag}\".",
            "nl": "Zij zegt \"Goedendag\".",
            "en": "She says \"Good day\".",
            "options": [
              "Góðan dag",
              "Góða nótt",
              "Bless"
            ],
            "hint": "hoon SEH-gir \"GO-than dahg\""
          }
        },
        {
          "is": "Góðan morgun",
          "en": "Good morning",
          "nl": "Goedemorgen",
          "hint": "GO-than MOR-gun",
          "example": {
            "is": "Hann segir \"{Góðan morgun}\".",
            "nl": "Hij zegt \"Goedemorgen\".",
            "en": "He says \"Good morning\".",
            "options": [
              "Góðan morgun",
              "Góðan dag",
              "Gott kvöld"
            ],
            "hint": "hahn SEH-gir \"GO-than MOR-gun\""
          }
        },
        {
          "is": "Gott kvöld",
          "en": "Good evening",
          "nl": "Goedenavond",
          "hint": "goht KVURLD",
          "example": {
            "is": "Hún segir \"{Gott kvöld}\".",
            "nl": "Zij zegt \"Goedenavond\".",
            "en": "She says \"Good evening\".",
            "options": [
              "Gott kvöld",
              "Góðan morgun",
              "Góða nótt"
            ],
            "hint": "hoon SEH-gir \"goht KVURLD\""
          }
        },
        {
          "is": "Góða nótt",
          "en": "Good night",
          "nl": "Goedenacht",
          "hint": "GO-tha noht",
          "example": {
            "is": "Barnið segir \"{Góða nótt}\".",
            "nl": "Het kind zegt \"Goedenacht\".",
            "en": "The child says \"Good night\".",
            "options": [
              "Góða nótt",
              "Gott kvöld",
              "Bless"
            ],
            "hint": "BAR-nith SEH-gir \"GO-tha noht\""
          }
        },
        {
          "is": "Bless / Bæ",
          "en": "Bye / Goodbye",
          "nl": "Doei / Tot ziens",
          "hint": "bless / bai",
          "example": {
            "is": "Hún segir \"{Bless}\".",
            "nl": "Zij zegt \"Doei\".",
            "en": "She says \"Bye\".",
            "options": [
              "Bless",
              "Halló",
              "Takk"
            ],
            "hint": "hoon SEH-gir \"bless\""
          }
        },
        {
          "is": "Við sjáumst",
          "en": "See you",
          "nl": "Tot ziens / We zien elkaar",
          "hint": "vith SYOW-umst",
          "example": {
            "is": "Hann segir \"{Við sjáumst}\".",
            "nl": "Hij zegt \"Tot ziens\".",
            "en": "He says \"See you\".",
            "options": [
              "Við sjáumst",
              "Bless",
              "Halló"
            ],
            "hint": "hahn SEH-gir \"vith SYOW-umst\""
          }
        },
        {
          "is": "Takk fyrir",
          "en": "Thank you",
          "nl": "Dank je wel",
          "hint": "tahk FI-rir",
          "example": {
            "is": "Hún segir \"{Takk fyrir}\".",
            "nl": "Zij zegt \"Dank je wel\".",
            "en": "She says \"Thank you\".",
            "options": [
              "Takk fyrir",
              "Já takk",
              "Ekkert að þakka"
            ],
            "hint": "hoon SEH-gir \"tahk FI-rir\""
          }
        },
        {
          "is": "Takk sömuleiðis",
          "en": "Thank you, likewise",
          "nl": "Dank je, insgelijks",
          "hint": "tahk SUR-mu-lay-this",
          "example": {
            "is": "Hann segir \"{Takk sömuleiðis}\".",
            "nl": "Hij zegt \"Dank je, insgelijks\".",
            "en": "He says \"Thank you, likewise\".",
            "options": [
              "Takk sömuleiðis",
              "Takk fyrir",
              "Ekkert að þakka"
            ],
            "hint": "hahn SEH-gir \"tahk SUR-mu-lay-this\""
          }
        },
        {
          "is": "Ekkert að þakka",
          "en": "You're welcome",
          "nl": "Graag gedaan",
          "hint": "EH-kert ath THAH-ka",
          "example": {
            "is": "Hún segir \"{Ekkert að þakka}\".",
            "nl": "Zij zegt \"Graag gedaan\".",
            "en": "She says \"You're welcome\".",
            "options": [
              "Ekkert að þakka",
              "Takk fyrir",
              "Gjörðu svo vel"
            ],
            "hint": "hoon SEH-gir \"EH-kert ath THAH-ka\""
          }
        },
        {
          "is": "Gjörðu svo vel",
          "en": "Here you go / please (offering)",
          "nl": "Alsjeblieft (bij aanbieden)",
          "hint": "GYUR-thu svo vel",
          "example": {
            "is": "Hann segir \"{Gjörðu svo vel}\".",
            "nl": "Hij zegt \"Alsjeblieft\".",
            "en": "He says \"Here you go\".",
            "options": [
              "Gjörðu svo vel",
              "Ekkert að þakka",
              "Fyrirgefðu"
            ],
            "hint": "hahn SEH-gir \"GYUR-thu svo vel\""
          }
        },
        {
          "is": "Fyrirgefðu",
          "en": "Excuse me / Sorry",
          "nl": "Excuseer / Sorry",
          "hint": "FI-rir-gev-thu",
          "example": {
            "is": "Hún segir \"{Fyrirgefðu}\".",
            "nl": "Zij zegt \"Excuseer\".",
            "en": "She says \"Excuse me\".",
            "options": [
              "Fyrirgefðu",
              "Takk fyrir",
              "Já takk"
            ],
            "hint": "hoon SEH-gir \"FI-rir-gev-thu\""
          }
        },
        {
          "is": "Já takk",
          "en": "Yes please",
          "nl": "Ja graag",
          "hint": "yow tahk",
          "example": {
            "is": "Hann segir \"{Já takk}\".",
            "nl": "Hij zegt \"Ja graag\".",
            "en": "He says \"Yes please\".",
            "options": [
              "Já takk",
              "Nei takk",
              "Takk fyrir"
            ],
            "hint": "hahn SEH-gir \"yow tahk\""
          }
        },
        {
          "is": "Nei takk",
          "en": "No thank you",
          "nl": "Nee, dank je",
          "hint": "nay tahk",
          "example": {
            "is": "Hún segir \"{Nei takk}\".",
            "nl": "Zij zegt \"Nee, dank je\".",
            "en": "She says \"No thank you\".",
            "options": [
              "Nei takk",
              "Já takk",
              "Ekki"
            ],
            "hint": "hoon SEH-gir \"nay tahk\""
          }
        },
        {
          "is": "Ég heiti...",
          "en": "My name is...",
          "nl": "Ik heet...",
          "hint": "yeh HAY-ti",
          "example": {
            "is": "Hann segir \"{Ég heiti} Jón\".",
            "nl": "Hij zegt \"Ik heet Jón\".",
            "en": "He says \"My name is Jón\".",
            "options": [
              "Ég heiti",
              "Hvað heitir þú",
              "Ég er"
            ],
            "hint": "hahn SEH-gir \"yeh HAY-ti yohn\""
          }
        },
        {
          "is": "Hvað heitir þú?",
          "en": "What is your name?",
          "nl": "Hoe heet jij?",
          "hint": "kvath HAY-tir thoo",
          "example": {
            "is": "Hún spyr \"{Hvað heitir þú?}\"",
            "nl": "Zij vraagt \"Hoe heet jij?\"",
            "en": "She asks \"What is your name?\"",
            "options": [
              "Hvað heitir þú?",
              "Hvaðan ert þú?",
              "Hvernig hefur þú það?"
            ],
            "hint": "hoon spir \"kvath HAY-tir thoo?\""
          }
        },
        {
          "is": "Hvernig hefur þú það?",
          "en": "How are you?",
          "nl": "Hoe gaat het met je?",
          "hint": "KVER-nikh HEH-vur thoo thath",
          "example": {
            "is": "Hann spyr \"{Hvernig hefur þú það?}\"",
            "nl": "Hij vraagt \"Hoe gaat het met je?\"",
            "en": "He asks \"How are you?\"",
            "options": [
              "Hvernig hefur þú það?",
              "Hvað heitir þú?",
              "Hvað er að frétta?"
            ],
            "hint": "hahn spir \"KVER-nikh HEH-vur thoo thath?\""
          }
        },
        {
          "is": "Bara fínt, takk",
          "en": "Just fine, thanks",
          "nl": "Prima, dank je",
          "hint": "BAH-ra feent, tahk",
          "example": {
            "is": "Hún svarar \"{Bara fínt, takk}\".",
            "nl": "Zij antwoordt \"Prima, dank je\".",
            "en": "She answers \"Just fine, thanks\".",
            "options": [
              "Bara fínt, takk",
              "Ekkert mikið",
              "Já takk"
            ],
            "hint": "hoon SVAH-rar \"BAH-ra feent, tahk\""
          }
        },
        {
          "is": "Ég tala ekki íslensku",
          "en": "I don't speak Icelandic",
          "nl": "Ik spreek geen IJslands",
          "hint": "yeh TAH-la EH-ki EES-len-sku",
          "example": {
            "is": "Hann segir \"{Ég tala ekki íslensku}\".",
            "nl": "Hij zegt \"Ik spreek geen IJslands\".",
            "en": "He says \"I don't speak Icelandic\".",
            "options": [
              "Ég tala ekki íslensku",
              "Ég skil ekki",
              "Talar þú ensku?"
            ],
            "hint": "hahn SEH-gir \"yeh TAH-la EH-ki EES-len-sku\""
          }
        },
        {
          "is": "Talar þú ensku?",
          "en": "Do you speak English?",
          "nl": "Spreek je Engels?",
          "hint": "TAH-lar thoo EN-sku",
          "example": {
            "is": "Hún spyr \"{Talar þú ensku?}\"",
            "nl": "Zij vraagt \"Spreek je Engels?\"",
            "en": "She asks \"Do you speak English?\"",
            "options": [
              "Talar þú ensku?",
              "Ég tala ekki íslensku",
              "Ég skil ekki"
            ],
            "hint": "hoon spir \"TAH-lar thoo EN-sku?\""
          }
        },
        {
          "is": "Ég skil ekki",
          "en": "I don't understand",
          "nl": "Ik begrijp het niet",
          "hint": "yeh skil EH-ki",
          "example": {
            "is": "Hann segir \"{Ég skil ekki}\".",
            "nl": "Hij zegt \"Ik begrijp het niet\".",
            "en": "He says \"I don't understand\".",
            "options": [
              "Ég skil ekki",
              "Ég tala ekki íslensku",
              "Hægar, takk"
            ],
            "hint": "hahn SEH-gir \"yeh skil EH-ki\""
          }
        },
        {
          "is": "Getur þú endurtekið það?",
          "en": "Can you repeat that?",
          "nl": "Kun je dat herhalen?",
          "hint": "GEH-tur thoo EN-dur-teh-kith thath",
          "example": {
            "is": "Hún spyr \"{Getur þú endurtekið það?}\"",
            "nl": "Zij vraagt \"Kun je dat herhalen?\"",
            "en": "She asks \"Can you repeat that?\"",
            "options": [
              "Getur þú endurtekið það?",
              "Ég skil ekki",
              "Hægar, takk"
            ],
            "hint": "hoon spir \"GEH-tur thoo EN-dur-teh-kith thath?\""
          }
        },
        {
          "is": "Hægar, takk",
          "en": "Slower, please",
          "nl": "Langzamer, alsjeblieft",
          "hint": "HAI-gar, tahk",
          "example": {
            "is": "Hann segir \"{Hægar, takk}\".",
            "nl": "Hij zegt \"Langzamer, alsjeblieft\".",
            "en": "He says \"Slower, please\".",
            "options": [
              "Hægar, takk",
              "Ég skil ekki",
              "Talar þú ensku?"
            ],
            "hint": "hahn SEH-gir \"HAI-gar, tahk\""
          }
        },
        {
          "is": "Velkomin/n",
          "en": "Welcome",
          "nl": "Welkom",
          "hint": "VEL-koh-min",
          "example": {
            "is": "Hún segir \"{Velkomin}\".",
            "nl": "Zij zegt \"Welkom\".",
            "en": "She says \"Welcome\".",
            "options": [
              "Velkomin",
              "Bless",
              "Takk fyrir"
            ],
            "hint": "hoon SEH-gir \"VEL-koh-min\""
          }
        }
      ]
    },
    {
      "id": "colors",
      "title": {
        "en": "Colors",
        "nl": "Kleuren"
      },
      "items": [
        {
          "is": "rauður",
          "en": "red",
          "nl": "rood",
          "hint": "ROY-thur",
          "example": {
            "is": "Bíllinn er {rauður}.",
            "nl": "De auto is rood.",
            "en": "The car is red.",
            "options": [
              "rauður",
              "blár",
              "grænn"
            ],
            "hint": "BEE-tlin er ROY-thur"
          }
        },
        {
          "is": "blár",
          "en": "blue",
          "nl": "blauw",
          "hint": "blowr",
          "example": {
            "is": "Bíllinn er {blár}.",
            "nl": "De auto is blauw.",
            "en": "The car is blue.",
            "options": [
              "blár",
              "rauður",
              "gulur"
            ],
            "hint": "BEE-tlin er blowr"
          }
        },
        {
          "is": "grænn",
          "en": "green",
          "nl": "groen",
          "hint": "GRAI-dn",
          "example": {
            "is": "Bíllinn er {grænn}.",
            "nl": "De auto is groen.",
            "en": "The car is green.",
            "options": [
              "grænn",
              "blár",
              "svartur"
            ],
            "hint": "BEE-tlin er graidn"
          }
        },
        {
          "is": "gulur",
          "en": "yellow",
          "nl": "geel",
          "hint": "GU-lur",
          "example": {
            "is": "Bíllinn er {gulur}.",
            "nl": "De auto is geel.",
            "en": "The car is yellow.",
            "options": [
              "gulur",
              "rauður",
              "hvítur"
            ],
            "hint": "BEE-tlin er GU-lur"
          }
        },
        {
          "is": "svartur",
          "en": "black",
          "nl": "zwart",
          "hint": "SVAR-tur",
          "example": {
            "is": "Bíllinn er {svartur}.",
            "nl": "De auto is zwart.",
            "en": "The car is black.",
            "options": [
              "svartur",
              "hvítur",
              "grár"
            ],
            "hint": "BEE-tlin er SVAR-tur"
          }
        },
        {
          "is": "hvítur",
          "en": "white",
          "nl": "wit",
          "hint": "KVEE-tur",
          "example": {
            "is": "Bíllinn er {hvítur}.",
            "nl": "De auto is wit.",
            "en": "The car is white.",
            "options": [
              "hvítur",
              "svartur",
              "grár"
            ],
            "hint": "BEE-tlin er KVEE-tur"
          }
        },
        {
          "is": "brúnn",
          "en": "brown",
          "nl": "bruin",
          "hint": "BROO-dn",
          "example": {
            "is": "Bíllinn er {brúnn}.",
            "nl": "De auto is bruin.",
            "en": "The car is brown.",
            "options": [
              "brúnn",
              "svartur",
              "grár"
            ],
            "hint": "BEE-tlin er broodn"
          }
        },
        {
          "is": "bleikur",
          "en": "pink",
          "nl": "roze",
          "hint": "BLAY-kur",
          "example": {
            "is": "Bíllinn er {bleikur}.",
            "nl": "De auto is roze.",
            "en": "The car is pink.",
            "options": [
              "bleikur",
              "rauður",
              "fjólublár"
            ],
            "hint": "BEE-tlin er BLAY-kur"
          }
        },
        {
          "is": "fjólublár",
          "en": "purple",
          "nl": "paars",
          "hint": "FYOH-lu-blowr",
          "example": {
            "is": "Bíllinn er {fjólublár}.",
            "nl": "De auto is paars.",
            "en": "The car is purple.",
            "options": [
              "fjólublár",
              "blár",
              "bleikur"
            ],
            "hint": "BEE-tlin er FYOH-lu-blowr"
          }
        },
        {
          "is": "appelsínugulur",
          "en": "orange",
          "nl": "oranje",
          "hint": "AH-pel-see-nu-gu-lur",
          "example": {
            "is": "Bíllinn er {appelsínugulur}.",
            "nl": "De auto is oranje.",
            "en": "The car is orange.",
            "options": [
              "appelsínugulur",
              "gulur",
              "rauður"
            ],
            "hint": "BEE-tlin er AH-pel-see-nu-gu-lur"
          }
        },
        {
          "is": "grár",
          "en": "grey",
          "nl": "grijs",
          "hint": "growr",
          "example": {
            "is": "Bíllinn er {grár}.",
            "nl": "De auto is grijs.",
            "en": "The car is grey.",
            "options": [
              "grár",
              "svartur",
              "hvítur"
            ],
            "hint": "BEE-tlin er growr"
          }
        }
      ]
    },
    {
      "id": "family",
      "title": {
        "en": "Family",
        "nl": "Familie"
      },
      "items": [
        {
          "is": "fjölskylda",
          "en": "family",
          "nl": "familie",
          "hint": "FYURL-skil-da",
          "example": {
            "is": "Þetta er stór {fjölskylda}.",
            "nl": "Dit is een grote familie.",
            "en": "This is a big family.",
            "options": [
              "fjölskylda",
              "móðir",
              "dóttir"
            ],
            "hint": "THEH-ta er stohr FYURL-skil-da"
          }
        },
        {
          "is": "móðir / mamma",
          "en": "mother / mom",
          "nl": "moeder / mama",
          "hint": "MOH-thir / MAH-ma",
          "example": {
            "is": "Þetta er {móðir} mín.",
            "nl": "Dit is mijn moeder.",
            "en": "This is my mother.",
            "options": [
              "móðir",
              "dóttir",
              "systir"
            ],
            "hint": "THEH-ta er MOH-thir meen"
          }
        },
        {
          "is": "faðir / pabbi",
          "en": "father / dad",
          "nl": "vader / papa",
          "hint": "FAH-thir / PAH-bi",
          "example": {
            "is": "Þetta er {faðir} minn.",
            "nl": "Dit is mijn vader.",
            "en": "This is my father.",
            "options": [
              "faðir",
              "sonur",
              "bróðir"
            ],
            "hint": "THEH-ta er FAH-thir min"
          }
        },
        {
          "is": "foreldrar",
          "en": "parents",
          "nl": "ouders",
          "hint": "FOR-eld-rar",
          "example": {
            "is": "{Foreldrar} mínir búa hér.",
            "nl": "Mijn ouders wonen hier.",
            "en": "My parents live here.",
            "options": [
              "Foreldrar",
              "Systkini",
              "Frændur"
            ],
            "hint": "FOR-eld-rar MEE-nir BOO-ah hyer"
          }
        },
        {
          "is": "sonur",
          "en": "son",
          "nl": "zoon",
          "hint": "SOH-nur",
          "example": {
            "is": "Þetta er {sonur} minn.",
            "nl": "Dit is mijn zoon.",
            "en": "This is my son.",
            "options": [
              "sonur",
              "dóttir",
              "bróðir"
            ],
            "hint": "THEH-ta er SOH-nur min"
          }
        },
        {
          "is": "dóttir",
          "en": "daughter",
          "nl": "dochter",
          "hint": "DOHT-tir",
          "example": {
            "is": "Þetta er {dóttir} mín.",
            "nl": "Dit is mijn dochter.",
            "en": "This is my daughter.",
            "options": [
              "dóttir",
              "sonur",
              "systir"
            ],
            "hint": "THEH-ta er DOHT-tir meen"
          }
        },
        {
          "is": "barn / börn",
          "en": "child / children",
          "nl": "kind / kinderen",
          "hint": "barn / byurdn",
          "example": {
            "is": "Þetta er {barnið} mitt.",
            "nl": "Dit is mijn kind.",
            "en": "This is my child.",
            "options": [
              "barnið",
              "sonurinn",
              "dóttirin"
            ],
            "hint": "THEH-ta er BAR-nith mit"
          }
        },
        {
          "is": "bróðir",
          "en": "brother",
          "nl": "broer",
          "hint": "BROH-thir",
          "example": {
            "is": "Þetta er {bróðir} minn.",
            "nl": "Dit is mijn broer.",
            "en": "This is my brother.",
            "options": [
              "bróðir",
              "systir",
              "sonur"
            ],
            "hint": "THEH-ta er BROH-thir min"
          }
        },
        {
          "is": "systir",
          "en": "sister",
          "nl": "zus",
          "hint": "SIS-tir",
          "example": {
            "is": "Þetta er {systir} mín.",
            "nl": "Dit is mijn zus.",
            "en": "This is my sister.",
            "options": [
              "systir",
              "bróðir",
              "dóttir"
            ],
            "hint": "THEH-ta er SIS-tir meen"
          }
        },
        {
          "is": "amma",
          "en": "grandmother",
          "nl": "oma",
          "hint": "AH-ma",
          "example": {
            "is": "Þetta er {amma} mín.",
            "nl": "Dit is mijn oma.",
            "en": "This is my grandmother.",
            "options": [
              "amma",
              "afi",
              "móðir"
            ],
            "hint": "THEH-ta er AH-ma meen"
          }
        },
        {
          "is": "afi",
          "en": "grandfather",
          "nl": "opa",
          "hint": "AH-vi",
          "example": {
            "is": "Þetta er {afi} minn.",
            "nl": "Dit is mijn opa.",
            "en": "This is my grandfather.",
            "options": [
              "afi",
              "amma",
              "faðir"
            ],
            "hint": "THEH-ta er AH-vi min"
          }
        },
        {
          "is": "frænka",
          "en": "aunt / female cousin",
          "nl": "tante / nicht",
          "hint": "FRAI-ka",
          "example": {
            "is": "Þetta er {frænka} mín.",
            "nl": "Dit is mijn tante.",
            "en": "This is my aunt.",
            "options": [
              "frænka",
              "frændi",
              "amma"
            ],
            "hint": "THEH-ta er FRAI-ka meen"
          }
        },
        {
          "is": "frændi",
          "en": "uncle / male cousin",
          "nl": "oom / neef",
          "hint": "FRAI-di",
          "example": {
            "is": "Þetta er {frændi} minn.",
            "nl": "Dit is mijn oom.",
            "en": "This is my uncle.",
            "options": [
              "frændi",
              "frænka",
              "afi"
            ],
            "hint": "THEH-ta er FRAI-di min"
          }
        },
        {
          "is": "eiginkona",
          "en": "wife",
          "nl": "echtgenote",
          "hint": "AY-gin-koh-na",
          "example": {
            "is": "Þetta er {eiginkona} mín.",
            "nl": "Dit is mijn echtgenote.",
            "en": "This is my wife.",
            "options": [
              "eiginkona",
              "eiginmaður",
              "maki"
            ],
            "hint": "THEH-ta er AY-gin-koh-na meen"
          }
        },
        {
          "is": "eiginmaður",
          "en": "husband",
          "nl": "echtgenoot",
          "hint": "AY-gin-mah-thur",
          "example": {
            "is": "Þetta er {eiginmaður} minn.",
            "nl": "Dit is mijn echtgenoot.",
            "en": "This is my husband.",
            "options": [
              "eiginmaður",
              "eiginkona",
              "maki"
            ],
            "hint": "THEH-ta er AY-gin-mah-thur min"
          }
        },
        {
          "is": "maki",
          "en": "partner / spouse",
          "nl": "partner",
          "hint": "MAH-ki",
          "example": {
            "is": "Þetta er {maki} minn.",
            "nl": "Dit is mijn partner.",
            "en": "This is my partner.",
            "options": [
              "maki",
              "vinur",
              "frændi"
            ],
            "hint": "THEH-ta er MAH-ki min"
          }
        },
        {
          "is": "vinur / vinkona",
          "en": "friend (m/f)",
          "nl": "vriend / vriendin",
          "hint": "VI-nur / VIN-koh-na",
          "example": {
            "is": "Þetta er {vinur} minn.",
            "nl": "Dit is mijn vriend.",
            "en": "This is my friend.",
            "options": [
              "vinur",
              "vinkona",
              "frændi"
            ],
            "hint": "THEH-ta er VI-nur min"
          }
        }
      ]
    },
    {
      "id": "body_parts",
      "title": {
        "en": "Body parts",
        "nl": "Lichaamsdelen"
      },
      "items": [
        {
          "is": "höfuð",
          "en": "head",
          "nl": "hoofd",
          "hint": "HUR-vuth",
          "example": {
            "is": "Þetta er {höfuðið}.",
            "nl": "Dit is het hoofd.",
            "en": "This is the head.",
            "options": [
              "höfuðið",
              "hjartað",
              "andlitið"
            ],
            "hint": "THEH-ta er HUR-vu-thith"
          }
        },
        {
          "is": "hár",
          "en": "hair",
          "nl": "haar",
          "hint": "howr",
          "example": {
            "is": "Þetta er {hárið}.",
            "nl": "Dit is het haar.",
            "en": "This is the hair.",
            "options": [
              "hárið",
              "höfuðið",
              "augað"
            ],
            "hint": "THEH-ta er HOW-rith"
          }
        },
        {
          "is": "andlit",
          "en": "face",
          "nl": "gezicht",
          "hint": "AHND-lit",
          "example": {
            "is": "Þetta er {andlitið}.",
            "nl": "Dit is het gezicht.",
            "en": "This is the face.",
            "options": [
              "andlitið",
              "höfuðið",
              "hárið"
            ],
            "hint": "THEH-ta er AHND-li-tith"
          }
        },
        {
          "is": "auga / augu",
          "en": "eye / eyes",
          "nl": "oog / ogen",
          "hint": "OY-ga / OY-gu",
          "example": {
            "is": "Þetta er {augað}.",
            "nl": "Dit is het oog.",
            "en": "This is the eye.",
            "options": [
              "augað",
              "eyrað",
              "nefið"
            ],
            "hint": "THEH-ta er OY-gath"
          }
        },
        {
          "is": "nef",
          "en": "nose",
          "nl": "neus",
          "hint": "nef",
          "example": {
            "is": "Þetta er {nefið}.",
            "nl": "Dit is de neus.",
            "en": "This is the nose.",
            "options": [
              "nefið",
              "munnurinn",
              "augað"
            ],
            "hint": "THEH-ta er NEH-fith"
          }
        },
        {
          "is": "munnur",
          "en": "mouth",
          "nl": "mond",
          "hint": "MUN-nur",
          "example": {
            "is": "Þetta er {munnurinn}.",
            "nl": "Dit is de mond.",
            "en": "This is the mouth.",
            "options": [
              "munnurinn",
              "nefið",
              "eyrað"
            ],
            "hint": "THEH-ta er MUH-nu-rin"
          }
        },
        {
          "is": "eyra / eyru",
          "en": "ear / ears",
          "nl": "oor / oren",
          "hint": "AY-ra / AY-ru",
          "example": {
            "is": "Þetta er {eyrað}.",
            "nl": "Dit is het oor.",
            "en": "This is the ear.",
            "options": [
              "eyrað",
              "augað",
              "nefið"
            ],
            "hint": "THEH-ta er AY-rath"
          }
        },
        {
          "is": "háls",
          "en": "neck / throat",
          "nl": "hals / keel",
          "hint": "howls",
          "example": {
            "is": "Þetta er {hálsinn}.",
            "nl": "Dit is de hals.",
            "en": "This is the neck.",
            "options": [
              "hálsinn",
              "öxlin",
              "bakið"
            ],
            "hint": "THEH-ta er HOWL-sin"
          }
        },
        {
          "is": "öxl",
          "en": "shoulder",
          "nl": "schouder",
          "hint": "urksl",
          "example": {
            "is": "Þetta er {öxlin}.",
            "nl": "Dit is de schouder.",
            "en": "This is the shoulder.",
            "options": [
              "öxlin",
              "hálsinn",
              "handleggurinn"
            ],
            "hint": "THEH-ta er URK-slin"
          }
        },
        {
          "is": "handleggur",
          "en": "arm",
          "nl": "arm",
          "hint": "HAND-leh-gur",
          "example": {
            "is": "Þetta er {handleggurinn}.",
            "nl": "Dit is de arm.",
            "en": "This is the arm.",
            "options": [
              "handleggurinn",
              "fóturinn",
              "fingurinn"
            ],
            "hint": "THEH-ta er HAND-leh-gu-rin"
          }
        },
        {
          "is": "hönd",
          "en": "hand",
          "nl": "hand",
          "hint": "hurnd",
          "example": {
            "is": "Þetta er {höndin}.",
            "nl": "Dit is de hand.",
            "en": "This is the hand.",
            "options": [
              "höndin",
              "fóturinn",
              "handleggurinn"
            ],
            "hint": "THEH-ta er HURN-din"
          }
        },
        {
          "is": "fingur",
          "en": "finger",
          "nl": "vinger",
          "hint": "FIN-gur",
          "example": {
            "is": "Þetta er {fingurinn}.",
            "nl": "Dit is de vinger.",
            "en": "This is the finger.",
            "options": [
              "fingurinn",
              "táin",
              "höndin"
            ],
            "hint": "THEH-ta er FIN-gu-rin"
          }
        },
        {
          "is": "magi",
          "en": "stomach",
          "nl": "buik",
          "hint": "MAH-yi",
          "example": {
            "is": "Þetta er {maginn}.",
            "nl": "Dit is de buik.",
            "en": "This is the stomach.",
            "options": [
              "maginn",
              "bakið",
              "hjartað"
            ],
            "hint": "THEH-ta er MAH-yin"
          }
        },
        {
          "is": "bak",
          "en": "back",
          "nl": "rug",
          "hint": "bahk",
          "example": {
            "is": "Þetta er {bakið}.",
            "nl": "Dit is de rug.",
            "en": "This is the back.",
            "options": [
              "bakið",
              "maginn",
              "höfuðið"
            ],
            "hint": "THEH-ta er BAH-kith"
          }
        },
        {
          "is": "fótur",
          "en": "leg / foot",
          "nl": "been / voet",
          "hint": "FOH-tur",
          "example": {
            "is": "Þetta er {fóturinn}.",
            "nl": "Dit is het been.",
            "en": "This is the leg.",
            "options": [
              "fóturinn",
              "höndin",
              "táin"
            ],
            "hint": "THEH-ta er FOH-tu-rin"
          }
        },
        {
          "is": "tá",
          "en": "toe",
          "nl": "teen",
          "hint": "tow",
          "example": {
            "is": "Þetta er {táin}.",
            "nl": "Dit is de teen.",
            "en": "This is the toe.",
            "options": [
              "táin",
              "fingurinn",
              "fóturinn"
            ],
            "hint": "THEH-ta er TOW-in"
          }
        },
        {
          "is": "hné",
          "en": "knee",
          "nl": "knie",
          "hint": "nyeh",
          "example": {
            "is": "Þetta er {hnéð}.",
            "nl": "Dit is de knie.",
            "en": "This is the knee.",
            "options": [
              "hnéð",
              "fóturinn",
              "öxlin"
            ],
            "hint": "THEH-ta er n-YEHTH"
          }
        },
        {
          "is": "hjarta",
          "en": "heart",
          "nl": "hart",
          "hint": "YAR-ta",
          "example": {
            "is": "Þetta er {hjartað}.",
            "nl": "Dit is het hart.",
            "en": "This is the heart.",
            "options": [
              "hjartað",
              "maginn",
              "höfuðið"
            ],
            "hint": "THEH-ta er HYAR-tath"
          }
        },
        {
          "is": "húð",
          "en": "skin",
          "nl": "huid",
          "hint": "hooth",
          "example": {
            "is": "Þetta er {húðin}.",
            "nl": "Dit is de huid.",
            "en": "This is the skin.",
            "options": [
              "húðin",
              "hárið",
              "andlitið"
            ],
            "hint": "THEH-ta er HOO-thin"
          }
        }
      ]
    },
    {
      "id": "clothing",
      "title": {
        "en": "Clothing",
        "nl": "Kleding"
      },
      "items": [
        {
          "is": "föt",
          "en": "clothes",
          "nl": "kleren",
          "hint": "furt",
          "example": {
            "is": "Þetta eru {föt}.",
            "nl": "Dit zijn kleren.",
            "en": "These are clothes.",
            "options": [
              "föt",
              "buxur",
              "sokkar"
            ],
            "hint": "THEH-ta EH-ru furt"
          }
        },
        {
          "is": "skyrta",
          "en": "shirt",
          "nl": "overhemd",
          "hint": "SKIR-ta",
          "example": {
            "is": "Þetta er {skyrta}.",
            "nl": "Dit is een overhemd.",
            "en": "This is a shirt.",
            "options": [
              "skyrta",
              "peysa",
              "bolur"
            ],
            "hint": "THEH-ta er SKIR-ta"
          }
        },
        {
          "is": "bolur",
          "en": "t-shirt",
          "nl": "t-shirt",
          "hint": "BOH-lur",
          "example": {
            "is": "Þetta er {bolur}.",
            "nl": "Dit is een t-shirt.",
            "en": "This is a t-shirt.",
            "options": [
              "bolur",
              "skyrta",
              "jakki"
            ],
            "hint": "THEH-ta er BOH-lur"
          }
        },
        {
          "is": "buxur",
          "en": "pants",
          "nl": "broek",
          "hint": "BUK-sur",
          "example": {
            "is": "Þetta eru {buxur}.",
            "nl": "Dit is een broek.",
            "en": "These are pants.",
            "options": [
              "buxur",
              "sokkar",
              "föt"
            ],
            "hint": "THEH-ta EH-ru BUK-sur"
          }
        },
        {
          "is": "pils",
          "en": "skirt",
          "nl": "rok",
          "hint": "pils",
          "example": {
            "is": "Þetta er {pils}.",
            "nl": "Dit is een rok.",
            "en": "This is a skirt.",
            "options": [
              "pils",
              "kjóll",
              "bolur"
            ],
            "hint": "THEH-ta er pils"
          }
        },
        {
          "is": "kjóll",
          "en": "dress",
          "nl": "jurk",
          "hint": "kyohtl",
          "example": {
            "is": "Þetta er {kjóll}.",
            "nl": "Dit is een jurk.",
            "en": "This is a dress.",
            "options": [
              "kjóll",
              "pils",
              "jakki"
            ],
            "hint": "THEH-ta er kyohtl"
          }
        },
        {
          "is": "jakki",
          "en": "jacket",
          "nl": "jas",
          "hint": "YAH-ki",
          "example": {
            "is": "Þetta er {jakki}.",
            "nl": "Dit is een jas.",
            "en": "This is a jacket.",
            "options": [
              "jakki",
              "peysa",
              "úlpa"
            ],
            "hint": "THEH-ta er YAH-ki"
          }
        },
        {
          "is": "peysa",
          "en": "sweater",
          "nl": "trui",
          "hint": "PAY-sa",
          "example": {
            "is": "Þetta er {peysa}.",
            "nl": "Dit is een trui.",
            "en": "This is a sweater.",
            "options": [
              "peysa",
              "jakki",
              "úlpa"
            ],
            "hint": "THEH-ta er PAY-sa"
          }
        },
        {
          "is": "úlpa",
          "en": "winter coat",
          "nl": "winterjas",
          "hint": "OOL-pa",
          "example": {
            "is": "Þetta er {úlpa}.",
            "nl": "Dit is een winterjas.",
            "en": "This is a winter coat.",
            "options": [
              "úlpa",
              "peysa",
              "regnjakki"
            ],
            "hint": "THEH-ta er OOL-pa"
          }
        },
        {
          "is": "regnjakki",
          "en": "raincoat",
          "nl": "regenjas",
          "hint": "REGN-yah-ki",
          "example": {
            "is": "Þetta er {regnjakki}.",
            "nl": "Dit is een regenjas.",
            "en": "This is a raincoat.",
            "options": [
              "regnjakki",
              "úlpa",
              "jakki"
            ],
            "hint": "THEH-ta er REGN-yah-ki"
          }
        },
        {
          "is": "skór",
          "en": "shoes",
          "nl": "schoenen",
          "hint": "skohr",
          "example": {
            "is": "Þetta eru {skór}.",
            "nl": "Dit zijn schoenen.",
            "en": "These are shoes.",
            "options": [
              "skór",
              "sokkar",
              "stígvél"
            ],
            "hint": "THEH-ta EH-ru skohr"
          }
        },
        {
          "is": "gönguskór",
          "en": "hiking boots",
          "nl": "wandelschoenen",
          "hint": "GURN-gu-skohr",
          "example": {
            "is": "Þetta eru {gönguskór}.",
            "nl": "Dit zijn wandelschoenen.",
            "en": "These are hiking boots.",
            "options": [
              "gönguskór",
              "skór",
              "stígvél"
            ],
            "hint": "THEH-ta EH-ru GURN-gu-skohr"
          }
        },
        {
          "is": "sokkar",
          "en": "socks",
          "nl": "sokken",
          "hint": "SOH-kar",
          "example": {
            "is": "Þetta eru {sokkar}.",
            "nl": "Dit zijn sokken.",
            "en": "These are socks.",
            "options": [
              "sokkar",
              "skór",
              "vettlingar"
            ],
            "hint": "THEH-ta EH-ru SOH-kar"
          }
        },
        {
          "is": "húfa",
          "en": "beanie / hat",
          "nl": "muts",
          "hint": "HOO-va",
          "example": {
            "is": "Þetta er {húfa}.",
            "nl": "Dit is een muts.",
            "en": "This is a beanie.",
            "options": [
              "húfa",
              "trefill",
              "vettlingar"
            ],
            "hint": "THEH-ta er HOO-va"
          }
        },
        {
          "is": "vettlingar",
          "en": "gloves",
          "nl": "handschoenen",
          "hint": "VET-ling-ar",
          "example": {
            "is": "Þetta eru {vettlingar}.",
            "nl": "Dit zijn handschoenen.",
            "en": "These are gloves.",
            "options": [
              "vettlingar",
              "sokkar",
              "húfa"
            ],
            "hint": "THEH-ta EH-ru VET-ling-ar"
          }
        },
        {
          "is": "trefill",
          "en": "scarf",
          "nl": "sjaal",
          "hint": "TREH-vitl",
          "example": {
            "is": "Þetta er {trefill}.",
            "nl": "Dit is een sjaal.",
            "en": "This is a scarf.",
            "options": [
              "trefill",
              "húfa",
              "vettlingar"
            ],
            "hint": "THEH-ta er TREH-vitl"
          }
        },
        {
          "is": "sundföt",
          "en": "swimwear",
          "nl": "zwemkleding",
          "hint": "SUND-furt",
          "example": {
            "is": "Þetta eru {sundföt}.",
            "nl": "Dit is zwemkleding.",
            "en": "This is swimwear.",
            "options": [
              "sundföt",
              "föt",
              "buxur"
            ],
            "hint": "THEH-ta EH-ru SUND-furt"
          }
        }
      ]
    },
    {
      "id": "house_home",
      "title": {
        "en": "House & home",
        "nl": "Huis & wonen"
      },
      "items": [
        {
          "is": "hús",
          "en": "house",
          "nl": "huis",
          "hint": "hoos",
          "example": {
            "is": "Þetta er {hús}.",
            "nl": "Dit is een huis.",
            "en": "This is a house.",
            "options": [
              "hús",
              "íbúð",
              "eldhús"
            ],
            "hint": "THEH-ta er hoos"
          }
        },
        {
          "is": "íbúð",
          "en": "apartment",
          "nl": "appartement",
          "hint": "EE-booth",
          "example": {
            "is": "Þetta er {íbúð}.",
            "nl": "Dit is een appartement.",
            "en": "This is an apartment.",
            "options": [
              "íbúð",
              "hús",
              "stofa"
            ],
            "hint": "THEH-ta er EE-booth"
          }
        },
        {
          "is": "eldhús",
          "en": "kitchen",
          "nl": "keuken",
          "hint": "ELD-hoos",
          "example": {
            "is": "Þetta er {eldhús}.",
            "nl": "Dit is een keuken.",
            "en": "This is a kitchen.",
            "options": [
              "eldhús",
              "baðherbergi",
              "stofa"
            ],
            "hint": "THEH-ta er ELD-hoos"
          }
        },
        {
          "is": "baðherbergi",
          "en": "bathroom",
          "nl": "badkamer",
          "hint": "BATH-her-ber-yi",
          "example": {
            "is": "Þetta er {baðherbergi}.",
            "nl": "Dit is een badkamer.",
            "en": "This is a bathroom.",
            "options": [
              "baðherbergi",
              "svefnherbergi",
              "eldhús"
            ],
            "hint": "THEH-ta er BATH-her-ber-yi"
          }
        },
        {
          "is": "svefnherbergi",
          "en": "bedroom",
          "nl": "slaapkamer",
          "hint": "SVEB-ner-ber-yi",
          "example": {
            "is": "Þetta er {svefnherbergi}.",
            "nl": "Dit is een slaapkamer.",
            "en": "This is a bedroom.",
            "options": [
              "svefnherbergi",
              "baðherbergi",
              "stofa"
            ],
            "hint": "THEH-ta er SVEB-ner-ber-yi"
          }
        },
        {
          "is": "stofa",
          "en": "living room",
          "nl": "woonkamer",
          "hint": "STOH-va",
          "example": {
            "is": "Þetta er {stofa}.",
            "nl": "Dit is een woonkamer.",
            "en": "This is a living room.",
            "options": [
              "stofa",
              "eldhús",
              "svefnherbergi"
            ],
            "hint": "THEH-ta er STOH-va"
          }
        },
        {
          "is": "gluggi",
          "en": "window",
          "nl": "raam",
          "hint": "GLUH-gi",
          "example": {
            "is": "Þetta er {gluggi}.",
            "nl": "Dit is een raam.",
            "en": "This is a window.",
            "options": [
              "gluggi",
              "hurð",
              "borð"
            ],
            "hint": "THEH-ta er GLUH-gi"
          }
        },
        {
          "is": "hurð",
          "en": "door",
          "nl": "deur",
          "hint": "hurth",
          "example": {
            "is": "Þetta er {hurð}.",
            "nl": "Dit is een deur.",
            "en": "This is a door.",
            "options": [
              "hurð",
              "gluggi",
              "stóll"
            ],
            "hint": "THEH-ta er hurth"
          }
        },
        {
          "is": "borð",
          "en": "table",
          "nl": "tafel",
          "hint": "borth",
          "example": {
            "is": "Þetta er {borð}.",
            "nl": "Dit is een tafel.",
            "en": "This is a table.",
            "options": [
              "borð",
              "stóll",
              "rúm"
            ],
            "hint": "THEH-ta er borth"
          }
        },
        {
          "is": "stóll",
          "en": "chair",
          "nl": "stoel",
          "hint": "stohtl",
          "example": {
            "is": "Þetta er {stóll}.",
            "nl": "Dit is een stoel.",
            "en": "This is a chair.",
            "options": [
              "stóll",
              "borð",
              "rúm"
            ],
            "hint": "THEH-ta er stohtl"
          }
        },
        {
          "is": "rúm",
          "en": "bed",
          "nl": "bed",
          "hint": "room",
          "example": {
            "is": "Þetta er {rúm}.",
            "nl": "Dit is een bed.",
            "en": "This is a bed.",
            "options": [
              "rúm",
              "stóll",
              "borð"
            ],
            "hint": "THEH-ta er room"
          }
        },
        {
          "is": "sturta",
          "en": "shower",
          "nl": "douche",
          "hint": "STUR-ta",
          "example": {
            "is": "Þetta er {sturta}.",
            "nl": "Dit is een douche.",
            "en": "This is a shower.",
            "options": [
              "sturta",
              "sápa",
              "handklæði"
            ],
            "hint": "THEH-ta er STUR-ta"
          }
        },
        {
          "is": "sápa",
          "en": "soap",
          "nl": "zeep",
          "hint": "SOW-pa",
          "example": {
            "is": "Þetta er {sápa}.",
            "nl": "Dit is zeep.",
            "en": "This is soap.",
            "options": [
              "sápa",
              "sturta",
              "handklæði"
            ],
            "hint": "THEH-ta er SOW-pa"
          }
        },
        {
          "is": "handklæði",
          "en": "towel",
          "nl": "handdoek",
          "hint": "HAND-klai-thi",
          "example": {
            "is": "Þetta er {handklæði}.",
            "nl": "Dit is een handdoek.",
            "en": "This is a towel.",
            "options": [
              "handklæði",
              "sápa",
              "sturta"
            ],
            "hint": "THEH-ta er HAND-klai-thi"
          }
        }
      ]
    },
    {
      "id": "food_drink",
      "title": {
        "en": "Food & drink",
        "nl": "Eten & drinken"
      },
      "items": [
        {
          "is": "matur",
          "en": "food",
          "nl": "eten",
          "hint": "MAH-tur",
          "example": {
            "is": "Þetta er {matur}.",
            "nl": "Dit is eten.",
            "en": "This is food.",
            "options": [
              "matur",
              "drykkur",
              "ostur"
            ],
            "hint": "THEH-ta er MAH-tur"
          }
        },
        {
          "is": "drykkur",
          "en": "drink",
          "nl": "drankje",
          "hint": "DRIH-kur",
          "example": {
            "is": "Þetta er {drykkur}.",
            "nl": "Dit is een drankje.",
            "en": "This is a drink.",
            "options": [
              "drykkur",
              "matur",
              "safi"
            ],
            "hint": "THEH-ta er DRIH-kur"
          }
        },
        {
          "is": "morgunmatur",
          "en": "breakfast",
          "nl": "ontbijt",
          "hint": "MOR-gun-mah-tur",
          "example": {
            "is": "Þetta er {morgunmatur}.",
            "nl": "Dit is ontbijt.",
            "en": "This is breakfast.",
            "options": [
              "morgunmatur",
              "kvöldmatur",
              "hádegismatur"
            ],
            "hint": "THEH-ta er MOR-gun-mah-tur"
          }
        },
        {
          "is": "hádegismatur",
          "en": "lunch",
          "nl": "lunch",
          "hint": "HOW-deh-gis-mah-tur",
          "example": {
            "is": "Þetta er {hádegismatur}.",
            "nl": "Dit is lunch.",
            "en": "This is lunch.",
            "options": [
              "hádegismatur",
              "morgunmatur",
              "kvöldmatur"
            ],
            "hint": "THEH-ta er HOW-deh-gis-mah-tur"
          }
        },
        {
          "is": "kvöldmatur",
          "en": "dinner",
          "nl": "avondeten",
          "hint": "KVURLD-mah-tur",
          "example": {
            "is": "Þetta er {kvöldmatur}.",
            "nl": "Dit is avondeten.",
            "en": "This is dinner.",
            "options": [
              "kvöldmatur",
              "morgunmatur",
              "hádegismatur"
            ],
            "hint": "THEH-ta er KVURLD-mah-tur"
          }
        },
        {
          "is": "brauð",
          "en": "bread",
          "nl": "brood",
          "hint": "broyth",
          "example": {
            "is": "Þetta er {brauð}.",
            "nl": "Dit is brood.",
            "en": "This is bread.",
            "options": [
              "brauð",
              "ostur",
              "smjör"
            ],
            "hint": "THEH-ta er broyth"
          }
        },
        {
          "is": "ostur",
          "en": "cheese",
          "nl": "kaas",
          "hint": "OHS-tur",
          "example": {
            "is": "Þetta er {ostur}.",
            "nl": "Dit is kaas.",
            "en": "This is cheese.",
            "options": [
              "ostur",
              "brauð",
              "smjör"
            ],
            "hint": "THEH-ta er OHS-tur"
          }
        },
        {
          "is": "smjör",
          "en": "butter",
          "nl": "boter",
          "hint": "smyur",
          "example": {
            "is": "Þetta er {smjör}.",
            "nl": "Dit is boter.",
            "en": "This is butter.",
            "options": [
              "smjör",
              "ostur",
              "mjólk"
            ],
            "hint": "THEH-ta er smyur"
          }
        },
        {
          "is": "mjólk",
          "en": "milk",
          "nl": "melk",
          "hint": "myohlk",
          "example": {
            "is": "Þetta er {mjólk}.",
            "nl": "Dit is melk.",
            "en": "This is milk.",
            "options": [
              "mjólk",
              "vatn",
              "safi"
            ],
            "hint": "THEH-ta er myohlk"
          }
        },
        {
          "is": "skyr",
          "en": "skyr (Icelandic dairy product)",
          "nl": "skyr (IJslands zuivelproduct)",
          "hint": "skir",
          "example": {
            "is": "Þetta er {skyr}.",
            "nl": "Dit is skyr.",
            "en": "This is skyr.",
            "options": [
              "skyr",
              "mjólk",
              "ostur"
            ],
            "hint": "THEH-ta er skir"
          }
        },
        {
          "is": "egg",
          "en": "egg",
          "nl": "ei",
          "hint": "eg",
          "example": {
            "is": "Þetta er {egg}.",
            "nl": "Dit is een ei.",
            "en": "This is an egg.",
            "options": [
              "egg",
              "brauð",
              "ostur"
            ],
            "hint": "THEH-ta er eg"
          }
        },
        {
          "is": "fiskur",
          "en": "fish",
          "nl": "vis",
          "hint": "FIS-kur",
          "example": {
            "is": "Þetta er {fiskur}.",
            "nl": "Dit is vis.",
            "en": "This is fish.",
            "options": [
              "fiskur",
              "kjöt",
              "kjúklingur"
            ],
            "hint": "THEH-ta er FIS-kur"
          }
        },
        {
          "is": "kjöt",
          "en": "meat",
          "nl": "vlees",
          "hint": "kyurt",
          "example": {
            "is": "Þetta er {kjöt}.",
            "nl": "Dit is vlees.",
            "en": "This is meat.",
            "options": [
              "kjöt",
              "fiskur",
              "lambakjöt"
            ],
            "hint": "THEH-ta er kyurt"
          }
        },
        {
          "is": "lambakjöt",
          "en": "lamb",
          "nl": "lamsvlees",
          "hint": "LAHM-ba-kyurt",
          "example": {
            "is": "Þetta er {lambakjöt}.",
            "nl": "Dit is lamsvlees.",
            "en": "This is lamb.",
            "options": [
              "lambakjöt",
              "kjúklingur",
              "fiskur"
            ],
            "hint": "THEH-ta er LAHM-ba-kyurt"
          }
        },
        {
          "is": "kjúklingur",
          "en": "chicken",
          "nl": "kip",
          "hint": "KYOOK-ling-ur",
          "example": {
            "is": "Þetta er {kjúklingur}.",
            "nl": "Dit is kip.",
            "en": "This is chicken.",
            "options": [
              "kjúklingur",
              "lambakjöt",
              "fiskur"
            ],
            "hint": "THEH-ta er KYOOK-ling-ur"
          }
        },
        {
          "is": "pylsa",
          "en": "hot dog (famous Icelandic street food)",
          "nl": "hotdog (bekend IJslands straatvoedsel)",
          "hint": "PIL-sa",
          "example": {
            "is": "Þetta er {pylsa}.",
            "nl": "Dit is een hotdog.",
            "en": "This is a hot dog.",
            "options": [
              "pylsa",
              "fiskur",
              "kjúklingur"
            ],
            "hint": "THEH-ta er PIL-sa"
          }
        },
        {
          "is": "súpa",
          "en": "soup",
          "nl": "soep",
          "hint": "SOO-pa",
          "example": {
            "is": "Þetta er {súpa}.",
            "nl": "Dit is soep.",
            "en": "This is soup.",
            "options": [
              "súpa",
              "salat",
              "brauð"
            ],
            "hint": "THEH-ta er SOO-pa"
          }
        },
        {
          "is": "salat",
          "en": "salad",
          "nl": "salade",
          "hint": "SAH-lat",
          "example": {
            "is": "Þetta er {salat}.",
            "nl": "Dit is salade.",
            "en": "This is salad.",
            "options": [
              "salat",
              "súpa",
              "grænmeti"
            ],
            "hint": "THEH-ta er SAH-lat"
          }
        },
        {
          "is": "ávöxtur",
          "en": "fruit",
          "nl": "fruit",
          "hint": "OW-vurx-tur",
          "example": {
            "is": "Þetta er {ávöxtur}.",
            "nl": "Dit is fruit.",
            "en": "This is fruit.",
            "options": [
              "ávöxtur",
              "grænmeti",
              "epli"
            ],
            "hint": "THEH-ta er OW-vurx-tur"
          }
        },
        {
          "is": "grænmeti",
          "en": "vegetables",
          "nl": "groenten",
          "hint": "GRAIN-meh-ti",
          "example": {
            "is": "Þetta er {grænmeti}.",
            "nl": "Dit zijn groenten.",
            "en": "This is vegetables.",
            "options": [
              "grænmeti",
              "ávöxtur",
              "salat"
            ],
            "hint": "THEH-ta er GRAIN-meh-ti"
          }
        },
        {
          "is": "epli",
          "en": "apple",
          "nl": "appel",
          "hint": "EHP-li",
          "example": {
            "is": "Þetta er {epli}.",
            "nl": "Dit is een appel.",
            "en": "This is an apple.",
            "options": [
              "epli",
              "banani",
              "kartafla"
            ],
            "hint": "THEH-ta er EHP-li"
          }
        },
        {
          "is": "banani",
          "en": "banana",
          "nl": "banaan",
          "hint": "bah-NAH-ni",
          "example": {
            "is": "Þetta er {banani}.",
            "nl": "Dit is een banaan.",
            "en": "This is a banana.",
            "options": [
              "banani",
              "epli",
              "kartafla"
            ],
            "hint": "THEH-ta er bah-NAH-ni"
          }
        },
        {
          "is": "kartafla",
          "en": "potato",
          "nl": "aardappel",
          "hint": "KAR-tah-fla",
          "example": {
            "is": "Þetta er {kartafla}.",
            "nl": "Dit is een aardappel.",
            "en": "This is a potato.",
            "options": [
              "kartafla",
              "epli",
              "banani"
            ],
            "hint": "THEH-ta er KAR-tah-fla"
          }
        },
        {
          "is": "sykur",
          "en": "sugar",
          "nl": "suiker",
          "hint": "SI-kur",
          "example": {
            "is": "Þetta er {sykur}.",
            "nl": "Dit is suiker.",
            "en": "This is sugar.",
            "options": [
              "sykur",
              "salt",
              "pipar"
            ],
            "hint": "THEH-ta er SI-kur"
          }
        },
        {
          "is": "salt",
          "en": "salt",
          "nl": "zout",
          "hint": "sahlt",
          "example": {
            "is": "Þetta er {salt}.",
            "nl": "Dit is zout.",
            "en": "This is salt.",
            "options": [
              "salt",
              "sykur",
              "pipar"
            ],
            "hint": "THEH-ta er sahlt"
          }
        },
        {
          "is": "pipar",
          "en": "pepper",
          "nl": "peper",
          "hint": "PI-par",
          "example": {
            "is": "Þetta er {pipar}.",
            "nl": "Dit is peper.",
            "en": "This is pepper.",
            "options": [
              "pipar",
              "salt",
              "sykur"
            ],
            "hint": "THEH-ta er PI-par"
          }
        },
        {
          "is": "te",
          "en": "tea",
          "nl": "thee",
          "hint": "teh",
          "example": {
            "is": "Þetta er {te}.",
            "nl": "Dit is thee.",
            "en": "This is tea.",
            "options": [
              "te",
              "kaffi",
              "safi"
            ],
            "hint": "THEH-ta er teh"
          }
        },
        {
          "is": "safi",
          "en": "juice",
          "nl": "sap",
          "hint": "SAH-vi",
          "example": {
            "is": "Þetta er {safi}.",
            "nl": "Dit is sap.",
            "en": "This is juice.",
            "options": [
              "safi",
              "vatn",
              "mjólk"
            ],
            "hint": "THEH-ta er SAH-vi"
          }
        },
        {
          "is": "vín",
          "en": "wine",
          "nl": "wijn",
          "hint": "veen",
          "example": {
            "is": "Þetta er {vín}.",
            "nl": "Dit is wijn.",
            "en": "This is wine.",
            "options": [
              "vín",
              "bjór",
              "safi"
            ],
            "hint": "THEH-ta er veen"
          }
        }
      ]
    },
    {
      "id": "animals",
      "title": {
        "en": "Animals",
        "nl": "Dieren"
      },
      "items": [
        {
          "is": "dýr",
          "en": "animal",
          "nl": "dier",
          "hint": "deer",
          "example": {
            "is": "Þetta er {dýr}.",
            "nl": "Dit is een dier.",
            "en": "This is an animal.",
            "options": [
              "dýr",
              "hundur",
              "köttur"
            ],
            "hint": "THEH-ta er deer"
          }
        },
        {
          "is": "hundur",
          "en": "dog",
          "nl": "hond",
          "hint": "HUN-dur",
          "example": {
            "is": "Þetta er {hundur}.",
            "nl": "Dit is een hond.",
            "en": "This is a dog.",
            "options": [
              "hundur",
              "köttur",
              "hestur"
            ],
            "hint": "THEH-ta er HUN-dur"
          }
        },
        {
          "is": "köttur",
          "en": "cat",
          "nl": "kat",
          "hint": "KUR-tur",
          "example": {
            "is": "Þetta er {köttur}.",
            "nl": "Dit is een kat.",
            "en": "This is a cat.",
            "options": [
              "köttur",
              "hundur",
              "kanína"
            ],
            "hint": "THEH-ta er KUR-tur"
          }
        },
        {
          "is": "hestur",
          "en": "horse (Icelandic horse)",
          "nl": "paard (IJslands paard)",
          "hint": "HES-tur",
          "example": {
            "is": "Þetta er {hestur}.",
            "nl": "Dit is een paard.",
            "en": "This is a horse.",
            "options": [
              "hestur",
              "hundur",
              "sauðfé"
            ],
            "hint": "THEH-ta er HES-tur"
          }
        },
        {
          "is": "kind / sauðfé",
          "en": "sheep",
          "nl": "schaap",
          "hint": "kind / SOYTH-fyeh",
          "example": {
            "is": "Þetta er {kind}.",
            "nl": "Dit is een schaap.",
            "en": "This is a sheep.",
            "options": [
              "kind",
              "hestur",
              "hundur"
            ],
            "hint": "THEH-ta er kind"
          }
        },
        {
          "is": "fugl",
          "en": "bird",
          "nl": "vogel",
          "hint": "FIH-kl",
          "example": {
            "is": "Þetta er {fugl}.",
            "nl": "Dit is een vogel.",
            "en": "This is a bird.",
            "options": [
              "fugl",
              "lundi",
              "hvalur"
            ],
            "hint": "THEH-ta er FIH-kl"
          }
        },
        {
          "is": "lundi",
          "en": "puffin",
          "nl": "papegaaiduiker",
          "hint": "LUN-di",
          "example": {
            "is": "Þetta er {lundi}.",
            "nl": "Dit is een papegaaiduiker.",
            "en": "This is a puffin.",
            "options": [
              "lundi",
              "fugl",
              "selur"
            ],
            "hint": "THEH-ta er LUN-di"
          }
        },
        {
          "is": "hvalur",
          "en": "whale",
          "nl": "walvis",
          "hint": "KVAH-lur",
          "example": {
            "is": "Þetta er {hvalur}.",
            "nl": "Dit is een walvis.",
            "en": "This is a whale.",
            "options": [
              "hvalur",
              "selur",
              "fiskur"
            ],
            "hint": "THEH-ta er KVAH-lur"
          }
        },
        {
          "is": "selur",
          "en": "seal",
          "nl": "zeehond",
          "hint": "SEH-lur",
          "example": {
            "is": "Þetta er {selur}.",
            "nl": "Dit is een zeehond.",
            "en": "This is a seal.",
            "options": [
              "selur",
              "hvalur",
              "refur"
            ],
            "hint": "THEH-ta er SEH-lur"
          }
        },
        {
          "is": "refur",
          "en": "(arctic) fox",
          "nl": "(poolvos)",
          "hint": "REH-vur",
          "example": {
            "is": "Þetta er {refur}.",
            "nl": "Dit is een vos.",
            "en": "This is a fox.",
            "options": [
              "refur",
              "hundur",
              "mús"
            ],
            "hint": "THEH-ta er REH-vur"
          }
        },
        {
          "is": "mús",
          "en": "mouse",
          "nl": "muis",
          "hint": "moos",
          "example": {
            "is": "Þetta er {mús}.",
            "nl": "Dit is een muis.",
            "en": "This is a mouse.",
            "options": [
              "mús",
              "refur",
              "kanína"
            ],
            "hint": "THEH-ta er moos"
          }
        },
        {
          "is": "kanína",
          "en": "rabbit",
          "nl": "konijn",
          "hint": "kah-NEE-na",
          "example": {
            "is": "Þetta er {kanína}.",
            "nl": "Dit is een konijn.",
            "en": "This is a rabbit.",
            "options": [
              "kanína",
              "mús",
              "köttur"
            ],
            "hint": "THEH-ta er kah-NEE-na"
          }
        }
      ]
    },
    {
      "id": "nature_iceland",
      "title": {
        "en": "Nature & Icelandic landscape",
        "nl": "Natuur & IJslands landschap"
      },
      "items": [
        {
          "is": "norðurljós",
          "en": "northern lights",
          "nl": "noorderlicht",
          "hint": "NOR-thur-lyohs",
          "example": {
            "is": "Þetta eru {norðurljós}.",
            "nl": "Dit is noorderlicht.",
            "en": "This is the northern lights.",
            "options": [
              "norðurljós",
              "jökull",
              "eldfjall"
            ],
            "hint": "THEH-ta EH-ru NOR-thur-lyohs"
          }
        },
        {
          "is": "jökull",
          "en": "glacier",
          "nl": "gletsjer",
          "hint": "YUR-kutl",
          "example": {
            "is": "Þetta er {jökull}.",
            "nl": "Dit is een gletsjer.",
            "en": "This is a glacier.",
            "options": [
              "jökull",
              "eldfjall",
              "fjall"
            ],
            "hint": "THEH-ta er YUR-kutl"
          }
        },
        {
          "is": "eldfjall",
          "en": "volcano",
          "nl": "vulkaan",
          "hint": "ELD-fyatl",
          "example": {
            "is": "Þetta er {eldfjall}.",
            "nl": "Dit is een vulkaan.",
            "en": "This is a volcano.",
            "options": [
              "eldfjall",
              "jökull",
              "fjall"
            ],
            "hint": "THEH-ta er ELD-fyatl"
          }
        },
        {
          "is": "hver",
          "en": "hot spring",
          "nl": "hete bron",
          "hint": "kver",
          "example": {
            "is": "Þetta er {hver}.",
            "nl": "Dit is een hete bron.",
            "en": "This is a hot spring.",
            "options": [
              "hver",
              "foss",
              "jökull"
            ],
            "hint": "THEH-ta er kver"
          }
        },
        {
          "is": "foss",
          "en": "waterfall",
          "nl": "waterval",
          "hint": "fohs",
          "example": {
            "is": "Þetta er {foss}.",
            "nl": "Dit is een waterval.",
            "en": "This is a waterfall.",
            "options": [
              "foss",
              "hver",
              "á"
            ],
            "hint": "THEH-ta er fohs"
          }
        },
        {
          "is": "fjall",
          "en": "mountain",
          "nl": "berg",
          "hint": "fyatl",
          "example": {
            "is": "Þetta er {fjall}.",
            "nl": "Dit is een berg.",
            "en": "This is a mountain.",
            "options": [
              "fjall",
              "jökull",
              "hraun"
            ],
            "hint": "THEH-ta er fyatl"
          }
        },
        {
          "is": "hraun",
          "en": "lava field",
          "nl": "lavaveld",
          "hint": "hroyn",
          "example": {
            "is": "Þetta er {hraun}.",
            "nl": "Dit is een lavaveld.",
            "en": "This is a lava field.",
            "options": [
              "hraun",
              "fjall",
              "strönd"
            ],
            "hint": "THEH-ta er hroyn"
          }
        },
        {
          "is": "strönd",
          "en": "beach",
          "nl": "strand",
          "hint": "strurnd",
          "example": {
            "is": "Þetta er {strönd}.",
            "nl": "Dit is een strand.",
            "en": "This is a beach.",
            "options": [
              "strönd",
              "haf",
              "á"
            ],
            "hint": "THEH-ta er strurnd"
          }
        },
        {
          "is": "haf / sjór",
          "en": "sea / ocean",
          "nl": "zee / oceaan",
          "hint": "hahv / syohr",
          "example": {
            "is": "Þetta er {haf}.",
            "nl": "Dit is een zee.",
            "en": "This is a sea.",
            "options": [
              "haf",
              "á",
              "vatn"
            ],
            "hint": "THEH-ta er hahv"
          }
        },
        {
          "is": "á",
          "en": "river",
          "nl": "rivier",
          "hint": "ow",
          "example": {
            "is": "Þetta er {á}.",
            "nl": "Dit is een rivier.",
            "en": "This is a river.",
            "options": [
              "á",
              "vatn",
              "haf"
            ],
            "hint": "THEH-ta er ow"
          }
        },
        {
          "is": "vatn",
          "en": "lake (also 'water')",
          "nl": "meer (ook 'water')",
          "hint": "vahtn",
          "example": {
            "is": "Þetta er {vatn}.",
            "nl": "Dit is een meer.",
            "en": "This is a lake.",
            "options": [
              "vatn",
              "á",
              "haf"
            ],
            "hint": "THEH-ta er vahtn"
          }
        },
        {
          "is": "hellir",
          "en": "cave",
          "nl": "grot",
          "hint": "HEH-tlir",
          "example": {
            "is": "Þetta er {hellir}.",
            "nl": "Dit is een grot.",
            "en": "This is a cave.",
            "options": [
              "hellir",
              "eyja",
              "fjall"
            ],
            "hint": "THEH-ta er HEH-tlir"
          }
        },
        {
          "is": "eyja",
          "en": "island",
          "nl": "eiland",
          "hint": "AY-ya",
          "example": {
            "is": "Þetta er {eyja}.",
            "nl": "Dit is een eiland.",
            "en": "This is an island.",
            "options": [
              "eyja",
              "hellir",
              "strönd"
            ],
            "hint": "THEH-ta er AY-ya"
          }
        },
        {
          "is": "sveitin",
          "en": "the countryside",
          "nl": "het platteland",
          "hint": "SVAY-tin",
          "example": {
            "is": "Þetta er {sveitin}.",
            "nl": "Dit is het platteland.",
            "en": "This is the countryside.",
            "options": [
              "sveitin",
              "borgin",
              "eyjan"
            ],
            "hint": "THEH-ta er SVAY-tin"
          }
        }
      ]
    },
    {
      "id": "weather_seasons",
      "title": {
        "en": "Weather & seasons",
        "nl": "Weer & seizoenen"
      },
      "items": [
        {
          "is": "veður",
          "en": "weather",
          "nl": "weer",
          "hint": "VEH-thur",
          "example": {
            "is": "{Veðrið} er gott í dag.",
            "nl": "Het weer is goed vandaag.",
            "en": "The weather is good today.",
            "options": [
              "Veðrið",
              "Húsið",
              "Kjötið"
            ],
            "hint": "VEH-thrith er goht ee dahg"
          }
        },
        {
          "is": "Það er kalt",
          "en": "It's cold",
          "nl": "Het is koud",
          "hint": "thath er kahlt",
          "example": {
            "is": "Hún segir: \"{Það er kalt}.\"",
            "nl": "Zij zegt: \"Het is koud.\"",
            "en": "She says: \"It's cold.\"",
            "options": [
              "Það er kalt",
              "Það er hlýtt",
              "Það rignir"
            ],
            "hint": "hoon SEH-gir: \"thath er kahlt\""
          }
        },
        {
          "is": "Það er hlýtt",
          "en": "It's warm",
          "nl": "Het is warm",
          "hint": "thath er hleet",
          "example": {
            "is": "Hann segir: \"{Það er hlýtt}.\"",
            "nl": "Hij zegt: \"Het is warm.\"",
            "en": "He says: \"It's warm.\"",
            "options": [
              "Það er hlýtt",
              "Það er kalt",
              "Það snjóar"
            ],
            "hint": "hahn SEH-gir: \"thath er hleet\""
          }
        },
        {
          "is": "Það er rok",
          "en": "It's windy",
          "nl": "Het is winderig",
          "hint": "thath er rohk",
          "example": {
            "is": "Hún segir: \"{Það er rok}.\"",
            "nl": "Zij zegt: \"Het is winderig.\"",
            "en": "She says: \"It's windy.\"",
            "options": [
              "Það er rok",
              "Það rignir",
              "Það snjóar"
            ],
            "hint": "hoon SEH-gir: \"thath er rohk\""
          }
        },
        {
          "is": "Það rignir",
          "en": "It's raining",
          "nl": "Het regent",
          "hint": "thath RIG-nir",
          "example": {
            "is": "Hann segir: \"{Það rignir}.\"",
            "nl": "Hij zegt: \"Het regent.\"",
            "en": "He says: \"It's raining.\"",
            "options": [
              "Það rignir",
              "Það snjóar",
              "Það er rok"
            ],
            "hint": "hahn SEH-gir: \"thath RIG-nir\""
          }
        },
        {
          "is": "Það snjóar",
          "en": "It's snowing",
          "nl": "Het sneeuwt",
          "hint": "thath SNYOH-ar",
          "example": {
            "is": "Hún segir: \"{Það snjóar}.\"",
            "nl": "Zij zegt: \"Het sneeuwt.\"",
            "en": "She says: \"It's snowing.\"",
            "options": [
              "Það snjóar",
              "Það rignir",
              "Sólin skín"
            ],
            "hint": "hoon SEH-gir: \"thath SNYOH-ar\""
          }
        },
        {
          "is": "Sólin skín",
          "en": "The sun is shining",
          "nl": "De zon schijnt",
          "hint": "SOH-lin skeen",
          "example": {
            "is": "Hann segir: \"{Sólin skín}.\"",
            "nl": "Hij zegt: \"De zon schijnt.\"",
            "en": "He says: \"The sun is shining.\"",
            "options": [
              "Sólin skín",
              "Það rignir",
              "Það er skýjað"
            ],
            "hint": "hahn SEH-gir: \"SOH-lin skeen\""
          }
        },
        {
          "is": "skýjað",
          "en": "cloudy",
          "nl": "bewolkt",
          "hint": "SKEE-yath",
          "example": {
            "is": "Það er {skýjað} úti.",
            "nl": "Het is bewolkt buiten.",
            "en": "It's cloudy outside.",
            "options": [
              "skýjað",
              "rok",
              "þoka"
            ],
            "hint": "thath er SKEE-yath OO-ti"
          }
        },
        {
          "is": "þoka",
          "en": "fog",
          "nl": "mist",
          "hint": "THOH-ka",
          "example": {
            "is": "Það er mikil {þoka} núna.",
            "nl": "Er is nu veel mist.",
            "en": "There's a lot of fog now.",
            "options": [
              "þoka",
              "rigning",
              "snjór"
            ],
            "hint": "thath er MI-kil THOH-ka NOO-na"
          }
        },
        {
          "is": "stormur",
          "en": "storm",
          "nl": "storm",
          "hint": "STOR-mur",
          "example": {
            "is": "Það er mikill {stormur} núna.",
            "nl": "Er is nu een grote storm.",
            "en": "There's a big storm now.",
            "options": [
              "stormur",
              "vindur",
              "rigning"
            ],
            "hint": "thath er MI-kitl STOR-mur NOO-na"
          }
        },
        {
          "is": "sumar",
          "en": "summer",
          "nl": "zomer",
          "hint": "SU-mar",
          "example": {
            "is": "{Sumarið} er stutt á Íslandi.",
            "nl": "De zomer is kort in IJsland.",
            "en": "Summer is short in Iceland.",
            "options": [
              "Sumarið",
              "Veturinn",
              "Vorið"
            ],
            "hint": "SU-mar-ith er stuht ow EES-lan-di"
          }
        },
        {
          "is": "vetur",
          "en": "winter",
          "nl": "winter",
          "hint": "VEH-tur",
          "example": {
            "is": "{Veturinn} er kaldur á Íslandi.",
            "nl": "De winter is koud in IJsland.",
            "en": "Winter is cold in Iceland.",
            "options": [
              "Veturinn",
              "Sumarið",
              "Haustið"
            ],
            "hint": "VEH-tu-rin er KAHL-dur ow EES-lan-di"
          }
        },
        {
          "is": "vor",
          "en": "spring",
          "nl": "lente",
          "hint": "vor",
          "example": {
            "is": "{Vorið} er fallegt hér.",
            "nl": "De lente is mooi hier.",
            "en": "Spring is beautiful here.",
            "options": [
              "Vorið",
              "Haustið",
              "Sumarið"
            ],
            "hint": "VOR-ith er FAH-lekt hyer"
          }
        },
        {
          "is": "haust",
          "en": "autumn",
          "nl": "herfst",
          "hint": "hoyst",
          "example": {
            "is": "{Haustið} er kalt hér.",
            "nl": "De herfst is koud hier.",
            "en": "Autumn is cold here.",
            "options": [
              "Haustið",
              "Vorið",
              "Sumarið"
            ],
            "hint": "HOYST-ith er kahlt hyer"
          }
        }
      ]
    },
    {
      "id": "months",
      "title": {
        "en": "Months",
        "nl": "Maanden"
      },
      "items": [
        {
          "is": "janúar",
          "en": "January",
          "nl": "januari",
          "hint": "YAH-noo-ar",
          "example": {
            "is": "Mánuðurinn heitir {janúar}.",
            "nl": "De maand heet januari.",
            "en": "The month is called January.",
            "options": [
              "janúar",
              "febrúar",
              "mars"
            ],
            "hint": "MOW-nu-thu-rin HAY-tir YAH-noo-ar"
          }
        },
        {
          "is": "febrúar",
          "en": "February",
          "nl": "februari",
          "hint": "FEB-roo-ar",
          "example": {
            "is": "Mánuðurinn heitir {febrúar}.",
            "nl": "De maand heet februari.",
            "en": "The month is called February.",
            "options": [
              "febrúar",
              "janúar",
              "mars"
            ],
            "hint": "MOW-nu-thu-rin HAY-tir FEB-roo-ar"
          }
        },
        {
          "is": "mars",
          "en": "March",
          "nl": "maart",
          "hint": "mars",
          "example": {
            "is": "Mánuðurinn heitir {mars}.",
            "nl": "De maand heet maart.",
            "en": "The month is called March.",
            "options": [
              "mars",
              "apríl",
              "febrúar"
            ],
            "hint": "MOW-nu-thu-rin HAY-tir mars"
          }
        },
        {
          "is": "apríl",
          "en": "April",
          "nl": "april",
          "hint": "AH-preel",
          "example": {
            "is": "Mánuðurinn heitir {apríl}.",
            "nl": "De maand heet april.",
            "en": "The month is called April.",
            "options": [
              "apríl",
              "mars",
              "maí"
            ],
            "hint": "MOW-nu-thu-rin HAY-tir AH-preel"
          }
        },
        {
          "is": "maí",
          "en": "May",
          "nl": "mei",
          "hint": "MAH-ee",
          "example": {
            "is": "Mánuðurinn heitir {maí}.",
            "nl": "De maand heet mei.",
            "en": "The month is called May.",
            "options": [
              "maí",
              "apríl",
              "júní"
            ],
            "hint": "MOW-nu-thu-rin HAY-tir MAH-ee"
          }
        },
        {
          "is": "júní",
          "en": "June",
          "nl": "juni",
          "hint": "YOO-nee",
          "example": {
            "is": "Mánuðurinn heitir {júní}.",
            "nl": "De maand heet juni.",
            "en": "The month is called June.",
            "options": [
              "júní",
              "maí",
              "júlí"
            ],
            "hint": "MOW-nu-thu-rin HAY-tir YOO-nee"
          }
        },
        {
          "is": "júlí",
          "en": "July",
          "nl": "juli",
          "hint": "YOO-lee",
          "example": {
            "is": "Mánuðurinn heitir {júlí}.",
            "nl": "De maand heet juli.",
            "en": "The month is called July.",
            "options": [
              "júlí",
              "júní",
              "ágúst"
            ],
            "hint": "MOW-nu-thu-rin HAY-tir YOO-lee"
          }
        },
        {
          "is": "ágúst",
          "en": "August",
          "nl": "augustus",
          "hint": "OW-goost",
          "example": {
            "is": "Mánuðurinn heitir {ágúst}.",
            "nl": "De maand heet augustus.",
            "en": "The month is called August.",
            "options": [
              "ágúst",
              "júlí",
              "september"
            ],
            "hint": "MOW-nu-thu-rin HAY-tir OW-goost"
          }
        },
        {
          "is": "september",
          "en": "September",
          "nl": "september",
          "hint": "sep-TEM-ber",
          "example": {
            "is": "Mánuðurinn heitir {september}.",
            "nl": "De maand heet september.",
            "en": "The month is called September.",
            "options": [
              "september",
              "ágúst",
              "október"
            ],
            "hint": "MOW-nu-thu-rin HAY-tir sep-TEM-ber"
          }
        },
        {
          "is": "október",
          "en": "October",
          "nl": "oktober",
          "hint": "ohk-TOH-ber",
          "example": {
            "is": "Mánuðurinn heitir {október}.",
            "nl": "De maand heet oktober.",
            "en": "The month is called October.",
            "options": [
              "október",
              "september",
              "nóvember"
            ],
            "hint": "MOW-nu-thu-rin HAY-tir ohk-TOH-ber"
          }
        },
        {
          "is": "nóvember",
          "en": "November",
          "nl": "november",
          "hint": "noh-VEM-ber",
          "example": {
            "is": "Mánuðurinn heitir {nóvember}.",
            "nl": "De maand heet november.",
            "en": "The month is called November.",
            "options": [
              "nóvember",
              "október",
              "desember"
            ],
            "hint": "MOW-nu-thu-rin HAY-tir noh-VEM-ber"
          }
        },
        {
          "is": "desember",
          "en": "December",
          "nl": "december",
          "hint": "deh-SEM-ber",
          "example": {
            "is": "Mánuðurinn heitir {desember}.",
            "nl": "De maand heet december.",
            "en": "The month is called December.",
            "options": [
              "desember",
              "nóvember",
              "janúar"
            ],
            "hint": "MOW-nu-thu-rin HAY-tir deh-SEM-ber"
          }
        }
      ]
    },
    {
      "id": "days_time",
      "title": {
        "en": "Days & time",
        "nl": "Dagen & tijd"
      },
      "items": [
        {
          "is": "mánudagur",
          "en": "Monday",
          "nl": "maandag",
          "hint": "MOW-nu-dah-gur",
          "example": {
            "is": "Í dag er {mánudagur}.",
            "nl": "Vandaag is het maandag.",
            "en": "Today is Monday.",
            "options": [
              "mánudagur",
              "þriðjudagur",
              "sunnudagur"
            ],
            "hint": "ee dahg er MOW-nu-dah-gur"
          }
        },
        {
          "is": "þriðjudagur",
          "en": "Tuesday",
          "nl": "dinsdag",
          "hint": "THRITH-yu-dah-gur",
          "example": {
            "is": "Í dag er {þriðjudagur}.",
            "nl": "Vandaag is het dinsdag.",
            "en": "Today is Tuesday.",
            "options": [
              "þriðjudagur",
              "mánudagur",
              "miðvikudagur"
            ],
            "hint": "ee dahg er THRITH-yu-dah-gur"
          }
        },
        {
          "is": "miðvikudagur",
          "en": "Wednesday",
          "nl": "woensdag",
          "hint": "MITH-vi-ku-dah-gur",
          "example": {
            "is": "Í dag er {miðvikudagur}.",
            "nl": "Vandaag is het woensdag.",
            "en": "Today is Wednesday.",
            "options": [
              "miðvikudagur",
              "þriðjudagur",
              "fimmtudagur"
            ],
            "hint": "ee dahg er MITH-vi-ku-dah-gur"
          }
        },
        {
          "is": "fimmtudagur",
          "en": "Thursday",
          "nl": "donderdag",
          "hint": "FIM-tu-dah-gur",
          "example": {
            "is": "Í dag er {fimmtudagur}.",
            "nl": "Vandaag is het donderdag.",
            "en": "Today is Thursday.",
            "options": [
              "fimmtudagur",
              "miðvikudagur",
              "föstudagur"
            ],
            "hint": "ee dahg er FIM-tu-dah-gur"
          }
        },
        {
          "is": "föstudagur",
          "en": "Friday",
          "nl": "vrijdag",
          "hint": "FURS-tu-dah-gur",
          "example": {
            "is": "Í dag er {föstudagur}.",
            "nl": "Vandaag is het vrijdag.",
            "en": "Today is Friday.",
            "options": [
              "föstudagur",
              "fimmtudagur",
              "laugardagur"
            ],
            "hint": "ee dahg er FURS-tu-dah-gur"
          }
        },
        {
          "is": "laugardagur",
          "en": "Saturday",
          "nl": "zaterdag",
          "hint": "LOY-gar-dah-gur",
          "example": {
            "is": "Í dag er {laugardagur}.",
            "nl": "Vandaag is het zaterdag.",
            "en": "Today is Saturday.",
            "options": [
              "laugardagur",
              "föstudagur",
              "sunnudagur"
            ],
            "hint": "ee dahg er LOY-gar-dah-gur"
          }
        },
        {
          "is": "sunnudagur",
          "en": "Sunday",
          "nl": "zondag",
          "hint": "SUH-nu-dah-gur",
          "example": {
            "is": "Í dag er {sunnudagur}.",
            "nl": "Vandaag is het zondag.",
            "en": "Today is Sunday.",
            "options": [
              "sunnudagur",
              "laugardagur",
              "mánudagur"
            ],
            "hint": "ee dahg er SUH-nu-dah-gur"
          }
        },
        {
          "is": "í dag",
          "en": "today",
          "nl": "vandaag",
          "hint": "ee dahg",
          "example": {
            "is": "Ég er í fríi {í dag}.",
            "nl": "Ik ben vandaag vrij.",
            "en": "I am on vacation today.",
            "options": [
              "í dag",
              "á morgun",
              "í gær"
            ],
            "hint": "yeh er ee FREE-i ee dahg"
          }
        },
        {
          "is": "á morgun",
          "en": "tomorrow",
          "nl": "morgen",
          "hint": "ow MOR-gun",
          "example": {
            "is": "Ég fer heim {á morgun}.",
            "nl": "Ik ga morgen naar huis.",
            "en": "I go home tomorrow.",
            "options": [
              "á morgun",
              "í dag",
              "í gær"
            ],
            "hint": "yeh fer haym ow MOR-gun"
          }
        },
        {
          "is": "í gær",
          "en": "yesterday",
          "nl": "gisteren",
          "hint": "ee gair",
          "example": {
            "is": "Það rigndi {í gær}.",
            "nl": "Het regende gisteren.",
            "en": "It rained yesterday.",
            "options": [
              "í gær",
              "í dag",
              "á morgun"
            ],
            "hint": "thath RIG-ndi ee gair"
          }
        },
        {
          "is": "í kvöld",
          "en": "tonight",
          "nl": "vanavond",
          "hint": "ee kvurld",
          "example": {
            "is": "Við borðum saman {í kvöld}.",
            "nl": "We eten vanavond samen.",
            "en": "We eat together tonight.",
            "options": [
              "í kvöld",
              "í dag",
              "í gær"
            ],
            "hint": "vith BOR-thum SAH-man ee kvurld"
          }
        },
        {
          "is": "í vikunni",
          "en": "this week",
          "nl": "deze week",
          "hint": "ee VI-ku-ni",
          "example": {
            "is": "Ég hitti hana {í vikunni}.",
            "nl": "Ik ontmoet haar deze week.",
            "en": "I meet her this week.",
            "options": [
              "í vikunni",
              "í dag",
              "á morgun"
            ],
            "hint": "yeh HIH-ti HAH-na ee VI-ku-ni"
          }
        },
        {
          "is": "Hvað er klukkan?",
          "en": "What time is it?",
          "nl": "Hoe laat is het?",
          "hint": "kvath er KLUH-kan",
          "example": {
            "is": "Barnið spyr: \"{Hvað er klukkan?}\"",
            "nl": "Het kind vraagt: \"Hoe laat is het?\"",
            "en": "The child asks: \"What time is it?\"",
            "options": [
              "Hvað er klukkan?",
              "Hvað heitir þú?",
              "Hvar er...?"
            ],
            "hint": "BAR-nith spir: \"kvath er KLUH-kan?\""
          }
        },
        {
          "is": "klukkutími",
          "en": "hour",
          "nl": "uur",
          "hint": "KLUH-ku-tee-mi",
          "example": {
            "is": "Þetta tekur einn {klukkutíma}.",
            "nl": "Dit duurt een uur.",
            "en": "This takes one hour.",
            "options": [
              "klukkutíma",
              "mínútu",
              "viku"
            ],
            "hint": "THEH-ta TEH-kur AYN KLUH-ku-tee-ma"
          }
        },
        {
          "is": "mínúta",
          "en": "minute",
          "nl": "minuut",
          "hint": "mee-NOO-ta",
          "example": {
            "is": "Þetta tekur eina {mínútu}.",
            "nl": "Dit duurt een minuut.",
            "en": "This takes one minute.",
            "options": [
              "mínútu",
              "klukkutíma",
              "viku"
            ],
            "hint": "THEH-ta TEH-kur AY-na mee-NOO-tu"
          }
        },
        {
          "is": "vika",
          "en": "week",
          "nl": "week",
          "hint": "VI-ka",
          "example": {
            "is": "Þetta tekur eina {viku}.",
            "nl": "Dit duurt een week.",
            "en": "This takes one week.",
            "options": [
              "viku",
              "mínútu",
              "klukkutíma"
            ],
            "hint": "THEH-ta TEH-kur AY-na VI-ku"
          }
        }
      ]
    },
    {
      "id": "common_verbs",
      "title": {
        "en": "Common verbs",
        "nl": "Veelvoorkomende werkwoorden"
      },
      "items": [
        {
          "is": "að vera",
          "en": "to be",
          "nl": "zijn",
          "hint": "ath VEH-ra",
          "example": {
            "is": "Ég ætla að {vera} hér.",
            "nl": "Ik ga hier zijn.",
            "en": "I'm going to be here.",
            "options": [
              "vera",
              "fara",
              "koma"
            ],
            "hint": "yeh AI-tla ath VEH-ra hyer"
          }
        },
        {
          "is": "að hafa",
          "en": "to have",
          "nl": "hebben",
          "hint": "ath HAH-va",
          "example": {
            "is": "Ég ætla að {hafa} gaman.",
            "nl": "Ik ga plezier hebben.",
            "en": "I'm going to have fun.",
            "options": [
              "hafa",
              "fara",
              "vita"
            ],
            "hint": "yeh AI-tla ath HAH-va GAH-man"
          }
        },
        {
          "is": "að fara",
          "en": "to go",
          "nl": "gaan",
          "hint": "ath FAH-ra",
          "example": {
            "is": "Ég ætla að {fara} heim.",
            "nl": "Ik ga naar huis gaan.",
            "en": "I'm going to go home.",
            "options": [
              "fara",
              "koma",
              "ganga"
            ],
            "hint": "yeh AI-tla ath FAH-ra haym"
          }
        },
        {
          "is": "að koma",
          "en": "to come",
          "nl": "komen",
          "hint": "ath KOH-ma",
          "example": {
            "is": "Ég ætla að {koma} seinna.",
            "nl": "Ik kom later.",
            "en": "I'm going to come later.",
            "options": [
              "koma",
              "fara",
              "byrja"
            ],
            "hint": "yeh AI-tla ath KOH-ma SAY-na"
          }
        },
        {
          "is": "að borða",
          "en": "to eat",
          "nl": "eten",
          "hint": "ath BOR-tha",
          "example": {
            "is": "Ég ætla að {borða} núna.",
            "nl": "Ik ga nu eten.",
            "en": "I'm going to eat now.",
            "options": [
              "borða",
              "drekka",
              "sofa"
            ],
            "hint": "yeh AI-tla ath BOR-tha NOO-na"
          }
        },
        {
          "is": "að drekka",
          "en": "to drink",
          "nl": "drinken",
          "hint": "ath DREH-ka",
          "example": {
            "is": "Ég ætla að {drekka} vatn.",
            "nl": "Ik ga water drinken.",
            "en": "I'm going to drink water.",
            "options": [
              "drekka",
              "borða",
              "kaupa"
            ],
            "hint": "yeh AI-tla ath DREH-ka vahtn"
          }
        },
        {
          "is": "að sofa",
          "en": "to sleep",
          "nl": "slapen",
          "hint": "ath SOH-va",
          "example": {
            "is": "Ég ætla að {sofa} núna.",
            "nl": "Ik ga nu slapen.",
            "en": "I'm going to sleep now.",
            "options": [
              "sofa",
              "ganga",
              "tala"
            ],
            "hint": "yeh AI-tla ath SOH-va NOO-na"
          }
        },
        {
          "is": "að tala",
          "en": "to speak",
          "nl": "spreken",
          "hint": "ath TAH-la",
          "example": {
            "is": "Ég ætla að {tala} við þig.",
            "nl": "Ik ga met je praten.",
            "en": "I'm going to talk to you.",
            "options": [
              "tala",
              "skilja",
              "heyra"
            ],
            "hint": "yeh AI-tla ath TAH-la vith thig"
          }
        },
        {
          "is": "að skilja",
          "en": "to understand",
          "nl": "begrijpen",
          "hint": "ath SKIL-ya",
          "example": {
            "is": "Ég ætla að {skilja} þetta.",
            "nl": "Ik ga dit begrijpen.",
            "en": "I'm going to understand this.",
            "options": [
              "skilja",
              "vita",
              "finna"
            ],
            "hint": "yeh AI-tla ath SKIL-ya THEH-ta"
          }
        },
        {
          "is": "að sjá",
          "en": "to see",
          "nl": "zien",
          "hint": "ath syow",
          "example": {
            "is": "Ég ætla að {sjá} hana.",
            "nl": "Ik ga haar zien.",
            "en": "I'm going to see her.",
            "options": [
              "sjá",
              "heyra",
              "finna"
            ],
            "hint": "yeh AI-tla ath syow HAH-na"
          }
        },
        {
          "is": "að heyra",
          "en": "to hear",
          "nl": "horen",
          "hint": "ath HAY-ra",
          "example": {
            "is": "Ég ætla að {heyra} í þér.",
            "nl": "Ik bel je nog.",
            "en": "I'm going to call you.",
            "options": [
              "heyra",
              "sjá",
              "tala"
            ],
            "hint": "yeh AI-tla ath HAY-ra ee thyer"
          }
        },
        {
          "is": "að kaupa",
          "en": "to buy",
          "nl": "kopen",
          "hint": "ath KOY-pa",
          "example": {
            "is": "Ég ætla að {kaupa} mjólk.",
            "nl": "Ik ga melk kopen.",
            "en": "I'm going to buy milk.",
            "options": [
              "kaupa",
              "borga",
              "finna"
            ],
            "hint": "yeh AI-tla ath KOY-pa myohlk"
          }
        },
        {
          "is": "að borga",
          "en": "to pay",
          "nl": "betalen",
          "hint": "ath BOR-ga",
          "example": {
            "is": "Ég ætla að {borga} núna.",
            "nl": "Ik ga nu betalen.",
            "en": "I'm going to pay now.",
            "options": [
              "borga",
              "kaupa",
              "fara"
            ],
            "hint": "yeh AI-tla ath BOR-ga NOO-na"
          }
        },
        {
          "is": "að ferðast",
          "en": "to travel",
          "nl": "reizen",
          "hint": "ath FER-thast",
          "example": {
            "is": "Ég ætla að {ferðast} mikið.",
            "nl": "Ik ga veel reizen.",
            "en": "I'm going to travel a lot.",
            "options": [
              "ferðast",
              "keyra",
              "ganga"
            ],
            "hint": "yeh AI-tla ath FER-thast MI-kith"
          }
        },
        {
          "is": "að keyra",
          "en": "to drive",
          "nl": "rijden",
          "hint": "ath KAY-ra",
          "example": {
            "is": "Ég ætla að {keyra} bílinn.",
            "nl": "Ik ga de auto rijden.",
            "en": "I'm going to drive the car.",
            "options": [
              "keyra",
              "ganga",
              "fara"
            ],
            "hint": "yeh AI-tla ath KAY-ra BEE-lin"
          }
        },
        {
          "is": "að ganga",
          "en": "to walk",
          "nl": "lopen",
          "hint": "ath GAHN-ga",
          "example": {
            "is": "Ég ætla að {ganga} heim.",
            "nl": "Ik ga naar huis lopen.",
            "en": "I'm going to walk home.",
            "options": [
              "ganga",
              "keyra",
              "fara"
            ],
            "hint": "yeh AI-tla ath GAHN-ga haym"
          }
        },
        {
          "is": "að vilja",
          "en": "to want",
          "nl": "willen",
          "hint": "ath VIL-ya",
          "example": {
            "is": "Ég veit hvað ég {vil}.",
            "nl": "Ik weet wat ik wil.",
            "en": "I know what I want.",
            "options": [
              "vil",
              "þarf",
              "get"
            ],
            "hint": "yeh vayt kvath yeh vil"
          }
        },
        {
          "is": "að þurfa",
          "en": "to need",
          "nl": "nodig hebben",
          "hint": "ath THUR-va",
          "example": {
            "is": "Ég {þarf} að fara núna.",
            "nl": "Ik moet nu gaan.",
            "en": "I need to go now.",
            "options": [
              "þarf",
              "vil",
              "get"
            ],
            "hint": "yeh tharv ath FAH-ra NOO-na"
          }
        },
        {
          "is": "að geta",
          "en": "to be able to / can",
          "nl": "kunnen",
          "hint": "ath GEH-ta",
          "example": {
            "is": "Ég {get} talað íslensku.",
            "nl": "Ik kan IJslands spreken.",
            "en": "I can speak Icelandic.",
            "options": [
              "get",
              "vil",
              "þarf"
            ],
            "hint": "yeh get TAH-lath EES-len-sku"
          }
        },
        {
          "is": "að vita",
          "en": "to know",
          "nl": "weten",
          "hint": "ath VI-ta",
          "example": {
            "is": "Ég {veit} þetta.",
            "nl": "Ik weet dit.",
            "en": "I know this.",
            "options": [
              "veit",
              "skil",
              "sé"
            ],
            "hint": "yeh vayt THEH-ta"
          }
        },
        {
          "is": "að finna",
          "en": "to find",
          "nl": "vinden",
          "hint": "ath FIH-na",
          "example": {
            "is": "Ég ætla að {finna} hann.",
            "nl": "Ik ga hem vinden.",
            "en": "I'm going to find him.",
            "options": [
              "finna",
              "sjá",
              "kaupa"
            ],
            "hint": "yeh AI-tla ath FIH-na hahn"
          }
        },
        {
          "is": "að byrja",
          "en": "to start",
          "nl": "beginnen",
          "hint": "ath BIR-ya",
          "example": {
            "is": "Ég ætla að {byrja} núna.",
            "nl": "Ik ga nu beginnen.",
            "en": "I'm going to start now.",
            "options": [
              "byrja",
              "fara",
              "koma"
            ],
            "hint": "yeh AI-tla ath BIR-ya NOO-na"
          }
        }
      ]
    },
    {
      "id": "common_adjectives",
      "title": {
        "en": "Common adjectives",
        "nl": "Veelvoorkomende bijvoeglijke naamwoorden"
      },
      "items": [
        {
          "is": "stór",
          "en": "big",
          "nl": "groot",
          "hint": "stohr",
          "example": {
            "is": "Bíllinn er {stór}.",
            "nl": "De auto is groot.",
            "en": "The car is big.",
            "options": [
              "stór",
              "lítill",
              "nýr"
            ],
            "hint": "BEE-tlin er stohr"
          }
        },
        {
          "is": "lítill",
          "en": "small",
          "nl": "klein",
          "hint": "LEE-titl",
          "example": {
            "is": "Bíllinn er {lítill}.",
            "nl": "De auto is klein.",
            "en": "The car is small.",
            "options": [
              "lítill",
              "stór",
              "gamall"
            ],
            "hint": "BEE-tlin er LEE-titl"
          }
        },
        {
          "is": "góður",
          "en": "good",
          "nl": "goed",
          "hint": "GOH-thur",
          "example": {
            "is": "Bíllinn er {góður}.",
            "nl": "De auto is goed.",
            "en": "The car is good.",
            "options": [
              "góður",
              "slæmur",
              "gamall"
            ],
            "hint": "BEE-tlin er GOH-thur"
          }
        },
        {
          "is": "slæmur",
          "en": "bad",
          "nl": "slecht",
          "hint": "SLAI-mur",
          "example": {
            "is": "Bíllinn er {slæmur}.",
            "nl": "De auto is slecht.",
            "en": "The car is bad.",
            "options": [
              "slæmur",
              "góður",
              "nýr"
            ],
            "hint": "BEE-tlin er SLAI-mur"
          }
        },
        {
          "is": "fallegur",
          "en": "beautiful",
          "nl": "mooi",
          "hint": "FAH-leh-gur",
          "example": {
            "is": "Bíllinn er {fallegur}.",
            "nl": "De auto is mooi.",
            "en": "The car is beautiful.",
            "options": [
              "fallegur",
              "ljótur",
              "stór"
            ],
            "hint": "BEE-tlin er FAH-leh-gur"
          }
        },
        {
          "is": "ljótur",
          "en": "ugly",
          "nl": "lelijk",
          "hint": "LYOH-tur",
          "example": {
            "is": "Bíllinn er {ljótur}.",
            "nl": "De auto is lelijk.",
            "en": "The car is ugly.",
            "options": [
              "ljótur",
              "fallegur",
              "nýr"
            ],
            "hint": "BEE-tlin er LYOH-tur"
          }
        },
        {
          "is": "heitur",
          "en": "hot",
          "nl": "heet",
          "hint": "HAY-tur",
          "example": {
            "is": "Bíllinn er {heitur}.",
            "nl": "De auto is heet.",
            "en": "The car is hot.",
            "options": [
              "heitur",
              "kaldur",
              "nýr"
            ],
            "hint": "BEE-tlin er HAY-tur"
          }
        },
        {
          "is": "kaldur",
          "en": "cold",
          "nl": "koud",
          "hint": "KAHL-dur",
          "example": {
            "is": "Bíllinn er {kaldur}.",
            "nl": "De auto is koud.",
            "en": "The car is cold.",
            "options": [
              "kaldur",
              "heitur",
              "nýr"
            ],
            "hint": "BEE-tlin er KAHL-dur"
          }
        },
        {
          "is": "nýr",
          "en": "new",
          "nl": "nieuw",
          "hint": "neer",
          "example": {
            "is": "Bíllinn er {nýr}.",
            "nl": "De auto is nieuw.",
            "en": "The car is new.",
            "options": [
              "nýr",
              "gamall",
              "dýr"
            ],
            "hint": "BEE-tlin er neer"
          }
        },
        {
          "is": "gamall",
          "en": "old",
          "nl": "oud",
          "hint": "GAH-matl",
          "example": {
            "is": "Bíllinn er {gamall}.",
            "nl": "De auto is oud.",
            "en": "The car is old.",
            "options": [
              "gamall",
              "nýr",
              "ódýr"
            ],
            "hint": "BEE-tlin er GAH-matl"
          }
        },
        {
          "is": "dýr",
          "en": "expensive",
          "nl": "duur",
          "hint": "deer",
          "example": {
            "is": "Bíllinn er {dýr}.",
            "nl": "De auto is duur.",
            "en": "The car is expensive.",
            "options": [
              "dýr",
              "ódýr",
              "nýr"
            ],
            "hint": "BEE-tlin er deer"
          }
        },
        {
          "is": "ódýr",
          "en": "cheap",
          "nl": "goedkoop",
          "hint": "OH-deer",
          "example": {
            "is": "Bíllinn er {ódýr}.",
            "nl": "De auto is goedkoop.",
            "en": "The car is cheap.",
            "options": [
              "ódýr",
              "dýr",
              "gamall"
            ],
            "hint": "BEE-tlin er OH-deer"
          }
        },
        {
          "is": "hraður",
          "en": "fast",
          "nl": "snel",
          "hint": "HRAH-thur",
          "example": {
            "is": "Bíllinn er {hraður}.",
            "nl": "De auto is snel.",
            "en": "The car is fast.",
            "options": [
              "hraður",
              "hægur",
              "gamall"
            ],
            "hint": "BEE-tlin er HRAH-thur"
          }
        },
        {
          "is": "hægur",
          "en": "slow",
          "nl": "langzaam",
          "hint": "HAI-gur",
          "example": {
            "is": "Bíllinn er {hægur}.",
            "nl": "De auto is langzaam.",
            "en": "The car is slow.",
            "options": [
              "hægur",
              "hraður",
              "nýr"
            ],
            "hint": "BEE-tlin er HAI-gur"
          }
        },
        {
          "is": "auðveldur",
          "en": "easy",
          "nl": "makkelijk",
          "hint": "OYTH-vel-dur",
          "example": {
            "is": "Bíllinn er {auðveldur} að keyra.",
            "nl": "De auto is makkelijk te rijden.",
            "en": "The car is easy to drive.",
            "options": [
              "auðveldur",
              "erfiður",
              "hraður"
            ],
            "hint": "BEE-tlin er OYTH-vel-dur ath KAY-ra"
          }
        },
        {
          "is": "erfiður",
          "en": "difficult",
          "nl": "moeilijk",
          "hint": "ER-vi-thur",
          "example": {
            "is": "Bíllinn er {erfiður} að keyra.",
            "nl": "De auto is moeilijk te rijden.",
            "en": "The car is difficult to drive.",
            "options": [
              "erfiður",
              "auðveldur",
              "hraður"
            ],
            "hint": "BEE-tlin er ER-vi-thur ath KAY-ra"
          }
        },
        {
          "is": "langur",
          "en": "long",
          "nl": "lang",
          "hint": "LAHN-gur",
          "example": {
            "is": "Vegurinn er {langur}.",
            "nl": "De weg is lang.",
            "en": "The road is long.",
            "options": [
              "langur",
              "stuttur",
              "hraður"
            ],
            "hint": "VEH-gu-rin er LAHN-gur"
          }
        },
        {
          "is": "stuttur",
          "en": "short",
          "nl": "kort",
          "hint": "STUH-tur",
          "example": {
            "is": "Vegurinn er {stuttur}.",
            "nl": "De weg is kort.",
            "en": "The road is short.",
            "options": [
              "stuttur",
              "langur",
              "hraður"
            ],
            "hint": "VEH-gu-rin er STUH-tur"
          }
        }
      ]
    },
    {
      "id": "feelings",
      "title": {
        "en": "Feelings",
        "nl": "Gevoelens"
      },
      "items": [
        {
          "is": "glaður",
          "en": "happy",
          "nl": "blij",
          "hint": "GLAH-thur",
          "example": {
            "is": "Ég er {glaður}.",
            "nl": "Ik ben blij.",
            "en": "I am happy.",
            "options": [
              "glaður",
              "leiður",
              "þreyttur"
            ],
            "hint": "yeh er GLAH-thur"
          }
        },
        {
          "is": "leiður",
          "en": "sad",
          "nl": "verdrietig",
          "hint": "LAY-thur",
          "example": {
            "is": "Ég er {leiður}.",
            "nl": "Ik ben verdrietig.",
            "en": "I am sad.",
            "options": [
              "leiður",
              "glaður",
              "reiður"
            ],
            "hint": "yeh er LAY-thur"
          }
        },
        {
          "is": "hræddur",
          "en": "scared",
          "nl": "bang",
          "hint": "HRAI-dur",
          "example": {
            "is": "Ég er {hræddur}.",
            "nl": "Ik ben bang.",
            "en": "I am scared.",
            "options": [
              "hræddur",
              "reiður",
              "glaður"
            ],
            "hint": "yeh er HRAI-dur"
          }
        },
        {
          "is": "reiður",
          "en": "angry",
          "nl": "boos",
          "hint": "RAY-thur",
          "example": {
            "is": "Ég er {reiður}.",
            "nl": "Ik ben boos.",
            "en": "I am angry.",
            "options": [
              "reiður",
              "glaður",
              "leiður"
            ],
            "hint": "yeh er RAY-thur"
          }
        },
        {
          "is": "spenntur",
          "en": "excited",
          "nl": "opgewonden",
          "hint": "SPEN-tur",
          "example": {
            "is": "Ég er {spenntur}.",
            "nl": "Ik ben opgewonden.",
            "en": "I am excited.",
            "options": [
              "spenntur",
              "þreyttur",
              "glaður"
            ],
            "hint": "yeh er SPEN-tur"
          }
        },
        {
          "is": "þreyttur",
          "en": "tired",
          "nl": "moe",
          "hint": "THRAY-tur",
          "example": {
            "is": "Ég er {þreyttur}.",
            "nl": "Ik ben moe.",
            "en": "I am tired.",
            "options": [
              "þreyttur",
              "svangur",
              "glaður"
            ],
            "hint": "yeh er THRAY-tur"
          }
        },
        {
          "is": "svangur",
          "en": "hungry",
          "nl": "hongerig",
          "hint": "SVAHN-gur",
          "example": {
            "is": "Ég er {svangur}.",
            "nl": "Ik ben hongerig.",
            "en": "I am hungry.",
            "options": [
              "svangur",
              "þyrstur",
              "þreyttur"
            ],
            "hint": "yeh er SVAHN-gur"
          }
        },
        {
          "is": "þyrstur",
          "en": "thirsty",
          "nl": "dorstig",
          "hint": "THIR-stur",
          "example": {
            "is": "Ég er {þyrstur}.",
            "nl": "Ik ben dorstig.",
            "en": "I am thirsty.",
            "options": [
              "þyrstur",
              "svangur",
              "þreyttur"
            ],
            "hint": "yeh er THIR-stur"
          }
        },
        {
          "is": "stressaður",
          "en": "stressed",
          "nl": "gestrest",
          "hint": "STRESS-ath-ur",
          "example": {
            "is": "Ég er {stressaður}.",
            "nl": "Ik ben gestrest.",
            "en": "I am stressed.",
            "options": [
              "stressaður",
              "afslappaður",
              "þreyttur"
            ],
            "hint": "yeh er STRESS-ath-ur"
          }
        },
        {
          "is": "afslappaður",
          "en": "relaxed",
          "nl": "ontspannen",
          "hint": "AV-slah-path-ur",
          "example": {
            "is": "Ég er {afslappaður}.",
            "nl": "Ik ben ontspannen.",
            "en": "I am relaxed.",
            "options": [
              "afslappaður",
              "stressaður",
              "glaður"
            ],
            "hint": "yeh er AV-slah-path-ur"
          }
        }
      ]
    },
    {
      "id": "prepositions",
      "title": {
        "en": "Prepositions & connectors",
        "nl": "Voorzetsels & voegwoorden"
      },
      "items": [
        {
          "is": "og",
          "en": "and",
          "nl": "en",
          "hint": "ohg",
          "example": {
            "is": "Ég vil kaffi {og} te.",
            "nl": "Ik wil koffie en thee.",
            "en": "I want coffee and tea.",
            "options": [
              "og",
              "eða",
              "en"
            ],
            "hint": "yeh vil KAH-fi ohg teh"
          }
        },
        {
          "is": "eða",
          "en": "or",
          "nl": "of",
          "hint": "EH-tha",
          "example": {
            "is": "Viltu kaffi {eða} te?",
            "nl": "Wil je koffie of thee?",
            "en": "Do you want coffee or tea?",
            "options": [
              "eða",
              "og",
              "en"
            ],
            "hint": "VIL-tu KAH-fi EH-tha teh?"
          }
        },
        {
          "is": "af",
          "en": "of / from",
          "nl": "van",
          "hint": "ahv",
          "example": {
            "is": "Ég er þreyttur {af} ferðalaginu.",
            "nl": "Ik ben moe van de reis.",
            "en": "I am tired from the trip.",
            "options": [
              "af",
              "frá",
              "með"
            ],
            "hint": "yeh er THRAY-tur av FER-tha-lah-gi-nu"
          }
        },
        {
          "is": "til",
          "en": "to",
          "nl": "naar",
          "hint": "til",
          "example": {
            "is": "Ég fer {til} Íslands.",
            "nl": "Ik ga naar IJsland.",
            "en": "I'm going to Iceland.",
            "options": [
              "til",
              "frá",
              "í"
            ],
            "hint": "yeh fer til EES-lands"
          }
        },
        {
          "is": "frá",
          "en": "from",
          "nl": "vanaf / vanuit",
          "hint": "frow",
          "example": {
            "is": "Ég kem {frá} Hollandi.",
            "nl": "Ik kom uit Nederland.",
            "en": "I come from the Netherlands.",
            "options": [
              "frá",
              "til",
              "með"
            ],
            "hint": "yeh kem frow HOH-lan-di"
          }
        },
        {
          "is": "í",
          "en": "in",
          "nl": "in",
          "hint": "ee",
          "example": {
            "is": "Ég er {í} húsinu.",
            "nl": "Ik ben in het huis.",
            "en": "I am in the house.",
            "options": [
              "í",
              "á",
              "með"
            ],
            "hint": "yeh er ee HOO-si-nu"
          }
        },
        {
          "is": "á",
          "en": "on",
          "nl": "op",
          "hint": "ow",
          "example": {
            "is": "Bókin er {á} borðinu.",
            "nl": "Het boek ligt op de tafel.",
            "en": "The book is on the table.",
            "options": [
              "á",
              "í",
              "undir"
            ],
            "hint": "BOH-kin er ow BOR-thi-nu"
          }
        },
        {
          "is": "með",
          "en": "with",
          "nl": "met",
          "hint": "meth",
          "example": {
            "is": "Ég kem {með} þér.",
            "nl": "Ik kom met je mee.",
            "en": "I'm coming with you.",
            "options": [
              "með",
              "án",
              "hjá"
            ],
            "hint": "yeh kem meth thyer"
          }
        },
        {
          "is": "fyrir",
          "en": "for / before",
          "nl": "voor",
          "hint": "FI-rir",
          "example": {
            "is": "Þetta er {fyrir} þig.",
            "nl": "Dit is voor jou.",
            "en": "This is for you.",
            "options": [
              "fyrir",
              "með",
              "án"
            ],
            "hint": "THEH-ta er FI-rir thig"
          }
        },
        {
          "is": "án",
          "en": "without",
          "nl": "zonder",
          "hint": "own",
          "example": {
            "is": "Ég fer {án} hans.",
            "nl": "Ik ga zonder hem.",
            "en": "I'm going without him.",
            "options": [
              "án",
              "með",
              "fyrir"
            ],
            "hint": "yeh fer own hahns"
          }
        },
        {
          "is": "eftir",
          "en": "after",
          "nl": "na",
          "hint": "EF-tir",
          "example": {
            "is": "Ég kem {eftir} hádegi.",
            "nl": "Ik kom in de middag.",
            "en": "I'm coming after noon.",
            "options": [
              "eftir",
              "fyrir",
              "undir"
            ],
            "hint": "yeh kem EF-tir HOW-deh-gi"
          }
        },
        {
          "is": "yfir",
          "en": "over",
          "nl": "over",
          "hint": "I-vir",
          "example": {
            "is": "Fuglinn flýgur {yfir} húsið.",
            "nl": "De vogel vliegt over het huis.",
            "en": "The bird flies over the house.",
            "options": [
              "yfir",
              "undir",
              "á"
            ],
            "hint": "FUHK-lin FLEE-gur I-vir HOO-sith"
          }
        },
        {
          "is": "undir",
          "en": "under",
          "nl": "onder",
          "hint": "UN-dir",
          "example": {
            "is": "Kötturinn er {undir} borðinu.",
            "nl": "De kat is onder de tafel.",
            "en": "The cat is under the table.",
            "options": [
              "undir",
              "yfir",
              "á"
            ],
            "hint": "KUR-tu-rin er UN-dir BOR-thi-nu"
          }
        },
        {
          "is": "hjá",
          "en": "at / by (someone's place)",
          "nl": "bij",
          "hint": "yow",
          "example": {
            "is": "Ég er {hjá} henni.",
            "nl": "Ik ben bij haar.",
            "en": "I am at her place.",
            "options": [
              "hjá",
              "með",
              "án"
            ],
            "hint": "yeh er HYOW HEH-ni"
          }
        }
      ]
    },
    {
      "id": "restaurant",
      "title": {
        "en": "Restaurant & food ordering",
        "nl": "Restaurant & bestellen"
      },
      "items": [
        {
          "is": "Ég vil gjarnan panta",
          "en": "I would like to order",
          "nl": "Ik wil graag bestellen",
          "hint": "yeh vil GYAR-nan PAHN-ta",
          "example": {
            "is": "Ferðamaðurinn segir: \"{Ég vil gjarnan panta}.\"",
            "nl": "De toerist zegt: \"Ik wil graag bestellen.\"",
            "en": "The tourist says: \"I would like to order.\"",
            "options": [
              "Ég vil gjarnan panta",
              "Reikninginn, takk",
              "Skál!"
            ],
            "hint": "FER-tha-mah-thu-rin SEH-gir: \"yeh vil GYAR-nan PAHN-ta\""
          }
        },
        {
          "is": "Get ég fengið matseðilinn?",
          "en": "Can I get the menu?",
          "nl": "Mag ik het menu?",
          "hint": "get yeh FEN-gith MAHT-seh-thi-lin",
          "example": {
            "is": "Hann spyr: \"{Get ég fengið matseðilinn?}\"",
            "nl": "Hij vraagt: \"Mag ik het menu?\"",
            "en": "He asks: \"Can I get the menu?\"",
            "options": [
              "Get ég fengið matseðilinn?",
              "Reikninginn, takk",
              "Vatn, takk"
            ],
            "hint": "hahn spir: \"get yeh FEN-gith MAHT-seh-thi-lin?\""
          }
        },
        {
          "is": "Hvað mælir þú með?",
          "en": "What do you recommend?",
          "nl": "Wat raad je aan?",
          "hint": "kvath MAI-lir thoo meth",
          "example": {
            "is": "Hún spyr: \"{Hvað mælir þú með?}\"",
            "nl": "Zij vraagt: \"Wat raad je aan?\"",
            "en": "She asks: \"What do you recommend?\"",
            "options": [
              "Hvað mælir þú með?",
              "Er þetta sterkt?",
              "Hvað kostar þetta?"
            ],
            "hint": "hoon spir: \"kvath MAI-lir thoo meth?\""
          }
        },
        {
          "is": "Borð fyrir tvo, takk",
          "en": "A table for two, please",
          "nl": "Een tafel voor twee, alstublieft",
          "hint": "borth FI-rir tvoh, tahk",
          "example": {
            "is": "Hann segir: \"{Borð fyrir tvo, takk}.\"",
            "nl": "Hij zegt: \"Een tafel voor twee, alstublieft.\"",
            "en": "He says: \"A table for two, please.\"",
            "options": [
              "Borð fyrir tvo, takk",
              "Reikninginn, takk",
              "Vatn, takk"
            ],
            "hint": "hahn SEH-gir: \"borth FI-rir tvoh, tahk\""
          }
        },
        {
          "is": "Vatn, takk",
          "en": "Water, please",
          "nl": "Water, alsjeblieft",
          "hint": "vahtn, tahk",
          "example": {
            "is": "Hún segir: \"{Vatn, takk}.\"",
            "nl": "Zij zegt: \"Water, alsjeblieft.\"",
            "en": "She says: \"Water, please.\"",
            "options": [
              "Vatn, takk",
              "Kaffi",
              "Bjór"
            ],
            "hint": "hoon SEH-gir: \"vahtn, tahk\""
          }
        },
        {
          "is": "Kaffi",
          "en": "Coffee",
          "nl": "Koffie",
          "hint": "KAH-fi",
          "example": {
            "is": "Hann segir: \"{Kaffi}, takk.\"",
            "nl": "Hij zegt: \"Koffie, graag.\"",
            "en": "He says: \"Coffee, please.\"",
            "options": [
              "Kaffi",
              "Te",
              "Bjór"
            ],
            "hint": "hahn SEH-gir: \"KAH-fi, tahk\""
          }
        },
        {
          "is": "Bjór",
          "en": "Beer",
          "nl": "Bier",
          "hint": "byohr",
          "example": {
            "is": "Hún segir: \"{Bjór}, takk.\"",
            "nl": "Zij zegt: \"Bier, graag.\"",
            "en": "She says: \"Beer, please.\"",
            "options": [
              "Bjór",
              "Vín",
              "Vatn"
            ],
            "hint": "hoon SEH-gir: \"byohr, tahk\""
          }
        },
        {
          "is": "Ég er með ofnæmi fyrir...",
          "en": "I'm allergic to...",
          "nl": "Ik ben allergisch voor...",
          "hint": "yeh er meth OHV-nai-mi FI-rir",
          "example": {
            "is": "Hann segir: \"{Ég er með ofnæmi fyrir} hnetum.\"",
            "nl": "Hij zegt: \"Ik ben allergisch voor noten.\"",
            "en": "He says: \"I'm allergic to nuts.\"",
            "options": [
              "Ég er með ofnæmi fyrir",
              "Ég er grænmetisæta",
              "Ég er saddur"
            ],
            "hint": "hahn SEH-gir: \"yeh er meth OHV-nai-mi FI-rir HNEH-tum\""
          }
        },
        {
          "is": "Ég er grænmetisæta",
          "en": "I'm vegetarian",
          "nl": "Ik ben vegetariër",
          "hint": "yeh er GRAIN-meh-tis-ai-ta",
          "example": {
            "is": "Hún segir: \"{Ég er grænmetisæta}.\"",
            "nl": "Zij zegt: \"Ik ben vegetariër.\"",
            "en": "She says: \"I'm vegetarian.\"",
            "options": [
              "Ég er grænmetisæta",
              "Ég er saddur",
              "Ég er þyrstur"
            ],
            "hint": "hoon SEH-gir: \"yeh er GRAIN-meh-tis-ai-ta\""
          }
        },
        {
          "is": "Er þetta sterkt?",
          "en": "Is this spicy?",
          "nl": "Is dit pittig?",
          "hint": "er THEH-ta sterkt",
          "example": {
            "is": "Hann spyr: \"{Er þetta sterkt?}\"",
            "nl": "Hij vraagt: \"Is dit pittig?\"",
            "en": "He asks: \"Is this spicy?\"",
            "options": [
              "Er þetta sterkt?",
              "Er þetta gott?",
              "Hvað kostar þetta?"
            ],
            "hint": "hahn spir: \"er THEH-ta sterkt?\""
          }
        },
        {
          "is": "Þetta var mjög gott",
          "en": "That was very good",
          "nl": "Dat was heel lekker",
          "hint": "THEH-ta var myurgh goht",
          "example": {
            "is": "Hún segir: \"{Þetta var mjög gott}.\"",
            "nl": "Zij zegt: \"Dat was heel lekker.\"",
            "en": "She says: \"That was very good.\"",
            "options": [
              "Þetta var mjög gott",
              "Þetta er of dýrt",
              "Ég er saddur"
            ],
            "hint": "hoon SEH-gir: \"THEH-ta var myurgh goht\""
          }
        },
        {
          "is": "Ég er saddur/södd",
          "en": "I'm full",
          "nl": "Ik zit vol",
          "hint": "yeh er SAH-dur / surdh",
          "example": {
            "is": "Hann segir: \"{Ég er saddur}.\"",
            "nl": "Hij zegt: \"Ik zit vol.\"",
            "en": "He says: \"I'm full.\"",
            "options": [
              "Ég er saddur",
              "Ég er svangur",
              "Ég er þyrstur"
            ],
            "hint": "hahn SEH-gir: \"yeh er SAH-dur\""
          }
        },
        {
          "is": "Reikninginn, takk",
          "en": "The bill, please",
          "nl": "De rekening, alsjeblieft",
          "hint": "RAYK-ning-in, tahk",
          "example": {
            "is": "Hún segir: \"{Reikninginn, takk}.\"",
            "nl": "Zij zegt: \"De rekening, alsjeblieft.\"",
            "en": "She says: \"The bill, please.\"",
            "options": [
              "Reikninginn, takk",
              "Vatn, takk",
              "Borð fyrir tvo"
            ],
            "hint": "hoon SEH-gir: \"RAYK-ning-in, tahk\""
          }
        },
        {
          "is": "Get ég borgað með korti?",
          "en": "Can I pay by card?",
          "nl": "Kan ik met kaart betalen?",
          "hint": "get yeh BOR-gath meth KOR-ti",
          "example": {
            "is": "Hann spyr: \"{Get ég borgað með korti?}\"",
            "nl": "Hij vraagt: \"Kan ik met kaart betalen?\"",
            "en": "He asks: \"Can I pay by card?\"",
            "options": [
              "Get ég borgað með korti?",
              "Getum við skipt reikningnum?",
              "Reikninginn, takk"
            ],
            "hint": "hahn spir: \"get yeh BOR-gath meth KOR-ti?\""
          }
        },
        {
          "is": "Getum við skipt reikningnum?",
          "en": "Can we split the bill?",
          "nl": "Kunnen we de rekening splitsen?",
          "hint": "GEH-tum vith skift RAYK-ning-num",
          "example": {
            "is": "Hún spyr: \"{Getum við skipt reikningnum?}\"",
            "nl": "Zij vraagt: \"Kunnen we de rekening splitsen?\"",
            "en": "She asks: \"Can we split the bill?\"",
            "options": [
              "Getum við skipt reikningnum?",
              "Get ég borgað með korti?",
              "Reikninginn, takk"
            ],
            "hint": "hoon spir: \"GEH-tum vith skift RAYK-ning-num?\""
          }
        },
        {
          "is": "Skál!",
          "en": "Cheers!",
          "nl": "Proost!",
          "hint": "skowl",
          "example": {
            "is": "Hann segir: \"{Skál!}\"",
            "nl": "Hij zegt: \"Proost!\"",
            "en": "He says: \"Cheers!\"",
            "options": [
              "Skál!",
              "Takk fyrir!",
              "Verði þér að góðu!"
            ],
            "hint": "hahn SEH-gir: \"skowl!\""
          }
        },
        {
          "is": "Verði þér að góðu",
          "en": "Enjoy your meal",
          "nl": "Eet smakelijk",
          "hint": "VER-thi thyer ath GOH-thu",
          "example": {
            "is": "Hún segir: \"{Verði þér að góðu}.\"",
            "nl": "Zij zegt: \"Eet smakelijk.\"",
            "en": "She says: \"Enjoy your meal.\"",
            "options": [
              "Verði þér að góðu",
              "Skál!",
              "Þetta var mjög gott"
            ],
            "hint": "hoon SEH-gir: \"VER-thi thyer ath GOH-thu\""
          }
        }
      ]
    },
    {
      "id": "directions_transport",
      "title": {
        "en": "Directions & transport",
        "nl": "Wegwijs & vervoer"
      },
      "items": [
        {
          "is": "Hvar er klósettið?",
          "en": "Where is the bathroom?",
          "nl": "Waar is het toilet?",
          "hint": "kvar er KLOH-seh-tith",
          "example": {
            "is": "Hann spyr: \"{Hvar er klósettið?}\"",
            "nl": "Hij vraagt: \"Waar is het toilet?\"",
            "en": "He asks: \"Where is the bathroom?\"",
            "options": [
              "Hvar er klósettið?",
              "Hvar er...?",
              "Er þetta langt?"
            ],
            "hint": "hahn spir: \"kvar er KLOH-seh-tith?\""
          }
        },
        {
          "is": "Hvar er...?",
          "en": "Where is...?",
          "nl": "Waar is...?",
          "hint": "kvar er...",
          "example": {
            "is": "Hún spyr: \"Hvar er hótelið?\"",
            "nl": "Zij vraagt: \"Waar is het hotel?\"",
            "en": "She asks: \"Where is the hotel?\"",
            "options": [
              "Hvar er...?",
              "Hvað er þetta?",
              "Hvenær er...?"
            ],
            "hint": "hoon spir: \"kvar er HOH-teh-lith?\""
          }
        },
        {
          "is": "Hvernig kemst ég til...?",
          "en": "How do I get to...?",
          "nl": "Hoe kom ik bij...?",
          "hint": "KVER-nikh kemst yeh til...",
          "example": {
            "is": "Hann spyr: \"Hvernig kemst ég til Reykjavíkur?\"",
            "nl": "Hij vraagt: \"Hoe kom ik bij Reykjavik?\"",
            "en": "He asks: \"How do I get to Reykjavik?\"",
            "options": [
              "Hvernig kemst ég til...?",
              "Hvar er...?",
              "Er þetta langt?"
            ],
            "hint": "hahn spir: \"KVER-nikh kemst yeh til RAYK-ya-vee-kur?\""
          }
        },
        {
          "is": "Er þetta langt?",
          "en": "Is it far?",
          "nl": "Is het ver?",
          "hint": "er THEH-ta lahngt",
          "example": {
            "is": "Hún spyr: \"{Er þetta langt?}\"",
            "nl": "Zij vraagt: \"Is het ver?\"",
            "en": "She asks: \"Is it far?\"",
            "options": [
              "Er þetta langt?",
              "Er þetta dýrt?",
              "Hvar er...?"
            ],
            "hint": "hoon spir: \"er THEH-ta lahngt?\""
          }
        },
        {
          "is": "Til vinstri",
          "en": "To the left",
          "nl": "Naar links",
          "hint": "til VIN-stri",
          "example": {
            "is": "Hann segir: \"{Til vinstri}.\"",
            "nl": "Hij zegt: \"Naar links.\"",
            "en": "He says: \"To the left.\"",
            "options": [
              "Til vinstri",
              "Til hægri",
              "Beint áfram"
            ],
            "hint": "hahn SEH-gir: \"til VIN-stri\""
          }
        },
        {
          "is": "Til hægri",
          "en": "To the right",
          "nl": "Naar rechts",
          "hint": "til HAI-gri",
          "example": {
            "is": "Hún segir: \"{Til hægri}.\"",
            "nl": "Zij zegt: \"Naar rechts.\"",
            "en": "She says: \"To the right.\"",
            "options": [
              "Til hægri",
              "Til vinstri",
              "Beint áfram"
            ],
            "hint": "hoon SEH-gir: \"til HAI-gri\""
          }
        },
        {
          "is": "Beint áfram",
          "en": "Straight ahead",
          "nl": "Rechtdoor",
          "hint": "baynt OW-fram",
          "example": {
            "is": "Hann segir: \"{Beint áfram}.\"",
            "nl": "Hij zegt: \"Rechtdoor.\"",
            "en": "He says: \"Straight ahead.\"",
            "options": [
              "Beint áfram",
              "Til vinstri",
              "Til hægri"
            ],
            "hint": "hahn SEH-gir: \"baynt OW-fram\""
          }
        },
        {
          "is": "Hvar get ég leigt bíl?",
          "en": "Where can I rent a car?",
          "nl": "Waar kan ik een auto huren?",
          "hint": "kvar get yeh laykt beel",
          "example": {
            "is": "Hún spyr: \"{Hvar get ég leigt bíl?}\"",
            "nl": "Zij vraagt: \"Waar kan ik een auto huren?\"",
            "en": "She asks: \"Where can I rent a car?\"",
            "options": [
              "Hvar get ég leigt bíl?",
              "Hvar er bensínstöð?",
              "Hvar er...?"
            ],
            "hint": "hoon spir: \"kvar get yeh laykt beel?\""
          }
        },
        {
          "is": "Er bensínstöð nálægt?",
          "en": "Is there a gas station nearby?",
          "nl": "Is er een tankstation in de buurt?",
          "hint": "er ben-SEEN-sturth NOW-laikt",
          "example": {
            "is": "Hann spyr: \"{Er bensínstöð nálægt?}\"",
            "nl": "Hij vraagt: \"Is er een tankstation dichtbij?\"",
            "en": "He asks: \"Is there a gas station nearby?\"",
            "options": [
              "Er bensínstöð nálægt?",
              "Er þetta langt?",
              "Hvar er næsti hraðbanki?"
            ],
            "hint": "hahn spir: \"er ben-SEEN-sturth NOW-laikt?\""
          }
        },
        {
          "is": "Hvenær fer næsta rúta?",
          "en": "When does the next bus leave?",
          "nl": "Wanneer vertrekt de volgende bus?",
          "hint": "KVEH-nair fer NICE-ta ROO-ta",
          "example": {
            "is": "Hún spyr: \"{Hvenær fer næsta rúta?}\"",
            "nl": "Zij vraagt: \"Wanneer vertrekt de volgende bus?\"",
            "en": "She asks: \"When does the next bus leave?\"",
            "options": [
              "Hvenær fer næsta rúta?",
              "Hvenær er innritun?",
              "Hvar er...?"
            ],
            "hint": "hoon spir: \"KVEH-nair fer NICE-ta ROO-ta?\""
          }
        },
        {
          "is": "Ég er týnd/ur",
          "en": "I'm lost",
          "nl": "Ik ben verdwaald",
          "hint": "yeh er teend/tir",
          "example": {
            "is": "Hann segir: \"{Ég er týndur}.\"",
            "nl": "Hij zegt: \"Ik ben verdwaald.\"",
            "en": "He says: \"I'm lost.\"",
            "options": [
              "Ég er týndur",
              "Ég er þreyttur",
              "Ég er saddur"
            ],
            "hint": "hahn SEH-gir: \"yeh er TEEN-dur\""
          }
        },
        {
          "is": "flugvöllur",
          "en": "airport",
          "nl": "vliegveld",
          "hint": "FLUG-vur-tlur",
          "example": {
            "is": "Þetta er {flugvöllur}.",
            "nl": "Dit is een vliegveld.",
            "en": "This is an airport.",
            "options": [
              "flugvöllur",
              "vegur",
              "farangur"
            ],
            "hint": "THEH-ta er FLUG-vur-tlur"
          }
        },
        {
          "is": "flug",
          "en": "flight",
          "nl": "vlucht",
          "hint": "flug",
          "example": {
            "is": "Þetta er {flug} til Íslands.",
            "nl": "Dit is een vlucht naar IJsland.",
            "en": "This is a flight to Iceland.",
            "options": [
              "flug",
              "farangur",
              "vegur"
            ],
            "hint": "THEH-ta er flug til EES-lands"
          }
        },
        {
          "is": "farangur",
          "en": "luggage",
          "nl": "bagage",
          "hint": "FAH-rahn-gur",
          "example": {
            "is": "Þetta er {farangur} minn.",
            "nl": "Dit is mijn bagage.",
            "en": "This is my luggage.",
            "options": [
              "farangur",
              "flug",
              "vegur"
            ],
            "hint": "THEH-ta er FAH-rahn-gur min"
          }
        },
        {
          "is": "vegur",
          "en": "road",
          "nl": "weg",
          "hint": "VEH-gur",
          "example": {
            "is": "Þetta er langur {vegur}.",
            "nl": "Dit is een lange weg.",
            "en": "This is a long road.",
            "options": [
              "vegur",
              "farangur",
              "malarvegur"
            ],
            "hint": "THEH-ta er LAHN-gur VEH-gur"
          }
        },
        {
          "is": "malarvegur",
          "en": "gravel road",
          "nl": "grindweg",
          "hint": "MAH-lar-veh-gur",
          "example": {
            "is": "Þetta er {malarvegur}.",
            "nl": "Dit is een grindweg.",
            "en": "This is a gravel road.",
            "options": [
              "malarvegur",
              "vegur",
              "hringvegurinn"
            ],
            "hint": "THEH-ta er MAH-lar-veh-gur"
          }
        },
        {
          "is": "einbreið brú",
          "en": "single-lane bridge",
          "nl": "eenrichtingsbrug",
          "hint": "AYN-brayth broo",
          "example": {
            "is": "Þetta er {einbreið brú}.",
            "nl": "Dit is een eenrichtingsbrug.",
            "en": "This is a single-lane bridge.",
            "options": [
              "einbreið brú",
              "malarvegur",
              "vegur"
            ],
            "hint": "THEH-ta er AYN-brayth broo"
          }
        },
        {
          "is": "hringvegurinn",
          "en": "the Ring Road (Route 1)",
          "nl": "de Ringweg (Route 1)",
          "hint": "HRING-veh-gu-rin",
          "example": {
            "is": "Þetta er {hringvegurinn}.",
            "nl": "Dit is de Ringweg.",
            "en": "This is the Ring Road.",
            "options": [
              "hringvegurinn",
              "malarvegur",
              "vegur"
            ],
            "hint": "THEH-ta er HRING-veh-gu-rin"
          }
        }
      ]
    },
    {
      "id": "accommodation",
      "title": {
        "en": "Accommodation",
        "nl": "Verblijf"
      },
      "items": [
        {
          "is": "Ég er með bókun",
          "en": "I have a reservation",
          "nl": "Ik heb een reservering",
          "hint": "yeh er meth BOH-kun",
          "example": {
            "is": "Hann segir: \"{Ég er með bókun}.\"",
            "nl": "Hij zegt: \"Ik heb een reservering.\"",
            "en": "He says: \"I have a reservation.\"",
            "options": [
              "Ég er með bókun",
              "Er herbergi laust?",
              "Hvenær er innritun?"
            ],
            "hint": "hahn SEH-gir: \"yeh er meth BOH-kun\""
          }
        },
        {
          "is": "Er herbergi laust?",
          "en": "Is there a room available?",
          "nl": "Is er een kamer beschikbaar?",
          "hint": "er HER-ber-yi loyst",
          "example": {
            "is": "Hún spyr: \"{Er herbergi laust?}\"",
            "nl": "Zij vraagt: \"Is er een kamer beschikbaar?\"",
            "en": "She asks: \"Is there a room available?\"",
            "options": [
              "Er herbergi laust?",
              "Ég er með bókun",
              "Hvað kostar nóttin?"
            ],
            "hint": "hoon spir: \"er HER-ber-yi loyst?\""
          }
        },
        {
          "is": "Hvað kostar nóttin?",
          "en": "How much is it per night?",
          "nl": "Wat kost het per nacht?",
          "hint": "kvath KOHS-tar NOH-tin",
          "example": {
            "is": "Hann spyr: \"{Hvað kostar nóttin?}\"",
            "nl": "Hij vraagt: \"Wat kost het per nacht?\"",
            "en": "He asks: \"How much is it per night?\"",
            "options": [
              "Hvað kostar nóttin?",
              "Hvenær er innritun?",
              "Er herbergi laust?"
            ],
            "hint": "hahn spir: \"kvath KOHS-tar NOH-tin?\""
          }
        },
        {
          "is": "Hvenær er innritun?",
          "en": "When is check-in?",
          "nl": "Wanneer is de check-in?",
          "hint": "KVEH-nair er IN-ri-tun",
          "example": {
            "is": "Hún spyr: \"{Hvenær er innritun?}\"",
            "nl": "Zij vraagt: \"Wanneer is de check-in?\"",
            "en": "She asks: \"When is check-in?\"",
            "options": [
              "Hvenær er innritun?",
              "Hvenær er útritun?",
              "Hvað kostar nóttin?"
            ],
            "hint": "hoon spir: \"KVEH-nair er IN-ri-tun?\""
          }
        },
        {
          "is": "Hvenær er útritun?",
          "en": "When is check-out?",
          "nl": "Wanneer is de check-out?",
          "hint": "KVEH-nair er OOT-ri-tun",
          "example": {
            "is": "Hann spyr: \"{Hvenær er útritun?}\"",
            "nl": "Hij vraagt: \"Wanneer is de check-out?\"",
            "en": "He asks: \"When is check-out?\"",
            "options": [
              "Hvenær er útritun?",
              "Hvenær er innritun?",
              "Er morgunmatur innifalinn?"
            ],
            "hint": "hahn spir: \"KVEH-nair er OOT-ri-tun?\""
          }
        },
        {
          "is": "Er morgunmatur innifalinn?",
          "en": "Is breakfast included?",
          "nl": "Is ontbijt inbegrepen?",
          "hint": "er MOR-gun-mah-tur IN-i-fah-lin",
          "example": {
            "is": "Hún spyr: \"{Er morgunmatur innifalinn?}\"",
            "nl": "Zij vraagt: \"Is ontbijt inbegrepen?\"",
            "en": "She asks: \"Is breakfast included?\"",
            "options": [
              "Er morgunmatur innifalinn?",
              "Er heitur pottur hér?",
              "Er wifi hér?"
            ],
            "hint": "hoon spir: \"er MOR-gun-mah-tur IN-i-fah-lin?\""
          }
        },
        {
          "is": "Er heitur pottur hér?",
          "en": "Is there a hot tub here?",
          "nl": "Is er hier een hot tub?",
          "hint": "er HAY-tur POH-tur hyer",
          "example": {
            "is": "Hann spyr: \"{Er heitur pottur hér?}\"",
            "nl": "Hij vraagt: \"Is er hier een hot tub?\"",
            "en": "He asks: \"Is there a hot tub here?\"",
            "options": [
              "Er heitur pottur hér?",
              "Er wifi hér?",
              "Er morgunmatur innifalinn?"
            ],
            "hint": "hahn spir: \"er HAY-tur POH-tur hyer?\""
          }
        },
        {
          "is": "Er wifi hér?",
          "en": "Is there wifi here?",
          "nl": "Is er hier wifi?",
          "hint": "er wifi hyer",
          "example": {
            "is": "Hún spyr: \"{Er wifi hér?}\"",
            "nl": "Zij vraagt: \"Is er hier wifi?\"",
            "en": "She asks: \"Is there wifi here?\"",
            "options": [
              "Er wifi hér?",
              "Er heitur pottur hér?",
              "Er herbergi laust?"
            ],
            "hint": "hoon spir: \"er wifi hyer?\""
          }
        },
        {
          "is": "Lykillinn minn virkar ekki",
          "en": "My key doesn't work",
          "nl": "Mijn sleutel werkt niet",
          "hint": "LI-ki-tlin min VIR-kar EH-ki",
          "example": {
            "is": "Hann segir: \"{Lykillinn minn virkar ekki}.\"",
            "nl": "Hij zegt: \"Mijn sleutel werkt niet.\"",
            "en": "He says: \"My key doesn't work.\"",
            "options": [
              "Lykillinn minn virkar ekki",
              "Ég er með bókun",
              "Get ég fengið aukakodda?"
            ],
            "hint": "hahn SEH-gir: \"LI-ki-tlin min VIR-kar EH-ki\""
          }
        },
        {
          "is": "Get ég fengið aukakodda?",
          "en": "Can I get an extra pillow?",
          "nl": "Mag ik een extra kussen?",
          "hint": "get yeh FEN-gith OY-ka-koh-da",
          "example": {
            "is": "Hún spyr: \"{Get ég fengið aukakodda?}\"",
            "nl": "Zij vraagt: \"Mag ik een extra kussen?\"",
            "en": "She asks: \"Can I get an extra pillow?\"",
            "options": [
              "Get ég fengið aukakodda?",
              "Lykillinn minn virkar ekki",
              "Er wifi hér?"
            ],
            "hint": "hoon spir: \"get yeh FEN-gith OY-ka-koh-da?\""
          }
        },
        {
          "is": "tjaldsvæði",
          "en": "campsite",
          "nl": "camping",
          "hint": "TYAHLD-svai-thi",
          "example": {
            "is": "Þetta er {tjaldsvæði}.",
            "nl": "Dit is een camping.",
            "en": "This is a campsite.",
            "options": [
              "tjaldsvæði",
              "hótel",
              "íbúð"
            ],
            "hint": "THEH-ta er TYAHLD-svai-thi"
          }
        }
      ]
    },
    {
      "id": "shopping",
      "title": {
        "en": "Shopping",
        "nl": "Winkelen"
      },
      "items": [
        {
          "is": "Hvað kostar þetta?",
          "en": "How much does this cost?",
          "nl": "Wat kost dit?",
          "hint": "kvath KOHS-tar THEH-ta",
          "example": {
            "is": "Hann spyr: \"{Hvað kostar þetta?}\"",
            "nl": "Hij vraagt: \"Wat kost dit?\"",
            "en": "He asks: \"How much does this cost?\"",
            "options": [
              "Hvað kostar þetta?",
              "Er þetta of dýrt?",
              "Hvar er næsti hraðbanki?"
            ],
            "hint": "hahn spir: \"kvath KOHS-tar THEH-ta?\""
          }
        },
        {
          "is": "Það er of dýrt",
          "en": "That's too expensive",
          "nl": "Dat is te duur",
          "hint": "thath er ohv deert",
          "example": {
            "is": "Hún segir: \"{Það er of dýrt}.\"",
            "nl": "Zij zegt: \"Dat is te duur.\"",
            "en": "She says: \"That's too expensive.\"",
            "options": [
              "Það er of dýrt",
              "Það er ódýrt",
              "Hvað kostar þetta?"
            ],
            "hint": "hoon SEH-gir: \"thath er ohv deert\""
          }
        },
        {
          "is": "Get ég fengið kvittun?",
          "en": "Can I get a receipt?",
          "nl": "Mag ik een bonnetje?",
          "hint": "get yeh FEN-gith KVI-tun",
          "example": {
            "is": "Hann spyr: \"{Get ég fengið kvittun?}\"",
            "nl": "Hij vraagt: \"Mag ik een bonnetje?\"",
            "en": "He asks: \"Can I get a receipt?\"",
            "options": [
              "Get ég fengið kvittun?",
              "Hvað kostar þetta?",
              "Er afsláttur?"
            ],
            "hint": "hahn spir: \"get yeh FEN-gith KVI-tun?\""
          }
        },
        {
          "is": "Ég er bara að skoða",
          "en": "I'm just looking",
          "nl": "Ik kijk alleen even",
          "hint": "yeh er BAH-ra ath SKOH-tha",
          "example": {
            "is": "Hún segir: \"{Ég er bara að skoða}.\"",
            "nl": "Zij zegt: \"Ik kijk alleen even.\"",
            "en": "She says: \"I'm just looking.\"",
            "options": [
              "Ég er bara að skoða",
              "Hvað kostar þetta?",
              "Það er of dýrt"
            ],
            "hint": "hoon SEH-gir: \"yeh er BAH-ra ath SKOH-tha\""
          }
        },
        {
          "is": "Eigið þið þetta í annarri stærð?",
          "en": "Do you have this in another size?",
          "nl": "Hebben jullie dit in een andere maat?",
          "hint": "AY-gith thith THEH-ta ee AH-nar-ri stairth",
          "example": {
            "is": "Hann spyr: \"{Eigið þið þetta í annarri stærð?}\"",
            "nl": "Hij vraagt: \"Hebben jullie dit in een andere maat?\"",
            "en": "He asks: \"Do you have this in another size?\"",
            "options": [
              "Eigið þið þetta í annarri stærð?",
              "Hvað kostar þetta?",
              "Er þetta opið?"
            ],
            "hint": "hahn spir: \"AY-gith thith THEH-ta ee AH-nar-ri stairth?\""
          }
        },
        {
          "is": "Hvar er næsti hraðbanki?",
          "en": "Where is the nearest ATM?",
          "nl": "Waar is de dichtstbijzijnde geldautomaat?",
          "hint": "kvar er NICE-ti HRATH-bahn-ki",
          "example": {
            "is": "Hún spyr: \"{Hvar er næsti hraðbanki?}\"",
            "nl": "Zij vraagt: \"Waar is de dichtstbijzijnde geldautomaat?\"",
            "en": "She asks: \"Where is the nearest ATM?\"",
            "options": [
              "Hvar er næsti hraðbanki?",
              "Hvar er...?",
              "Hvað kostar þetta?"
            ],
            "hint": "hoon spir: \"kvar er NICE-ti HRATH-bahn-ki?\""
          }
        },
        {
          "is": "opnunartími",
          "en": "opening hours",
          "nl": "openingstijden",
          "hint": "OHP-nun-ar-tee-mi",
          "example": {
            "is": "Hvað er {opnunartíminn}?",
            "nl": "Wat zijn de openingstijden?",
            "en": "What are the opening hours?",
            "options": [
              "opnunartíminn",
              "afsláttur",
              "minjagripur"
            ],
            "hint": "kvath er OHP-nun-ar-tee-min?"
          }
        },
        {
          "is": "lokað",
          "en": "closed",
          "nl": "gesloten",
          "hint": "LOH-kath",
          "example": {
            "is": "Skiltið segir: \"{Lokað}.\"",
            "nl": "Het bordje zegt: \"Gesloten.\"",
            "en": "The sign says: \"Closed.\"",
            "options": [
              "Lokað",
              "Opið",
              "Afsláttur"
            ],
            "hint": "SKIL-tith SEH-gir: \"LOH-kath\""
          }
        },
        {
          "is": "opið",
          "en": "open",
          "nl": "open",
          "hint": "OH-pith",
          "example": {
            "is": "Skiltið segir: \"{Opið}.\"",
            "nl": "Het bordje zegt: \"Open.\"",
            "en": "The sign says: \"Open.\"",
            "options": [
              "Opið",
              "Lokað",
              "Velkomin"
            ],
            "hint": "SKIL-tith SEH-gir: \"OH-pith\""
          }
        },
        {
          "is": "minjagripur",
          "en": "souvenir",
          "nl": "souvenir",
          "hint": "MIN-ya-gri-pur",
          "example": {
            "is": "Þetta er fallegur {minjagripur}.",
            "nl": "Dit is een mooi souvenir.",
            "en": "This is a beautiful souvenir.",
            "options": [
              "minjagripur",
              "afsláttur",
              "kvittun"
            ],
            "hint": "THEH-ta er FAH-leh-gur MIN-ya-gri-pur"
          }
        },
        {
          "is": "afsláttur",
          "en": "discount",
          "nl": "korting",
          "hint": "AV-slow-tur",
          "example": {
            "is": "Er {afsláttur} á þessu?",
            "nl": "Is er korting op dit?",
            "en": "Is there a discount on this?",
            "options": [
              "afsláttur",
              "kvittun",
              "opnunartími"
            ],
            "hint": "er AV-slow-tur ow THEH-su?"
          }
        }
      ]
    },
    {
      "id": "emergency_health",
      "title": {
        "en": "Emergency & health",
        "nl": "Noodgeval & gezondheid"
      },
      "items": [
        {
          "is": "Hjálp!",
          "en": "Help!",
          "nl": "Help!",
          "hint": "hyowlp",
          "example": {
            "is": "Hann hrópar: \"{Hjálp!}\"",
            "nl": "Hij roept: \"Help!\"",
            "en": "He shouts: \"Help!\"",
            "options": [
              "Hjálp!",
              "Hringdu!",
              "Ég þarf lækni"
            ],
            "hint": "hahn HROH-par: \"hyowlp!\""
          }
        },
        {
          "is": "Hringdu á sjúkrabíl",
          "en": "Call an ambulance",
          "nl": "Bel een ambulance",
          "hint": "HRING-du ow SYOOK-ra-beel",
          "example": {
            "is": "Hún segir: \"{Hringdu á sjúkrabíl}!\"",
            "nl": "Zij zegt: \"Bel een ambulance!\"",
            "en": "She says: \"Call an ambulance!\"",
            "options": [
              "Hringdu á sjúkrabíl",
              "Ég þarf lækni",
              "Hjálp!"
            ],
            "hint": "hoon SEH-gir: \"HRING-du ow SYOOK-ra-beel!\""
          }
        },
        {
          "is": "Ég þarf lækni",
          "en": "I need a doctor",
          "nl": "Ik heb een dokter nodig",
          "hint": "yeh tharv LAIK-ni",
          "example": {
            "is": "Hann segir: \"{Ég þarf lækni}.\"",
            "nl": "Hij zegt: \"Ik heb een dokter nodig.\"",
            "en": "He says: \"I need a doctor.\"",
            "options": [
              "Ég þarf lækni",
              "Ég er með verk hér",
              "Mér líður ekki vel"
            ],
            "hint": "hahn SEH-gir: \"yeh THARV LAIK-ni\""
          }
        },
        {
          "is": "Neyðarnúmerið er 112",
          "en": "The emergency number is 112",
          "nl": "Het alarmnummer is 112",
          "hint": "NAY-thar-noo-meh-rith er AYDN AYDN TVAY-r",
          "example": {
            "is": "Hún segir: \"{Neyðarnúmerið er 112}.\"",
            "nl": "Zij zegt: \"Het alarmnummer is 112.\"",
            "en": "She says: \"The emergency number is 112.\"",
            "options": [
              "Neyðarnúmerið er 112",
              "Ég þarf lækni",
              "Hringdu á sjúkrabíl"
            ],
            "hint": "hoon SEH-gir: \"NAY-thar-noo-meh-rith er AYDN AYDN TVAY-r\""
          }
        },
        {
          "is": "Mér líður ekki vel",
          "en": "I don't feel well",
          "nl": "Ik voel me niet goed",
          "hint": "myer LEE-thur EH-ki vel",
          "example": {
            "is": "Hann segir: \"{Mér líður ekki vel}.\"",
            "nl": "Hij zegt: \"Ik voel me niet goed.\"",
            "en": "He says: \"I don't feel well.\"",
            "options": [
              "Mér líður ekki vel",
              "Ég þarf lækni",
              "Ég er með verk hér"
            ],
            "hint": "hahn SEH-gir: \"myer LEE-thur EH-ki vel\""
          }
        },
        {
          "is": "Ég er með verk hér",
          "en": "I have pain here",
          "nl": "Ik heb hier pijn",
          "hint": "yeh er meth verk hyer",
          "example": {
            "is": "Hún segir: \"{Ég er með verk hér}.\"",
            "nl": "Zij zegt: \"Ik heb hier pijn.\"",
            "en": "She says: \"I have pain here.\"",
            "options": [
              "Ég er með verk hér",
              "Mér líður ekki vel",
              "Ég þarf lækni"
            ],
            "hint": "hoon SEH-gir: \"yeh er meth verk hyer\""
          }
        },
        {
          "is": "Hvar er næsta apótek?",
          "en": "Where is the nearest pharmacy?",
          "nl": "Waar is de dichtstbijzijnde apotheek?",
          "hint": "kvar er NICE-ta AH-poh-tek",
          "example": {
            "is": "Hann spyr: \"{Hvar er næsta apótek?}\"",
            "nl": "Hij vraagt: \"Waar is de dichtstbijzijnde apotheek?\"",
            "en": "He asks: \"Where is the nearest pharmacy?\"",
            "options": [
              "Hvar er næsta apótek?",
              "Hvar er sjúkrahúsið?",
              "Ég þarf lækni"
            ],
            "hint": "hahn spir: \"kvar er NICE-ta AH-poh-tek?\""
          }
        },
        {
          "is": "Hvar er sjúkrahúsið?",
          "en": "Where is the hospital?",
          "nl": "Waar is het ziekenhuis?",
          "hint": "kvar er SYOOK-ra-hoo-sith",
          "example": {
            "is": "Hún spyr: \"{Hvar er sjúkrahúsið?}\"",
            "nl": "Zij vraagt: \"Waar is het ziekenhuis?\"",
            "en": "She asks: \"Where is the hospital?\"",
            "options": [
              "Hvar er sjúkrahúsið?",
              "Hvar er næsta apótek?",
              "Hringdu á sjúkrabíl"
            ],
            "hint": "hoon spir: \"kvar er SYOOK-ra-hoo-sith?\""
          }
        },
        {
          "is": "Ég er með tryggingu",
          "en": "I have insurance",
          "nl": "Ik heb een verzekering",
          "hint": "yeh er meth TRIH-ging-u",
          "example": {
            "is": "Hann segir: \"{Ég er með tryggingu}.\"",
            "nl": "Hij zegt: \"Ik heb een verzekering.\"",
            "en": "He says: \"I have insurance.\"",
            "options": [
              "Ég er með tryggingu",
              "Ég er með bókun",
              "Ég þarf lækni"
            ],
            "hint": "hahn SEH-gir: \"yeh er meth TRIH-ging-u\""
          }
        },
        {
          "is": "lögregla",
          "en": "police",
          "nl": "politie",
          "hint": "LUR-greh-la",
          "example": {
            "is": "Hringdu á {lögregluna}.",
            "nl": "Bel de politie.",
            "en": "Call the police.",
            "options": [
              "lögregluna",
              "sjúkrabílinn",
              "lækninn"
            ],
            "hint": "HRING-du ow LUR-greh-glu-na"
          }
        },
        {
          "is": "slys",
          "en": "accident",
          "nl": "ongeluk",
          "hint": "slis",
          "example": {
            "is": "Það varð {slys} hér.",
            "nl": "Er gebeurde hier een ongeluk.",
            "en": "There was an accident here.",
            "options": [
              "slys",
              "stormur",
              "þoka"
            ],
            "hint": "thath varth slis hyer"
          }
        },
        {
          "is": "Ég týndi vegabréfinu mínu",
          "en": "I lost my passport",
          "nl": "Ik ben mijn paspoort kwijt",
          "hint": "yeh TEEN-di VEH-ga-bryeh-fi-nu MEE-nu",
          "example": {
            "is": "Hann segir: \"{Ég týndi vegabréfinu mínu}.\"",
            "nl": "Hij zegt: \"Ik ben mijn paspoort kwijt.\"",
            "en": "He says: \"I lost my passport.\"",
            "options": [
              "Ég týndi vegabréfinu mínu",
              "Ég er með tryggingu",
              "Lykillinn minn virkar ekki"
            ],
            "hint": "hahn SEH-gir: \"yeh TEEN-di VEH-ga-bryeh-fi-nu MEE-nu\""
          }
        }
      ]
    },
    {
      "id": "conversation",
      "title": {
        "en": "Small talk & conversation",
        "nl": "Small talk & gesprek"
      },
      "items": [
        {
          "is": "Hvað er að frétta?",
          "en": "What's new?",
          "nl": "Wat is er nieuw?",
          "hint": "kvath er ath FRYEH-ta",
          "example": {
            "is": "Hann spyr: \"{Hvað er að frétta?}\"",
            "nl": "Hij vraagt: \"Wat is er nieuw?\"",
            "en": "He asks: \"What's new?\"",
            "options": [
              "Hvað er að frétta?",
              "Hvaðan ert þú?",
              "Hvað heitir þú?"
            ],
            "hint": "hahn spir: \"kvath er ath FRYEH-ta?\""
          }
        },
        {
          "is": "Ekkert mikið",
          "en": "Not much",
          "nl": "Niet veel",
          "hint": "EH-kert MI-kith",
          "example": {
            "is": "Hún segir: \"{Ekkert mikið}.\"",
            "nl": "Zij zegt: \"Niet veel.\"",
            "en": "She says: \"Not much.\"",
            "options": [
              "Ekkert mikið",
              "Bara fínt, takk",
              "Þetta er flott"
            ],
            "hint": "hoon SEH-gir: \"EH-kert MI-kith\""
          }
        },
        {
          "is": "Hvaðan ert þú?",
          "en": "Where are you from?",
          "nl": "Waar kom je vandaan?",
          "hint": "KVAH-than ert thoo",
          "example": {
            "is": "Hann spyr: \"{Hvaðan ert þú?}\"",
            "nl": "Hij vraagt: \"Waar kom je vandaan?\"",
            "en": "He asks: \"Where are you from?\"",
            "options": [
              "Hvaðan ert þú?",
              "Hvað heitir þú?",
              "Hvað er að frétta?"
            ],
            "hint": "hahn spir: \"KVAH-than ert thoo?\""
          }
        },
        {
          "is": "Ég er frá Hollandi",
          "en": "I'm from the Netherlands",
          "nl": "Ik kom uit Nederland",
          "hint": "yeh er frow HOH-lahn-di",
          "example": {
            "is": "Hún segir: \"{Ég er frá Hollandi}.\"",
            "nl": "Zij zegt: \"Ik kom uit Nederland.\"",
            "en": "She says: \"I'm from the Netherlands.\"",
            "options": [
              "Ég er frá Hollandi",
              "Ég er frá Íslandi",
              "Ég tala ekki íslensku"
            ],
            "hint": "hoon SEH-gir: \"yeh er frow HOH-lahn-di\""
          }
        },
        {
          "is": "Þetta er flott",
          "en": "This is cool / nice",
          "nl": "Dit is gaaf / mooi",
          "hint": "THEH-ta er floht",
          "example": {
            "is": "Hann segir: \"{Þetta er flott}.\"",
            "nl": "Hij zegt: \"Dit is gaaf.\"",
            "en": "He says: \"This is cool.\"",
            "options": [
              "Þetta er flott",
              "Þetta var mjög gott",
              "Til hamingju"
            ],
            "hint": "hahn SEH-gir: \"THEH-ta er floht\""
          }
        },
        {
          "is": "Til hamingju",
          "en": "Congratulations",
          "nl": "Gefeliciteerd",
          "hint": "til HAH-ming-yu",
          "example": {
            "is": "Hún segir: \"{Til hamingju}!\"",
            "nl": "Zij zegt: \"Gefeliciteerd!\"",
            "en": "She says: \"Congratulations!\"",
            "options": [
              "Til hamingju",
              "Gangi þér vel",
              "Njóttu dagsins"
            ],
            "hint": "hoon SEH-gir: \"til HAH-ming-yu!\""
          }
        },
        {
          "is": "Gangi þér vel",
          "en": "Good luck",
          "nl": "Veel succes",
          "hint": "GAHN-gi thyer vel",
          "example": {
            "is": "Hann segir: \"{Gangi þér vel}!\"",
            "nl": "Hij zegt: \"Veel succes!\"",
            "en": "He says: \"Good luck!\"",
            "options": [
              "Gangi þér vel",
              "Til hamingju",
              "Njóttu dagsins"
            ],
            "hint": "hahn SEH-gir: \"GAHN-gi thyer vel!\""
          }
        },
        {
          "is": "Njóttu dagsins",
          "en": "Enjoy your day",
          "nl": "Fijne dag",
          "hint": "NYOH-tu DAHG-sins",
          "example": {
            "is": "Hún segir: \"{Njóttu dagsins}!\"",
            "nl": "Zij zegt: \"Fijne dag!\"",
            "en": "She says: \"Enjoy your day!\"",
            "options": [
              "Njóttu dagsins",
              "Gangi þér vel",
              "Vertu í sambandi"
            ],
            "hint": "hoon SEH-gir: \"NYOH-tu DAHG-sins!\""
          }
        },
        {
          "is": "Vertu í sambandi",
          "en": "Stay in touch",
          "nl": "Blijf in contact",
          "hint": "VER-tu ee SAHM-bahn-di",
          "example": {
            "is": "Hann segir: \"{Vertu í sambandi}!\"",
            "nl": "Hij zegt: \"Blijf in contact!\"",
            "en": "He says: \"Stay in touch!\"",
            "options": [
              "Vertu í sambandi",
              "Við sjáumst",
              "Njóttu dagsins"
            ],
            "hint": "hahn SEH-gir: \"VER-tu ee SAHM-bahn-di!\""
          }
        },
        {
          "is": "Það var gaman að hitta þig",
          "en": "It was nice to meet you",
          "nl": "Leuk je ontmoet te hebben",
          "hint": "thath var GAH-man ath HIH-ta thig",
          "example": {
            "is": "Hún segir: \"{Það var gaman að hitta þig}.\"",
            "nl": "Zij zegt: \"Leuk je ontmoet te hebben.\"",
            "en": "She says: \"It was nice to meet you.\"",
            "options": [
              "Það var gaman að hitta þig",
              "Við sjáumst",
              "Vertu í sambandi"
            ],
            "hint": "hoon SEH-gir: \"thath var GAH-man ath HIH-ta thig\""
          }
        }
      ]
    }
  ],
  "dialogues": [
    {
      "id": "checkin",
      "title": {
        "en": "Hotel check-in",
        "nl": "Inchecken bij het hotel"
      },
      "turns": [
        {
          "speaker": "staff",
          "is": "Góðan dag, get ég aðstoðað?",
          "en": "Good day, can I help you?",
          "nl": "Goedendag, kan ik u helpen?",
          "hint": "GO-than dahg, get yeh ATH-stoh-thath?"
        },
        {
          "speaker": "you",
          "is": "Góðan dag, ég er með bókun.",
          "en": "Good day, I have a reservation.",
          "nl": "Goedendag, ik heb een reservering.",
          "hint": "GO-than dahg, yeh er meth BOH-kun"
        },
        {
          "speaker": "staff",
          "is": "Má ég sjá vegabréfið þitt?",
          "en": "May I see your passport?",
          "nl": "Mag ik uw paspoort zien?",
          "hint": "mow yeh syow VEH-ga-bryeh-fith thit?"
        },
        {
          "speaker": "you",
          "is": "Já, hérna er það.",
          "en": "Yes, here it is.",
          "nl": "Ja, hier is het.",
          "hint": "yow, HYER-na er thath"
        },
        {
          "speaker": "staff",
          "is": "Þú ert í herbergi 12, á annarri hæð.",
          "en": "You're in room 12, on the second floor.",
          "nl": "U zit in kamer 12, op de tweede verdieping.",
          "hint": "thoo ert ee HER-ber-yi tolv, ow AH-nar-ri haith"
        },
        {
          "speaker": "staff",
          "is": "Útritun er fyrir klukkan 12.",
          "en": "Check-out is before 12 o'clock.",
          "nl": "Uitchecken is voor 12 uur.",
          "hint": "OOT-ri-tun er FI-rir KLUH-kan tolv"
        },
        {
          "speaker": "you",
          "is": "Er morgunmatur innifalinn?",
          "en": "Is breakfast included?",
          "nl": "Is het ontbijt inbegrepen?",
          "hint": "er MOR-gun-mah-tur IN-i-fah-lin?"
        },
        {
          "speaker": "staff",
          "is": "Já, morgunmatur er frá sjö til tíu.",
          "en": "Yes, breakfast is from 7 to 10.",
          "nl": "Ja, ontbijt is van 7 tot 10 uur.",
          "hint": "yow, MOR-gun-mah-tur er frow syur til TEE-u"
        },
        {
          "speaker": "you",
          "is": "Frábært, takk fyrir.",
          "en": "Great, thank you.",
          "nl": "Geweldig, dank u wel.",
          "hint": "FROW-bairt, tahk FI-rir"
        }
      ]
    },
    {
      "id": "ordering",
      "title": {
        "en": "Ordering at a restaurant",
        "nl": "Bestellen in een restaurant"
      },
      "turns": [
        {
          "speaker": "staff",
          "is": "Halló, get ég fengið að taka við pöntun?",
          "en": "Hello, can I take your order?",
          "nl": "Hallo, mag ik uw bestelling opnemen?",
          "hint": "hah-LOH, get yeh FEN-gith ath TAH-ka vith PURN-tun?"
        },
        {
          "speaker": "you",
          "is": "Já takk, ég vil gjarnan fá lambakjötið.",
          "en": "Yes please, I'd like the lamb.",
          "nl": "Ja graag, ik wil graag het lamsvlees.",
          "hint": "yow tahk, yeh vil GYAR-nan fow LAHM-ba-kyur-tith"
        },
        {
          "speaker": "staff",
          "is": "Og hvað viltu drekka?",
          "en": "And what would you like to drink?",
          "nl": "En wat wilt u drinken?",
          "hint": "ohg kvath VIL-tu DREH-ka?"
        },
        {
          "speaker": "you",
          "is": "Vatn er fínt, takk.",
          "en": "Water is fine, thanks.",
          "nl": "Water is prima, dank u.",
          "hint": "vahtn er feent, tahk"
        },
        {
          "speaker": "staff",
          "is": "Er allt gott?",
          "en": "Is everything good?",
          "nl": "Is alles naar wens?",
          "hint": "er ahtlt goht?"
        },
        {
          "speaker": "you",
          "is": "Já, þetta er mjög gott.",
          "en": "Yes, this is very good.",
          "nl": "Ja, dit is heel lekker.",
          "hint": "yow, THEH-ta er myurgh goht"
        },
        {
          "speaker": "you",
          "is": "Get ég fengið reikninginn?",
          "en": "Can I get the bill?",
          "nl": "Mag ik de rekening?",
          "hint": "get yeh FEN-gith RAYK-ning-in?"
        },
        {
          "speaker": "staff",
          "is": "Auðvitað, augnablik.",
          "en": "Of course, one moment.",
          "nl": "Natuurlijk, een ogenblik.",
          "hint": "OYTH-vi-tath, OYGN-ah-blik"
        }
      ]
    },
    {
      "id": "gas_station",
      "title": {
        "en": "At the gas station",
        "nl": "Bij het tankstation"
      },
      "turns": [
        {
          "speaker": "you",
          "is": "Góðan dag, ég þarf að fylla bílinn.",
          "en": "Good day, I need to fill up the car.",
          "nl": "Goedendag, ik moet de auto voltanken.",
          "hint": "GO-than dahg, yeh tharv ath FIH-la BEE-lin"
        },
        {
          "speaker": "staff",
          "is": "Sjálfsafgreiðsla, dæla númer þrjú.",
          "en": "Self-service, pump number three.",
          "nl": "Zelfbediening, pomp nummer drie.",
          "hint": "SYOWLFS-av-grayth-sla, DAI-la NOO-mer thryoo"
        },
        {
          "speaker": "you",
          "is": "Tekur þetta kort?",
          "en": "Does this take card?",
          "nl": "Kan ik hier met kaart betalen?",
          "hint": "TEH-kur THEH-ta kort?"
        },
        {
          "speaker": "staff",
          "is": "Já, bæði kort og reiðufé.",
          "en": "Yes, both card and cash.",
          "nl": "Ja, zowel kaart als contant.",
          "hint": "yow, BAI-thi kort ohg RAY-thu-fyeh"
        },
        {
          "speaker": "you",
          "is": "Er klósett hér líka?",
          "en": "Is there also a bathroom here?",
          "nl": "Is hier ook een toilet?",
          "hint": "er KLOH-seht hyer LEE-ka?"
        },
        {
          "speaker": "staff",
          "is": "Já, hinum megin við búðina.",
          "en": "Yes, on the other side of the shop.",
          "nl": "Ja, aan de andere kant van de winkel.",
          "hint": "yow, HI-num MAY-in vith BOO-thi-na"
        },
        {
          "speaker": "you",
          "is": "Takk fyrir hjálpina.",
          "en": "Thanks for the help.",
          "nl": "Bedankt voor de hulp.",
          "hint": "tahk FI-rir HYOWLP-i-na"
        }
      ]
    }
  ],
  "sentences": [
    {
      "is": "Bróðir {minn} er stór.",
      "nl": "Mijn broer is groot.",
      "en": "My brother is big.",
      "options": [
        "minn",
        "mín",
        "mitt"
      ],
      "hint": "BROH-thir min er stohr"
    },
    {
      "is": "Hún er {systir} mín.",
      "nl": "Zij is mijn zus.",
      "en": "She is my sister.",
      "options": [
        "systir",
        "bróðir",
        "mamma"
      ],
      "hint": "hoon er SIS-tir meen"
    },
    {
      "is": "Það er {kalt} í dag.",
      "nl": "Het is koud vandaag.",
      "en": "It is cold today.",
      "options": [
        "kalt",
        "heitt",
        "gott"
      ],
      "hint": "thath er kahlt ee dahg"
    },
    {
      "is": "Ég er {þreyttur}.",
      "nl": "Ik ben moe.",
      "en": "I am tired.",
      "options": [
        "þreyttur",
        "svangur",
        "glaður"
      ],
      "hint": "yeh er THRAY-tur"
    },
    {
      "is": "Má ég fá {kaffi}?",
      "nl": "Mag ik koffie?",
      "en": "May I have coffee?",
      "options": [
        "kaffi",
        "vatn",
        "bjór"
      ],
      "hint": "mow yeh fow KAH-fi"
    },
    {
      "is": "Hvar er {klósettið}?",
      "nl": "Waar is het toilet?",
      "en": "Where is the toilet?",
      "options": [
        "klósettið",
        "hótelið",
        "rútan"
      ],
      "hint": "kvar er KLOH-seh-tith"
    },
    {
      "is": "Þetta er {mjög} gott.",
      "nl": "Dit is heel lekker.",
      "en": "This is very good.",
      "options": [
        "mjög",
        "ekki",
        "bara"
      ],
      "hint": "THEH-ta er myurgh goht"
    },
    {
      "is": "Ég tala {ekki} íslensku.",
      "nl": "Ik spreek geen IJslands.",
      "en": "I do not speak Icelandic.",
      "options": [
        "ekki",
        "já",
        "og"
      ],
      "hint": "yeh TAH-la EH-ki EES-len-sku"
    },
    {
      "is": "Hvað {kostar} þetta?",
      "nl": "Wat kost dit?",
      "en": "How much is this?",
      "options": [
        "kostar",
        "heitir",
        "er"
      ],
      "hint": "kvath KOHS-tar THEH-ta"
    },
    {
      "is": "Ég þarf {lækni}.",
      "nl": "Ik heb een dokter nodig.",
      "en": "I need a doctor.",
      "options": [
        "lækni",
        "kort",
        "lykil"
      ],
      "hint": "yeh tharv LAIK-ni"
    },
    {
      "is": "Einn {bjór}, takk.",
      "nl": "Eén bier, alsjeblieft.",
      "en": "One beer, please.",
      "options": [
        "bjór",
        "kaffi",
        "vatn"
      ],
      "hint": "aydn byohr, tahk"
    },
    {
      "is": "Ég ætla að {borða}.",
      "nl": "Ik ga eten.",
      "en": "I am going to eat.",
      "options": [
        "borða",
        "drekka",
        "sofa"
      ],
      "hint": "yeh AI-tla ath BOR-tha"
    },
    {
      "is": "Klukkan er {tíu}.",
      "nl": "Het is tien uur.",
      "en": "It is ten o'clock.",
      "options": [
        "tíu",
        "fimm",
        "þrír"
      ],
      "hint": "KLUH-kan er TEE-u"
    },
    {
      "is": "Ég kem {á morgun}.",
      "nl": "Ik kom morgen.",
      "en": "I am coming tomorrow.",
      "options": [
        "á morgun",
        "í dag",
        "í gær"
      ],
      "hint": "yeh kem ow MOR-gun"
    }
  ],
  "tips": {
    "pronouns": {
      "nl": "<p>IJslandse persoonlijke voornaamwoorden. <b>Þú</b> (jij) gebruik je gewoon informeel — ook tegen vreemden, dat is heel normaal in IJsland.</p><p>'Zij' in het meervoud heeft drie vormen, afhankelijk van de groep:</p><table><tr><td>þeir</td><td>mannen / gemengd</td></tr><tr><td>þær</td><td>alleen vrouwen</td></tr><tr><td>þau</td><td>gemengd of onzijdig</td></tr></table><p>Bezittelijk komt meestal <b>ná</b> het woord: <b>bróðir minn</b> = mijn broer.</p>",
      "en": "<p>Icelandic personal pronouns. <b>Þú</b> (you) is used informally — even with strangers, which is normal in Iceland.</p><p>Plural 'they' has three forms depending on the group:</p><table><tr><td>þeir</td><td>men / mixed</td></tr><tr><td>þær</td><td>women only</td></tr><tr><td>þau</td><td>mixed or neuter</td></tr></table><p>Possessives usually come <b>after</b> the word: <b>bróðir minn</b> = my brother.</p>"
    },
    "question_words": {
      "nl": "<p>Veel vraagwoorden beginnen met <b>hv-</b>, uitgesproken als 'kv'.</p><table><tr><td>hvað</td><td>wat (kvath)</td></tr><tr><td>hver</td><td>wie (kver)</td></tr><tr><td>hvar</td><td>waar (kvar)</td></tr><tr><td>hvenær</td><td>wanneer</td></tr><tr><td>hvernig</td><td>hoe</td></tr><tr><td>af hverju</td><td>waarom</td></tr></table><p>Bijv.: <b>Hvað kostar þetta?</b> = Wat kost dit?</p>",
      "en": "<p>Many question words start with <b>hv-</b>, pronounced like 'kv'.</p><table><tr><td>hvað</td><td>what (kvath)</td></tr><tr><td>hver</td><td>who (kver)</td></tr><tr><td>hvar</td><td>where (kvar)</td></tr><tr><td>hvenær</td><td>when</td></tr><tr><td>hvernig</td><td>how</td></tr><tr><td>af hverju</td><td>why</td></tr></table><p>E.g.: <b>Hvað kostar þetta?</b> = How much is this?</p>"
    },
    "numbers": {
      "nl": "<p>De getallen <b>1 t/m 4</b> veranderen mee met het geslacht van wat je telt. Bij hardop tellen gebruik je de mannelijke vorm.</p><table><tr><th></th><th>m</th><th>v</th><th>o</th></tr><tr><td>1</td><td>einn</td><td>ein</td><td>eitt</td></tr><tr><td>2</td><td>tveir</td><td>tvær</td><td>tvö</td></tr><tr><td>3</td><td>þrír</td><td>þrjár</td><td>þrjú</td></tr><tr><td>4</td><td>fjórir</td><td>fjórar</td><td>fjögur</td></tr></table><p>Vanaf 5 blijven getallen gelijk. Koppel tientallen en eenheden met <b>og</b> (en): <i>tuttugu og einn</i> = 21.</p>",
      "en": "<p>The numbers <b>1 to 4</b> change with the gender of what you count. When counting out loud, use the masculine form.</p><table><tr><th></th><th>m</th><th>f</th><th>n</th></tr><tr><td>1</td><td>einn</td><td>ein</td><td>eitt</td></tr><tr><td>2</td><td>tveir</td><td>tvær</td><td>tvö</td></tr><tr><td>3</td><td>þrír</td><td>þrjár</td><td>þrjú</td></tr><tr><td>4</td><td>fjórir</td><td>fjórar</td><td>fjögur</td></tr></table><p>From 5 on, numbers stay the same. Join tens and units with <b>og</b> (and): <i>tuttugu og einn</i> = 21.</p>"
    },
    "greetings": {
      "nl": "<p>IJslanders tutoyeren standaard — gebruik gerust <b>þú</b> (jij), ook in winkels en restaurants.</p><p>Kernwoorden: <b>Takk</b> (dank), <b>Takk fyrir</b> (dank je wel), <b>Fyrirgefðu</b> (sorry/pardon).</p><p>Uitspraak: <b>ð</b> en <b>þ</b> klinken allebei als de Engelse 'th' (als in <i>this</i> / <i>thin</i>).</p>",
      "en": "<p>Icelanders use the informal <b>þú</b> (you) by default — including in shops and restaurants.</p><p>Core words: <b>Takk</b> (thanks), <b>Takk fyrir</b> (thank you), <b>Fyrirgefðu</b> (sorry/excuse me).</p><p>Pronunciation: <b>ð</b> and <b>þ</b> both sound like English 'th' (as in <i>this</i> / <i>thin</i>).</p>"
    },
    "colors": {
      "nl": "<p>Kleuren zijn bijvoeglijke naamwoorden en passen zich aan aan het geslacht van het woord (bijv. <i>rauður bíll</i> = rode auto). Hier leer je de basisvorm.</p><p>Tip: de uitgang <b>-ur</b> is vaak de mannelijke vorm: <i>rauður, gulur, svartur</i>.</p>",
      "en": "<p>Colors are adjectives and adapt to the gender of the noun (e.g. <i>rauður bíll</i> = red car). Here you learn the base form.</p><p>Tip: the ending <b>-ur</b> is often the masculine form: <i>rauður, gulur, svartur</i>.</p>"
    },
    "family": {
      "nl": "<p>Het bezittelijk woord komt meestal <b>na</b> het familielid: <b>mamma mín</b> (mijn moeder), <b>bróðir minn</b> (mijn broer).</p><p>Leuk om te weten: IJsland gebruikt patroniemen. Iemand heet bijv. <i>...dóttir</i> (dochter van) of <i>...son</i> (zoon van) — geen echte achternaam.</p>",
      "en": "<p>The possessive usually comes <b>after</b> the family word: <b>mamma mín</b> (my mother), <b>bróðir minn</b> (my brother).</p><p>Fun fact: Iceland uses patronymics. People are called <i>...dóttir</i> (daughter of) or <i>...son</i> (son of) — not a family surname.</p>"
    },
    "body_parts": {
      "nl": "<p>Sommige lichaamsdelen komen in paren; je ziet dan enkelvoud/meervoud: <i>auga/augu</i> (oog/ogen), <i>eyra/eyru</i> (oor/oren).</p><p>Handig bij de dokter: <b>Ég er með verk hér</b> = Ik heb hier pijn.</p>",
      "en": "<p>Some body parts come in pairs, so you see singular/plural: <i>auga/augu</i> (eye/eyes), <i>eyra/eyru</i> (ear/ears).</p><p>Useful at the doctor: <b>Ég er með verk hér</b> = I have pain here.</p>"
    },
    "clothing": {
      "nl": "<p>Neem in IJsland altijd warme kleren mee — het weer wisselt snel.</p><p>Onmisbaar: <b>úlpa</b> (winterjas), <b>húfa</b> (muts), <b>vettlingar</b> (handschoenen), <b>regnjakki</b> (regenjas), <b>gönguskór</b> (wandelschoenen) en <b>sundföt</b> (zwemkleding, voor de warmwaterbronnen).</p>",
      "en": "<p>Always pack warm clothes in Iceland — the weather changes fast.</p><p>Essentials: <b>úlpa</b> (winter coat), <b>húfa</b> (beanie), <b>vettlingar</b> (gloves), <b>regnjakki</b> (raincoat), <b>gönguskór</b> (hiking boots) and <b>sundföt</b> (swimwear, for the hot springs).</p>"
    },
    "house_home": {
      "nl": "<p>Woorden voor je verblijf: <b>herbergi</b> (kamer), <b>lykill</b> (sleutel), <b>handklæði</b> (handdoek), <b>sturta</b> (douche).</p><p>Veel accommodaties hebben een <b>heitur pottur</b> (hot tub) — heerlijk en typisch IJslands.</p>",
      "en": "<p>Words for your stay: <b>herbergi</b> (room), <b>lykill</b> (key), <b>handklæði</b> (towel), <b>sturta</b> (shower).</p><p>Many places have a <b>heitur pottur</b> (hot tub) — lovely and very Icelandic.</p>"
    },
    "food_drink": {
      "nl": "<p>Typisch IJslands: <b>skyr</b> (dikke yoghurt), <b>pylsa</b> (populaire hotdog), veel <b>fiskur</b> (vis) en <b>lambakjöt</b> (lamsvlees).</p><p>Het kraanwater (<b>vatn</b>) is uitstekend en gratis — vraag gerust om leidingwater.</p>",
      "en": "<p>Typically Icelandic: <b>skyr</b> (thick yogurt), <b>pylsa</b> (popular hot dog), lots of <b>fiskur</b> (fish) and <b>lambakjöt</b> (lamb).</p><p>Tap water (<b>vatn</b>) is excellent and free — feel free to ask for it.</p>"
    },
    "animals": {
      "nl": "<p>Dieren die je kunt tegenkomen: <b>lundi</b> (papegaaiduiker), <b>hvalur</b> (walvis), <b>selur</b> (zeehond) en het beroemde <b>hestur</b> (IJslandse paard).</p><p>Overal loopt <b>sauðfé</b> (schapen) — let op langs de weg!</p>",
      "en": "<p>Animals you may meet: <b>lundi</b> (puffin), <b>hvalur</b> (whale), <b>selur</b> (seal) and the famous <b>hestur</b> (Icelandic horse).</p><p>Sheep (<b>sauðfé</b>) roam everywhere — watch the roads!</p>"
    },
    "nature_iceland": {
      "nl": "<p>Landschapswoorden: <b>foss</b> (waterval), <b>jökull</b> (gletsjer), <b>eldfjall</b> (vulkaan), <b>hver</b> (hete bron), <b>norðurljós</b> (noorderlicht).</p><p>Je ziet ze vaak terug in plaatsnamen: <i>-foss</i>, <i>-jökull</i> (bv. Skógafoss, Vatnajökull).</p>",
      "en": "<p>Landscape words: <b>foss</b> (waterfall), <b>jökull</b> (glacier), <b>eldfjall</b> (volcano), <b>hver</b> (hot spring), <b>norðurljós</b> (northern lights).</p><p>You'll spot them in place names: <i>-foss</i>, <i>-jökull</i> (e.g. Skógafoss, Vatnajökull).</p>"
    },
    "weather_seasons": {
      "nl": "<p>Over het weer praat je met <b>Það er…</b> (Het is…): <i>Það er kalt</i> (koud), <i>Það er rok</i> (winderig).</p><p>Voor regen en sneeuw gebruik je een werkwoord: <b>Það rignir</b> (het regent), <b>Það snjóar</b> (het sneeuwt).</p>",
      "en": "<p>Talk about weather with <b>Það er…</b> (It is…): <i>Það er kalt</i> (cold), <i>Það er rok</i> (windy).</p><p>For rain and snow, use a verb: <b>Það rignir</b> (it's raining), <b>Það snjóar</b> (it's snowing).</p>"
    },
    "months": {
      "nl": "<p>Maandnamen lijken op het Nederlands en worden met een <b>kleine letter</b> geschreven. De klemtoon ligt meestal vooraan: <i>janúar</i> (JA-noe-ar).</p>",
      "en": "<p>Month names resemble English and are written with a <b>lowercase</b> letter. Stress is usually on the first syllable: <i>janúar</i> (YAH-noo-ar).</p>"
    },
    "days_time": {
      "nl": "<p>Bijna alle dagen eindigen op <b>-dagur</b>: <i>mánudagur, þriðjudagur…</i> Vraag de tijd met <b>Hvað er klukkan?</b> (Hoe laat is het?).</p><table><tr><td>í dag</td><td>vandaag</td></tr><tr><td>á morgun</td><td>morgen</td></tr><tr><td>í gær</td><td>gisteren</td></tr></table>",
      "en": "<p>Almost all days end in <b>-dagur</b>: <i>mánudagur, þriðjudagur…</i> Ask the time with <b>Hvað er klukkan?</b> (What time is it?).</p><table><tr><td>í dag</td><td>today</td></tr><tr><td>á morgun</td><td>tomorrow</td></tr><tr><td>í gær</td><td>yesterday</td></tr></table>"
    },
    "common_verbs": {
      "nl": "<p>De basisvorm (infinitief) begint met <b>að</b> (te): <i>að tala</i> (spreken), <i>að fara</i> (gaan).</p><p>In de 'ik'-vorm valt <i>að</i> weg: <i>ég tala</i> (ik spreek), <i>ég fer</i> (ik ga). Voor de vakantie kom je al ver met <b>ég vil…</b> (ik wil…) + basisvorm.</p>",
      "en": "<p>The base form (infinitive) starts with <b>að</b> (to): <i>að tala</i> (to speak), <i>að fara</i> (to go).</p><p>In the 'I' form, <i>að</i> drops: <i>ég tala</i> (I speak), <i>ég fer</i> (I go). For travel you'll get far with <b>ég vil…</b> (I want…) + base form.</p>"
    },
    "common_adjectives": {
      "nl": "<p>Bijvoeglijke naamwoorden passen zich aan (geslacht/naamval); hier leer je de basisvorm. Veel eindigen op <b>-ur</b>: <i>stór, góður, kaldur</i>.</p><p>Tegenstellingen helpen onthouden: stór/lítill, heitur/kaldur, dýr/ódýr.</p>",
      "en": "<p>Adjectives adapt (gender/case); here you learn the base form. Many end in <b>-ur</b>: <i>stór, góður, kaldur</i>.</p><p>Opposites help you remember: stór/lítill, heitur/kaldur, dýr/ódýr.</p>"
    },
    "feelings": {
      "nl": "<p>Gevoelens zeg je met <b>Ég er…</b> (Ik ben…): <i>Ég er þreyttur</i> (moe), <i>Ég er svangur</i> (hongerig).</p><p>Let op: mannen en vrouwen gebruiken soms een iets andere vorm (bv. <i>þreyttur</i> / <i>þreytt</i>). Hier leer je de mannelijke vorm.</p>",
      "en": "<p>Say feelings with <b>Ég er…</b> (I am…): <i>Ég er þreyttur</i> (tired), <i>Ég er svangur</i> (hungry).</p><p>Note: men and women sometimes use a slightly different form (e.g. <i>þreyttur</i> / <i>þreytt</i>). Here you learn the masculine form.</p>"
    },
    "prepositions": {
      "nl": "<p>Kleine verbindingswoordjes. In IJslands bepalen voorzetsels de naamval van het volgende woord — maak je daar nu niet druk om; herken ze eerst.</p><p>Veelgebruikt: <b>og</b> (en), <b>en</b> (maar), <b>í</b> (in), <b>á</b> (op), <b>með</b> (met), <b>til</b> (naar).</p>",
      "en": "<p>Small connecting words. In Icelandic, prepositions decide the case of the next word — don't worry about that now; just recognize them first.</p><p>Common ones: <b>og</b> (and), <b>en</b> (but), <b>í</b> (in), <b>á</b> (on), <b>með</b> (with), <b>til</b> (to).</p>"
    },
    "restaurant": {
      "nl": "<p>Beleefd bestellen: <b>Get ég fengið…?</b> (Mag ik… krijgen?) of <b>Ég ætla að fá…</b> (Ik wil graag…).</p><p>Afrekenen: <b>Reikninginn, takk</b> (de rekening, graag). Pinnen kan vrijwel overal: <b>Get ég borgað með korti?</b> Proosten doe je met <b>Skál!</b></p>",
      "en": "<p>Order politely: <b>Get ég fengið…?</b> (May I have…?) or <b>Ég ætla að fá…</b> (I'd like…).</p><p>Paying: <b>Reikninginn, takk</b> (the bill, please). Card works almost everywhere: <b>Get ég borgað með korti?</b> Toast with <b>Skál!</b></p>"
    },
    "directions_transport": {
      "nl": "<p>Vraag de weg met <b>Hvar er…?</b> (Waar is…?). Richtingen: <b>til hægri</b> (rechts), <b>til vinstri</b> (links), <b>beint áfram</b> (rechtdoor).</p><p>Onderweg: <b>einbreið brú</b> (eenbaansbrug) en <b>malarvegur</b> (grindweg) — rijd voorzichtig. De hoofdroute heet <b>hringvegurinn</b> (de Ringweg).</p>",
      "en": "<p>Ask the way with <b>Hvar er…?</b> (Where is…?). Directions: <b>til hægri</b> (right), <b>til vinstri</b> (left), <b>beint áfram</b> (straight ahead).</p><p>On the road: <b>einbreið brú</b> (single-lane bridge) and <b>malarvegur</b> (gravel road) — drive carefully. The main route is <b>hringvegurinn</b> (the Ring Road).</p>"
    },
    "accommodation": {
      "nl": "<p>Inchecken: <b>Ég er með bókun</b> (Ik heb een reservering). Vraag naar ontbijt: <b>Er morgunmatur innifalinn?</b> (Is ontbijt inbegrepen?).</p><p>Veel plekken hebben een <b>heitur pottur</b> (hot tub) — neem <b>sundföt</b> (zwemkleding) mee.</p>",
      "en": "<p>Checking in: <b>Ég er með bókun</b> (I have a reservation). Ask about breakfast: <b>Er morgunmatur innifalinn?</b> (Is breakfast included?).</p><p>Many places have a <b>heitur pottur</b> (hot tub) — bring <b>sundföt</b> (swimwear).</p>"
    },
    "shopping": {
      "nl": "<p>Vraag de prijs met <b>Hvað kostar þetta?</b> (Wat kost dit?). Let op <b>opið</b> (open) en <b>lokað</b> (gesloten).</p><p>IJsland is prijzig; pinnen kan overal, ook kleine bedragen. Vraag een bonnetje: <b>Get ég fengið kvittun?</b></p>",
      "en": "<p>Ask the price with <b>Hvað kostar þetta?</b> (How much is this?). Note <b>opið</b> (open) and <b>lokað</b> (closed).</p><p>Iceland is pricey; cards work everywhere, even small amounts. Ask for a receipt: <b>Get ég fengið kvittun?</b></p>"
    },
    "emergency_health": {
      "nl": "<p>Het alarmnummer in IJsland is <b>112</b>.</p><p>Belangrijke zinnen: <b>Hjálp!</b> (Help!), <b>Ég þarf lækni</b> (Ik heb een dokter nodig), <b>Hvar er næsta apótek?</b> (Waar is de dichtstbijzijnde apotheek?).</p>",
      "en": "<p>The emergency number in Iceland is <b>112</b>.</p><p>Key phrases: <b>Hjálp!</b> (Help!), <b>Ég þarf lækni</b> (I need a doctor), <b>Hvar er næsta apótek?</b> (Where is the nearest pharmacy?).</p>"
    },
    "conversation": {
      "nl": "<p>Small talk: <b>Hvað er að frétta?</b> (Wat is er nieuw?) → <b>Ekkert mikið</b> (niet veel).</p><p>Vriendelijk afscheid: <b>Gangi þér vel</b> (veel succes), <b>Njóttu dagsins</b> (fijne dag), <b>Það var gaman að hitta þig</b> (leuk je te ontmoeten).</p>",
      "en": "<p>Small talk: <b>Hvað er að frétta?</b> (What's new?) → <b>Ekkert mikið</b> (not much).</p><p>Friendly goodbyes: <b>Gangi þér vel</b> (good luck), <b>Njóttu dagsins</b> (enjoy your day), <b>Það var gaman að hitta þig</b> (nice to meet you).</p>"
    }
  }
};
