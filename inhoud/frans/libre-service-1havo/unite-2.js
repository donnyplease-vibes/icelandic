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
const gAvoir = () => vervoeg('avoir', 'avoir', AVOIR, AS, ['ai', 'as', 'a', 'avons', 'avez', 'ont']).concat([
  G('avoirt', 'Hoe oud ben je?', 'Tu as quel âge ?||Quel âge as-tu ?', null, 'Vertaal naar het Frans', 'Naar je leeftijd vraag je met avoir: hoeveel jaar héb je?'),
  G('avoirt', 'Ik ben dertien jaar.', "J'ai treize ans.", null, 'Vertaal naar het Frans', "Leeftijd zeg je met avoir: ik héb dertien jaar. Vergeet ans niet."),
  G('avoirt', 'Mijn zus is elf jaar.', 'Ma sœur a onze ans.', null, 'Vertaal naar het Frans', 'Leeftijd met avoir: elle a onze ans.'),
  G('avoirt', 'Wij zijn twaalf jaar.', 'Nous avons douze ans.||On a douze ans.', null, 'Vertaal naar het Frans', 'Leeftijd met avoir: nous avons (of on a) douze ans.')
]);
const U_AVOIR = `<p><b>Avoir</b> betekent <i>hebben</i>. Ook onregelmatig: leer het rijtje uit je hoofd.</p>
<table><tr><td>j'ai</td><td>ik heb</td></tr><tr><td>tu as</td><td>jij hebt</td></tr><tr><td>il / elle / on a</td><td>hij / zij / men heeft</td></tr><tr><td>nous avons</td><td>wij hebben</td></tr><tr><td>vous avez</td><td>jullie hebben, u heeft</td></tr><tr><td>ils / <span class="f">elles</span> ont</td><td>zij hebben</td></tr></table>
<ul><li><b>Je</b> wordt <b>j'</b> voor een klinker of stomme h: <i>j'ai, j'habite</i>.</li>
<li><b>Leeftijd</b> zeg je met avoir: <i>J'ai treize ans</i> (ik héb dertien jaar). Vragen: <i>Tu as quel âge ?</i></li>
<li>Bij <i>nous avons, vous avez, ils ont, elles ont</i> plak je de woorden aan elkaar en klinkt de s als een z (<i>liaison</i>).</li></ul>
<p class="tip">Luister goed: <i>ils ont</i> (met z-klank) = zij hebben, <i>ils sont</i> (met s-klank) = zij zijn.</p>`;

/* 2.5 bezittelijk voornaamwoord: [woord, m/f/p(meervoud), nederlands] */
const PS = [['mijn', ['mon', 'ma', 'mes']], ['jouw', ['ton', 'ta', 'tes']], ['zijn', ['son', 'sa', 'ses']], ['haar', ['son', 'sa', 'ses']]];
const N2 = [['père', 'm', 'vader'], ['mère', 'f', 'moeder'], ['frère', 'm', 'broer'], ['sœur', 'f', 'zus'], ['parents', 'p', 'ouders'], ['oncle', 'm', 'oom'], ['tante', 'f', 'tante'], ['cousins', 'p', 'neven'], ['cousine', 'f', 'nicht'], ['chien', 'm', 'hond'], ['école', 'f', 'school'], ['amie', 'f', 'vriendin'], ['adresse', 'f', 'adres'], ['fête', 'f', 'feest'], ['maison', 'f', 'huis'], ['grands-parents', 'p', 'grootouders'], ['anniversaire', 'm', 'verjaardag'], ['chambre', 'f', 'slaapkamer'], ['invitation', 'f', 'uitnodiging'], ['chat', 'm', 'kat']];
const U_BEZ = `<p>Een <b>bezittelijk voornaamwoord</b> zegt van wie iets is. De vorm hangt af van het woord <b>erachter</b>: mannelijk, <span class="f">vrouwelijk</span> of meervoud.</p>
<table><tr><th></th><th>mannelijk</th><th class="f">vrouwelijk</th><th>meervoud</th></tr>
<tr><td>mijn</td><td>mon père</td><td class="f">ma mère</td><td>mes parents</td></tr>
<tr><td>jouw</td><td>ton père</td><td class="f">ta mère</td><td>tes parents</td></tr>
<tr><td>zijn / haar</td><td>son père</td><td class="f">sa mère</td><td>ses parents</td></tr></table>
<ul><li><b>Son, sa, ses</b> betekent <i>zijn</i> én <i>haar</i>. Of het zijn of haar is, haal je uit de rest van de zin.</li>
<li>Begint een <span class="f">vrouwelijk</span> woord met een klinker of stomme h, dan neem je toch <b>mon, ton, son</b>: <i>mon école, ton amie</i>. Dat klinkt beter.</li></ul>
<p class="tip">Kijk niet naar de bezitter, maar naar het woord erachter: <i>Lisa et son frère</i> = Lisa en haar broer.</p>`;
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
  { id: 'u2a2', n: '2.2', t: 'Lire', soort: 'lire', richting: 'fn', woorden: `beste = meilleur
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
  { id: 'u2g1', n: '2.3', t: 'Avoir', soort: 'grammaire', g: gAvoir, uitleg: U_AVOIR },
  { id: 'u2a4', n: '2.4', t: 'Écouter', soort: 'ecouter', richting: 'fn', woorden: `gescheiden (scheiden) = divorcé (divorcer)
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
  { id: 'u2g2', n: '2.5', t: 'Bezittelijk vnw.', soort: 'grammaire', g: gBez, uitleg: U_BEZ },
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
