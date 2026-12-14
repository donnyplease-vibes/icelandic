/* Libre Service onderbouw, 1 havo (ThiemeMeulenhoff, 2024)
   Unité 2 · Moi et les autres  — woorden van de Apprendre-pagina's, blz. 68–71.
   Handmatig overgenomen van scans: controleer bij twijfel tegen het boek.
   Alleen voor eigen gebruik (auteursrecht van de uitgever).
   Uitleg over het formaat: zie unite-1.js. De grammatica is zelf gemaakt. */
(function () {
const G = Overhoor.G, { vow, vervoeg } = Overhoor.hulp.frans;

/* 2.3 avoir */
const AVOIR = [["j'", 'ai', 'ik heb'], ['tu', 'as', 'jij hebt'], ['il', 'a', 'hij heeft'], ['elle', 'a', 'zij heeft (één persoon)'], ['on', 'a', ''], ['nous', 'avons', 'wij hebben'], ['vous', 'avez', 'jullie hebben / u heeft'], ['ils', 'ont', 'zij hebben (jongens of gemengd)'], ['elles', 'ont', 'zij hebben (alleen meisjes)']];
const AS = [["J'___ treize ans.", 'ai'], ['Tu ___ quel âge ?', 'as'], ['Quentin ___ un chien.', 'a'], ['Nous ___ un grand jardin.', 'avons'], ['Vous ___ des frères ?', 'avez'], ['Mes parents ___ une maison.', 'ont'], ['Elle ___ deux sœurs.', 'a'], ['Les jumeaux ___ neuf ans.', 'ont']];
const gAvoir = () => vervoeg('avoir', 'avoir', AVOIR, AS, ['ai', 'as', 'a', 'avons', 'avez', 'ont']);

/* 2.5 bezittelijk voornaamwoord: [woord, m/f/p(meervoud), nederlands] */
const PS = [['mijn', ['mon', 'ma', 'mes']], ['jouw', ['ton', 'ta', 'tes']], ['zijn', ['son', 'sa', 'ses']], ['haar', ['son', 'sa', 'ses']]];
const N2 = [['père', 'm', 'vader'], ['mère', 'f', 'moeder'], ['frère', 'm', 'broer'], ['sœur', 'f', 'zus'], ['parents', 'p', 'ouders'], ['oncle', 'm', 'oom'], ['tante', 'f', 'tante'], ['cousins', 'p', 'neven'], ['cousine', 'f', 'nicht'], ['chien', 'm', 'hond'], ['école', 'f', 'school'], ['amie', 'f', 'vriendin'], ['adresse', 'f', 'adres'], ['fête', 'f', 'feest'], ['maison', 'f', 'huis'], ['grands-parents', 'p', 'grootouders'], ['anniversaire', 'm', 'verjaardag'], ['chambre', 'f', 'slaapkamer'], ['invitation', 'f', 'uitnodiging'], ['chat', 'm', 'kat']];
function gBez() {
  const r = [];
  N2.forEach(([w, g, nl], i) => {
    [i % 4, (i + 2) % 4].forEach(k => {
      const [pn, F] = PS[k], ix = g === 'p' ? 2 : (g === 'm' || vow(w)) ? 0 : 1;
      const note = g === 'f' && vow(w) ? `${w} is vrouwelijk, maar begint met een klinker: dus ${F[0]}.` : k >= 2 ? 'Zijn én haar worden allebei son/sa/ses. De vorm hangt af van het woord erna.' : '';
      r.push(G('bez', `${pn} ${nl} → ___ ${w}`, F[ix], F, 'Kies het bezittelijk voornaamwoord', note));
    });
  });
  return r;
}

Overhoor.unit({ u: 2, titel: 'Unité 2 · Moi et les autres', lijsten: [
  { id: 'u2a1', n: '2.1', t: 'Thema-woorden', soort: 'thema', woorden: `het gezin, de familie = la famille
de broer = le frère
de zus = la sœur
de ouders = les parents (m pl)
het kind = l'enfant (m/f)
de vader = le père
de moeder = la mère
papa = papa
mama = maman
de zoon = le fils
de dochter = la fille
de oom = l'oncle (m)
de tante = la tante
de opa = le grand-père
de oma = la grand-mère
de grootouders = les grands-parents (m pl)
de neef = le cousin
de nicht = la cousine
getrouwd (trouwen) = marié (se marier)
gescheiden (scheiden) = divorcé (divorcer)` },
  { id: 'u2a2', n: '2.2', t: 'Lire', soort: 'lire', woorden: `beste = meilleur
morgen = demain
de verjaardag = l'anniversaire (m)
het feest = la fête
de uitnodiging = l'invitation (f)
uitnodigen = inviter
dansen = danser
eten = manger
de opa = le grand-père
de oma = la grand-mère
de ouders = les parents (m pl)
de vader = le père
de moeder = la mère
het gezin, de familie = la famille
de broer = le frère
de zus = la sœur
de tweeling = les jumeaux (m pl)
de hond = le chien` },
  { id: 'u2g1', n: '2.3', t: 'Avoir', soort: 'grammaire', g: gAvoir },
  { id: 'u2a4', n: '2.4', t: 'Écouter', soort: 'ecouter', woorden: `gescheiden (scheiden) = divorcé (divorcer)
getrouwd (trouwen) = marié (se marier)
de halfbroer = le demi-frère
het enig kind = le fils unique||la fille unique
alleen = seul(e)
het kind = l'enfant (m/f)
de buurvrouw = la voisine
het weekend = le weekend
de buurman = le voisin
de oom = l'oncle (m)
de tante = la tante
de vriend = le copain
de vriendin = la copine
de trein = le train
wacht! (wachten op) = attends ! (attendre)
de boodschap = le message
luisteren (naar) = écouter
de slaapkamer = la chambre` },
  { id: 'u2g2', n: '2.5', t: 'Bezittelijk vnw.', soort: 'grammaire', g: gBez },
  { id: 'u2a6', n: '2.6', t: 'Parler', soort: 'parler', woorden: `organiseren = organiser
welke = quel
oud = vieux
het dier = l'animal (m)
dol zijn op = adorer
de muziek = la musique
bij (thuis) = chez
schattig = mignon
de metro = le métro
alleen maar = seulement
naar huis gaan = rentrer
bovendien = en plus
lopend = à pied
de kat = le chat
de dag = la journée
het geluk = la chance
geweldig = génial
zoals = comme` },
  { id: 'u2a7', n: '2.7', t: 'Zinnen parler', soort: 'parler', s: 1, woorden: `Hoe oud ben je? = Tu as quel âge ?
Ik ben dertien jaar. = J'ai treize ans.
Heb je broers en zussen? = Tu as des frères et des sœurs ?
Ik heb een broer en twee zussen. = J'ai un frère et deux sœurs.
Ik ben enig kind. = Je suis fils unique.||Je suis fille unique.
Het is mijn beste vriend. = C'est mon meilleur ami.` },
  { id: 'u2a8', n: '2.8', t: 'Écrire', soort: 'ecrire', woorden: `de foto = la photo
klaargemaakt, voorbereid (klaarmaken, voorbereiden) = préparé (préparer)
goed, lekker = bon, bonne
de taart = le gâteau
de bloem = la fleur
zij lacht (lachen) = elle rit (rire)
de man, echtgenoot = le mari
grappig = drôle
de vakantie = les vacances (f pl)
augustus = août
mama = maman
de olijf = l'olive (f)
op = sur
de tafel = la table
iedereen = tout le monde
altijd = toujours
sinds = depuis` },
  { id: 'u2a9', n: '2.9', t: 'Zinnen écrire', soort: 'ecrire', s: 1, woorden: `Hier is een vakantiefoto. = Voici une photo de vacances.
Mijn ouders zijn erg aardig. = Mes parents sont très gentils.
Mijn nicht is mijn beste vriendin. = Ma cousine est ma meilleure amie.
Wij zijn sinds tien jaar vrienden. = Nous sommes amis depuis dix ans.
Dat is mijn lievelingstante. = C'est ma tante préférée.
Wij zijn met zijn vijven. = Nous sommes cinq.` },
  { id: 'u2a10', n: '2.10', t: 'Telwoorden 0–20', soort: 'lexique', k: 'n', woorden: `0 = zéro
1 = un
2 = deux
3 = trois
4 = quatre
5 = cinq
6 = six
7 = sept
8 = huit
9 = neuf
10 = dix
11 = onze
12 = douze
13 = treize
14 = quatorze
15 = quinze
16 = seize
17 = dix-sept
18 = dix-huit
19 = dix-neuf
20 = vingt` }
] });
})();
