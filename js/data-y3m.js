/* Year 3, Michaelmas: the date, greetings, feelings, colours, articles, the alphabet, age, the body and Christmas. Follows the Year 3 Michaelmas scheme of work. */

addLesson({
  group: 'y3m', n: 1, title: 'Quelle est la date ?', sub: 'Days, months and writing the date',
  words: [['lundi', 'Monday'], ['mardi', 'Tuesday'], ['mercredi', 'Wednesday'], ['jeudi', 'Thursday'], ['vendredi', 'Friday'], ['septembre', 'September', 'ecole'], ['octobre', 'October', 'automne'], ['novembre', 'November', 'brouillard'], ['décembre', 'December', 'hiver'], ['la date', 'the date'], ['aujourd’hui', 'today'], ['c’est', 'it is']],
  learn: [
    { h: 'Write the date', rows: [['lundi six septembre', 'Monday 6 September'], ['jeudi dix octobre', 'Thursday 10 October']], tip: 'Day, number, month. No capital letters.' },
    { h: 'Say the date', rows: [['C’est lundi.', 'It’s Monday.'], ['C’est le six septembre.', 'It’s the 6th of September.']] }
  ],
  help: { gram: [{ h: 'Days', rows: [['lundi, mardi', 'Mon, Tue'], ['mercredi, jeudi', 'Wed, Thu'], ['vendredi', 'Fri'], ['samedi, dimanche', 'Sat, Sun']] }, { h: 'This term', rows: [['septembre', 'Sep'], ['octobre', 'Oct'], ['novembre', 'Nov'], ['décembre', 'Dec']] }] },
  quiz: [['lundi, ___, mercredi', 'mardi', 'jeudi', 'samedi', 'dimanche'], ['Friday', 'vendredi', 'jeudi', 'samedi', 'mardi'], ['octobre, ___, décembre', 'novembre', 'septembre', 'janvier', 'août'], ['C’est ___ deux octobre.', 'le', 'la', 'en', 'un'], ['Which is right?', 'mardi cinq mai', 'Mardi cinq Mai', 'cinq mardi mai', 'mai mardi cinq'], ['today', 'aujourd’hui', 'la date', 'un jour', 'lundi'], ['10 December', 'le dix décembre', 'le six décembre', 'le dix novembre', 'le deux décembre']],
  match: ['match', 'pairs'],
  arcade: [{ type: 'sort', title: 'Day or month?', ins: 'Tap the right box.', rule: 'School days end in -di.', boxes: ['day', 'month'], items: [['mardi', 0], ['octobre', 1], ['jeudi', 0], ['mai', 1], ['lundi', 0], ['septembre', 1], ['juin', 1], ['vendredi', 0]] }, 'vite', 'maze', 'mole'],
  gym: [
    { type: 'mcq', title: 'Which date?', skill: 'Listening', ins: 'Listen and tap the date.', items: [{ say: 'C’est le dix octobre.', opts: ['10 October', '6 October', '10 September'] }, { say: 'C’est le deux novembre.', opts: ['2 November', '12 November', '2 December'] }, { say: 'C’est le cinq septembre.', opts: ['5 September', '7 September', '5 October'] }, { say: 'C’est vendredi.', opts: ['Friday', 'Monday', 'Sunday'] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Choose the right word.', items: [{ fr: 'Aujourd’hui, c’est {lundi}.', opts: ['le', 'octobre'], en: 'Today is Monday.' }, { fr: 'C’est {le} neuf novembre.', opts: ['la', 'un'], en: 'It’s the 9th of November.' }, { fr: 'mardi, mercredi, {jeudi}', opts: ['lundi', 'samedi'], en: 'Tuesday, Wednesday, Thursday' }] },
    { type: 'mcq', title: 'Reading: Gaston’s diary', skill: 'Reading', ins: 'Read and answer.', keep: true, textTitle: 'Le journal de Gaston', text: [['lundi six octobre : Je mange une baguette. mardi sept octobre : Je mange deux baguettes.', 'Monday 6 October: I eat a baguette. Tuesday 7 October: I eat two baguettes.'], ['mercredi huit octobre : Je suis malade. jeudi neuf octobre : Je mange une petite salade.', 'Wednesday 8 October: I’m ill. Thursday 9 October: I eat a small salad.']], items: [{ q: 'How many baguettes does he eat on Tuesday?', opts: ['two', 'one', 'seven'] }, { q: 'When is he ill?', opts: ['Wednesday', 'Monday', 'Thursday'] }, { q: 'What does he eat on 9 October?', opts: ['a salad', 'a baguette', 'nothing'] }] },
    { type: 'sylla', items: [{ parts: ['mer', 'cre', 'di'], fr: 'mercredi', en: 'Wednesday' }, { parts: ['ven', 'dre', 'di'], fr: 'vendredi', en: 'Friday' }, { parts: ['sep', 'tem', 'bre'], fr: 'septembre', en: 'September' }, { parts: ['dé', 'cem', 'bre'], fr: 'décembre', en: 'December' }] }
  ],
  memory: [
    { type: 'type', items: [{ q: 'Monday', fr: 'lundi' }, { q: 'Thursday', fr: 'jeudi' }, { q: 'October', fr: 'octobre' }, { q: 'the 10th of September', fr: 'le dix septembre' }] },
    { type: 'speak', title: 'Out loud', items: [{ ask: 'Quelle est la date ?', fr: 'C’est lundi six octobre.', tip: 'C’est…' }, { q: 'Say the seven days.', fr: 'Lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.', tip: 'lundi…' }] }
  ],
  extra: ['hangman', 'anagram'],
  short: 'Skip Whack-a-mole and the sylla-bees.',
  notes: { aim: ['Write the date at the top of the page.', 'Know the days in order.'], watch: ['Capital letters on days and months.', 'septembre: the p is sounded.'], talk: [['Quelle est la date ?', 'Ask it every lesson.']], src: 'Year 3 Michaelmas scheme week 2, How to write the date in French slides.' }
});

addLesson({
  group: 'y3m', n: 2, verbs: ['s’appeler'], title: 'Bonjour, je m’appelle…', sub: 'Greetings for friends and for grown-ups',
  words: [['bonjour', 'hello', 'bonjour'], ['bonsoir', 'good evening', 'bonsoir'], ['salut', 'hi, bye', 'salut'], ['au revoir', 'goodbye', 'aurevoir'], ['bonne nuit', 'good night', 'bonnenuit'], ['monsieur', 'sir, Mr', 'pere'], ['madame', 'madam, Mrs', 'mere'], ['je m’appelle', 'my name is', 'nom'], ['comment t’appelles-tu ?', 'what’s your name?'], ['et toi ?', 'and you?'], ['merci', 'thank you', 'merci']],
  learn: [
    { h: 'Friend or grown-up?', rows: [['Salut, Tom !', 'to a friend'], ['Bonjour, madame.', 'to a teacher'], ['Bonsoir, monsieur.', 'in the evening']] },
    { h: 'Names', rows: [['Comment t’appelles-tu ?', 'What’s your name?'], ['Je m’appelle Léa.', 'My name is Léa.']], tip: 'Spell it with two ps and two ls: appelle.' }
  ],
  help: { gram: [{ h: 'Say hello', rows: [['salut', 'a friend'], ['bonjour', 'anyone, in the day'], ['bonsoir', 'anyone, in the evening']] }, { h: 'Say goodbye', rows: [['salut', 'a friend'], ['au revoir', 'anyone'], ['bonne nuit', 'at bedtime']] }] },
  quiz: [['To your teacher: ___, madame.', 'bonjour', 'salut', 'coucou', 'toi'], ['In the evening', 'bonsoir', 'bonjour', 'bonne journée', 'merci'], ['Je m’___ Hugo.', 'appelle', 'apelle', 'appele', 'apple'], ['Comment t’appelles-___ ?', 'tu', 'toi', 'je', 'moi'], ['goodbye', 'au revoir', 'bonjour', 'merci', 'bonsoir'], ['At bedtime', 'bonne nuit', 'bonjour', 'salut', 'madame'], ['My name is Max. And you?', 'Je m’appelle Max. Et toi ?', 'Je m’appelle Max. Et moi ?', 'Tu t’appelles Max. Et toi ?', 'Je m’appelle Max. Et tu ?']],
  match: ['pairs', 'match'],
  arcade: [{ type: 'sort', title: 'Hello or goodbye?', ins: 'Tap the right box.', rule: 'Salut works for both, so it is not here.', boxes: ['hello', 'goodbye'], items: [['bonjour', 0, 'bonjour'], ['au revoir', 1, 'aurevoir'], ['bonsoir', 0, 'bonsoir'], ['bonne nuit', 1, 'bonnenuit'], ['bonjour, madame', 0], ['au revoir, monsieur', 1], ['à demain', 1]] }, 'bingo', 'simon', 'vite'],
  gym: [
    { type: 'mcq', title: 'Tap what you hear', skill: 'Listening', ins: 'Listen, then tap the picture.', items: [{ say: 'bonsoir', opts: ['pic:bonsoir', 'pic:bonjour', 'pic:bonnenuit'] }, { say: 'au revoir', opts: ['pic:aurevoir', 'pic:salut', 'pic:merci'] }, { say: 'merci', opts: ['pic:merci', 'pic:bonjour', 'pic:aurevoir'] }, { say: 'bonne nuit', opts: ['pic:bonnenuit', 'pic:bonsoir', 'pic:salut'] }] },
    { type: 'vowels', items: [{ fr: 'bonjour', en: 'hello' }, { fr: 'merci', en: 'thank you' }, { fr: 'salut', en: 'hi' }, { fr: 'bonsoir', en: 'good evening' }] },
    { type: 'mcq', title: 'Reading: two meetings', skill: 'Reading', ins: 'Read and answer.', keep: true, textTitle: 'Bonjour !', text: [['Hugo', 'Salut ! Je m’appelle Hugo. Comment t’appelles-tu ?', 'Hi! My name is Hugo. What’s your name?'], ['Inès', 'Je m’appelle Inès. Salut, Hugo !', 'My name is Inès. Hi, Hugo!'], ['Hugo', 'Bonjour, madame !', 'Hello, madam!'], ['Madame Blanc', 'Bonjour, Hugo. Bonjour, Inès.', 'Hello, Hugo. Hello, Inès.']], items: [{ q: 'Who is a grown-up?', opts: ['Madame Blanc', 'Inès', 'Hugo'] }, { q: 'What does Hugo say to Inès first?', opts: ['hi', 'good night', 'goodbye'] }, { q: 'What time is it?', opts: ['daytime', 'evening', 'bedtime'] }] },
    { type: 'puzzle', items: [{ fr: 'Bonjour, je m’appelle Léo.', en: 'Hello, my name is Léo.' }, { fr: 'Comment t’appelles-tu ?', en: 'What’s your name?' }, { fr: 'Au revoir, madame, et merci.', en: 'Goodbye, madam, and thank you.' }] }
  ],
  memory: [
    { type: 'type', items: [{ q: 'hello', fr: 'bonjour', pic: 'bonjour' }, { q: 'goodbye', fr: 'au revoir', pic: 'aurevoir' }, { q: 'My name is Tom.', fr: 'Je m’appelle Tom.' }, { q: 'good evening', fr: 'bonsoir', pic: 'bonsoir' }] },
    { type: 'speak', title: 'Role play', keep: true, items: [{ ask: 'Bonjour ! Comment t’appelles-tu ?', fr: 'Bonjour, madame. Je m’appelle Tom.', tip: 'Bonjour, madame. Je m’appelle…' }, { q: 'Meet a new friend. Say hi, your name, and ask theirs.', fr: 'Salut ! Je m’appelle Tom. Comment t’appelles-tu ?', tip: 'Salut ! Je m’appelle…' }] }
  ],
  extra: ['hangman', 'race'],
  short: 'Skip Follow the echo and the vowels.',
  notes: { aim: ['Greet a friend and a grown-up.', 'Ask and give names.'], watch: ['salut to a teacher.', 'je suis m’appelle.'], talk: [['Play all the parts.', 'You are the king, a baby, a shopkeeper. He chooses the greeting.']], src: 'Year 3 Michaelmas scheme weeks 3 and 5 (formal and informal greetings, names), greetings worksheet 1.' }
});

addLesson({
  group: 'y3m', n: 3, title: 'Ça va ?', sub: 'How you are feeling',
  words: [['ça va ?', 'how are you?'], ['ça va bien', 'I’m well', 'bien'], ['ça va très bien', 'I’m very well', 'tresbien'], ['ça va mal', 'I’m not well', 'mal'], ['comme ci comme ça', 'so-so', 'comme'], ['content, contente', 'happy', 'content'], ['fatigué, fatiguée', 'tired', 'fatigue'], ['malade', 'ill', 'malade'], ['et toi ?', 'and you?'], ['merci', 'thank you', 'merci'], ['oui', 'yes', 'oui'], ['non', 'no', 'non']],
  learn: [
    { h: 'One question, many answers', rows: [['Ça va ?', 'How are you?'], ['Oui, ça va bien, merci.', 'Yes, I’m well, thanks.'], ['Non, ça va mal.', 'No, I’m not well.']] },
    { h: 'Say why', rows: [['Je suis fatigué.', 'I’m tired (boy).'], ['Je suis fatiguée.', 'I’m tired (girl).'], ['Je suis malade.', 'I’m ill.']] }
  ],
  help: { gram: [{ h: 'Best to worst', rows: [['ça va très bien', 'very well'], ['ça va bien', 'well'], ['comme ci comme ça', 'so-so'], ['ça va mal', 'not well'], ['ça va très mal', 'terrible']] }] },
  quiz: [['Ça ___ bien.', 'va', 'est', 'suis', 'ai'], ['very well', 'très bien', 'très mal', 'comme ça', 'bien mal'], ['Je suis ___. (ill)', 'malade', 'mal', 'bien', 'merci'], ['so-so', 'comme ci comme ça', 'ça va bien', 'et toi', 'très bien'], ['And you?', 'Et toi ?', 'Et moi ?', 'Ça va !', 'Oui, toi.'], ['A girl is tired: je suis ___', 'fatiguée', 'fatigué', 'fatigués', 'fatigue'], ['I’m not well.', 'Ça va mal.', 'Ça va bien.', 'Je suis bien.', 'Comme ci.']],
  match: ['pairs', 'match'],
  arcade: [{ type: 'sort', title: 'Good or bad?', ins: 'How is the person?', rule: 'Bien is good, mal is bad.', boxes: ['good', 'bad'], items: [['ça va bien', 0, 'bien'], ['ça va mal', 1, 'mal'], ['très bien, merci', 0, 'tresbien'], ['je suis malade', 1, 'malade'], ['je suis content', 0, 'content'], ['ça va très mal', 1], ['je suis très fatigué', 1, 'fatigue'], ['super !', 0]] }, 'bingo', 'reveal', 'plane'],
  gym: [
    { type: 'mcq', title: 'How are they?', skill: 'Listening', ins: 'Listen, then tap the picture.', items: [{ say: 'Ça va très bien !', opts: ['pic:tresbien', 'pic:mal', 'pic:comme'] }, { say: 'Je suis malade.', opts: ['pic:malade', 'pic:content', 'pic:fatigue'] }, { say: 'Comme ci comme ça.', opts: ['pic:comme', 'pic:tresbien', 'pic:malade'] }, { say: 'Je suis fatigué.', opts: ['pic:fatigue', 'pic:bien', 'pic:content'] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Choose the right word.', items: [{ fr: 'Oui, ça va {bien}, merci.', opts: ['mal', 'malade'], en: 'Yes, I’m well, thank you.' }, { fr: 'Je {suis} content.', opts: ['va', 'ça'], en: 'I’m happy.' }, { fr: 'Ça va mal. Je suis {malade}.', opts: ['bien', 'merci'], en: 'I’m not well. I’m ill.' }] },
    { type: 'mcq', title: 'Reading: at the school gate', skill: 'Reading', ins: 'Read and answer.', keep: true, textTitle: 'Ça va ?', text: [['Léo', 'Salut, Emma ! Ça va ?', 'Hi, Emma! How are you?'], ['Emma', 'Ça va très bien, merci. C’est mon anniversaire ! Et toi ?', 'Very well, thanks. It’s my birthday! And you?'], ['Léo', 'Ça va mal. Je suis fatigué et mon chat est malade.', 'Not well. I’m tired and my cat is ill.'], ['Emma', 'Oh non ! Un peu de gâteau ?', 'Oh no! A bit of cake?'], ['Léo', 'Oui ! Merci !', 'Yes! Thank you!']], items: [{ q: 'Why is Emma so well?', opts: ['It is her birthday.', 'It is Friday.', 'She has a cat.'] }, { q: 'How is Léo?', opts: ['not well', 'very well', 'so-so'] }, { q: 'Who is ill?', opts: ['the cat', 'Emma', 'Léo’s brother'] }, { q: 'What does Emma offer?', opts: ['cake', 'a cat', 'a book'] }] },
    { type: 'echo', items: [{ heard: 'Oui, ça va bien.', shown: 'Oui, ça va mal.', en: 'Yes, I’m well.' }, { heard: 'Je suis très content.', shown: 'Je suis très fatigué.', en: 'I’m very happy.' }, { heard: 'Non, je suis malade.', shown: 'Oui, je suis malade.', en: 'No, I’m ill.' }] }
  ],
  memory: [
    { type: 'type', items: [{ q: 'How are you?', fr: 'Ça va ?' }, { q: 'I’m well, thank you.', fr: 'Ça va bien, merci.', pic: 'bien' }, { q: 'I’m not well.', fr: 'Ça va mal.', pic: 'mal' }, { q: 'I’m ill.', fr: 'Je suis malade.', pic: 'malade' }] },
    { type: 'speak', title: 'How are you?', keep: true, items: [{ ask: 'Salut ! Ça va ?', fr: 'Oui, ça va bien, merci. Et toi ?', tip: 'Oui, ça va… Et toi ?' }, { ask: 'Ça va mal. Je suis malade.', fr: 'Oh non !', tip: 'React!' }] }
  ],
  extra: ['hangman', 'anagram'],
  short: 'Skip Clear the mist and the faulty echo.',
  notes: { aim: ['Ask how someone is.', 'Give five different answers.'], watch: ['The cedilla on ça.', 'je suis bien. Say ça va bien.'], talk: [['Ça va ?', 'Pull the face, then say the words.']], src: 'Year 3 Michaelmas scheme week 4, feelings word mat and blank faces sheet.' }
});

addLesson({
  group: 'y3m', n: 4, title: 'Les couleurs', sub: 'Naming and spelling colours',
  words: [['rouge', 'red', 'c_rouge'], ['orange', 'orange', 'c_orange'], ['jaune', 'yellow', 'c_jaune'], ['vert', 'green', 'c_vert'], ['bleu', 'blue', 'c_bleu'], ['violet', 'purple', 'c_violet'], ['rose', 'pink', 'c_rose'], ['marron', 'brown', 'c_marron'], ['noir', 'black', 'c_noir'], ['blanc', 'white', 'c_blanc'], ['gris', 'grey', 'c_gris'], ['un arc-en-ciel', 'a rainbow', 'arcenciel']],
  learn: [
    { h: 'Silent endings', rows: [['vert', 'vair'], ['gris', 'gree'], ['blanc', 'blon, through the nose'], ['violet', 'vee-oh-lay']], tip: 'The last letter is there when you write, not when you speak.' },
    { h: 'Colour goes second', rows: [['un chat noir', 'a black cat'], ['un poisson rouge', 'a goldfish (a red fish)']] },
    { h: 'What colour is it?', rows: [['C’est de quelle couleur ?', 'What colour is it?'], ['C’est bleu.', 'It’s blue.']] }
  ],
  help: { gram: [{ h: 'Colours', rows: [['rouge, orange, jaune', 'red, orange, yellow'], ['vert, bleu, violet', 'green, blue, purple'], ['rose, marron, noir', 'pink, brown, black'], ['blanc, gris', 'white, grey']] }] },
  quiz: [['yellow', 'jaune', 'rouge', 'vert', 'rose'], ['grey', 'gris', 'vert', 'noir', 'blanc'], ['Spell blue', 'bleu', 'blue', 'blu', 'bleau'], ['Spell white', 'blanc', 'blan', 'blank', 'blange'], ['a black cat', 'un chat noir', 'un noir chat', 'un chat blanc', 'un chien noir'], ['bleu + jaune = ___', 'vert', 'violet', 'marron', 'gris'], ['rouge + blanc = ___', 'rose', 'orange', 'gris', 'violet']],
  match: ['pairs', 'match'],
  arcade: ['bingo', 'simon', 'mole', 'maze'],
  gym: [
    { type: 'mcq', title: 'Tap the animal', skill: 'Listening', ins: 'Listen, then tap the picture.', items: [{ say: 'un oiseau jaune', opts: ['pic:oiseaujaune', 'pic:oiseaurouge', 'pic:oiseauvert'] }, { say: 'un chat gris', opts: ['pic:chatgris', 'pic:chatnoir', 'pic:chatblanc'] }, { say: 'un cochon rose', opts: ['pic:cochonrose', 'pic:lapingris', 'pic:chienblanc'] }, { say: 'un poisson bleu', opts: ['pic:poissonbleu', 'pic:poissonrouge', 'pic:oiseauvert'] }, { say: 'un cheval noir', opts: ['pic:chevalnoir', 'pic:chevalblanc', 'pic:chiennoir'] }] },
    { type: 'spell', items: [{ fr: 'vert', pic: 'c_vert', en: 'green' }, { fr: 'jaune', pic: 'c_jaune', en: 'yellow' }, { fr: 'gris', pic: 'c_gris', en: 'grey' }, { fr: 'noir', pic: 'c_noir', en: 'black' }, { fr: 'blanc', pic: 'c_blanc', en: 'white' }] },
    { type: 'mcq', title: 'Reading: my monster', skill: 'Reading', ins: 'Read and answer.', keep: true, textTitle: 'Mon monstre', text: [['Voici mon monstre. Il s’appelle Zig. Il est vert et violet. Il a un chapeau jaune.', 'Here is my monster. He’s called Zig. He’s green and purple. He has a yellow hat.'], ['Son chien est bleu ! Son chat est orange. Zig mange une pizza rose.', 'His dog is blue! His cat is orange. Zig is eating a pink pizza.']], items: [{ q: 'What colours is Zig?', opts: ['green and purple', 'green and blue', 'yellow and purple'] }, { q: 'What is yellow?', opts: ['the hat', 'the dog', 'the pizza'] }, { q: 'What colour is the dog?', opts: ['blue', 'orange', 'pink'] }, { q: 'What is pink?', opts: ['the pizza', 'the cat', 'the hat'] }] },
    { type: 'vowels', items: [{ fr: 'rouge', en: 'red' }, { fr: 'bleu', en: 'blue' }, { fr: 'violet', en: 'purple' }, { fr: 'marron', en: 'brown' }] }
  ],
  memory: [
    { type: 'type', title: 'Spell the colour', items: [{ q: 'red', fr: 'rouge', pic: 'c_rouge' }, { q: 'green', fr: 'vert', pic: 'c_vert' }, { q: 'blue', fr: 'bleu', pic: 'c_bleu' }, { q: 'white', fr: 'blanc', pic: 'c_blanc' }, { q: 'a black dog', fr: 'un chien noir', pic: 'chiennoir' }] },
    { type: 'speak', title: 'What colour?', items: [{ ask: 'C’est de quelle couleur ?', fr: 'C’est jaune.', pic: 'c_jaune', tip: 'C’est…' }, { ask: 'Quelle est ta couleur préférée ?', fr: 'Ma couleur préférée, c’est le bleu.', tip: 'c’est le…' }] }
  ],
  extra: [{ type: 'write', task: 'Describe a monster of your own. Use at least four colours.', checks: [['il s’appelle', 'il s[’\']appelle'], ['four colours', '\\b(rouge|orange|jaune|vert|bleu|violet|rose|marron|noir|blanc|gris)', 4], ['il est', '\\bil est\\b'], ['il a', '\\bil a\\b']], start: 'Start with: Voici mon monstre.', model: 'Voici mon monstre. Il s’appelle Bob. Il est rouge et noir. Il a un chapeau jaune et un chien vert. Il est gentil !' }, 'hangman'],
  short: 'Skip Maze chase and the vowels.',
  notes: { aim: ['Name and spell eleven colours.', 'Put the colour after the noun.'], watch: ['blue for bleu.', 'un noir chat.', 'Agreement (noir, noire) comes in Year 4.'], talk: [['Je vois quelque chose de… bleu !', 'Play I spy with colours.']], src: 'Year 3 Michaelmas scheme week 6 (colours, un arc-en-ciel, my monster sheet), colours word mat.' }
});

addLesson({
  group: 'y3m', n: 5, title: 'Un, une, le, la, les', sub: 'Small words for a and the',
  words: [['un livre', 'a book', 'livre'], ['le livre', 'the book'], ['une maison', 'a house', 'maison'], ['la maison', 'the house'], ['un chien', 'a dog', 'chien'], ['le chien', 'the dog'], ['une voiture', 'a car', 'voiture'], ['la voiture', 'the car'], ['les chiens', 'the dogs', 'chien*3'], ['les voitures', 'the cars'], ['un garçon', 'a boy', 'garcon'], ['une fille', 'a girl', 'fille']],
  learn: [
    { h: 'Every word is a he or a she', rows: [['un chien, le chien', 'he words'], ['une maison, la maison', 'she words']], tip: 'A house is not a girl. French just sorts words into two teams.' },
    { h: 'More than one', rows: [['les chiens', 'the dogs'], ['les maisons', 'the houses']], tip: 'One word for the whole crowd: les. Add an s to the noun.' }
  ],
  help: { gram: [{ h: 'Two teams', rows: [['un', 'le', 'he'], ['une', 'la', 'she'], ['', 'les', 'more than one']] }] },
  quiz: [['___ maison (a)', 'une', 'un', 'le', 'les'], ['___ chien (the)', 'le', 'la', 'une', 'les'], ['un livre, ___ livre', 'le', 'la', 'les', 'une'], ['une voiture, ___ voiture', 'la', 'le', 'les', 'un'], ['___ chats (the)', 'les', 'le', 'la', 'un'], ['the houses', 'les maisons', 'la maisons', 'les maison', 'une maisons'], ['a girl', 'une fille', 'un fille', 'la garçon', 'le fille']],
  match: ['match', 'pairs'],
  arcade: [{ type: 'sort', title: 'Le, la or les?', ins: 'Tap the right box.', rule: 'Un becomes le. Une becomes la. An s on the end means les.', boxes: ['le', 'la', 'les'], items: [['chien', 0, 'chien'], ['maison', 1, 'maison'], ['chats', 2, 'chat*3'], ['livre', 0, 'livre'], ['voiture', 1, 'voiture'], ['lapins', 2, 'lapin*2'], ['tortue', 1, 'tortue'], ['poisson', 0, 'poisson'], ['vaches', 2, 'vache*3']] }, 'vite', 'plane', 'boxes'],
  gym: [
    { type: 'gap', title: 'Change a to the', ins: 'Choose the right word.', items: [{ fr: 'un cheval, {le} cheval', opts: ['la', 'les'], pic: 'cheval', en: 'a horse, the horse' }, { fr: 'une vache, {la} vache', opts: ['le', 'les'], pic: 'vache', en: 'a cow, the cow' }, { fr: 'trois cochons, {les} cochons', opts: ['le', 'la'], pic: 'cochon*3', en: 'three pigs, the pigs' }, { fr: 'un bateau, {le} bateau', opts: ['la', 'une'], pic: 'bateau', en: 'a boat, the boat' }] },
    { type: 'mcq', title: 'One or more?', skill: 'Listening', ins: 'Listen, then tap the picture.', items: [{ say: 'les chats', opts: ['pic:chat*3', 'pic:chat', 'pic:chien*3'] }, { say: 'le chien', opts: ['pic:chien', 'pic:chien*3', 'pic:chat'] }, { say: 'les lapins', opts: ['pic:lapin*3', 'pic:lapin', 'pic:souris*3'] }, { say: 'la tortue', opts: ['pic:tortue', 'pic:tortue*3', 'pic:poisson'] }] },
    { type: 'mcq', title: 'Reading: on the road', skill: 'Reading', ins: 'Read and answer.', keep: true, textTitle: 'La route', text: [['Un garçon et une fille sont dans une voiture. La voiture est rouge. Les chiens sont dans la voiture aussi !', 'A boy and a girl are in a car. The car is red. The dogs are in the car too!'], ['Une vache est sur la route. « Bonjour, la vache ! » Le garçon est content.', 'A cow is on the road. “Hello, cow!” The boy is happy.']], items: [{ q: 'How many children are there?', opts: ['two', 'one', 'three'] }, { q: 'What colour is the car?', opts: ['red', 'blue', 'green'] }, { q: 'Who else is in the car?', opts: ['the dogs', 'the cow', 'the cats'] }, { q: 'What is on the road?', opts: ['a cow', 'a dog', 'a boat'] }] },
    { type: 'fix', items: [{ shown: 'Le maison est grande.', heard: 'La maison est grande.', en: 'The house is big.' }, { shown: 'La chien est noir.', heard: 'Le chien est noir.', en: 'The dog is black.' }, { shown: 'Les chat sont là.', heard: 'Les chats sont là.', en: 'The cats are here.' }] }
  ],
  memory: [
    { type: 'type', items: [{ q: 'a house', fr: 'une maison', pic: 'maison' }, { q: 'the house', fr: 'la maison' }, { q: 'the dog', fr: 'le chien', pic: 'chien' }, { q: 'the dogs', fr: 'les chiens', pic: 'chien*3' }, { q: 'a car', fr: 'une voiture', pic: 'voiture' }] },
    { type: 'speak', title: 'A, then the', items: [{ q: 'Say a dog, the dog, the dogs.', fr: 'un chien, le chien, les chiens', pic: 'chien', tip: 'un, le, les' }, { q: 'Say a cow, the cow, the cows.', fr: 'une vache, la vache, les vaches', pic: 'vache', tip: 'une, la, les' }] }
  ],
  extra: ['race', 'hangman'],
  short: 'Skip Balloon flight and the corrections.',
  notes: { aim: ['Sort nouns into un and une.', 'Turn un into le and une into la.', 'Use les for plurals.'], watch: ['Guessing by meaning. Gender has to be learned.', 'Forgetting the plural s.'], talk: [['Un ou une ?', 'Name things in the room; he claps once for un, twice for une.']], src: 'Year 3 Michaelmas scheme week 9 (grammar lesson on le, la, un, une, les).' }
});

addLesson({
  group: 'y3m', n: 6, title: 'L’alphabet', sub: 'Saying letters and spelling names',
  words: [['a', 'sounds like ah'], ['e', 'sounds like uh'], ['i', 'sounds like ee'], ['g', 'sounds like zhay'], ['j', 'sounds like zhee'], ['h', 'sounds like ash'], ['k', 'sounds like kah'], ['q', 'sounds like koo'], ['r', 'sounds like air'], ['u', 'sounds like oo with tight lips'], ['w', 'sounds like doo-bluh-vay'], ['y', 'sounds like ee-grek'], ['ça s’écrit', 'it is spelled']],
  learn: [
    { h: 'Three pairs to watch', rows: [['e, i', 'uh, ee'], ['g, j', 'zhay, zhee'], ['a, r', 'ah, air']], tip: 'G and J swap places with English.' },
    { h: 'Two funny ones', rows: [['w: double v', 'two vs, not two us'], ['y: i grec', 'Greek i']] },
    { h: 'Spell your name', rows: [['Ça s’écrit comment ?', 'How is it spelled?'], ['Ça s’écrit T, O, M.', 'It’s spelled T, O, M.']] }
  ],
  help: { gram: [{ h: 'Tricky letters', rows: [['a', 'ah'], ['e', 'uh'], ['i', 'ee'], ['g', 'zhay'], ['j', 'zhee'], ['h', 'ash'], ['w', 'doo-bluh-vay'], ['y', 'ee-grek']] }] },
  quiz: [['Which letter sounds like ee?', 'i', 'e', 'a', 'y'], ['Which letter sounds like zhay?', 'g', 'j', 'h', 'q'], ['Which letter is called double v?', 'w', 'v', 'u', 'y'], ['Which letter is called i grec?', 'y', 'i', 'g', 'e'], ['How is it spelled?', 'Ça s’écrit comment ?', 'Ça va comment ?', 'Comment t’appelles-tu ?', 'C’est quoi ?'], ['C, H, I, E, N', 'dog', 'cat', 'horse', 'rabbit']],
  match: ['match', 'find'],
  arcade: [{ type: 'sort', title: 'Same as English?', ins: 'Does the letter sound close to English, or very different?', rule: 'Say it aloud first.', boxes: ['close', 'different'], items: [['l', 0], ['g', 1], ['m', 0], ['i', 1], ['s', 0], ['w', 1], ['f', 0], ['y', 1], ['j', 1]] }, 'vite', 'maze', 'hangman'],
  gym: [
    { type: 'mcq', title: 'Which letter?', skill: 'Listening', ins: 'Listen, then tap the letter.', items: [{ say: 'e', opts: ['E', 'I', 'A'] }, { say: 'i', opts: ['I', 'E', 'Y'] }, { say: 'j', opts: ['J', 'G', 'H'] }, { say: 'g', opts: ['G', 'J', 'D'] }, { say: 'h', opts: ['H', 'K', 'A'] }, { say: 'r', opts: ['R', 'A', 'L'] }] },
    { type: 'mcq', title: 'Which name?', skill: 'Listening', ins: 'Listen to the spelling, then tap the name.', items: [{ say: 'H, U, G, O', opts: ['Hugo', 'Jules', 'Hector'] }, { say: 'J, A, D, E', opts: ['Jade', 'Gaëlle', 'Jane'] }, { say: 'E, M, M, A', opts: ['Emma', 'Inès', 'Anna'] }, { say: 'L, O, U, I, S', opts: ['Louis', 'Louise', 'Lucas'] }] },
    { type: 'spell', title: 'Spell it', items: [{ fr: 'garçon', pic: 'garcon', en: 'boy' }, { fr: 'fille', pic: 'fille', en: 'girl' }, { fr: 'école', pic: 'ecole', en: 'school' }, { fr: 'maison', pic: 'maison', en: 'house' }] },
    { type: 'mcq', title: 'Reading: on the phone', skill: 'Reading', ins: 'Read and answer.', keep: true, textTitle: 'Allô ?', text: [['Madame Petit', 'Comment t’appelles-tu ?', 'What’s your name?'], ['Max', 'Je m’appelle Max Wyatt.', 'My name is Max Wyatt.'], ['Madame Petit', 'Ça s’écrit comment ?', 'How is it spelled?'], ['Max', 'W, Y, A, T, T.', 'W, Y, A, T, T.'], ['Madame Petit', 'Oh là là ! Merci, Max.', 'Oh dear! Thank you, Max.']], items: [{ q: 'What does Madame Petit ask first?', opts: ['his name', 'his age', 'his town'] }, { q: 'What is the second letter of his surname?', opts: ['Y', 'W', 'A'] }, { q: 'How many Ts are there?', opts: ['two', 'one', 'three'] }] }
  ],
  memory: [
    { type: 'type', title: 'Write the word spelled out', ins: 'Read the letters and write the word with its accent.', items: [{ q: 'C, H, A, T', fr: 'chat' }, { q: 'L, A, P, I, N', fr: 'lapin' }, { q: 'R, O, U, G, E', fr: 'rouge' }, { q: 'B, O, N, J, O, U, R', fr: 'bonjour' }] },
    { type: 'speak', title: 'Spell it aloud', items: [{ ask: 'Ça s’écrit comment, ton nom ?', fr: 'Ça s’écrit T, O, M.', tip: 'Ça s’écrit…' }, { q: 'Spell dog in French.', fr: 'C, H, I, E, N', pic: 'chien', tip: 'C, H…' }, { q: 'Say the whole alphabet.', fr: 'a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z', tip: 'a, b, c…' }] }
  ],
  extra: ['anagram', 'race'],
  short: 'Skip Maze chase and Hangman.',
  notes: { aim: ['Say the alphabet.', 'Spell your name and surname aloud.'], watch: ['e and i.', 'g and j.', 'The spellings of sounds are a guide; the recordings are right.'], talk: [['Pendu.', 'Play hangman on paper with French letter names only.']], src: 'Year 3 Michaelmas scheme week 10 (the alphabet, spelling names, hangman), alphabet word mat.' }
});

addLesson({
  group: 'y3m', n: 7, verbs: ['avoir'], title: 'Quel âge as-tu ?', sub: 'Numbers to 30 and your age',
  words: [['sept', 'seven', '7'], ['huit', 'eight', '8'], ['onze', 'eleven', '11'], ['treize', 'thirteen', '13'], ['quinze', 'fifteen', '15'], ['dix-neuf', 'nineteen', '19'], ['vingt', 'twenty', '20'], ['vingt et un', 'twenty-one', '21'], ['vingt-cinq', 'twenty-five', '25'], ['trente', 'thirty', '30'], ['quel âge as-tu ?', 'how old are you?'], ['j’ai sept ans', 'I am seven', 'gateau']],
  learn: [
    { h: 'I have seven years', rows: [['J’ai sept ans.', 'I am seven.'], ['J’ai huit ans.', 'I am eight.']], tip: 'French uses have for age, and always says ans.' },
    { h: 'Twenty to thirty', rows: [['vingt et un', '21'], ['vingt-deux, vingt-trois', '22, 23'], ['vingt-neuf, trente', '29, 30']] }
  ],
  help: { gram: [{ h: 'Numbers', rows: [['1 to 6', 'un, deux, trois, quatre, cinq, six'], ['7 to 12', 'sept, huit, neuf, dix, onze, douze'], ['13 to 16', 'treize, quatorze, quinze, seize'], ['17 to 20', 'dix-sept, dix-huit, dix-neuf, vingt'], ['21, 22, 30', 'vingt et un, vingt-deux, trente']] }] },
  quiz: [['J’___ huit ans.', 'ai', 'suis', 'es', 'a'], ['J’ai sept ___.', 'ans', 'an', 'âge', 'jours'], ['15', 'quinze', 'cinq', 'quatorze', 'treize'], ['21', 'vingt et un', 'vingt-un', 'onze', 'douze'], ['30', 'trente', 'treize', 'trois', 'vingt-dix'], ['neuf plus deux font ___', 'onze', 'douze', 'dix', 'sept'], ['How old are you?', 'Quel âge as-tu ?', 'Comment t’appelles-tu ?', 'Ça va ?', 'Où es-tu ?']],
  match: [{ type: 'match', title: 'Number match', ins: 'Match the number to the French.', items: [['douze', '12'], ['seize', '16'], ['dix-huit', '18'], ['vingt-quatre', '24'], ['vingt-six', '26'], ['quatorze', '14'], ['trente', '30']] }, 'pairs'],
  arcade: ['bingo', 'vite', 'mole', 'race'],
  gym: [
    { type: 'mcq', title: 'Which number?', skill: 'Listening', ins: 'Listen and tap the number.', items: [{ say: 'treize', opts: ['13', '3', '16'] }, { say: 'vingt-huit', opts: ['28', '18', '8'] }, { say: 'douze', opts: ['12', '2', '10'] }, { say: 'vingt et un', opts: ['21', '11', '20'] }, { say: 'dix-sept', opts: ['17', '7', '16'] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Choose the right word.', items: [{ fr: 'J’{ai} huit ans.', opts: ['suis', 'es'], en: 'I am eight.' }, { fr: 'Quel {âge} as-tu ?', opts: ['ans', 'nom'], en: 'How old are you?' }, { fr: 'vingt, vingt et un, {vingt-deux}', opts: ['douze', 'vingt-six'], en: '20, 21, 22' }] },
    { type: 'mcq', title: 'Reading: party guests', skill: 'Reading', ins: 'Read and answer.', keep: true, textTitle: 'La fête', text: [['Je m’appelle Rose et j’ai sept ans. C’est mon anniversaire ! Mon cousin Paul a treize ans et ma cousine Lou a dix ans.', 'My name is Rose and I’m seven. It’s my birthday! My cousin Paul is thirteen and my cousin Lou is ten.'], ['Mon chien a quatre ans. Il y a vingt-cinq ballons et un gros gâteau au chocolat !', 'My dog is four. There are twenty-five balloons and a big chocolate cake!']], items: [{ q: 'How old is Rose?', opts: ['7', '6', '17'] }, { q: 'Who is thirteen?', opts: ['Paul', 'Lou', 'Rose'] }, { q: 'How old is the dog?', opts: ['4', '14', '10'] }, { q: 'How many balloons are there?', opts: ['25', '15', '5'] }] },
    { type: 'echo', items: [{ heard: 'J’ai neuf ans.', shown: 'J’ai sept ans.', en: 'I am nine.' }, { heard: 'Il a seize ans.', shown: 'Il a six ans.', en: 'He is sixteen.' }, { heard: 'vingt petits ballons rouges', shown: 'trente petits ballons rouges', en: 'twenty small red balloons' }] }
  ],
  memory: [
    { type: 'type', title: 'Numbers', ins: 'Write each number in French.', items: [{ q: '8', fr: 'huit' }, { q: '12', fr: 'douze' }, { q: '15', fr: 'quinze' }, { q: '20', fr: 'vingt' }, { q: 'I am eight.', fr: 'J’ai huit ans.' }] },
    { type: 'speak', title: 'Out loud', items: [{ ask: 'Quel âge as-tu ?', fr: 'J’ai sept ans.', tip: 'J’ai … ans.' }, { q: 'Count from 20 to 30.', fr: 'Vingt, vingt et un, vingt-deux, vingt-trois, vingt-quatre, vingt-cinq, vingt-six, vingt-sept, vingt-huit, vingt-neuf, trente.', tip: 'vingt, vingt et un…' }] }
  ],
  extra: ['hangman', 'anagram'],
  short: 'Skip Race to the line and the faulty echo.',
  notes: { aim: ['Count to 30.', 'Ask and give ages.'], watch: ['je suis sept ans.', 'treize and trente.', 'Missing ans.'], talk: [['Loto.', 'Play bingo with numbers to 30.']], src: 'Year 3 Michaelmas scheme weeks 11 and 12 (numbers to 30, how old are you), French numbers to 30 sheet.' }
});

addLesson({
  group: 'y3m', n: 8, title: 'Le corps', sub: 'Parts of the body',
  words: [['la tête', 'the head', 'tete'], ['les yeux', 'the eyes', 'yeuxbleus'], ['le nez', 'the nose', 'nez'], ['la bouche', 'the mouth', 'bouche'], ['les oreilles', 'the ears', 'oreille'], ['les dents', 'the teeth'], ['le bras', 'the arm', 'bras'], ['la main', 'the hand', 'main'], ['la jambe', 'the leg', 'jambe'], ['le pied', 'the foot', 'pied'], ['le ventre', 'the tummy', 'ventre'], ['touche', 'touch']],
  learn: [
    { h: 'Jacques a dit', rows: [['Jacques a dit : touche la tête !', 'Simon says touch your head!'], ['Jacques a dit : touche les pieds !', 'Simon says touch your feet!']] },
    { h: 'One or two?', rows: [['un œil, les yeux', 'one eye, the eyes'], ['le pied, les pieds', 'the foot, the feet']], tip: 'Œil has a surprise plural.' },
    { h: 'Describe a monster', rows: [['Il a trois yeux.', 'He has three eyes.'], ['Il a une grande bouche.', 'He has a big mouth.']] }
  ],
  help: { gram: [{ h: 'The body', rows: [['la tête, la bouche', 'head, mouth'], ['le nez, les yeux', 'nose, eyes'], ['les oreilles, les dents', 'ears, teeth'], ['le bras, la main', 'arm, hand'], ['la jambe, le pied', 'leg, foot'], ['le ventre', 'tummy']] }] },
  quiz: [['the head', 'la tête', 'le nez', 'la main', 'la bouche'], ['the eyes', 'les yeux', 'les oreilles', 'les dents', 'les pieds'], ['___ nez', 'le', 'la', 'les', 'une'], ['___ jambe', 'la', 'le', 'les', 'un'], ['deux ___', 'pieds', 'pied', 'pieux', 'piedes'], ['You hear with your…', 'oreilles', 'yeux', 'dents', 'mains'], ['He has three arms.', 'Il a trois bras.', 'Il a trois jambes.', 'Il est trois bras.', 'Il a treize bras.']],
  match: ['match', 'pairs'],
  arcade: [{ type: 'sort', title: 'Le, la or les?', ins: 'Tap the right box.', rule: 'An s or x on the end is a clue for les.', boxes: ['le', 'la', 'les'], items: [['nez', 0], ['tête', 1], ['yeux', 2], ['bouche', 1], ['pied', 0], ['dents', 2], ['main', 1], ['ventre', 0], ['oreilles', 2]] }, 'vite', 'mole', 'plane'],
  gym: [
    { type: 'mcq', title: 'Jacques a dit', skill: 'Listening', ins: 'Listen, then tap what you should touch.', items: [{ say: 'Touche le nez !', opts: ['nose', 'mouth', 'ears'] }, { say: 'Touche la jambe !', opts: ['leg', 'arm', 'hand'] }, { say: 'Touche les oreilles !', opts: ['ears', 'eyes', 'teeth'] }, { say: 'Touche le ventre !', opts: ['tummy', 'head', 'foot'] }, { say: 'Touche la bouche !', opts: ['mouth', 'nose', 'hand'] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Choose the right word.', items: [{ fr: 'J’ai deux {mains}.', opts: ['nez', 'tête'], en: 'I have two hands.' }, { fr: 'Touche {la} tête !', opts: ['le', 'les'], en: 'Touch your head!' }, { fr: 'Le chat a quatre {pattes}.', opts: ['bras', 'mains'], en: 'The cat has four paws.' }, { fr: 'Il a les {yeux} verts.', opts: ['dents', 'nez'], en: 'He has green eyes.' }] },
    { type: 'mcq', title: 'Reading: Blob the monster', skill: 'Reading', ins: 'Read and answer.', keep: true, textTitle: 'Blob', text: [['Voici Blob. Il a une petite tête et un gros ventre. Il a quatre yeux jaunes et un nez bleu.', 'Here is Blob. He has a small head and a big tummy. He has four yellow eyes and a blue nose.'], ['Il a six bras, mais une jambe ! Il a vingt dents et il adore les bonbons.', 'He has six arms, but one leg! He has twenty teeth and he loves sweets.']], items: [{ q: 'What is small?', opts: ['his head', 'his tummy', 'his nose'] }, { q: 'How many eyes has he got?', opts: ['four', 'six', 'two'] }, { q: 'What colour is his nose?', opts: ['blue', 'yellow', 'green'] }, { q: 'How many legs has he got?', opts: ['one', 'six', 'two'] }] },
    { type: 'sylla', items: [{ parts: ['la ', 'bou', 'che'], fr: 'la bouche', en: 'the mouth' }, { parts: ['les ', 'o', 'reilles'], fr: 'les oreilles', en: 'the ears' }, { parts: ['le ', 'ven', 'tre'], fr: 'le ventre', en: 'the tummy' }] }
  ],
  memory: [
    { type: 'type', items: [{ q: 'the nose', fr: 'le nez' }, { q: 'the hand', fr: 'la main' }, { q: 'the eyes', fr: 'les yeux' }, { q: 'the head', fr: 'la tête' }, { q: 'two arms', fr: 'deux bras' }] },
    { type: 'speak', title: 'You are Jacques', items: [{ q: 'Tell everyone to touch their nose.', fr: 'Jacques a dit : touchez le nez !', tip: 'Jacques a dit…' }, { q: 'Describe a monster with two heads.', fr: 'Il a deux têtes et cinq yeux.', tip: 'Il a…' }] }
  ],
  extra: [{ type: 'write', task: 'Describe a monster. Say how many of each thing it has.', checks: [['il a', '\\bil a\\b', 2], ['three parts of the body', '(tête|yeux|œil|nez|bouche|oreille|dent|bras|main|jambe|pied|ventre)', 3], ['two numbers', '\\b(un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|vingt)\\b', 2], ['a colour', '\\b(rouge|orange|jaune|vert|bleu|violet|rose|marron|noir|blanc|gris)']], start: 'Start with: Voici mon monstre.', model: 'Voici mon monstre. Il a deux têtes et cinq yeux verts. Il a une grande bouche et trente dents. Il a trois jambes, mais il n’a pas de bras !' }, 'hangman'],
  short: 'Skip Balloon flight and the sylla-bees.',
  notes: { aim: ['Name eleven parts of the body.', 'Follow instructions in a game.'], watch: ['les œils for eyes.', 'bras has an s in the singular too.'], talk: [['Jacques a dit…', 'Play it, then swap.']], src: 'Year 3 Michaelmas scheme week 13 (parts of the body, Jacques a dit), body word mat.' }
});

addLesson({
  group: 'y3m', n: 9, title: 'Noël', sub: 'Christmas in France',
  words: [['joyeux Noël !', 'Merry Christmas!'], ['le père Noël', 'Father Christmas', 'perenoel'], ['un cadeau', 'a present', 'cadeau'], ['un sapin', 'a Christmas tree', 'sapin'], ['une étoile', 'a star', 'etoile'], ['une boule rouge', 'a red bauble', 'bouledenoel'], ['un gâteau', 'a cake', 'gateau'], ['la neige', 'the snow', 'neige'], ['une cloche', 'a bell', 'cloche'], ['une bougie', 'a candle', 'bougie'], ['les chaussures', 'the shoes', 'chaussures'], ['la famille', 'the family', 'famille']],
  learn: [
    { h: 'What happens in France', rows: [['le vingt-quatre décembre', 'a big family dinner'], ['la bûche de Noël', 'a cake like a log'], ['les chaussures', 'shoes go by the tree, ready for presents']] },
    { h: 'Say it', rows: [['Joyeux Noël !', 'Merry Christmas!'], ['Bonne année !', 'Happy New Year!']] },
    { h: 'Under the tree', rows: [['Il y a un cadeau.', 'There is a present.'], ['Il y a trois cadeaux.', 'There are three presents.']], tip: 'Cadeau takes an x in the plural.' }
  ],
  help: { gram: [{ h: 'Christmas words', rows: [['le sapin', 'tree'], ['le cadeau, les cadeaux', 'present, presents'], ['l’étoile', 'star'], ['la bougie', 'candle'], ['la bûche', 'log cake']] }] },
  quiz: [['Merry Christmas!', 'Joyeux Noël !', 'Bonne nuit !', 'Bon appétit !', 'Joyeux cadeau !'], ['___ étoile', 'une', 'un', 'des', 'le'], ['trois ___', 'cadeaux', 'cadeau', 'cadeaus', 'cadeauxs'], ['Noël, c’est en ___.', 'décembre', 'janvier', 'juillet', 'mars'], ['French children leave out their…', 'chaussures', 'chaussettes', 'chapeaux', 'cahiers'], ['the snow', 'la neige', 'la cloche', 'le sapin', 'la famille'], ['a green tree', 'un sapin vert', 'un vert sapin', 'une sapin vert', 'un sapin rouge']],
  match: ['match', 'pairs'],
  arcade: ['reveal', 'mole', 'vite', 'maze'],
  gym: [
    { type: 'mcq', title: 'Reading: Christmas Eve', skill: 'Reading', ins: 'Read and answer.', keep: true, textTitle: 'Le réveillon', text: [['C’est le vingt-quatre décembre. Il y a un grand sapin vert dans la maison. L’étoile est jaune.', 'It’s the 24th of December. There’s a big green tree in the house. The star is yellow.'], ['La famille mange du poulet et une bûche au chocolat. Mes chaussures sont sous le sapin. À minuit… les cadeaux !', 'The family eats chicken and a chocolate log. My shoes are under the tree. At midnight… the presents!']], items: [{ q: 'What is the date?', opts: ['24 December', '25 December', '14 December'] }, { q: 'What colour is the star?', opts: ['yellow', 'green', 'red'] }, { q: 'What flavour is the log?', opts: ['chocolate', 'vanilla', 'strawberry'] }, { q: 'When do the presents come?', opts: ['midnight', 'midday', 'morning'] }] },
    { type: 'gap', title: 'Fill the gap', ins: 'Choose the right word.', items: [{ fr: 'Il y a {un} sapin.', opts: ['une', 'les'], en: 'There is a tree.' }, { fr: '{Joyeux} Noël !', opts: ['Bonjour', 'Merci'], en: 'Merry Christmas!' }, { fr: 'J’ai deux {cadeaux}.', opts: ['cadeau', 'cadeaus'], pic: 'cadeau*2', en: 'I have two presents.' }, { fr: 'Le père Noël est {rouge} et blanc.', opts: ['verte', 'sapin'], en: 'Father Christmas is red and white.' }] },
    { type: 'vowels', items: [{ fr: 'sapin', en: 'tree' }, { fr: 'cadeau', en: 'present' }, { fr: 'neige', en: 'snow' }, { fr: 'bougie', en: 'candle' }] },
    { type: 'puzzle', items: [{ fr: 'Il y a une étoile jaune.', en: 'There is a yellow star.' }, { fr: 'Le cadeau est sous le sapin.', en: 'The present is under the tree.' }, { fr: 'Joyeux Noël et bonne année !', en: 'Merry Christmas and a happy New Year!' }] }
  ],
  memory: [
    { type: 'type', items: [{ q: 'Merry Christmas!', fr: 'Joyeux Noël !' }, { q: 'a present', fr: 'un cadeau', pic: 'cadeau' }, { q: 'a tree', fr: 'un sapin' }, { q: 'the snow', fr: 'la neige', pic: 'neige' }, { q: 'a star', fr: 'une étoile' }] },
    { type: 'speak', title: 'Christmas at yours', items: [{ ask: 'Qu’est-ce qu’il y a sous le sapin ?', fr: 'Il y a trois cadeaux.', tip: 'Il y a…' }, { q: 'Wish everyone a merry Christmas and a happy New Year.', fr: 'Joyeux Noël et bonne année !', tip: 'Joyeux…' }] }
  ],
  extra: [{ type: 'write', task: 'Write a Christmas card in French.', checks: [['a greeting', '(cher|chère|bonjour)'], ['Joyeux Noël', 'joyeux noël'], ['il y a', '\\bil y a\\b'], ['a Christmas word', '(sapin|cadeau|étoile|neige|bougie|bûche|boule|cloche)'], ['your name', '(je m[’\']appelle|bisous|au revoir|à bientôt)']], start: 'Start with: Chère maman, / Cher papa,…', model: 'Chère maman, cher papa, joyeux Noël ! Il y a un sapin et une étoile à l’école. Il y a de la neige aussi. Bisous, Tom' }, 'hangman'],
  short: 'Skip Maze chase and the vowels.',
  notes: { aim: ['Name Christmas things.', 'Know three French customs.'], watch: ['cadeaus.', 'Joyeux needs its x.'], talk: [['Noël en France ou en Angleterre ?', 'What is the same, and what is different?']], src: 'Year 3 Michaelmas scheme week 15 (Christmas in France), Christmas vocabulary sheets.' }
});
