/* Year 2, Michaelmas: the alphabet, the wider family, the body and Christmas. Follows the Pre-Prep Year 2 plans. */
{
const P = k => 'pic:' + k;

addLesson({
  group: 'y2m', n: 1, title: 'L’alphabet', sub: 'French letters, and spelling your name',
  words: [['a', 'a, as in avion', 'avion'], ['b', 'b, as in bateau', 'bateau'], ['c', 'c, as in chat', 'chat'], ['d', 'd, as in dauphin', 'dauphin'], ['g', 'g, as in gâteau', 'gateau'], ['l', 'l, as in lapin', 'lapin'], ['m', 'm, as in maison', 'maison'], ['o', 'o, as in oiseau', 'oiseau'], ['p', 'p, as in poisson', 'poisson'], ['r', 'r, as in requin', 'requin'], ['s', 's, as in soleil', 'soleil'], ['t', 't, as in tortue', 'tortue']],
  help: { gram: [{ h: 'Letters that trick you', rows: [['e', 'sounds like uh'], ['i', 'sounds like ee'], ['g', 'sounds like zhay'], ['j', 'sounds like zhee'], ['h', 'sounds like ash']], note: 'The rest sound close to English.' }] },
  quiz: [['Which letter starts chat?', 'c', 'b', 'd'], ['Which letter starts lapin?', 'l', 'p', 't'], ['Which letter starts oiseau?', 'o', 'a', 'r'], ['a, b, c, ___', 'd', 'g', 'l']],
  match: ['pairs', 'match'],
  arcade: [{ type: 'sort', title: 'P or T?', ins: 'Which letter does it start with? Tap the box.', rule: 'Say the word aloud first.', boxes: ['p', 't'], items: [['poisson', 0, 'poisson'], ['tortue', 1, 'tortue'], ['pizza', 0, 'pizza'], ['tennis', 1, 'tennis'], ['plage', 0, 'plage'], ['tante', 1, 'tante'], ['poule', 0, 'poule'], ['théâtre', 1, 'theatre']] }, 'bingo', 'maze', 'reveal'],
  gym: [
    { type: 'mcq', title: 'Which letter?', skill: 'Listening', ins: 'Listen, then tap the letter.', items: [{ say: 'b', opts: ['B', 'D', 'P'] }, { say: 'l', opts: ['L', 'M', 'R'] }, { say: 'o', opts: ['O', 'A', 'E'] }, { say: 's', opts: ['S', 'C', 'T'] }, { say: 'i', opts: ['I', 'E', 'A'] }, { say: 'g', opts: ['G', 'J', 'D'] }] },
    { type: 'mcq', title: 'Starts with…', skill: 'Reading', ins: 'Tap the picture that starts with the letter.', items: [{ q: 'B', opts: [P('bateau'), P('chat'), P('lapin')] }, { q: 'D', opts: [P('dauphin'), P('poisson'), P('tortue')] }, { q: 'V', opts: [P('vache'), P('cochon'), P('requin')] }, { q: 'M', opts: [P('maison'), P('soleil'), P('gateau')] }, { q: 'C', opts: [P('cheval'), P('oiseau'), P('pizza')] }] },
    { type: 'spell', title: 'Spell it', items: [{ fr: 'chat', pic: 'chat', en: 'cat' }, { fr: 'lapin', pic: 'lapin', en: 'rabbit' }, { fr: 'vache', pic: 'vache', en: 'cow' }, { fr: 'mer', pic: 'mer', en: 'sea' }] },
    { type: 'mcq', title: 'Whose name?', skill: 'Listening', ins: 'Listen to the letters, then tap the name.', items: [{ say: 'T, O, M', opts: ['Tom', 'Tim', 'Ted'] }, { say: 'L, É, A', opts: ['Léa', 'Léo', 'Lou'] }, { say: 'M, A, X', opts: ['Max', 'Mia', 'Sam'] }, { say: 'Z, O, É', opts: ['Zoé', 'Zac', 'Léo'] }] }
  ],
  memory: [
    { type: 'spell', items: [{ fr: 'papa', pic: 'pere', en: 'dad' }, { fr: 'bateau', pic: 'bateau', en: 'boat' }, { fr: 'poisson', pic: 'poisson', en: 'fish' }] },
    { type: 'speak', keep: true, items: [{ q: 'Say these letters in French: a, b, c, d.', fr: 'a, b, c, d', tip: 'a, bé…' }, { q: 'Spell cat in French.', fr: 'c, h, a, t', pic: 'chat', tip: 'c…' }, { q: 'Spell your name in French.', fr: 'Je m’appelle Tom : t, o, m.', tip: 'Je m’appelle…' }] }
  ],
  extra: ['hangman', 'wheel'],
  short: 'Skip Loto and Clear the mist.',
  notes: { aim: ['Say the French letters.', 'Spell your own name aloud.'], watch: ['g and j swap sounds compared with English.', 'e and i are easy to mix up.'], talk: [['Ça s’écrit comment ?', 'Spell words for each other.']], src: 'Pre-Prep Year 2 plans, Michaelmas (the alphabet).' }
});

addLesson({
  group: 'y2m', n: 2, title: 'La grande famille', sub: 'Grandparents, aunts, uncles and cousins',
  words: [['ma grand-mère', 'my grandmother', 'grandmere'], ['mon grand-père', 'my grandfather', 'grandpere'], ['ma tante', 'my aunt', 'tante'], ['mon oncle', 'my uncle', 'oncle'], ['mon cousin', 'my cousin (boy)', 'cousin'], ['ma cousine', 'my cousin (girl)', 'cousine'], ['ma mère', 'my mother', 'mere'], ['mon père', 'my father', 'pere'], ['un bébé', 'a baby', 'bebe'], ['ma famille', 'my family', 'famille'], ['voici', 'here is']],
  help: { gram: [{ h: 'My', rows: [['mon', 'grand-père, oncle, cousin'], ['ma', 'grand-mère, tante, cousine']], note: 'Mon for a man or a boy. Ma for a woman or a girl.' }] },
  quiz: [['my aunt: ___ tante', 'ma', 'mon', 'mes'], ['my uncle: ___ oncle', 'mon', 'ma', 'une'], ['my grandmother: ma ___', 'grand-mère', 'grand-père', 'tante'], ['my cousin, a girl: ma ___', 'cousine', 'cousin', 'tante']],
  match: ['pairs', 'match'],
  arcade: [{ type: 'sort', title: 'Mon or ma?', ins: 'Tap the right box.', rule: 'Mon for him, ma for her.', boxes: ['mon', 'ma'], items: [['grand-père', 0, 'grandpere'], ['grand-mère', 1, 'grandmere'], ['oncle', 0, 'oncle'], ['tante', 1, 'tante'], ['cousin', 0, 'cousin'], ['cousine', 1, 'cousine'], ['père', 0, 'pere'], ['mère', 1, 'mere']] }, 'bingo', 'simon', 'mole'],
  gym: [
    { type: 'mcq', title: 'Who is it?', skill: 'Listening', ins: 'Listen, then tap the picture.', items: [{ say: 'Voici mon oncle.', opts: [P('oncle'), P('tante'), P('cousin')] }, { say: 'Voici ma grand-mère.', opts: [P('grandmere'), P('grandpere'), P('mere')] }, { say: 'Voici ma cousine.', opts: [P('cousine'), P('cousin'), P('bebe')] }, { say: 'Voici mon grand-père.', opts: [P('grandpere'), P('pere'), P('oncle')] }, { say: 'Voici un bébé.', opts: [P('bebe'), P('cousine'), P('tante')] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Listen, then tap the missing word.', listen: true, items: [{ fr: 'Voici {ma} tante.', opts: ['mon', 'un'], pic: 'tante', en: 'Here is my aunt.' }, { fr: 'Voici {mon} cousin.', opts: ['ma', 'une'], pic: 'cousin', en: 'Here is my cousin.' }, { fr: 'Ma {grand-mère} a un chat.', opts: ['grand-père', 'oncle'], pic: 'grandmere', en: 'My grandmother has a cat.' }, { fr: 'Mon oncle a un {chien}.', opts: ['mère', 'tante'], pic: 'chien', en: 'My uncle has a dog.' }] },
    { type: 'mcq', title: 'A family photo', skill: 'Reading', ins: 'Read it together. Then answer.', keep: true, textTitle: 'Ma photo', text: [['Voici ma famille ! Mon grand-père a un chapeau rouge. Ma grand-mère a un gros chat gris.', 'Here is my family! My grandfather has a red hat. My grandmother has a big grey cat.'], ['Ma tante a un bébé. Et mon oncle ? Il mange le gâteau !', 'My aunt has a baby. And my uncle? He is eating the cake!']], items: [{ q: 'Who has a hat?', opts: [P('grandpere'), P('oncle'), P('grandmere')] }, { q: 'What has Grandma got?', opts: [P('chatgris'), P('chien'), P('lapin')] }, { q: 'Who has a baby?', opts: [P('tante'), P('mere'), P('cousine')] }, { q: 'What is the uncle eating?', opts: [P('gateau'), P('pizza'), P('poisson')] }] },
    { type: 'puzzle', title: 'Build the sentence', items: [{ fr: 'Voici ma grand-mère.', en: 'Here is my grandmother.', say: true, pic: 'grandmere' }, { fr: 'Mon oncle a un chien.', en: 'My uncle has a dog.', say: true, pic: 'oncle' }, { fr: 'Voici toute ma famille.', en: 'Here is my whole family.', say: true, pic: 'famille' }] }
  ],
  memory: [
    { type: 'spell', items: [{ fr: 'tante', pic: 'tante', en: 'aunt' }, { fr: 'oncle', pic: 'oncle', en: 'uncle' }, { fr: 'cousin', pic: 'cousin', en: 'cousin' }, { fr: 'bébé', pic: 'bebe', en: 'baby' }] },
    { type: 'speak', keep: true, items: [{ q: 'Who is it?', fr: 'Voici ma tante.', pic: 'tante', tip: 'Voici ma…' }, { q: 'Who is it?', fr: 'Voici mon grand-père.', pic: 'grandpere', tip: 'Voici mon…' }, { q: 'Who is it?', fr: 'Voici ma famille !', pic: 'famille', tip: 'Voici…' }] }
  ],
  extra: ['boxes', 'wheel'],
  short: 'Skip Follow the echo and the sentence puzzle.',
  notes: { aim: ['Name the wider family.', 'Choose mon or ma.'], watch: ['ma oncle.', 'Mamie and Papi are the everyday words for Granny and Grandpa.'], talk: [['Qui est-ce ?', 'Look at family photos: Voici…']], src: 'Pre-Prep Year 2 plans, Michaelmas (family).' }
});

addLesson({
  group: 'y2m', n: 3, title: 'Mon corps', sub: 'Your body and face',
  words: [['la tête', 'the head', 'tete'], ['un œil', 'an eye', 'oeil'], ['le nez', 'the nose', 'nez'], ['la bouche', 'the mouth', 'bouche'], ['une oreille', 'an ear', 'oreille'], ['la main', 'the hand', 'main'], ['le bras', 'the arm', 'bras'], ['la jambe', 'the leg', 'jambe'], ['le pied', 'the foot', 'pied'], ['le ventre', 'the tummy', 'ventre'], ['Jacques a dit', 'Simon says']],
  help: { gram: [{ h: 'Jacques a dit…', rows: [['touche ta tête', 'touch your head'], ['touche ton nez', 'touch your nose'], ['lève la main', 'put your hand up']], note: 'Only do it if Jacques says so!' }] },
  quiz: [['the nose: le ___', 'nez', 'pied', 'bras'], ['the hand: la ___', 'main', 'jambe', 'tête'], ['the mouth: la ___', 'bouche', 'tête', 'main'], ['the foot: le ___', 'pied', 'nez', 'bras']],
  match: ['pairs', 'match'],
  arcade: [{ type: 'sort', title: 'Face or body?', ins: 'Where is it?', rule: 'Point to it on yourself.', boxes: ['la tête', 'le corps'], items: [['le nez', 0, 'nez'], ['la jambe', 1, 'jambe'], ['la bouche', 0, 'bouche'], ['le pied', 1, 'pied'], ['une oreille', 0, 'oreille'], ['le bras', 1, 'bras'], ['un œil', 0, 'oeil'], ['le ventre', 1, 'ventre']] }, 'bingo', 'simon', 'mole'],
  gym: [
    { type: 'mcq', title: 'Jacques a dit', skill: 'Listening', ins: 'Listen, then tap the picture.', items: [{ say: 'Touche ton nez !', opts: [P('nez'), P('bouche'), P('pied')] }, { say: 'Touche ta tête !', opts: [P('tete'), P('main'), P('ventre')] }, { say: 'Lève la main !', opts: [P('main'), P('jambe'), P('bras')] }, { say: 'Touche ton pied !', opts: [P('pied'), P('nez'), P('oreille')] }, { say: 'Ouvre la bouche !', opts: [P('bouche'), P('oeil'), P('tete')] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Listen, then tap the missing word.', listen: true, items: [{ fr: 'Touche ton {nez} !', opts: ['pied', 'bras'], pic: 'nez', en: 'Touch your nose!' }, { fr: 'Voici la {main}.', opts: ['tête', 'jambe'], pic: 'main', en: 'Here is the hand.' }, { fr: 'J’ai deux {jambes}.', opts: ['nez', 'bouches'], pic: 'jambe', en: 'I have two legs.' }] },
    { type: 'mcq', title: 'The monster', skill: 'Reading', ins: 'Read it together. Then answer.', keep: true, textTitle: 'Le monstre', text: [['Voici mon monstre. Il est vert. Il a trois jambes et un gros nez rouge.', 'Here is my monster. He is green. He has three legs and a big red nose.'], ['Il a six bras ! Il est gentil. Bonjour, monstre !', 'He has six arms! He is kind. Hello, monster!']], items: [{ q: 'What colour is the monster?', opts: [P('c_vert'), P('c_rouge'), P('c_bleu')] }, { q: 'How many legs has he got?', opts: [P('3'), P('2'), P('6')] }, { q: 'What is red?', opts: [P('nez'), P('pied'), P('main')] }, { q: 'How many arms has he got?', opts: [P('6'), P('10'), P('3')] }] },
    { type: 'puzzle', title: 'Build the sentence', items: [{ fr: 'Touche ton nez !', en: 'Touch your nose!', say: true, pic: 'nez' }, { fr: 'Il a un gros nez.', en: 'He has a big nose.', say: true, pic: 'nez' }, { fr: 'J’ai deux jambes.', en: 'I have two legs.', say: true, pic: 'jambe' }] }
  ],
  memory: [
    { type: 'spell', items: [{ fr: 'nez', pic: 'nez', en: 'nose' }, { fr: 'main', pic: 'main', en: 'hand' }, { fr: 'pied', pic: 'pied', en: 'foot' }, { fr: 'bras', pic: 'bras', en: 'arm' }] },
    { type: 'speak', keep: true, items: [{ q: 'What is it?', fr: 'le nez', pic: 'nez', tip: 'le…' }, { q: 'What is it?', fr: 'la bouche', pic: 'bouche', tip: 'la…' }, { q: 'Tell your teacher to touch their head.', fr: 'Touchez la tête !', pic: 'tete', tip: 'Touchez…' }] }
  ],
  extra: ['boxes', 'wheel'],
  short: 'Skip Follow the echo and the sentence puzzle.',
  notes: { aim: ['Name ten parts of the body.', 'Play Jacques a dit.'], watch: ['un œil, des yeux: the plural is a different word.', 'The d of pied and the s of bras are silent.'], talk: [['Jacques a dit…', 'Play it, then let him be Jacques.']], src: 'Pre-Prep Year 2 plans, Michaelmas (the body, Jacques a dit).' }
});

addLesson({
  group: 'y2m', n: 4, title: 'Noël', sub: 'Christmas words, and Christmas in France',
  words: [['joyeux Noël !', 'Merry Christmas!'], ['le père Noël', 'Father Christmas', 'perenoel'], ['un sapin', 'a Christmas tree', 'sapin'], ['un cadeau', 'a present', 'cadeau'], ['une étoile', 'a star', 'etoile'], ['une bougie', 'a candle', 'bougie'], ['un renne', 'a reindeer', 'renne'], ['un traîneau', 'a sleigh', 'traineau'], ['un bonhomme de neige', 'a snowman', 'bonhommeneige'], ['la bûche', 'the Yule log', 'buche'], ['la cheminée', 'the fireplace', 'cheminee']],
  help: { gram: [{ h: 'Christmas in France', rows: [['la bûche', 'a chocolate cake like a log'], ['les chaussures', 'children put out shoes, not stockings'], ['le père Noël', 'he fills the shoes', 'perenoel']], note: 'Say joyeux like zhwa-yuh.' }] },
  quiz: [['Merry Christmas!', 'joyeux Noël !', 'bonne nuit !', 'au revoir !'], ['a star: une ___', 'étoile', 'bougie', 'bûche'], ['a Christmas tree: un ___', 'sapin', 'renne', 'cadeau'], ['French children put out their…', 'shoes', 'hats', 'gloves']],
  match: ['pairs', 'match'],
  arcade: [{ type: 'sort', title: 'Un or une?', ins: 'Tap the right box.', rule: 'Une étoile, une bougie. The others are un.', boxes: ['un', 'une'], items: [['sapin', 0, 'sapin'], ['étoile', 1, 'etoile'], ['cadeau', 0, 'cadeau'], ['bougie', 1, 'bougie'], ['renne', 0, 'renne'], ['traîneau', 0, 'traineau'], ['bonhomme de neige', 0, 'bonhommeneige']] }, 'bingo', 'simon', 'mole'],
  gym: [
    { type: 'mcq', title: 'Tap what you hear', skill: 'Listening', ins: 'Listen, then tap the picture.', items: [{ say: 'un sapin', opts: [P('sapin'), P('etoile'), P('renne')] }, { say: 'une bougie', opts: [P('bougie'), P('buche'), P('cadeau')] }, { say: 'un traîneau', opts: [P('traineau'), P('sapin'), P('cheminee')] }, { say: 'le père Noël', opts: [P('perenoel'), P('bonhommeneige'), P('renne')] }, { say: 'la bûche', opts: [P('buche'), P('bougie'), P('etoile')] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Listen, then tap the missing word.', listen: true, items: [{ fr: 'Joyeux {Noël} !', opts: ['sapin', 'jour'], pic: 'perenoel', en: 'Merry Christmas!' }, { fr: 'Voici un {sapin} vert.', opts: ['renne', 'cadeau'], pic: 'sapin', en: 'Here is a green Christmas tree.' }, { fr: 'J’ai un {cadeau} !', opts: ['traîneau', 'sapin'], pic: 'cadeau', en: 'I have a present!' }, { fr: 'Je vois une {étoile}.', opts: ['bougie', 'bûche'], pic: 'etoile', en: 'I can see a star.' }] },
    { type: 'mcq', title: 'The snowman', skill: 'Reading', ins: 'Read it together. Then answer.', keep: true, textTitle: 'Le bonhomme de neige', text: [['Bonjour ! Je suis un bonhomme de neige. J’ai un chapeau noir et un gros nez orange.', 'Hello! I am a snowman. I have a black hat and a big orange nose.'], ['Le lapin aime mon nez. C’est une carotte ! Non, lapin, non !', 'The rabbit likes my nose. It is a carrot! No, rabbit, no!']], items: [{ q: 'Who is speaking?', opts: [P('bonhommeneige'), P('perenoel'), P('renne')] }, { q: 'What is black?', opts: [P('chapeau'), P('nez'), P('lapin')] }, { q: 'What is the nose?', opts: [P('carotte'), P('pomme'), P('bougie')] }, { q: 'Who wants to eat it?', opts: [P('lapin'), P('chien'), P('renne')] }] },
    { type: 'puzzle', title: 'Build the sentence', items: [{ fr: 'Voici le père Noël.', en: 'Here is Father Christmas.', say: true, pic: 'perenoel' }, { fr: 'Je vois un renne.', en: 'I can see a reindeer.', say: true, pic: 'renne' }, { fr: 'J’ai un gros cadeau.', en: 'I have a big present.', say: true, pic: 'cadeau' }] }
  ],
  memory: [
    { type: 'spell', items: [{ fr: 'sapin', pic: 'sapin', en: 'Christmas tree' }, { fr: 'renne', pic: 'renne', en: 'reindeer' }, { fr: 'étoile', pic: 'etoile', en: 'star' }, { fr: 'cadeau', pic: 'cadeau', en: 'present' }] },
    { type: 'speak', keep: true, items: [{ q: 'Say Merry Christmas!', fr: 'Joyeux Noël !', pic: 'perenoel', tip: 'Joyeux…' }, { q: 'What is it?', fr: 'un sapin', pic: 'sapin', tip: 'un…' }, { q: 'What is it?', fr: 'une étoile', pic: 'etoile', tip: 'une…' }] }
  ],
  extra: ['boxes', 'wheel'],
  short: 'Skip Follow the echo and the sentence puzzle.',
  notes: { aim: ['Say Merry Christmas.', 'Name ten Christmas things.', 'Know two French traditions.'], watch: ['The x of joyeux is silent.'], talk: [['Ma lettre.', 'Write a label for a present: Pour maman. Joyeux Noël !']], src: 'Pre-Prep Year 2 plans, Michaelmas (Christmas).' }
});
}
