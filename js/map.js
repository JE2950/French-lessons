/* French Lessons: the road to Paris. A painted map under mist; finished activities clear the way. */
(() => {
  'use strict';
  const F = window.FL, { $, $$, esc, fx } = F;
  const M = window.MAPS = {
    y3l: { src: 'img/map/y3l.webp', path: [[1, 96], [5, 91], [12, 87.5], [22, 86], [31, 84], [39, 80], [55, 78], [69, 79], [86, 78.5], [96, 73], [98, 62.5], [94, 55.7], [83, 51], [68, 48.5], [55, 48], [44, 46.5], [34, 49], [22, 50], [12, 48], [4.5, 42], [1.5, 34], [3.5, 28], [10, 25.5], [21, 26.5], [35, 29], [52, 29], [73, 29.5], [86, 28], [91, 24.5], [93, 21.5]], at: [0, 4, 6, 9, 13, 17, 23, 29], stops: [[16, 66], [50, 57], [81, 56], [72, 34], [21, 30], [17, 11], [58, 11]] },
    y4l: { src: 'img/map/y4l.webp', path: [[1, 98], [4.5, 91], [13, 89], [26, 88], [35, 84], [40, 82], [55, 79], [69, 78.5], [86, 79.5], [94, 76], [98, 68], [96, 59.5], [90, 54], [79, 50], [68, 48.5], [55, 48.5], [43, 50.5], [35, 48], [27, 48], [21, 48.5], [16, 50], [6.5, 44.5], [2, 36.5], [1.5, 30], [4.5, 27], [9.5, 25], [19, 27], [28, 28.5], [43, 28.5], [55, 27], [64, 28], [75, 29], [87, 27.5], [91, 24.5], [92, 21]], at: [0, 4, 6, 8, 13, 18, 26, 29, 34], stops: [[15, 60], [46, 61], [80, 62], [79, 33], [27, 33], [19, 14], [48, 11], [79, 13]] },
    y5l: { src: 'img/map/y5l.webp', path: [[1, 97], [5, 91], [12, 87.5], [20, 84], [30, 80], [45, 79.5], [60, 79], [75, 77], [88, 72], [96, 64], [97, 57], [92, 51.5], [82, 49], [70, 48.5], [60, 50.5], [48, 50], [38, 46.5], [28, 47], [16, 48], [7, 42], [2, 33], [5, 26], [14, 23.5], [28, 26], [42, 28], [57, 28.5], [72, 30], [85, 28], [92, 23.5], [93, 21]], at: [0, 2, 6, 9, 12, 17, 22, 25, 29], stops: [[11, 76], [42, 66], [73, 67], [76, 39], [30, 39], [21, 16], [55, 20], [84, 16]] },
    y7: { src: 'img/map/y7.webp', path: [[1, 95], [6, 92.5], [15, 90.5], [26, 88], [36, 84.5], [46, 82], [56, 80], [68, 78], [80, 76], [89, 73.5], [95, 69], [97.5, 61], [96, 54], [90, 49.5], [83, 48.5], [74, 50.5], [65, 53], [57, 53], [46, 50], [36, 47], [24, 45], [12, 42.5], [6, 38], [3.5, 32.5], [5, 27], [10, 23.5], [17, 22.7], [27, 24], [38, 27], [50, 28.5], [60, 28], [72, 25.5], [83, 24], [90, 21.5]], at: [0, 3, 6, 12, 17, 23, 29, 33], stops: [[16, 79], [50, 68], [83, 62], [57, 45], [20, 32], [52, 19], [90, 13]] },
    y6: { src: 'img/map/y6.webp', path: [[4, 99], [4.5, 93], [1.5, 87], [1, 81], [3, 75.5], [8, 71], [14, 69], [20, 68.5], [30, 70], [38, 70], [45, 67.5], [48, 63], [47.5, 58.5], [46.5, 56.5], [50, 55.5], [57, 54.5], [62, 51], [63.5, 47.5], [66, 45], [62, 43], [58, 40.5], [55, 37.5], [55.5, 35], [59, 32.5], [61.5, 30.5], [61.5, 28.5], [60.5, 26.7], [66, 26.3], [74, 26.8], [80, 25.5], [84.5, 22], [84.5, 19], [82, 16], [80, 14.5], [85, 13.2], [90, 12.5]], at: [0, 7, 14, 18, 22, 26, 31, 35], stops: [[14, 78], [34, 62], [49, 46], [70, 38], [47, 26], [72, 21], [90, 11]] },
    y2: { src: 'img/map/y2.webp', path: [[1, 97], [4, 93.5], [10, 93], [20, 93.5], [28, 91.5], [33, 87], [34, 83], [40, 83], [50, 83.5], [60, 82], [66, 78], [68.5, 73], [67.5, 68.5], [74, 66.5], [82, 63], [88, 58], [89, 53], [87, 48], [81, 43.5], [72, 42.3], [64, 44.5], [57, 49], [50, 54], [40, 57.5], [28, 56], [22.5, 52], [28, 56], [40, 57.5], [50, 54], [57, 49], [64, 44.5], [66, 42], [58, 40], [54.3, 37], [56, 33.5], [50, 28.5], [46, 24.5], [52, 26.8], [62, 27], [70, 25], [74, 22], [80, 21], [86, 19.5], [86, 18]], at: [0, 6, 12, 18, 25, 34, 39, 43], stops: [[15, 80], [48, 72], [72, 54], [36, 45], [76, 36], [59, 18], [86, 12]] }
  };
  // Painted map still to come for these two, so they borrow a starter road.
  const pick = (m, k) => ({ src: m.src, path: m.path, at: [0, ...k.map(i => m.at[i + 1])], stops: k.map(i => m.stops[i]) });
  if (!M.y6l) M.y6l = pick(M.y6, [0, 1, 2, 4, 5, 6]);
  if (!M.y2l) M.y2l = pick(M.y2, [0, 1, 2, 4, 6]);
  if (!M.y7l) M.y7l = { src: M.y7.src, path: M.y7.path, at: [0, 3, 6, 12, 17, 23, 28, 30, 33], stops: [[16, 79], [50, 68], [83, 62], [57, 45], [20, 32], [46, 23], [60, 22], [90, 13]] };
  if (!M.y8l) M.y8l = { src: M.y5l.src, path: M.y5l.path, at: [0, 2, 5, 6, 9, 12, 17, 22, 25, 29], stops: [[11, 76], [37, 66], [57, 74], [79, 67], [76, 39], [30, 49], [21, 16], [55, 20], [90, 13]] };
  if (!M.y2s) M.y2s = pick(M.y2, [0, 5, 6]);
  if (!M.y3s) M.y3s = pick(M.y3l, [0, 2, 3, 4, 5, 6]);
  if (!M.y4s) M.y4s = pick(M.y4l, [0, 1, 2, 3, 4, 5, 7]);
  if (!M.y5s) M.y5s = pick(M.y5l, [0, 1, 2, 3, 4, 5, 7]);
  if (!M.y6s) M.y6s = pick(M.y6, [0, 1, 3, 4, 6]);
  if (!M.y7s) M.y7s = pick(M.y7, [0, 1, 2, 5, 6]);
  if (!M.y5m) M.y5m = { src: M.y5l.src, path: M.y5l.path, at: [0, 2, 5, 6, 7, 8, 12, 17, 19, 22, 25, 29], stops: [[11, 76], [37, 65], [57, 75], [76, 66], [91, 68], [76, 39], [31, 50], [14, 37], [21, 16], [55, 20], [90, 13]] };
  if (!M.y4m) M.y4m = { src: M.y4l.src, path: M.y4l.path, at: [0, 2, 4, 6, 8, 13, 16, 18, 26, 29, 34], stops: [[15, 60], [20, 76], [46, 61], [80, 62], [79, 33], [46, 44], [28, 51], [19, 14], [48, 11], [79, 13]] };
  if (!M.y2m) M.y2m = pick(M.y2, [1, 4, 6]);
  if (!M.y3m) M.y3m = { src: M.y3l.src, path: M.y3l.path, at: [0, 2, 4, 6, 9, 13, 15, 17, 23, 29], stops: [[16, 66], [26, 79], [50, 57], [81, 56], [72, 34], [44, 49], [21, 30], [17, 11], [58, 11]] };
  if (!M.y6m) M.y6m = { src: M.y6.src, path: M.y6.path, at: [0, 7, 14, 18, 20, 22, 24, 27, 31, 35], stops: [[14, 78], [34, 62], [49, 46], [53, 38], [74, 39], [47, 26], [66, 31], [72, 21], [90, 11]] };
  if (!M.y7m) M.y7m = { src: M.y7.src, path: M.y7.path, at: M.y7.at, stops: M.y7.stops };
  if (!M.y8m) M.y8m = { src: M.y5l.src, path: M.y5l.path, at: [0, 2, 3, 5, 6, 7, 12, 17, 19, 22, 25, 27, 29], stops: [[11, 76], [26, 89], [37, 65], [57, 75], [79, 67], [76, 39], [31, 50], [14, 37], [21, 16], [55, 20], [74, 31], [90, 13]] };
  if (!M.y4x) M.y4x = pick(M.y4l, [0, 2, 3, 5, 7]);
  if (!M.y5x) M.y5x = pick(M.y5l, [0, 2, 4, 7]);
  if (!M.y8s) M.y8s = pick(M.y6, [0, 2, 4, 6]);
  const STORY = window.STORY = {
    y7l: { title: 'La maison vide', text: 'A letter has arrived. Somebody has left you a house near Paris, but there is no name, no key and no address. The mist has settled on the winter road and Gaston says he knows nothing about it. Every activity you finish clears more of the road.', stops: [
      ['La gare', 'The night train waits until you have made a promise for the new year. Make several.'],
      ['L’hôtel de ville', 'The clerk has a list of empty houses. Describe the one in the letter.'],
      ['L’auberge', 'Every window is lit and nobody is home. Go from room to room.'],
      ['Le moulin', 'The miller built the furniture. He can draw the bedroom if you say where everything goes.'],
      ['Le château en ruine', 'The ghost will talk once somebody has done the housework.'],
      ['La péniche', 'The bargeman hands you an envelope of money. What have you received, and what will you do with it?'],
      ['L’écluse', 'The lock keeper opens the gates for anyone who can ask a proper question.'],
      ['La tour Eiffel', 'The last clue is the owner’s job. Ask everyone on the way up what they do.']] },
    y8l: { title: 'Le dernier message', text: 'A spy has vanished on the road to Paris and left nine messages behind her. Each one is hidden in an ordinary conversation: a waiter, a shopkeeper, a man at the station. The mist is thick and Gaston has eaten the map. Get every conversation right and the road clears.', stops: [
      ['L’embarcadère', 'The ferry has a restaurant. Order dinner and check under the plate.'],
      ['La place du marché', 'She bought one thing in every shop here. Find out what.'],
      ['L’arrêt de bus', 'The driver gives directions once. Follow them exactly.'],
      ['Le pensionnat', 'The old school lets rooms to travellers. She stayed for three nights.'],
      ['L’observatoire', 'The astronomer writes down every train he sees. Read his notes on the 24-hour clock.'],
      ['Le pont de bois', 'Somebody has invited you to meet on the bridge. Accept, or find a good excuse.'],
      ['La gare', 'The stationmaster saw her last winter. Ask him what it was like.'],
      ['Les halles', 'Two witnesses, two stories. Compare them and work out who never tells the truth.'],
      ['La tour Eiffel', 'The last message is a page of plain French. Read it to the end before you answer it.']] },
    y8s: { title: 'Mission Paris', text: 'Four meetings stand between you and the tower. The first is a conversation with a stranger. The last is a letter. The summer mist is thin, but it only lifts for accurate French.', stops: [
      ['Le port', 'The harbour master plays every part: waiter, doctor, policeman. Be ready for him.'],
      ['Le château', 'The countess asks about your life and expects more than one sentence.'],
      ['Le téléphérique', 'The signal is poor in the mountains. Listen for the numbers.'],
      ['La tour Eiffel', 'One paper, one pen. Finish what you started.']] },
    y2s: { title: 'La grande fête', text: 'There is a big party at the Eiffel Tower this summer, and you are invited! Play the games to blow the mist off the road.', stops: [
      ['La maison', 'What day is the party? Learn the days and find out.'],
      ['La fête', 'Somebody has a birthday. When is yours?'],
      ['La tour Eiffel', 'Blue, white and red! The party has started.']] },
    y3s: { title: 'La glace géante', text: 'The biggest ice cream in France is waiting under the Eiffel Tower, and it is starting to melt. Gaston is on his way. The mist is still on the road, so play the games to clear it, and get there first!', stops: [
      ['Le phare', 'The lighthouse keeper wants to know where you live before he lets you past.'],
      ['Le cirque', 'The circus travels to the sea, the mountains and the farm. Follow it.'],
      ['Les animaux', 'Count them all, from thirty-one to sixty.'],
      ['La maison', 'Dinner is ready. Say what you like and what you don’t.'],
      ['Le moulin', 'There is an ice cream stall by the windmill. Practise your order.'],
      ['Le jardin', 'One giant quiz, then one giant ice cream.']] },
    y6s: { title: 'Lumière, moteur, action !', text: 'A famous director is making a film about the road to Paris, and she needs a star. The set is covered in real mist, which was not in the budget. Each activity you finish clears more of it. The premiere is under the Eiffel Tower.', stops: [
      ['Le port', 'Scene one: a star gets out of bed. Show the director how it is done.'],
      ['Le village', 'Scene two is set in a school. Get the times and the costumes right.'],
      ['Le champ de lavande', 'Lunch break. Everyone is arguing about what makes a good film.'],
      ['Le téléphérique', 'The co-star is not sure she wants to come. Persuade her.'],
      ['La tour Eiffel', 'The last scene is yours: present your own destination to the camera.']] },
    y7s: { title: 'Le concours', text: 'One competition, five rounds, and a place at the top of the Eiffel Tower for the winner. Gaston has entered too. The evening mist is over the road, and it clears a little with every activity you finish.', stops: [
      ['La gare', 'Round one is in the station restaurant. You are ordering for two.'],
      ['L’hôtel de ville', 'Round two: show the judges what you do in your spare time, in three tenses.'],
      ['L’auberge', 'Gaston has eaten too much and needs a doctor. Help him explain.'],
      ['L’écluse', 'Round four: convince the judges with a plan and a dream.'],
      ['La tour Eiffel', 'The final round is an exam. Gaston has not revised.']] },
    y5m: { title: 'Le trésor du professeur', text: 'Professor Pigeonneau, Gaston’s great-uncle, has left his fortune to anyone who can follow eleven instructions in perfect French. They are nailed to doors, trees and lamp posts all the way to Paris. Autumn mist covers the road. Every activity you finish clears more of it.', stops: [
      ['Le port', 'Instruction one is a date. Be there on the right day.'],
      ['La place', 'Instruction two has to be read aloud, with the right sounds.'],
      ['L’arrêt de bus', 'The driver only takes families. Who have you got?'],
      ['Le collège', 'The head teacher wants to know who you are.'],
      ['L’aire de jeux', 'Somebody has buried a pencil case under the swings. What is in it?'],
      ['L’observatoire', 'The professor taught here. Describe his classroom.'],
      ['Le pont', 'You can see his old house from the bridge. How many rooms does it have?'],
      ['La forêt', 'His cat is still hiding in the furniture. Where?'],
      ['La gare', 'The clock has the answer, if you can read it.'],
      ['Le marché', 'The professor did the same things at the same time every day. Retrace them.'],
      ['La tour Eiffel', 'Snow is falling and the last instruction is a letter.']] },
    y4m: { title: 'Le facteur perdu', text: 'The postman has dropped his bag and ten letters have blown away along the road to Paris. Autumn mist has hidden them all. Every activity you finish clears more of the road. Find the letters and deliver them.', stops: [
      ['L’école', 'Letter one says only bonjour. Say it back.'],
      ['Le portail', 'There is a name on letter two, but whose?'],
      ['Le jardin', 'Letter three is a birthday card. How old is he?'],
      ['Le tailleur', 'Letter four is a shopping list for school.'],
      ['La station météo', 'The envelope is empty. Or is it?'],
      ['Le verger', 'A letter for the whole class, stuck in a tree. Where should it go?'],
      ['Le pont', 'The date on this one is smudged. Work it out.'],
      ['Le chalet', 'An invitation to a party. When is it?'],
      ['L’horloge', 'Letter nine is for somebody’s dog.'],
      ['Le stade', 'The last letter is for you. Write back.']] },
    y2m: { title: 'La grande photo', text: 'Grandma wants a photo of the whole family at the Eiffel Tower, but everybody is lost in the mist. Play the games and help them find the road!', stops: [
      ['Le jardin', 'The letters have blown off the garden gate. Put them back.'],
      ['Le village', 'There they are! Say who everybody is.'],
      ['La tour Eiffel', 'Smile! Show your nose, your hands and your feet.']] },
    y3m: { title: 'Le petit monstre', text: 'A small monster has woken up by the sea and wants to go home to Paris. He speaks no French at all. Teach him a little at every stop. The mist is his fault, by the way: he sneezed.', stops: [
      ['Le phare', 'The monster does not know what day it is.'],
      ['La plage', 'He has met a fisherman. Teach him to say hello.'],
      ['La pâtisserie', 'He has eaten eleven cakes. How is he feeling?'],
      ['Le cirque', 'Everything here is brightly coloured, and so is he.'],
      ['Les animaux', 'He calls everything it. Show him un, une, le and la.'],
      ['Le pont', 'The bridge keeper wants his name, spelled out.'],
      ['La maison', 'How old is a monster? Count and see.'],
      ['Le moulin', 'The miller wants a full description.'],
      ['Le jardin', 'It is nearly Christmas, and he can see his house.']] },
    y6m: { title: 'L’agence de voyage', text: 'The Paris tourist office has run out of leaflets, and the only person who can write a new one is you. Travel the road, visit every town on it and take notes. Autumn mist has hidden all the signposts, and each activity you finish uncovers a few more.', stops: [
      ['Le port', 'The training day. Learn to ask for everything you need.'],
      ['Le village', 'Your first town. Write down what there is.'],
      ['Le château', 'The count complains that there is nothing to do. Write that down too.'],
      ['Le carrefour', 'The signposts are bare. Ask for directions, and give some.'],
      ['Le champ de lavande', 'The farmer’s map has everything on it except the names.'],
      ['Le village de montagne', 'What can a visitor do here? Try all of it.'],
      ['Le téléphérique', 'Hugo wants to come along. Is he free?'],
      ['Le pont', 'Time to write the leaflet.'],
      ['La tour Eiffel', 'It is December, and visitors have come from all over the French-speaking world.']] },
    y7m: { title: 'Le fantôme du train de nuit', text: 'Every autumn a ghost boards the night train and asks the passengers the same seven questions. Nobody has ever answered them all. The mist on the line will not lift until somebody does.', stops: [
      ['La gare', 'The ghost takes out a photograph. Describe the family in it.'],
      ['Le collège', 'He would like to know what people do for fun these days.'],
      ['Le restaurant', 'He is still wearing his old uniform. What is yours like?'],
      ['Le moulin', 'He went to school here in 1890. Show him how things have changed.'],
      ['Les ruines', 'His timetable has been in his pocket all this time.'],
      ['L’écluse', 'Now it is his turn to answer. Where did he go that night?'],
      ['La tour Eiffel', 'It is Christmas Eve. Tell him about last year, this year and next.']] },
    y8m: { title: 'Douze témoins', text: 'The Eiffel Tower’s lights went out at midnight, and twelve people saw something. You are the detective. Interview them one by one along the road to Paris. Every witness answers in a different tense, and the mist keeps rolling back in until the story makes sense.', stops: [
      ['L’embarcadère', 'The first witness will talk about nobody but his family.'],
      ['Le kiosque', 'A teacher on his way home. He remembers everything except the time.'],
      ['La place', 'What did she do that night, minute by minute?'],
      ['L’arrêt de bus', 'He has been waiting for this bus since 1987.'],
      ['Le collège', 'She says she was abroad. Check her story.'],
      ['L’observatoire', 'The astronomer saw it happen. He tells it in the present, as if it were now.'],
      ['Le pont', 'This one tells it in the past, and leaves out two verbs.'],
      ['La forêt', 'A voice in the trees. You will have to listen.'],
      ['La gare', 'He hurt himself running away. Running from what?'],
      ['Les halles', 'She was doing the ironing, or so she says.'],
      ['Le canal', 'How did the culprit leave? By road, rail or river?'],
      ['La tour Eiffel', 'The lights come back on. It was a surprise party.']] },
    y4x: { title: 'Le raccourci', text: 'Gaston swears he knows a short cut to Paris. It leaves the main road behind the school and goes straight into the mist. Short cuts take longer, of course, but this one has a café.', stops: [
      ['Le gymnase', 'Everyone inside has a hobby. Swap yours for directions.'],
      ['La photo', 'A family portrait hangs on a tree. Who are all these people?'],
      ['Les maisons', 'One big house, one small one, and a snail’s.'],
      ['Le café', 'The café! Order something before Gaston eats it all.'],
      ['Le poste-frontière', 'The guard wants to know where you come from. Then the tower appears.']] },
    y5x: { title: 'La fête du village', text: 'The road to Paris runs through a village on its feast day, and nobody is allowed past without joining in. Eat, dress up, play and sing. The mist leaves when the music starts.', stops: [
      ['Le banquet', 'The table is a hundred metres long. Ask for some of everything.'],
      ['Le défilé', 'Choose a costume. The colours must match, in both senses.'],
      ['Le tournoi', 'Jouer or faire? Pick the right verb and you are in the team.'],
      ['Le bal', 'Last dance, last lesson. Behind the band, the Eiffel Tower lights up.']] },
    y4s: { title: 'Le trésor de Gaston', text: 'Gaston has hidden his treasure somewhere between here and Paris, and now he has forgotten where. He did leave clues. The mist covers every one of them. Finish an activity and a little more of the road appears.', stops: [
      ['L’école', 'The first clue is in the classroom. Look on, under and behind everything.'],
      ['Le jardin', 'The second clue is next to something. Next to what?'],
      ['Le tailleur', 'The tailor’s children know where the third clue is, but they only talk to people who will play.'],
      ['La station météo', 'The radio is live. Everybody in the studio is singing, dancing or drawing.'],
      ['Le verger', 'The gardener will trade a clue for the whole of one short verb.'],
      ['Le chalet', 'The twins in the chalet want to know who you are before they open the door.'],
      ['Le stade', 'The last clue is a challenge on everything you know. The treasure is under the winner’s cup.']] },
    y5s: { title: 'Le zoo de Gaston', text: 'Gaston has opened a travelling zoo and lost all the animals in the mist. They are scattered along the road to Paris. Every activity you finish clears more of the road and brings one of them home.', stops: [
      ['Le port', 'Two mice, three horses and a green tortoise have just got off the boat. Write down what you see.'],
      ['La place', 'The vet has set up in the square. One of the animals is not well.'],
      ['Le collège', 'The parrot is at the school. It belongs to somebody’s family, but whose?'],
      ['L’observatoire', 'The professor has taken a photo of the thieves. Describe them.'],
      ['La forêt', 'The café in the forest sells pancakes and information.'],
      ['La gare', 'The snake is on tomorrow’s train. What are you going to do?'],
      ['Le parc', 'Everyone is found, and Gaston needs a holiday. Plan it for him.']] },
    y6l: { title: 'Le carnet de voyage', text: 'A travel diary washed up in the harbour with every page blank. The mist has wiped it clean. Each activity you finish clears more of the road and writes another page. Take it all the way to Paris.', stops: [
      ['Le port', 'Page one: the first of January. What are you going to do differently this year?'],
      ['Le marché', 'You need provisions for the journey. Ask for some of everything.'],
      ['Le château', 'The cook is planning a banquet. Who can eat what?'],
      ['L’atelier', 'The dressmaker has lent you a wardrobe. Describe the look.'],
      ['Le pont', 'The weather changes every five minutes on the bridge. Be ready for all of it.'],
      ['L’aéroport', 'One plane, ten countries. Where does everyone go, and with which little word?']] },
    y2l: { title: 'Le petit calendrier', text: 'The mist is back! Somebody has mixed up the whole calendar. Play the games to blow the mist away and put the year back in order.', stops: [
      ['La maison', 'All twelve months have fallen off the wall. Put them back!'],
      ['La plage', 'Dive under the sea. What can you see?'],
      ['Le jardin', 'Shh! The Easter bells have been here.'],
      ['L’horloge', 'The big clock has stopped. What time is it?'],
      ['La tour Eiffel', 'You are nearly there. Tell the time for everyone!']] },
    y3l: { title: 'Les œufs de Pâques', text: 'The Easter bells were flying back to Paris with their chocolate eggs when the mist came down. Now there are eggs all along the road. Every game you play clears some of it. Find them before Gaston does!', stops: [
      ['Le phare', 'The lighthouse keeper has lost his calendar. Put the months back.'],
      ['La pâtisserie', 'Somebody has a birthday today. Find out when everyone else’s is.'],
      ['Le cirque', 'The circus is here for a week. Which day is the show?'],
      ['Les animaux', 'The pet shop door is open and everyone has got out!'],
      ['La maison', 'A big family lives here. Who is who?'],
      ['Le moulin', 'The windmill only turns when you know the weather.'],
      ['Le jardin de Pâques', 'The eggs are here. Use everything you know and the mist will lift.']] },
    y4l: { title: 'La valise perdue', text: 'Gaston the pigeon has packed the wrong suitcase, and the right one is somewhere under the mist between here and Paris. He has nothing to wear and no idea what the weather will do. Every activity you finish clears more of the road.', stops: [
      ['L’école', 'A suitcase full of uniform has turned up at the school. Name everything in it.'],
      ['Le jardin', 'These clothes on the washing line are not Gaston’s. Whose are they?'],
      ['Le tailleur', 'The tailor will make a new jumper if you can tell her what you like and what colour.'],
      ['La station météo', 'The weather station has lost its reporter. You are on in five minutes.'],
      ['Le verger', 'Every tree in the orchard is in a different season.'],
      ['Le chalet', 'Snow! Work out what to put on before you go any further.'],
      ['L’horloge', 'The clock in the square has stopped. Count it back to life.'],
      ['Le stade', 'The suitcase is under the stand. One last pattern and the mist lifts from the tower.']] },
    y5l: { title: 'Le grand voyage', text: 'Evening mist has settled on the road from the coast to Paris. Somewhere on it is Gaston the pigeon, and somebody has stolen the cheese for the Eiffel Tower party. Every activity you finish clears more of the road. Find out who did it, and get to Paris in time.', stops: [
      ['Le port', 'The ferry has docked and there is no one to meet you. Work out how everybody is going to travel.'],
      ['La place', 'The red bus or something faster? Say what you prefer, and give a reason.'],
      ['Le collège', 'The school gate only opens for someone who can name every subject.'],
      ['L’observatoire', 'The professor asks the same question about everything: why?'],
      ['La forêt', 'The keeper of the bridge says no to everything. Learn to say it back.'],
      ['La gare', 'The train leaves on time. Read the timetable and do not miss it.'],
      ['Le marché', 'The cheese has gone! A stallholder saw the thief. Get a good description.'],
      ['Le parc', 'The thief turns out to be somebody’s best friend. Write the full portrait and the last of the mist will lift.']] },
    y6: { title: 'La route de Paris', text: 'A thick mist has rolled over France and hidden the road to Paris. Gaston the pigeon is somewhere inside it, eating everybody’s baguettes. Every activity you finish clears more of the road. Follow it to the Eiffel Tower.', stops: [
      ['Le port', 'You start in the harbour with Hugo and Manon. To get past the harbour master, you have to say who everyone is.'],
      ['Le village', 'The market is open. Hugo is hungry, Manon is thirsty and the whole family is here. Who has what?'],
      ['Le château', 'Somebody at the château has seen Gaston. Describe the suspects to the guard.'],
      ['La ferme de lavande', 'The farmer will lend you a car if you can talk about what everyone does all day.'],
      ['Les Alpes', 'The mist is thickest up here. Work out where everybody is going before the cable car leaves.'],
      ['L’aqueduc', 'Paris is close. Make your plans: what are you going to do when you get there?'],
      ['Paris', 'The last of the mist. Use everything you have learnt to reach the top of the tower.']] },
    y7: { title: 'La nuit sur la route de Paris', text: 'The mist is back, and this time it came at night. The lanterns on the road to Paris have gone out and the Eiffel Tower is dark. Gaston was the last bird seen near the switch. Every activity you finish clears the road and brings the light closer.', stops: [
      ['La gare', 'The last train has gone and nobody will give you a straight answer. Ask better questions.'],
      ['Le collège', 'The school is locked for the night. Three families of verbs open three doors.'],
      ['Le restaurant', 'Warm windows at last. Order dinner before Gaston reaches the bread.'],
      ['Le moulin', 'The miller will let you cross the river, once you have done what you must.'],
      ['Le château', 'You have to spend the night in a ruined castle. Keep to your routine.'],
      ['Le canal', 'Morning on the water. Tell the lock-keeper everything that happened yesterday.'],
      ['La tour Eiffel', 'You are here. Use the past, the present and the future to switch the lights back on.']] },
    y2: { title: 'La route de Paris', text: 'Mist has covered the road to Paris. Every game you play blows some of it away. Can you find the Eiffel Tower?', stops: [
      ['La maison', 'Knock on the red door. Say hello!'], ['Le jardin', 'The flowers have lost their names. What colour are they?'], ['La ferme', 'Who is hiding in the mist? Listen for the animals.'], ['La cabane', 'Everyone here has a pet. What have you got?'], ['Le village', 'Meet all the families in the village.'], ['La fête', 'It is a birthday party. How old is everybody?'], ['La tour Eiffel', 'You are nearly there. Tell everyone all about you.']] }
  };
  const mist = new Image(); mist.src = 'img/map/mist.webp';
  const lerp = (a, b, k) => a + (b - a) * k;
  /* Progress 0 to 7 → a place along the road (an index into the path, with a fraction) */
  const along = (m, p) => { const i = Math.min(m.at.length - 2, Math.floor(p)), k = Math.min(1, p - i); return lerp(m.at[i], m.at[i + 1], k); };
  const point = (m, a) => { const i = Math.max(0, Math.min(m.path.length - 2, Math.floor(a))), k = a - i, P = m.path; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; };
  const isDone = l => window.FLAPP.progress(l);
  const total = g => { let p = 0; for (const l of FLAPP.list(g)) { const f = isDone(l); if (f > 0) p = Math.max(p, l.n - 1 + f); } return p; };
  const fracs = g => FLAPP.list(g).map(isDone);

  function paint(cv, m, p, fr) {
    const c = cv.getContext('2d'), W = cv.width, H = cv.height; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H);
    if (mist.complete && mist.naturalWidth) { c.globalAlpha = .97; c.drawImage(mist, 0, 0, W, H); c.globalAlpha = 1; } else { c.fillStyle = 'rgba(245,248,252,.95)'; c.fillRect(0, 0, W, H); }
    c.globalCompositeOperation = 'destination-out';
    const hole = (x, y, r, s = 1) => { const X = x * W / 100, Y = y * H / 100, R = r * W / 100, g = c.createRadialGradient(X, Y, R * .25, X, Y, R); g.addColorStop(0, `rgba(0,0,0,${s})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(X, Y, R, 0, 7); c.fill(); };
    const end = along(m, p); for (let a = 0; a <= end + .001; a += .25) { const [x, y] = point(m, a); hole(x, y, 8); } hole(...point(m, end), 9);
    m.stops.forEach((s, i) => { const f = fr ? fr[i] || 0 : Math.max(0, Math.min(1, p - i)); if (f > 0) { hole(s[0], s[1], 7 + 11 * f, .5 + .5 * f); if (f >= 1) hole(s[0], s[1], 17); } });
    if (p >= m.at.length - 1.05) { hole(50, 50, 110); hole(50, 50, 110); }
  }
  /* opts: from (animate), stops (show numbered stops), local (lesson number to zoom to) */
  F.mapView = (host, g, o = {}) => {
    const m = M[g], now = total(g), from = o.from == null ? now : o.from, fr = fracs(g);
    host.innerHTML = `<div class="map"><img src="${m.src}" alt="A painted map of the road to Paris, partly hidden by mist"><canvas width="900" height="600"></canvas>${o.stops ? m.stops.map((s, i) => i >= FLAPP.list(g).length ? '' : `<a class="stop ${fr[i] >= 1 ? 'done' : ''} ${Math.floor(now) === i ? 'here' : ''}" href="#/${g}/${i + 1}" style="left:${s[0]}%;top:${s[1]}%"><b>${i + 1}</b><span>${esc(STORY[g].stops[i][0])}</span></a>`).join('') : ''}<img class="rider" src="img/game/scooter.webp" alt=""></div>`;
    const cv = $('canvas', host), rider = $('.rider', host), set = p => { paint(cv, m, p, from === now ? fr : null); const [x, y] = point(m, along(m, p)), [x2] = point(m, Math.min(m.path.length - 1.001, along(m, p) + .3)); rider.style.left = x + '%'; rider.style.top = y + '%'; rider.classList.toggle('flip', x2 < x - .2); };
    const start = () => { if (from >= now) return set(now); fx('mist'); const t0 = performance.now(), D = 2200; const step = t => { if (!cv.isConnected) return; const k = Math.max(0, Math.min(1, (t - t0) / D)), e = 1 - Math.pow(1 - k, 3); set(lerp(from, now, e)); if (k < 1) requestAnimationFrame(step); else paint(cv, m, now, fr); }; set(from); requestAnimationFrame(step); };
    if (o.local) { const s = m.stops[o.local - 1], mp = $('.map', host), z = 2.1; mp.style.transformOrigin = '0 0'; mp.style.transform = `scale(${z}) translate(${-Math.max(0, Math.min(100 - 100 / z, s[0] - 50 / z))}%,${-Math.max(0, Math.min(100 - 100 / z, s[1] - 50 / z))}%)`; }
    if (mist.complete) start(); else { mist.onload = start; set(from); }
  };
  F.mapTotal = total;
  F.mapCrop = l => { const m = M[l.group], s = m.stops[l.n - 1], z = 3.4; const q = v => Math.max(0, Math.min(100, (v - 50 / z) / (100 - 100 / z) * 100)); return `background-image:url(${m.src});background-size:${z * 100}% auto;background-position:${q(s[0])}% ${q(s[1])}%`; };
})();
