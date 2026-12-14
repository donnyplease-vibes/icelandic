/* Libre Service onderbouw, 1 havo (ThiemeMeulenhoff, 2024)
   Unité 1 · Bonjour !  — woorden van de Apprendre-pagina's, blz. 36–39.
   Handmatig overgenomen van scans: controleer bij twijfel tegen het boek.
   Alleen voor eigen gebruik (auteursrecht van de uitgever).

   Woordenlijst: één regel per item, "nederlands = frans".
     ||  gelijkwaardige antwoorden    ,  synoniemen (niet bij zinnen: s: 1)
     (e) beide vormen                 (…) toelichting, telt niet mee
   soort: de vaardigheid uit het boek (thema, lire, grammaire, ecouter,
   parler, ecrire, lexique); bepaalt alleen de kleur.
   richting: 'fn' als het boek bij Apprendre alleen "FN" zet (alleen Frans → NL
   leren); zonder richting is het "FN - NF" (beide kanten op).
   uitleg: korte uitleg in eigen woorden (html), zichtbaar bij de grammatica.
   De grammatica hieronder is zelf gemaakt (geen oefeningen uit het boek). */
(function () {
const G = Overhoor.G, { vow, cap, vervoeg } = Overhoor.hulp.frans;

/* 1.3 être */
const ETRE = [['je', 'suis', 'ik ben'], ['tu', 'es', 'jij bent'], ['il', 'est', 'hij is'], ['elle', 'est', 'zij is (één persoon)'], ['on', 'est', ''], ['nous', 'sommes', 'wij zijn'], ['vous', 'êtes', 'jullie zijn / u bent'], ['ils', 'sont', 'zij zijn (jongens of gemengd)'], ['elles', 'sont', 'zij zijn (alleen meisjes)']];
const ES = [['Je ___ en sixième.', 'suis'], ['Tu ___ français ?', 'es'], ['Paris ___ une grande ville.', 'est'], ['Nous ___ dans la même classe.', 'sommes'], ['Vous ___ néerlandais ?', 'êtes'], ['Clémence et Aurélie ___ amies.', 'sont'], ['Le collège ___ à 10 minutes.', 'est'], ['Romain et Ousmane ___ au camping.', 'sont']];
const gEtre = () => vervoeg('etre', 'être', ETRE, ES, ['suis', 'es', 'est', 'sommes', 'êtes', 'sont']).concat([
  G('etret', 'het is, dat is', "c'est", null, 'Vertaal naar het Frans', "'Het is' of 'dat is' wordt c'est (niet il est)."),
  G('etret', 'Het is een dorp.', "C'est un village.", null, 'Vertaal naar het Frans', "'Het is' wordt c'est."),
  G('etret', 'wij zijn (spreektaal)', 'on est', null, 'Vertaal naar het Frans', 'In gewone spreektaal zeg je voor wij zijn vaak on est. Netjes is nous sommes.'),
  G('etret', 'Wij zijn in de brugklas.', 'Nous sommes en sixième.||On est en sixième.', null, 'Vertaal naar het Frans', 'Wij zijn: nous sommes of on est. Brugklas = en sixième.'),
  G('etret', 'Zij zijn vriendinnen. (alleen meisjes)', 'Elles sont amies.', null, 'Vertaal naar het Frans', 'Alleen meisjes: elles sont. Is er één jongen bij, dan ils sont.')
]);
const U_ETRE = `<p><b>Être</b> betekent <i>zijn</i>. Het is onregelmatig: leer het rijtje uit je hoofd.</p>
<table><tr><td>je suis</td><td>ik ben</td></tr><tr><td>tu es</td><td>jij bent</td></tr><tr><td>il / elle / on est</td><td>hij / zij / men is</td></tr><tr><td>nous sommes</td><td>wij zijn</td></tr><tr><td>vous êtes</td><td>jullie zijn, u bent</td></tr><tr><td>ils / <span class="f">elles</span> sont</td><td>zij zijn</td></tr></table>
<ul><li><b>Het is, dat is</b> → <i>c'est</i>: <i>C'est un village.</i></li>
<li><b>Wij zijn</b> → <i>nous sommes</i>, of in spreektaal <i>on est</i>.</li>
<li><b>Zij zijn</b> → <i class="f">elles sont</i> als het alléén over meisjes of vrouwelijke woorden gaat. Is er één jongen bij: <i>ils sont</i>.</li></ul>
<p class="tip">Tu es en quelle classe ? Kijk of het over één of meer personen gaat, en over wie: ik, jij, hij…</p>`;

/* 1.5 lidwoorden en il/elle/ils/elles: [woord, m/f, nederlands, meervoud ('-' = geen)] */
const N1 = [['garçon', 'm', 'jongen'], ['fille', 'f', 'meisje'], ['collège', 'm', 'middelbare school'], ['classe', 'f', 'klas'], ['ami', 'm', 'vriend'], ['amie', 'f', 'vriendin'], ['hôtel', 'm', 'hotel'], ['adresse', 'f', 'adres'], ['restaurant', 'm', 'restaurant'], ['terrasse', 'f', 'terras'], ['arbre', 'm', 'boom'], ['hôpital', 'm', 'ziekenhuis', 'hôpitaux'], ['village', 'm', 'dorp'], ['ville', 'f', 'stad'], ['pays', 'm', 'land', '-'], ['quartier', 'm', 'wijk'], ['rue', 'f', 'straat'], ['école', 'f', 'school'], ['maison', 'f', 'huis'], ['piscine', 'f', 'zwembad'], ['jardin', 'm', 'tuin'], ['camping', 'm', 'camping']];
const U_LID = `<p>Elk Frans zelfstandig naamwoord is <b>mannelijk</b> of <b class="f">vrouwelijk</b>. Dat zie je niet aan het woord: leer het lidwoord er altijd bij.</p>
<table><tr><th></th><th>mannelijk</th><th class="f">vrouwelijk</th><th>meervoud</th></tr>
<tr><td>de, het</td><td>le garçon</td><td class="f">la fille</td><td>les garçons</td></tr>
<tr><td>een</td><td>un garçon</td><td class="f">une fille</td><td>des garçons</td></tr></table>
<ul><li>Begint het woord met een klinker of een stomme h, dan wordt le/la → <b>l'</b>: <i>l'ami, l'école, l'hôtel</i>.</li>
<li>Meervoud: <b>les</b> (de) en <b>des</b> (in het Nederlands zeg je dan niets: <i>des amis</i> = vrienden). Achter het woord komt meestal een <b>-s</b>, die je niet hoort.</li></ul>
<p class="tip">Bij l' zie je niet of een woord mannelijk of vrouwelijk is. Kijk dan in de woordenlijst: (m) of (f).</p>`;
function gLid() {
  const r = [], O = ['le', 'la', "l'", 'les'], O2 = ['un', 'une', 'des'];
  N1.forEach(([w, g, nl, pl], i) => {
    const d = vow(w) ? "l'" : g === 'm' ? 'le' : 'la';
    r.push(G('lid', `___ ${w}`, d, O, `Bepaald lidwoord (de/het) · ${nl}`, d === "l'" ? "Begint met een klinker of stomme h, dus l'." : ''));
    r.push(G('lid2', `___ ${w}`, g === 'm' ? 'un' : 'une', O2, `Onbepaald lidwoord (een) · ${nl}`));
    if (pl !== '-') {
      const p = pl || w + 's';
      if (i % 3 === 0) r.push(G('lid', `___ ${p}`, 'les', O, 'Bepaald lidwoord, meervoud', 'Meervoud: altijd les.'));
      if (i % 3 === 1) r.push(G('lid2', `___ ${p}`, 'des', O2, 'Onbepaald lidwoord, meervoud', 'Meervoud: des. In het Nederlands zeg je dan niets.'));
    }
  });
  return r;
}
const U_IL = `<p>In plaats van een onderwerp kun je ook <i>hij, zij</i> zeggen. In het Frans gaat dat ook bij <b>dingen</b>:</p>
<table><tr><td>le camping est joli</td><td>→ <b>il</b> est joli</td></tr><tr><td class="f">la maison est grande</td><td>→ <b class="f">elle</b> est grande</td></tr><tr><td>les campings sont jolis</td><td>→ <b>ils</b> sont jolis</td></tr><tr><td class="f">les maisons sont grandes</td><td>→ <b class="f">elles</b> sont grandes</td></tr></table>
<p class="tip">Een mannelijk woord wordt il, een vrouwelijk woord elle, ook als het in het Nederlands 'het' is: <i>la maison → elle</i>.</p>`;
function gIl() {
  const O = ['il', 'elle', 'ils', 'elles'], r = [];
  N1.forEach(([w, g, nl, pl], i) => {
    const side = i % 2 ? 'à droite' : 'à gauche', d = vow(w) ? "l'" : g === 'm' ? 'le ' : 'la ';
    r.push(G('il', `${cap(d + w)} est ${side}.`, g === 'm' ? 'il' : 'elle', O, `Vervang het onderwerp: ___ est ${side}.`));
    if (i % 3 === 2 && pl !== '-') r.push(G('il', `Les ${pl || w + 's'} sont ${side}.`, g === 'm' ? 'ils' : 'elles', O, `Vervang het onderwerp: ___ sont ${side}.`));
  });
  return r;
}

Overhoor.unit({ u: 1, titel: 'Unité 1 · Bonjour !', lijsten: [
  { id: 'u1a1', n: '1.1', t: 'Thema-woorden', soort: 'thema', woorden: `dag = bonjour
hoi = salut
tot ziens = au revoir
hoe gaat het? = ça va ?
bedankt = merci
ik woon (wonen) = j'habite (habiter)
hier is, hier zijn = voici
daar is, daar zijn = voilà
meneer = monsieur
mevrouw = madame
ja = oui
nee = non
de jongen = le garçon
het meisje = la fille
ik heet = je m'appelle
er is, er zijn = il y a
het is, dat is = c'est
Frans = français(e)
Nederlands = néerlandais(e)
waar? = où ?` },
  { id: 'u1a2', n: '1.2', t: 'Lire', soort: 'lire', richting: 'fn', woorden: `ik heet = je m'appelle
de vriend = l'ami (m)
ik woon (wonen) = j'habite (habiter)
de wijk = le quartier
de school = l'école (f)
het land = le pays
Frankrijk = la France
de stad = la ville
de straat = la rue
de middelbare school (klas 1, 2, 3) = le collège
de klas = la classe
hier is, hier zijn = voici
daar is, daar zijn = voilà
en jij? = et toi ?
groot = grand
mooi, leuk = joli
er is, er zijn = il y a
ook = aussi` },
  { id: 'u1g1', n: '1.3', t: 'Être', soort: 'grammaire', g: gEtre, uitleg: U_ETRE },
  { id: 'u1a4', n: '1.4', t: 'Écouter', soort: 'ecouter', richting: 'fn', woorden: `ja = oui
nee = non
de jongen = le garçon
het meisje = la fille
de vriendin = l'amie (f)
hoe? = comment ?
het gaat goed = ça va bien
de voornaam = le prénom
hoe gaat het? = ça va ?
bedankt = merci
voorstellen = présenter
ik? = moi ?
tot later = à plus
leuk = chouette
wie? = qui ?
nieuw = nouveau, nouvelle
daar, daarginds = là-bas
kijk! (kijken naar) = regarde ! (regarder)` },
  { id: 'u1g2', n: '1.5', t: 'Lidwoorden', soort: 'grammaire', g: gLid, uitleg: U_LID },
  { id: 'u1g3', n: '1.5', t: 'Il, elle, ils, elles', soort: 'grammaire', g: gIl, uitleg: U_IL },
  { id: 'u1a6', n: '1.6', t: 'Parler', soort: 'parler', woorden: `in de brugklas = en sixième
in = dans
aardig = sympa
ik stel je voor = je te présente
waar? = où ?
het appartement = l'appartement (m)
het huis = la maison
ver = loin
de tuin = le jardin
hij heet = il s'appelle
de minuut = la minute
nu = maintenant
heel, erg = très
goed = bien
het zwembad = la piscine
en = et
maar = mais
met = avec` },
  { id: 'u1a7', n: '1.7', t: 'Zinnen parler', soort: 'parler', s: 1, woorden: `Hoe heet je? = Comment tu t'appelles ?
Ik heet Thomas. = Je m'appelle Thomas.
In welke klas zit je? = Tu es en quelle classe ?
Ik zit in de brugklas. = Je suis en sixième.
Waar woon je? = Tu habites où ?
Ik woon in Parijs. = J'habite à Paris.` },
  { id: 'u1a8', n: '1.8', t: 'Écrire', soort: 'ecrire', woorden: `Frans = français(e)
de zee = la mer
geweldig = super
klein = petit
van = de
dezelfde, hetzelfde = le même||la même
tevreden, blij = content
of = ou
sportief = sportif
de bus = le bus
de achternaam = le nom de famille
de leeftijd = l'âge (m)
het adres = l'adresse (f)
de nationaliteit = la nationalité (f)
de hobby = le hobby
dicht bij = près de
tennis = le tennis
dan, dus = alors` },
  { id: 'u1a9', n: '1.9', t: 'Zinnen écrire', soort: 'ecrire', s: 1, woorden: `Ben je Nederlands? = Tu es néerlandais(e) ?
Nee, ik ben Frans. = Non, je suis français(e).
Ik woon in een huis. = J'habite dans une maison.
Ik woon in een appartement. = J'habite dans un appartement.
De middelbare school is op 10 minuten afstand. = Le collège est à 10 minutes.
Het is een dorp. = C'est un village.
Ik hou van voetbal. = J'aime le foot.` },
  { id: 'u1a10', n: '1.10', t: 'Klassentaal', soort: 'lexique', s: 1, woorden: `Bekijk de film. = Regarde le film.
Lees de tekst. = Lis le texte.
Luister naar de dialoog. = Écoute le dialogue.
Schrijf een e-mail. = Écris un e-mail.
Beantwoord de vragen. = Réponds aux questions.
Vul de zinnen aan. = Complète les phrases.
Combineer de plaatjes. = Combine les images.
Werk samen. = Travaillez à deux.` }
] });
})();
