/* Frans: taalregels voor de engine en hulpjes voor de grammatica.
   Geldt voor elk Frans boek; de woorden zelf staan per boek in een eigen map. */
Overhoor.taal({
  code: 'fr',
  naam: 'Frans',
  bijv: 'Franse',
  tts: 'fr-FR',                                  // uitspraak via de stem van het apparaat
  test: "Bonjour ! Je m'appelle Clémence. J'ai treize ans.",
  accenten: true,                                // é ≠ e: accenten tellen mee
  lidwoorden: ['le', 'la', 'les', "l'", 'un', 'une', 'des'],
  toetsen: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ï', 'ô', 'ë', 'œ', "'"]
});

Overhoor.hulp.frans = {
  /* begint met een klinker of stomme h → l' */
  vow: w => /^[aeiouyhâàéèêîïôûœ]/i.test(w),
  cap: s => s[0].toUpperCase() + s.slice(1),

  /* Vervoeging oefenen uit een tabel.
     T: [[persoon, vorm, nederlands], …]   S: [[zin met ___, vorm], …]
     O: de keuzes bij meerkeuze. */
  vervoeg(g, name, T, S, O) {
    const G = Overhoor.G, sp = p => p.endsWith("'") ? p : p + ' ';
    return [
      ...T.map(([p, f]) => G(g, `${name}: ${sp(p)}…`, f, O, `Vul de goede vorm van ${name} in`)),
      ...T.filter(x => x[2]).map(([p, f, nl]) => G(g + 't', nl, sp(p) + f, null, 'Vertaal naar het Frans')),
      ...S.map(([s, f]) => G(g, s, f, O, `Vul de goede vorm van ${name} in`))];
  }
};
