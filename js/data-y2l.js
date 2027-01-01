/* Year 2, Lent: months, the sea, Easter and telling the time. Follows the Pre-Prep Year 2 plans, Lent Term. */
{ const P = k => 'pic:' + k;

addLesson({
  group: 'y2l', n: 1, title: 'Les mois', sub: 'The twelve months of the year',
  words: [['janvier', 'January', 'neige'], ['février', 'February', 'crepe'], ['mars', 'March', 'vent'], ['avril', 'April', 'pluie'], ['mai', 'May', 'printemps'], ['juin', 'June', 'soleil'], ['juillet', 'July', 'plage'], ['août', 'August', 'glace'], ['septembre', 'September', 'ecole'], ['octobre', 'October', 'citrouille'], ['novembre', 'November', 'nuages'], ['décembre', 'December', 'cadeau']],
  help: { gram: [{ h: 'The year', rows: [['janvier, février, mars', 'January, February, March'], ['avril, mai, juin', 'April, May, June'], ['juillet, août, septembre', 'July, August, September'], ['octobre, novembre, décembre', 'October, November, December']], note: 'February has pancakes because the French eat crêpes on the second of February.' }] },
  quiz: [['after janvier', 'février', 'mars', 'mai'], ['after mars', 'avril', 'juin', 'août'], ['after juin', 'juillet', 'janvier', 'octobre'], ['after novembre', 'décembre', 'septembre', 'mai']],
  match: ['match', 'find'],
  arcade: ['bingo', { type: 'sort', title: 'Hot or cold?', ins: 'Is it a hot month or a cold month?', rule: 'Think about the weather.', boxes: [P('chaud'), P('froid')], items: [['janvier', 1, 'neige'], ['juillet', 0, 'plage'], ['août', 0, 'glace'], ['décembre', 1, 'cadeau'], ['juin', 0, 'soleil'], ['février', 1, 'crepe']] }, 'mole', 'reveal'],
  gym: [
    { type: 'mcq', title: 'Tap the month', skill: 'Listening', ins: 'Listen, then tap the picture.', items: [{ say: 'janvier', opts: [P('neige'), P('plage'), P('ecole')] }, { say: 'octobre', opts: [P('citrouille'), P('glace'), P('vent')] }, { say: 'août', opts: [P('glace'), P('pluie'), P('cadeau')] }, { say: 'décembre', opts: [P('cadeau'), P('soleil'), P('crepe')] }, { say: 'avril', opts: [P('pluie'), P('neige'), P('citrouille')] }, { say: 'juillet', opts: [P('plage'), P('nuages'), P('printemps')] }] },
    { type: 'gap', title: 'What comes next?', ins: 'Tap the next month.', items: [{ fr: 'janvier, {février}', opts: ['mai', 'août'], pic: 'crepe', en: 'January, February' }, { fr: 'mars, {avril}', opts: ['juin', 'janvier'], pic: 'pluie', en: 'March, April' }, { fr: 'juin, {juillet}', opts: ['mars', 'octobre'], pic: 'plage', en: 'June, July' }, { fr: 'novembre, {décembre}', opts: ['mai', 'février'], pic: 'cadeau', en: 'November, December' }] },
    { type: 'sylla', items: [{ fr: 'janvier', parts: ['jan', 'vier'], pic: 'neige', en: 'January', say: true }, { fr: 'avril', parts: ['a', 'vril'], pic: 'pluie', en: 'April', say: true }, { fr: 'juillet', parts: ['jui', 'llet'], pic: 'plage', en: 'July', say: true }, { fr: 'octobre', parts: ['oc', 'tobre'], pic: 'citrouille', en: 'October', say: true }] },
    { type: 'vowels', title: 'Missing letters', ins: 'Listen. Write the missing letters.', noEnd: true, items: [{ fr: 'mars', pic: 'vent' }, { fr: 'avril', pic: 'pluie' }, { fr: 'juin', pic: 'soleil' }, { fr: 'mai', pic: 'printemps' }] }
  ],
  memory: [
    { type: 'spell', items: [{ fr: 'mai', pic: 'printemps', en: 'May' }, { fr: 'mars', pic: 'vent', en: 'March' }, { fr: 'juin', pic: 'soleil', en: 'June' }, { fr: 'avril', pic: 'pluie', en: 'April' }] },
    { type: 'speak', keep: true, items: [{ q: 'Say the months from January to June.', fr: 'janvier, février, mars, avril, mai, juin', pic: 'neige', tip: 'Start with janvier, février…' }, { q: 'Say the months from July to December.', fr: 'juillet, août, septembre, octobre, novembre, décembre', pic: 'plage', tip: 'Start with juillet, août…' }, { q: 'Which month is your birthday in?', fr: 'mai', pic: 'gateau', tip: 'Say the month in French.' }] }
  ],
  extra: ['simon', 'wheel'],
  short: 'Skip Whack-a-mole and Sylla-bees.',
  notes: { aim: ['Recognise the twelve months when he hears them.', 'Say them in order with help.', 'Spell four short ones.'], watch: ['juin and juillet sound alike.', 'août is one short sound: oot or oo.', 'Small letters for months.'], talk: [['C’est quand, ton anniversaire ?', 'Point to the month together, then say it.']], src: 'Pre-Prep Year 2 plans, Lent weeks 7 and 8 (months), months seesaw exercises, Linguascope: Mois.' }
});

addLesson({
  group: 'y2l', n: 2, title: 'Sous la mer', sub: 'Sea creatures, in little sentences',
  words: [['la mer', 'the sea', 'mer'], ['un requin', 'a shark', 'requin'], ['une baleine', 'a whale', 'baleine'], ['un crabe', 'a crab', 'crabe'], ['une pieuvre', 'an octopus', 'pieuvre'], ['une étoile de mer', 'a starfish', 'etoilemer'], ['un dauphin', 'a dolphin', 'dauphin'], ['une tortue', 'a turtle', 'tortue'], ['un poisson', 'a fish', 'poisson'], ['un coquillage', 'a shell', 'coquillage'], ['un trésor', 'some treasure', 'tresormer'], ['je vois', 'I can see']],
  help: { gram: [{ h: 'I can see', rows: [['Je vois un crabe.', 'I can see a crab.'], ['Je vois une baleine.', 'I can see a whale.'], ['Je vois deux poissons.', 'I can see two fish.']], note: 'Most sea animals are un. The whale, the octopus, the starfish and the turtle are une.' }] },
  quiz: [['I can see: ___ un crabe', 'je vois', 'j’ai', 'je suis'], ['a whale: ___ baleine', 'une', 'un', 'des'], ['a shark: ___ requin', 'un', 'une', 'des'], ['an octopus: ___ pieuvre', 'une', 'un', 'le']],
  match: ['pairs', 'match'],
  arcade: [{ type: 'sort', title: 'Un or une?', ins: 'Tap the right box.', rule: 'The whale, octopus, starfish and turtle are une.', boxes: ['un', 'une'], items: [['requin', 0, 'requin'], ['baleine', 1, 'baleine'], ['crabe', 0, 'crabe'], ['pieuvre', 1, 'pieuvre'], ['dauphin', 0, 'dauphin'], ['tortue', 1, 'tortue'], ['poisson', 0, 'poisson'], ['étoile de mer', 1, 'etoilemer']] }, 'bingo', 'simon', 'maze'],
  gym: [
    { type: 'mcq', title: 'What can you see?', skill: 'Listening', ins: 'Listen, then tap the picture.', items: [{ say: 'Je vois un requin.', opts: [P('requin'), P('dauphin'), P('baleine')] }, { say: 'Je vois une pieuvre.', opts: [P('pieuvre'), P('crabe'), P('etoilemer')] }, { say: 'Je vois un trésor !', opts: [P('tresormer'), P('coquillage'), P('mer')] }, { say: 'Je vois une tortue.', opts: [P('tortue'), P('poisson'), P('requin')] }, { say: 'Je vois un coquillage.', opts: [P('coquillage'), P('crabe'), P('tresormer')] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Listen, then tap the missing word.', listen: true, items: [{ fr: 'Je vois {un} crabe.', opts: ['une', 'deux'], pic: 'crabe', en: 'I can see a crab.' }, { fr: 'Je vois {une} baleine.', opts: ['un', 'trois'], pic: 'baleine', en: 'I can see a whale.' }, { fr: 'Je {vois} un dauphin.', opts: ['suis', 'ai'], pic: 'dauphin', en: 'I can see a dolphin.' }, { fr: 'Je vois trois {poissons}.', opts: ['requins', 'crabes'], pic: 'poisson', en: 'I can see three fish.' }] },
    { type: 'mcq', title: 'Under the sea', skill: 'Reading', ins: 'Read it together. Then answer.', keep: true, textTitle: 'Sous la mer', text: [['Je suis sous la mer. Je vois un crabe rouge et deux poissons.', 'I am under the sea. I can see a red crab and two fish.'], ['Je vois une pieuvre. Bonjour, pieuvre ! Regarde ! Un trésor !', 'I can see an octopus. Hello, octopus! Look! Treasure!']], items: [{ q: 'What colour is the crab?', opts: [P('c_rouge'), P('c_bleu'), P('c_vert')] }, { q: 'How many fish are there?', opts: [P('2'), P('3'), P('1')] }, { q: 'Who do I say hello to?', opts: [P('pieuvre'), P('requin'), P('tortue')] }, { q: 'What do you find at the end?', opts: [P('tresormer'), P('baleine'), P('coquillage')] }] },
    { type: 'puzzle', title: 'Build the sentence', items: [{ fr: 'Je vois un requin.', en: 'I can see a shark.', say: true, pic: 'requin' }, { fr: 'Je vois deux crabes.', en: 'I can see two crabs.', say: true, pic: 'crabe' }, { fr: 'Je vois une étoile de mer.', en: 'I can see a starfish.', say: true, pic: 'etoilemer' }] }
  ],
  memory: [
    { type: 'spell', items: [{ fr: 'mer', pic: 'mer', en: 'sea' }, { fr: 'crabe', pic: 'crabe', en: 'crab' }, { fr: 'requin', pic: 'requin', en: 'shark' }, { fr: 'poisson', pic: 'poisson', en: 'fish' }] },
    { type: 'speak', keep: true, items: [{ q: 'What can you see?', fr: 'Je vois un requin !', pic: 'requin', tip: 'Je vois…' }, { q: 'What can you see?', fr: 'Je vois une baleine !', pic: 'baleine', tip: 'Je vois une…' }, { q: 'What can you see?', fr: 'Je vois trois poissons !', pic: 'poisson*3', tip: 'Je vois trois…' }] }
  ],
  extra: ['boxes', 'wheel'],
  short: 'Skip Maze chase and the sentence puzzle.',
  notes: { aim: ['Name eight things in the sea.', 'Say a whole sentence with je vois.'], watch: ['un baleine.', 'requin: the qu is a k, and the end is a nose sound.'], talk: [['Qu’est-ce que tu vois ?', 'Hide toys or pictures and let him find them: je vois…']], src: 'Pre-Prep Year 2 plans, Lent week 10 (basic sentences, Under the Sea cross-curricular topic).' }
});

addLesson({
  group: 'y2l', n: 3, title: 'Joyeuses Pâques !', sub: 'Easter eggs, and counting to 30',
  words: [['Joyeuses Pâques !', 'Happy Easter!', 'oeufspaques'], ['un lapin', 'a rabbit', 'lapinpaques'], ['une cloche', 'a bell', 'cloche'], ['un poussin', 'a chick', 'poussin'], ['le chocolat', 'chocolate'], ['vingt et un', 'twenty-one', '21'], ['vingt-deux', 'twenty-two', '22'], ['vingt-trois', 'twenty-three', '23'], ['vingt-cinq', 'twenty-five', '25'], ['vingt-huit', 'twenty-eight', '28'], ['trente', 'thirty', '30']],
  help: { gram: [{ h: 'Past twenty', rows: [['vingt', '20'], ['vingt et un', '21'], ['vingt-deux', '22'], ['vingt-trois', '23'], ['vingt-quatre', '24'], ['vingt-cinq', '25'], ['vingt-six', '26'], ['vingt-sept', '27'], ['vingt-huit', '28'], ['vingt-neuf', '29'], ['trente', '30']], note: 'Say vingt, then the little number. Only 21 has et.' }] },
  quiz: [['after vingt', 'vingt et un', 'trente', 'onze'], ['after vingt-neuf', 'trente', 'vingt', 'vingt-huit'], ['Happy Easter!', 'Joyeuses Pâques !', 'Bonne nuit !', 'Bon anniversaire !']],
  match: ['match', { type: 'match', title: 'Numbers to 30', items: [['vingt', 'twenty', '20'], ['vingt et un', 'twenty-one', '21'], ['vingt-quatre', 'twenty-four', '24'], ['vingt-six', 'twenty-six', '26'], ['vingt-sept', 'twenty-seven', '27'], ['vingt-neuf', 'twenty-nine', '29'], ['trente', 'thirty', '30']] }],
  arcade: ['bingo', 'boxes', 'race', 'reveal'],
  gym: [
    { type: 'mcq', title: 'How many eggs?', skill: 'Listening', ins: 'Listen, then tap the number.', items: [{ say: 'vingt-deux œufs', opts: [P('22'), P('12'), P('20')] }, { say: 'trente œufs', opts: [P('30'), P('13'), P('3')] }, { say: 'vingt et un œufs', opts: [P('21'), P('11'), P('1')] }, { say: 'vingt-cinq œufs', opts: [P('25'), P('15'), P('5')] }, { say: 'vingt-huit œufs', opts: [P('28'), P('18'), P('8')] }] },
    { type: 'mcq', title: 'Sums with eggs', skill: 'Reading', ins: 'Work it out. Tap the answer.', items: [{ q: 'vingt + un = ?', after: 'vingt et un', opts: ['vingt et un', 'douze', 'trente'] }, { q: 'vingt + dix = ?', after: 'trente', opts: ['trente', 'vingt', 'treize'] }, { q: 'vingt + trois = ?', after: 'vingt-trois', opts: ['vingt-trois', 'treize', 'trois'] }, { q: 'vingt + cinq = ?', after: 'vingt-cinq', opts: ['vingt-cinq', 'quinze', 'cinq'] }] },
    { type: 'mcq', title: 'The egg hunt', skill: 'Reading', ins: 'Read it together. Then answer.', keep: true, textTitle: 'Dans le jardin', text: [['Joyeuses Pâques ! Je suis dans le jardin. Je vois un lapin et un poussin jaune.', 'Happy Easter! I am in the garden. I can see a rabbit and a yellow chick.'], ['J’ai vingt-trois œufs ! Ma sœur a trente œufs. Miam !', 'I have twenty-three eggs! My sister has thirty eggs. Yum!']], items: [{ q: 'What colour is the chick?', opts: [P('c_jaune'), P('c_rose'), P('c_bleu')] }, { q: 'How many eggs have I got?', opts: [P('23'), P('13'), P('30')] }, { q: 'How many eggs has my sister got?', opts: [P('30'), P('20'), P('23')] }] },
    { type: 'spell', items: [{ fr: 'lapin', pic: 'lapinpaques', en: 'rabbit' }, { fr: 'cloche', pic: 'cloche', en: 'bell' }, { fr: 'vingt', pic: '20', en: 'twenty' }, { fr: 'trente', pic: '30', en: 'thirty' }] }
  ],
  memory: [
    { type: 'mcq', title: 'Read the number', skill: 'Reading', ins: 'Read the word. Tap the number.', items: [{ q: 'vingt-quatre', opts: [P('24'), P('14'), P('4')] }, { q: 'trente', opts: [P('30'), P('20'), P('13')] }, { q: 'vingt-neuf', opts: [P('29'), P('19'), P('9')] }, { q: 'vingt et un', opts: [P('21'), P('20'), P('12')] }] },
    { type: 'speak', keep: true, items: [{ q: 'Count from 20 to 30.', fr: 'vingt, vingt et un, vingt-deux, vingt-trois, vingt-quatre, vingt-cinq, vingt-six, vingt-sept, vingt-huit, vingt-neuf, trente', pic: '20', tip: 'Start with vingt, vingt et un…' }, { q: 'Say Happy Easter!', fr: 'Joyeuses Pâques !', pic: 'oeufspaques', tip: 'Joyeuses…' }] }
  ],
  extra: ['simon', 'wheel'],
  short: 'Skip Race to the line and the spelling.',
  notes: { aim: ['Count to 30.', 'Know four Easter words.', 'Know that bells bring the eggs in France.'], watch: ['vingt-un. Teach vingt et un as one word.', 'trente and treize.', 'un œuf has an f sound, but des œufs sounds like duh-zuh.'], talk: [['Combien d’œufs ?', 'Hide paper eggs and count them together.']], src: 'Pre-Prep Year 2 plans, Lent weeks 9 and 11 (numbers 1 to 30, Joyeuses Pâques), Linguascope: Easter.' }
});

addLesson({
  group: 'y2l', n: 4, title: 'Quelle heure est-il ?', sub: 'O’clock and half past',
  words: [['il est une heure', 'it is one o’clock', 'h0100'], ['il est deux heures', 'it is two o’clock', 'h0200'], ['il est trois heures', 'it is three o’clock', 'h0300'], ['il est cinq heures', 'it is five o’clock', 'h0500'], ['il est huit heures', 'it is eight o’clock', 'h0800'], ['il est dix heures', 'it is ten o’clock', 'h1000'], ['il est deux heures et demie', 'it is half past two', 'h0230'], ['il est quatre heures et demie', 'it is half past four', 'h0430'], ['il est sept heures et demie', 'it is half past seven', 'h0730'], ['il est midi', 'it is midday', 'h1200'], ['Quelle heure est-il ?', 'What time is it?']],
  help: { gram: [{ h: 'The time', rows: [['il est une heure', '1 o’clock'], ['il est deux heures', '2 o’clock'], ['et demie', 'half past'], ['il est midi', '12 o’clock, midday']], note: 'Say il est, then the number, then heures.' }] },
  quiz: [['It is three o’clock: il est trois ___', 'heures', 'demie', 'midi'], ['half past two: deux heures et ___', 'demie', 'midi', 'deux'], ['One o’clock: il est ___ heure', 'une', 'un', 'deux']],
  match: ['match', 'find'],
  arcade: ['bingo', { type: 'sort', title: 'O’clock or half past?', ins: 'Listen, then tap the clock.', rule: 'If you hear demie, it is half past.', boxes: [P('h0300'), P('h0330')], items: [['deux heures', 0], ['deux heures et demie', 1], ['cinq heures', 0], ['sept heures et demie', 1], ['huit heures', 0], ['quatre heures et demie', 1]] }, 'mole', 'reveal'],
  gym: [
    { type: 'mcq', title: 'Tap the clock', skill: 'Listening', ins: 'Listen, then tap the clock.', items: [{ say: 'Il est trois heures.', opts: [P('h0300'), P('h0800'), P('h0330')] }, { say: 'Il est cinq heures.', opts: [P('h0500'), P('h0100'), P('h1000')] }, { say: 'Il est deux heures et demie.', opts: [P('h0230'), P('h0200'), P('h0730')] }, { say: 'Il est midi.', opts: [P('h1200'), P('h1000'), P('h0100')] }, { say: 'Il est sept heures et demie.', opts: [P('h0730'), P('h0430'), P('h0800')] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Listen, then tap the missing word.', listen: true, items: [{ fr: 'Il est {deux} heures.', opts: ['dix', 'cinq'], pic: 'h0200', en: 'It is two o’clock.' }, { fr: 'Il est huit {heures}.', opts: ['ans', 'midi'], pic: 'h0800', en: 'It is eight o’clock.' }, { fr: 'Il est quatre heures et {demie}.', opts: ['deux', 'midi'], pic: 'h0430', en: 'It is half past four.' }, { fr: 'Il est {une} heure.', opts: ['trois', 'dix'], pic: 'h0100', en: 'It is one o’clock.' }] },
    { type: 'mcq', title: 'Read the time', skill: 'Reading', ins: 'Read it. Tap the clock.', items: [{ q: 'Il est dix heures.', opts: [P('h1000'), P('h0200'), P('h1200')] }, { q: 'Il est quatre heures et demie.', opts: [P('h0430'), P('h0400'), P('h0230')] }, { q: 'Il est une heure.', opts: [P('h0100'), P('h0500'), P('h0130')] }] },
    { type: 'puzzle', title: 'Build the sentence', items: [{ fr: 'Il est trois heures.', en: 'It is three o’clock.', say: true, pic: 'h0300' }, { fr: 'Il est deux heures et demie.', en: 'It is half past two.', say: true, pic: 'h0230' }] }
  ],
  memory: [
    { type: 'speak', keep: true, items: [{ ask: 'Quelle heure est-il ?', fr: 'Il est cinq heures.', pic: 'h0500', tip: 'Il est … heures.' }, { ask: 'Quelle heure est-il ?', fr: 'Il est midi !', pic: 'h1200', tip: 'Il est…' }, { ask: 'Quelle heure est-il ?', fr: 'Il est sept heures et demie.', pic: 'h0730', tip: 'Il est … heures et…' }] },
    { type: 'spell', items: [{ fr: 'heure', pic: 'h0100', en: 'hour' }, { fr: 'midi', pic: 'h1200', en: 'midday' }, { fr: 'demie', pic: 'h0230', en: 'half' }] }
  ],
  extra: ['boxes', 'wheel'],
  short: 'Skip Whack-a-mole and the spelling.',
  notes: { aim: ['Tell the time at o’clock and half past.', 'Ask Quelle heure est-il ?'], watch: ['deux heures runs together: duh-zur.', 'une heure has no s.'], talk: [['Quelle heure est-il, Monsieur Loup ?', 'Play What’s the time, Mr Wolf? in French.']], src: 'Pre-Prep Year 2 plans, Lent weeks 2 and 3 (telling the time), Linguascope: The Time.' }
});

addLesson({
  group: 'y2l', n: 5, title: 'Et quart !', sub: 'Quarter past and quarter to',
  words: [['deux heures et quart', 'quarter past two', 'h0215'], ['quatre heures et quart', 'quarter past four', 'h0415'], ['sept heures et quart', 'quarter past seven', 'h0715'], ['trois heures moins le quart', 'quarter to three', 'h0245'], ['six heures moins le quart', 'quarter to six', 'h0545'], ['neuf heures moins le quart', 'quarter to nine', 'h0845'], ['je me lève', 'I get up', 'lever'], ['je mange', 'I eat', 'diner'], ['je vais à l’école', 'I go to school', 'ecole'], ['je dors', 'I sleep', 'dormir']],
  help: { gram: [{ h: 'Quarters', rows: [['deux heures et quart', 'quarter past two'], ['deux heures et demie', 'half past two'], ['trois heures moins le quart', 'quarter to three']], note: 'Et quart adds a quarter. Moins le quart takes one away.' }] },
  quiz: [['quarter past two: deux heures ___', 'et quart', 'et demie', 'moins le quart'], ['quarter to three: trois heures ___', 'moins le quart', 'et quart', 'et demie'], ['half past five: cinq heures ___', 'et demie', 'et quart', 'midi']],
  match: ['match', 'pairs'],
  arcade: [{ type: 'sort', title: 'Past or to?', ins: 'Listen, then tap the clock.', rule: 'Et quart: past. Moins le quart: to.', boxes: [P('h0215'), P('h0245')], items: [['deux heures et quart', 0], ['trois heures moins le quart', 1], ['sept heures et quart', 0], ['neuf heures moins le quart', 1], ['quatre heures et quart', 0], ['six heures moins le quart', 1]] }, 'bingo', 'race', 'maze'],
  gym: [
    { type: 'mcq', title: 'Tap the clock', skill: 'Listening', ins: 'Listen, then tap the clock.', items: [{ say: 'Il est deux heures et quart.', opts: [P('h0215'), P('h0245'), P('h0230')] }, { say: 'Il est six heures moins le quart.', opts: [P('h0545'), P('h0615'), P('h0600')] }, { say: 'Il est quatre heures et quart.', opts: [P('h0415'), P('h0430'), P('h0715')] }, { say: 'Il est neuf heures moins le quart.', opts: [P('h0845'), P('h0915'), P('h0800')] }] },
    { type: 'mcq', title: 'My day', skill: 'Reading', ins: 'Read it together. Then answer.', keep: true, textTitle: 'Ma journée', text: [['Je me lève à sept heures et quart. Je mange. Je vais à l’école à huit heures et demie.', 'I get up at quarter past seven. I eat. I go to school at half past eight.'], ['Je mange à midi. Je dors à huit heures moins le quart. Bonne nuit !', 'I eat at midday. I go to sleep at quarter to eight. Good night!']], items: [{ q: 'When do I get up?', opts: [P('h0715'), P('h0745'), P('h0800')] }, { q: 'When do I go to school?', opts: [P('h0830'), P('h0800'), P('h1200')] }, { q: 'When do I go to sleep?', opts: [P('h0745'), P('h0815'), P('h0715')] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Listen, then tap the missing words.', listen: true, items: [{ fr: 'Il est sept heures et {quart}.', opts: ['demie', 'midi'], pic: 'h0715', en: 'It is quarter past seven.' }, { fr: 'Il est trois heures {moins le quart}.', opts: ['et quart', 'et demie'], pic: 'h0245', en: 'It is quarter to three.' }, { fr: 'Je {mange} à midi.', opts: ['dors', 'vais'], pic: 'h1200', en: 'I eat at midday.' }] }
  ],
  memory: [
    { type: 'speak', keep: true, items: [{ ask: 'Quelle heure est-il ?', fr: 'Il est deux heures et quart.', pic: 'h0215', tip: 'Il est … heures et…' }, { ask: 'Quelle heure est-il ?', fr: 'Il est neuf heures moins le quart.', pic: 'h0845', tip: 'Il est … heures moins…' }, { q: 'When do you get up?', fr: 'Je me lève à sept heures.', pic: 'lever', tip: 'Je me lève à…' }] },
    { type: 'mcq', title: 'Read the time', skill: 'Reading', ins: 'Read it. Tap the clock.', items: [{ q: 'Il est six heures et quart.', opts: [P('h0615'), P('h0545'), P('h0630')] }, { q: 'Il est neuf heures moins le quart.', opts: [P('h0845'), P('h0915'), P('h0900')] }, { q: 'Il est sept heures et demie.', opts: [P('h0730'), P('h0715'), P('h0745')] }] }
  ],
  extra: ['boxes', 'wheel'],
  short: 'Skip Maze chase and Race to the line.',
  notes: { aim: ['Tell the time at quarter past and quarter to.', 'Say when he gets up, eats and sleeps.'], watch: ['moins le quart looks forward to the next hour.', 'et quart has no le.'], talk: [['Tu te lèves à quelle heure ?', 'Je me lève à…']], src: 'Pre-Prep Year 2 plans, Lent weeks 2 and 3 (quarter past, half past, quarter to).' }
});
}
