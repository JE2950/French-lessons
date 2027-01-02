/* Year 2, Summer: the doctor, fruit, days, birthdays and Bastille Day. Follows the Pre-Prep Year 2 plans. */
{
const P = k => 'pic:' + k;

addLesson({
  group: 'y2s', n: 1, title: 'Docteur, docteur !', sub: 'Saying what hurts',
  words: [['le docteur', 'the doctor', 'medecin'], ['j’ai mal à la tête', 'my head hurts', 'tete'], ['j’ai mal au ventre', 'my tummy hurts', 'ventre'], ['j’ai mal à la gorge', 'my throat hurts', 'gorge'], ['j’ai mal au bras', 'my arm hurts', 'bras'], ['j’ai mal au pied', 'my foot hurts', 'pied'], ['j’ai mal à la jambe', 'my leg hurts', 'jambe'], ['j’ai mal au nez', 'my nose hurts', 'nez'], ['malade', 'ill', 'malade'], ['aïe !', 'ouch!'], ['merci, docteur', 'thank you, doctor', 'merci']],
  help: { gram: [{ h: 'What hurts?', rows: [['j’ai mal au…', 'bras, pied, nez, ventre'], ['j’ai mal à la…', 'tête, gorge, jambe']], note: 'Point to the place while you say it. Aïe !' }] },
  quiz: [['My head hurts: j’ai mal à la ___', 'tête', 'jambe', 'gorge'], ['My foot hurts: j’ai mal au ___', 'pied', 'bras', 'nez'], ['my tummy: j’ai mal ___ ventre', 'au', 'à la', 'un'], ['ouch!', 'aïe !', 'oui !', 'merci !']],
  match: ['pairs', 'match'],
  arcade: [{ type: 'sort', title: 'Au or à la?', ins: 'J’ai mal… Tap the right box.', rule: 'Le words: au. La words: à la.', boxes: ['au', 'à la'], items: [['pied', 0, 'pied'], ['tête', 1, 'tete'], ['bras', 0, 'bras'], ['jambe', 1, 'jambe'], ['nez', 0, 'nez'], ['gorge', 1, 'gorge'], ['ventre', 0, 'ventre'], ['main', 1, 'main']] }, 'bingo', 'simon', 'mole'],
  gym: [
    { type: 'mcq', title: 'You are the doctor', skill: 'Listening', ins: 'Listen, then tap where it hurts.', items: [{ say: 'J’ai mal au ventre.', opts: [P('ventre'), P('tete'), P('pied')] }, { say: 'J’ai mal à la gorge.', opts: [P('gorge'), P('jambe'), P('nez')] }, { say: 'J’ai mal au bras.', opts: [P('bras'), P('pied'), P('ventre')] }, { say: 'J’ai mal à la tête.', opts: [P('tete'), P('gorge'), P('bras')] }, { say: 'J’ai mal à la jambe.', opts: [P('jambe'), P('main'), P('nez')] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Listen, then tap the missing word.', listen: true, items: [{ fr: 'J’ai mal à la {tête}.', opts: ['jambe', 'gorge'], pic: 'tete', en: 'My head hurts.' }, { fr: 'J’ai mal {au} pied.', opts: ['à la', 'un'], pic: 'pied', en: 'My foot hurts.' }, { fr: 'J’ai mal {à la} jambe.', opts: ['au', 'le'], pic: 'jambe', en: 'My leg hurts.' }, { fr: 'Le chat est {malade}.', opts: ['rouge', 'grand'], pic: 'malade', en: 'The cat is ill.' }] },
    { type: 'mcq', title: 'The crocodile', skill: 'Reading', ins: 'Read it together. Then answer.', keep: true, textTitle: 'Le crocodile est malade', text: [['Bonjour, docteur. Je suis un crocodile. J’ai mal au ventre !', 'Hello, doctor. I am a crocodile. My tummy hurts!'], ['Aujourd’hui, j’ai mangé une pizza, un gâteau et… un chapeau. Aïe !', 'Today I ate a pizza, a cake and… a hat. Ouch!']], items: [{ q: 'Who is ill?', opts: [P('crocodile'), P('lion'), P('singe')] }, { q: 'Where does it hurt?', opts: [P('ventre'), P('tete'), P('pied')] }, { q: 'What should he not have eaten?', opts: [P('chapeau'), P('pizza'), P('gateau')] }] },
    { type: 'puzzle', title: 'Build the sentence', items: [{ fr: 'J’ai mal au pied.', en: 'My foot hurts.', say: true, pic: 'pied' }, { fr: 'J’ai mal à la tête.', en: 'My head hurts.', say: true, pic: 'tete' }, { fr: 'Le chien est malade.', en: 'The dog is ill.', say: true, pic: 'chien' }] }
  ],
  memory: [
    { type: 'spell', items: [{ fr: 'pied', pic: 'pied', en: 'foot' }, { fr: 'bras', pic: 'bras', en: 'arm' }, { fr: 'nez', pic: 'nez', en: 'nose' }, { fr: 'jambe', pic: 'jambe', en: 'leg' }] },
    { type: 'speak', title: 'At the doctor’s', keep: true, items: [{ ask: 'Bonjour ! Ça va ?', fr: 'Non, j’ai mal à la tête.', pic: 'tete', tip: 'Non, j’ai mal à la…' }, { ask: 'Et le pied ?', fr: 'Aïe ! J’ai mal au pied.', pic: 'pied', tip: 'Aïe ! J’ai mal au…' }, { ask: 'Voilà. Au revoir !', fr: 'Merci, docteur !', pic: 'merci', tip: 'Merci…' }] }
  ],
  extra: ['boxes', 'wheel'],
  short: 'Skip Follow the echo and the sentence puzzle.',
  notes: { aim: ['Say what hurts.', 'Choose au or à la.'], watch: ['j’ai mal, never je suis mal.', 'The l of mal is sounded; the d of pied is not.'], talk: [['Docteur, docteur !', 'Act it out. One is the doctor, one is very ill indeed.']], src: 'Pre-Prep Year 2 plans, Summer (the body again, Docteur, docteur).' }
});

addLesson({
  group: 'y2s', n: 2, title: 'Les fruits', sub: 'Fruit, and saying what you like',
  words: [['une pomme', 'an apple', 'pomme'], ['une poire', 'a pear', 'poire'], ['une orange', 'an orange', 'orange'], ['une pêche', 'a peach', 'peche'], ['un citron', 'a lemon', 'citron'], ['un ananas', 'a pineapple', 'ananas'], ['un melon', 'a melon', 'melon'], ['des fraises', 'strawberries', 'fraises'], ['des cerises', 'cherries', 'cerises'], ['du raisin', 'grapes', 'raisin'], ['j’aime', 'I like'], ['je n’aime pas', 'I don’t like']],
  help: { gram: [{ h: 'Yum or yuck?', rows: [['J’aime les pommes.', 'I like apples.'], ['Je n’aime pas les citrons.', 'I don’t like lemons.']], note: 'Say les before the fruit. The s at the end is silent.' }] },
  quiz: [['an apple: une ___', 'pomme', 'poire', 'pêche'], ['a lemon: un ___', 'citron', 'melon', 'ananas'], ['I like: ___ les fraises', 'j’aime', 'j’ai', 'je suis'], ['strawberries: des ___', 'fraises', 'cerises', 'pommes']],
  match: ['pairs', 'match'],
  arcade: [{ type: 'sort', title: 'Un or une?', ins: 'Tap the right box.', rule: 'Listen to the word with un and with une. Which one have you heard?', boxes: ['un', 'une'], items: [['pomme', 1, 'pomme'], ['citron', 0, 'citron'], ['poire', 1, 'poire'], ['melon', 0, 'melon'], ['orange', 1, 'orange'], ['ananas', 0, 'ananas'], ['pêche', 1, 'peche']] }, 'bingo', 'simon', 'mole'],
  gym: [
    { type: 'mcq', title: 'At the fruit stall', skill: 'Listening', ins: 'Listen, then tap the fruit.', items: [{ say: 'une poire', opts: [P('poire'), P('pomme'), P('peche')] }, { say: 'des cerises', opts: [P('cerises'), P('fraises'), P('raisin')] }, { say: 'un ananas', opts: [P('ananas'), P('melon'), P('citron')] }, { say: 'J’aime les fraises.', opts: [P('fraises'), P('cerises'), P('pomme')] }, { say: 'Je n’aime pas le melon.', opts: [P('melon'), P('orange'), P('ananas')] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Listen, then tap the missing word.', listen: true, items: [{ fr: 'J’aime les {pommes}.', opts: ['poires', 'oranges'], pic: 'pomme', en: 'I like apples.' }, { fr: 'Je n’aime {pas} les citrons.', opts: ['et', 'oui'], pic: 'citron', en: 'I don’t like lemons.' }, { fr: 'Voici {une} poire.', opts: ['un', 'deux'], pic: 'poire', en: 'Here is a pear.' }, { fr: 'Je vois deux {cerises}.', opts: ['fraises', 'pêches'], pic: 'cerises', en: 'I can see two cherries.' }] },
    { type: 'mcq', title: 'The monkey’s lunch', skill: 'Reading', ins: 'Read it together. Then answer.', keep: true, textTitle: 'Le singe', text: [['Bonjour ! Je suis un singe. J’aime les cerises et j’aime les pêches.', 'Hello! I am a monkey. I like cherries and I like peaches.'], ['Je n’aime pas les citrons. Et les bananes ? Non, merci !', 'I don’t like lemons. And bananas? No, thank you!']], items: [{ q: 'Who is speaking?', opts: [P('singe'), P('ours'), P('lapin')] }, { q: 'Which fruit does he like?', opts: [P('cerises'), P('citron'), P('pomme')] }, { q: 'Which fruit does he not like?', opts: [P('citron'), P('peche'), P('cerises')] }] },
    { type: 'puzzle', title: 'Build the sentence', items: [{ fr: 'J’aime les fraises.', en: 'I like strawberries.', say: true, pic: 'fraises' }, { fr: 'Je n’aime pas les citrons.', en: 'I don’t like lemons.', say: true, pic: 'citron' }, { fr: 'J’aime les pommes et les poires.', en: 'I like apples and pears.', say: true, pic: 'poire' }] }
  ],
  memory: [
    { type: 'spell', items: [{ fr: 'pomme', pic: 'pomme', en: 'apple' }, { fr: 'poire', pic: 'poire', en: 'pear' }, { fr: 'melon', pic: 'melon', en: 'melon' }, { fr: 'citron', pic: 'citron', en: 'lemon' }] },
    { type: 'speak', keep: true, items: [{ ask: 'Tu aimes les pommes ?', fr: 'Oui, j’aime les pommes.', pic: 'pomme', tip: 'Oui, j’aime… / Non, je n’aime pas…' }, { ask: 'Tu aimes les citrons ?', fr: 'Non, je n’aime pas les citrons.', pic: 'citron', tip: 'Oui, j’aime… / Non, je n’aime pas…' }, { q: 'What is it?', fr: 'un ananas', pic: 'ananas', tip: 'un…' }] }
  ],
  extra: ['boxes', 'wheel'],
  short: 'Skip Follow the echo and the sentence puzzle.',
  notes: { aim: ['Name ten fruits.', 'Say j’aime and je n’aime pas.'], watch: ['du raisin is grapes, not raisins.', 'The final s of ananas may be silent or sounded; both are right.'], talk: [['Salade de fruits.', 'Each pupil is a fruit. Call two and they swap places.']], src: 'Pre-Prep Year 2 plans, Summer (fruit), Linguascope: Fruit.' }
});

addLesson({
  group: 'y2s', n: 3, title: 'Les jours', sub: 'The seven days of the week',
  words: [['lundi', 'Monday'], ['mardi', 'Tuesday'], ['mercredi', 'Wednesday'], ['jeudi', 'Thursday'], ['vendredi', 'Friday'], ['samedi', 'Saturday'], ['dimanche', 'Sunday'], ['aujourd’hui', 'today'], ['un jour', 'a day', 'soleil'], ['l’école', 'school', 'ecole'], ['la maison', 'the house, home', 'maison']],
  help: { gram: [{ h: 'The week', rows: [['lundi', 'Monday'], ['mardi', 'Tuesday'], ['mercredi', 'Wednesday'], ['jeudi', 'Thursday'], ['vendredi', 'Friday'], ['samedi', 'Saturday'], ['dimanche', 'Sunday']], note: 'Six days end in -di. Dimanche starts with it!' }] },
  quiz: [['Monday', 'lundi', 'mardi', 'jeudi'], ['Sunday', 'dimanche', 'samedi', 'lundi'], ['Friday', 'vendredi', 'mercredi', 'samedi'], ['lundi, mardi, ___', 'mercredi', 'jeudi', 'dimanche'], ['vendredi, ___, dimanche', 'samedi', 'lundi', 'mardi']],
  match: ['match', 'pairs'],
  arcade: [{ type: 'sort', title: 'School or home?', ins: 'Is it a school day or the weekend?', rule: 'Samedi and dimanche are the weekend.', boxes: ['école', 'maison'], items: [['lundi', 0], ['samedi', 1], ['mardi', 0], ['dimanche', 1], ['jeudi', 0], ['vendredi', 0], ['mercredi', 0]] }, 'vite', 'maze', 'mole'],
  gym: [
    { type: 'mcq', title: 'Which day?', skill: 'Listening', ins: 'Listen, then tap the day.', items: [{ say: 'lundi', opts: ['Monday', 'Tuesday', 'Sunday'] }, { say: 'samedi', opts: ['Saturday', 'Sunday', 'Friday'] }, { say: 'mercredi', opts: ['Wednesday', 'Monday', 'Thursday'] }, { say: 'dimanche', opts: ['Sunday', 'Saturday', 'Tuesday'] }, { say: 'jeudi', opts: ['Thursday', 'Friday', 'Monday'] }] },
    { type: 'gap', title: 'What comes next?', ins: 'Tap the missing day.', items: [{ fr: 'lundi, {mardi}, mercredi', opts: ['samedi', 'dimanche'], en: 'Monday, Tuesday, Wednesday' }, { fr: 'jeudi, {vendredi}, samedi', opts: ['lundi', 'mercredi'], en: 'Thursday, Friday, Saturday' }, { fr: 'samedi, {dimanche}, lundi', opts: ['jeudi', 'mardi'], en: 'Saturday, Sunday, Monday' }, { fr: 'mardi, {mercredi}, jeudi', opts: ['dimanche', 'vendredi'], en: 'Tuesday, Wednesday, Thursday' }] },
    { type: 'mcq', title: 'The hungry cat’s week', skill: 'Reading', ins: 'Read it together. Then answer.', keep: true, textTitle: 'Le chat a faim', text: [['Lundi, le chat mange un poisson. Mardi, le chat mange une pizza.', 'On Monday the cat eats a fish. On Tuesday the cat eats a pizza.'], ['Mercredi, le chat mange un gâteau. Dimanche, le chat est malade !', 'On Wednesday the cat eats a cake. On Sunday the cat is ill!']], items: [{ q: 'What does he eat on Monday?', opts: [P('poisson'), P('pizza'), P('gateau')] }, { q: 'What does he eat on Tuesday?', opts: [P('pizza'), P('poisson'), P('glace')] }, { q: 'When does he eat cake?', opts: ['mercredi', 'lundi', 'dimanche'] }, { q: 'How is he on Sunday?', opts: [P('malade'), P('content'), P('faim')] }] },
    { type: 'puzzle', title: 'Build the sentence', items: [{ fr: 'Aujourd’hui, c’est lundi.', en: 'Today is Monday.', say: true }, { fr: 'Aujourd’hui, c’est samedi.', en: 'Today is Saturday.', say: true }, { fr: 'Le chat mange un poisson.', en: 'The cat eats a fish.', say: true, pic: 'poisson' }] }
  ],
  memory: [
    { type: 'spell', items: [{ fr: 'lundi', en: 'Monday' }, { fr: 'mardi', en: 'Tuesday' }, { fr: 'jeudi', en: 'Thursday' }, { fr: 'samedi', en: 'Saturday' }] },
    { type: 'speak', keep: true, items: [{ q: 'Say the seven days.', fr: 'lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche', tip: 'lundi, mardi…' }, { q: 'What day is it today?', fr: 'Aujourd’hui, c’est lundi.', tip: 'Aujourd’hui, c’est…' }] }
  ],
  extra: ['boxes', 'wheel'],
  short: 'Skip Maze chase and the sentence puzzle.',
  notes: { aim: ['Say the days in order.', 'Say what day it is.'], watch: ['No capital letters on French days.', 'mercredi is the tricky one: say it in two halves, mercre, di.'], talk: [['C’est quel jour aujourd’hui ?', 'Aujourd’hui, c’est…'], ['Sing them.', 'Any tune with seven beats works.']], src: 'Pre-Prep Year 2 plans, Summer (days of the week).' }
});

addLesson({
  group: 'y2s', n: 4, title: 'Mon anniversaire', sub: 'Saying your birthday month',
  words: [['mon anniversaire', 'my birthday', 'gateau'], ['un cadeau', 'a present', 'cadeau'], ['un ballon', 'a balloon', 'ballonrouge'], ['un gâteau', 'a cake'], ['en janvier', 'in January'], ['en mars', 'in March'], ['en mai', 'in May'], ['en juin', 'in June'], ['en août', 'in August'], ['en octobre', 'in October'], ['en décembre', 'in December'], ['bon anniversaire !', 'happy birthday!']],
  help: { gram: [{ h: 'My birthday', rows: [['Mon anniversaire, c’est en mai.', 'My birthday is in May.'], ['Mon anniversaire, c’est en août.', 'My birthday is in August.']], note: 'En means in. Say août like oot.' }] },
  quiz: [['my birthday: mon ___', 'anniversaire', 'cadeau', 'gâteau'], ['in May: ___ mai', 'en', 'un', 'et'], ['in June', 'en juin', 'en mai', 'en août'], ['a present: un ___', 'cadeau', 'ballon', 'chapeau']],
  match: ['match', 'pairs'],
  arcade: ['reveal', 'plane', 'vite', 'boxes'],
  gym: [
    { type: 'mcq', title: 'Which month?', skill: 'Listening', ins: 'Listen, then tap the month.', items: [{ say: 'Mon anniversaire, c’est en mars.', opts: ['March', 'May', 'June'] }, { say: 'Mon anniversaire, c’est en août.', opts: ['August', 'October', 'January'] }, { say: 'Mon anniversaire, c’est en décembre.', opts: ['December', 'October', 'March'] }, { say: 'Mon anniversaire, c’est en juin.', opts: ['June', 'January', 'August'] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Listen, then tap the missing word.', listen: true, items: [{ fr: 'Mon {anniversaire}, c’est en mai.', opts: ['cadeau', 'chat'], pic: 'gateau', en: 'My birthday is in May.' }, { fr: 'J’ai un {cadeau}.', opts: ['ballon', 'chien'], pic: 'cadeau', en: 'I have a present.' }, { fr: 'Je vois trois {ballons}.', opts: ['cadeaux', 'gâteaux'], pic: 'ballonrouge*3', en: 'I can see three balloons.' }, { fr: 'J’ai {sept} ans.', opts: ['rouge', 'mai'], pic: '7', en: 'I am seven.' }] },
    { type: 'mcq', title: 'The party', skill: 'Reading', ins: 'Read it together. Then answer.', keep: true, textTitle: 'Bon anniversaire !', text: [['Bonjour ! Mon anniversaire, c’est en juin. J’ai sept ans.', 'Hello! My birthday is in June. I am seven.'], ['J’ai un gros gâteau et un ballon rouge. Et un cadeau ! Je vois… un lapin !', 'I have a big cake and a red balloon. And a present! I can see… a rabbit!']], items: [{ q: 'When is the birthday?', opts: ['June', 'May', 'January'] }, { q: 'How old is the child?', opts: [P('7'), P('6'), P('8')] }, { q: 'What is red?', opts: [P('ballonrouge'), P('gateau'), P('cadeau')] }, { q: 'What is in the present?', opts: [P('lapin'), P('chat'), P('poussin')] }] },
    { type: 'puzzle', title: 'Build the sentence', items: [{ fr: 'J’ai un cadeau.', en: 'I have a present.', say: true, pic: 'cadeau' }, { fr: 'Mon anniversaire, c’est en mai.', en: 'My birthday is in May.', say: true, pic: 'gateau' }, { fr: 'J’ai sept ans.', en: 'I am seven.', say: true, pic: '7' }] }
  ],
  memory: [
    { type: 'spell', items: [{ fr: 'mai', en: 'May' }, { fr: 'juin', en: 'June' }, { fr: 'cadeau', pic: 'cadeau', en: 'present' }, { fr: 'ballon', pic: 'ballonrouge', en: 'balloon' }] },
    { type: 'speak', keep: true, items: [{ q: 'When is your birthday?', fr: 'Mon anniversaire, c’est en mai.', pic: 'gateau', tip: 'Mon anniversaire, c’est en…' }, { q: 'How old are you?', fr: 'J’ai sept ans.', tip: 'J’ai … ans.' }, { q: 'Say happy birthday!', fr: 'Bon anniversaire !', pic: 'cadeau', tip: 'Bon…' }] }
  ],
  extra: ['wheel', 'hangman'],
  short: 'Skip Balloon flight and the sentence puzzle.',
  notes: { aim: ['Say your birthday month.', 'Say happy birthday.'], watch: ['un before the month instead of en.', 'The full date with le comes in Year 3.'], talk: [['C’est quand, ton anniversaire ?', 'Mon anniversaire, c’est en…']], src: 'Pre-Prep Year 2 plans, Summer (birthdays).' }
});

addLesson({
  group: 'y2s', n: 5, title: 'Le 14 juillet', sub: 'France’s big party, and a Year 2 quiz',
  words: [['le quatorze juillet', 'the fourteenth of July'], ['la France', 'France'], ['bleu', 'blue', 'c_bleu'], ['blanc', 'white', 'c_blanc'], ['rouge', 'red', 'c_rouge'], ['une fête', 'a party, a festival', 'gateau'], ['la musique', 'music', 'musique'], ['danser', 'to dance', 'danser'], ['manger', 'to eat', 'pizza'], ['une crêpe', 'a pancake', 'crepe'], ['une glace', 'an ice cream', 'glace'], ['vive la France !', 'long live France!']],
  help: { gram: [{ h: 'The French flag', rows: [['bleu', 'blue'], ['blanc', 'white'], ['rouge', 'red']], note: 'On the 14th of July people in France dance, eat and watch fireworks.' }] },
  quiz: [['The French flag: bleu, blanc, ___', 'rouge', 'vert', 'jaune'], ['to dance', 'danser', 'manger', 'nager'], ['a party: une ___', 'fête', 'glace', 'maison'], ['an ice cream: une ___', 'glace', 'crêpe', 'fête']],
  match: ['pairs', 'match'],
  arcade: ['bingo', 'simon', 'mole', 'reveal'],
  gym: [
    { type: 'mcq', title: 'Tap what you hear', skill: 'Listening', ins: 'Listen, then tap the picture.', items: [{ say: 'une glace', opts: [P('glace'), P('crepe'), P('gateau')] }, { say: 'bleu', opts: [P('c_bleu'), P('c_rouge'), P('c_blanc')] }, { say: 'danser', opts: [P('danser'), P('musique'), P('pizza')] }, { say: 'une crêpe', opts: [P('crepe'), P('glace'), P('pizza')] }, { say: 'la musique', opts: [P('musique'), P('danser'), P('gateau')] }] },
    { type: 'mcq', title: 'Party time', skill: 'Reading', ins: 'Read it together. Then answer.', keep: true, textTitle: 'La fête', text: [['C’est le quatorze juillet. Il fait beau. J’ai un ballon bleu et un ballon rouge.', 'It is the 14th of July. The weather is fine. I have a blue balloon and a red balloon.'], ['Maman danse. Papa mange une crêpe. Le chien mange ma glace ! Vive la France !', 'Mum is dancing. Dad is eating a pancake. The dog is eating my ice cream! Long live France!']], items: [{ q: 'What is the weather like?', opts: [P('soleil'), P('pluie'), P('neige')] }, { q: 'Who is dancing?', opts: [P('mere'), P('pere'), P('chien')] }, { q: 'What is Dad eating?', opts: [P('crepe'), P('glace'), P('pizza')] }, { q: 'Who eats my ice cream?', opts: [P('chien'), P('chat'), P('pere')] }] },
    { type: 'mcq', title: 'The Year 2 quiz', skill: 'Mixed skills', ins: 'Words from the whole year. How many can you get?', items: [{ say: 'un lapin', opts: [P('lapin'), P('chat'), P('cheval')] }, { say: 'vert', opts: [P('c_vert'), P('c_jaune'), P('c_violet')] }, { say: 'douze', opts: [P('12'), P('2'), P('10')] }, { say: 'ma sœur', opts: [P('soeur'), P('frere'), P('mere')] }, { say: 'un requin', opts: [P('requin'), P('dauphin'), P('crabe')] }, { say: 'bonne nuit', opts: [P('bonnenuit'), P('bonjour'), P('merci')] }, { say: 'un poisson rouge', opts: [P('poissonrouge'), P('poissonbleu'), P('ballonrouge')] }] },
    { type: 'puzzle', title: 'Build the sentence', items: [{ fr: 'Papa mange une crêpe.', en: 'Dad is eating a pancake.', say: true, pic: 'crepe' }, { fr: 'J’ai un ballon rouge.', en: 'I have a red balloon.', say: true, pic: 'ballonrouge' }, { fr: 'Vive la France !', en: 'Long live France!', say: true }] }
  ],
  memory: [
    { type: 'spell', items: [{ fr: 'bleu', pic: 'c_bleu', en: 'blue' }, { fr: 'blanc', pic: 'c_blanc', en: 'white' }, { fr: 'rouge', pic: 'c_rouge', en: 'red' }, { fr: 'glace', pic: 'glace', en: 'ice cream' }] },
    { type: 'speak', keep: true, items: [{ q: 'Name the colours of the French flag.', fr: 'bleu, blanc, rouge', tip: 'bleu…' }, { q: 'Say your name and your age.', fr: 'Je m’appelle Tom. J’ai sept ans.', tip: 'Je m’appelle… J’ai … ans.' }, { q: 'Say long live France!', fr: 'Vive la France !', tip: 'Vive…' }] }
  ],
  extra: ['boxes', 'wheel'],
  short: 'Skip Follow the echo and the sentence puzzle.',
  notes: { aim: ['Know what the 14th of July is.', 'Name the flag colours.', 'Look back over the year.'], watch: ['The c of blanc is silent.'], talk: [['De quelle couleur est le drapeau français ?', 'Bleu, blanc, rouge.']], src: 'Pre-Prep Year 2 plans, Summer (Bastille Day, end-of-year quiz).' }
});
}
