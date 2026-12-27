import type { Question } from '../topics'
import { choice, order, pack } from './make'

/** One rule whose sentences all take the same answer. */
const same = (e: string, correct: string, wrongs: [string, string, string], sentences: string[]): Question[] =>
  sentences.map((q) => choice(q, correct, wrongs, e))

/** One rule with an answer of its own per sentence, written as "sentence|correct|wrong|wrong|wrong". */
const rows = (e: string, lines: string[]): Question[] =>
  lines.map((line) => {
    const [q, correct, ...wrongs] = line.split('|')
    return choice(q, correct, wrongs, e)
  })

const SURPRISES = [
  ['it was raining', 'we played outside'],
  ['she was tired', 'she finished the race'],
  ['the test was hard', 'everyone passed'],
  ['he is only ten', 'he can drive a tractor'],
  ['the phone is old', 'it works perfectly'],
  ['they lost the game', 'they were proud'],
  ['I was very hungry', "I didn't eat"],
  ['the bus was late', 'we arrived on time'],
] as const
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

const contrast = () =>
  pack('contrast', [
    ...SURPRISES.map(([a, b]) =>
      choice(`___ ${a}, ${b}.`, 'Although', ['But', 'Despite', 'However'], 'המילה although (למרות ש...) פותחת משפט שלם, עם נושא ופועל.'),
    ),
    ...SURPRISES.map(([a, b]) =>
      choice(`${cap(b)} ___ ${a}.`, 'even though', ['even', 'despite', 'in spite'], 'גם even though פירושו "למרות ש...", והוא חזק יותר. even לבד לא מספיק.'),
    ),
    ...SURPRISES.map(([a, b]) =>
      choice(`Although ${a}, ___.`, b, [`but ${b}`, `so ${b}`, `and ${b}`], 'אחרי although לא מוסיפים but. בוחרים רק אחד מהם.'),
    ),
    ...SURPRISES.map(([a, b]) =>
      choice(`${cap(a)}, ___ ${b}.`, 'but', ['despite', 'in spite', 'even'], 'המילה but באה באמצע, בין שני חלקים מנוגדים.'),
    ),
    ...same('התוצאה מפתיעה, הפוכה ממה שציפינו, ולכן although ולא because.', 'although', ['because', 'so', 'or'], [
      'He went to school ___ he was sick.',
      'She smiled ___ she was sad.',
      'He failed the test ___ he studied all week.',
      'I was cold ___ I was wearing a coat.',
      'They bought the house ___ it was too expensive.',
    ]),
    ...same('כאן יש סיבה רגילה בלי הפתעה, ולכן because.', 'because', ['although', 'even though', 'but'], [
      'He stayed home ___ he was sick.',
      'She smiled ___ she was happy.',
      'He passed the test ___ he studied all week.',
      'I was cold ___ I forgot my coat.',
      "They didn't buy the house ___ it was too expensive.",
    ]),
  ])

const purpose = () =>
  pack('purpose', [
    ...same('אחרי so that בא משפט שלם עם נושא: כדי ש...', 'so that', ['to', 'in order to', 'despite'], [
      'I left early ___ I could rest.',
      'Speak slowly ___ everyone can understand.',
      'She wrote it down ___ she would remember it.',
      'We sat in front ___ we could see the stage.',
      'He turned off the light ___ the baby could sleep.',
      'Take a map ___ you will not get lost.',
    ]),
    ...same('אחרי in order to בא פועל בסיסי, בלי נושא.', 'in order to', ['so that', 'for', 'because'], [
      'She studies hard ___ pass the test.',
      'He is saving money ___ buy a guitar.',
      'We got up early ___ catch the train.',
      'They trained every day ___ win the cup.',
      'I called him ___ say sorry.',
      'She moved to the city ___ find a job.',
      'You need a password ___ enter the site.',
    ]),
    ...rows('מטרה פשוטה: to ופועל בסיסי, בלי for.', [
      'He went to the shop ___ milk.|to buy|for buy|for to buy|buying to',
      'I use this app ___ English.|to learn|for learn|for to learn|learning to',
      'She came here ___ you.|to see|for see|for to see|seeing to',
      'We stopped ___ some water.|to drink|for drink|for to drink|drank',
    ]),
    ...same('לפני שם תואר לבד, ואחריו that: so. "כל כך... עד ש..."', 'so', ['such', 'such a', 'too much'], [
      "The box was ___ heavy that I couldn't lift it.",
      'The film was ___ funny that we cried.',
      'He was ___ tired that he fell asleep on the bus.',
      "It was ___ cold that the lake froze.",
      'She spoke ___ fast that nobody understood.',
    ]),
    ...rows('כשיש גם שם עצם: such a, ואחריו תואר ושם עצם.', [
      'It was ___ that we went to the beach.|such a nice day|so a nice day|so nice day|such nice a day',
      'It was ___ that I read it twice.|such a good book|so a good book|so good book|such good a book',
      'She is ___ that everyone loves her.|such a kind person|so a kind person|so kind person|such kind a person',
      'It was ___ that we got lost.|such a big city|so a big city|so big city|such big a city',
    ]),
    ...same('לפני שם עצם אומרים because of. לפני משפט שלם: because.', 'because of', ['because', 'so that', 'in order to'], [
      'The game was cancelled ___ the rain.',
      'We were late ___ the traffic.',
      'He missed school ___ his illness.',
      "I couldn't sleep ___ the noise.",
      'The flight was delayed ___ the storm.',
      'The shop is closed ___ the holiday.',
    ]),
    ...rows('יותר מדי, ולכן לא: too, תואר, ואז to.', [
      'He is only twelve. He is ___ to drive.|too young|so young|such young|enough young',
      'I am ___ to watch the film. I need to sleep.|too tired|so tired|such tired|enough tired',
      "It is ___ to swim. Let's stay inside.|too cold|so cold|such cold|enough cold",
      'The bag was ___ to carry, so I left it.|too heavy|so heavy|such heavy|enough heavy',
    ]),
    ...rows('מספיק: קודם התואר, ואחריו enough.', [
      'She is ___ to reach the shelf.|tall enough|enough tall|so tall|such tall',
      'He is ___ to win the race.|fast enough|enough fast|so fast|such fast',
      'You are ___ to stay home alone.|old enough|enough old|so old|such old',
      'It is ___ to eat outside.|warm enough|enough warm|so warm|such warm',
    ]),
    order('She studies hard to win the prize', 'המטרה באה בסוף: to ופועל בסיסי.'),
  ])

const linkingWords = () =>
  pack('linking-words', [
    ...same('המשפט השני מנוגד לראשון: However (עם זאת).', 'However', ['Therefore', 'For example', 'As a result'], [
      'The plan is very good. ___, it costs too much.',
      'He trained for months. ___, he lost the race.',
      'Phones are useful. ___, they can also waste our time.',
      'I love summer. ___, I hate the heat.',
      'The hotel looks beautiful. ___, the service is terrible.',
      'She felt ill. ___, she went to work.',
    ]),
    ...same('המשפט השני הוא תוצאה של הראשון: Therefore (לכן).', 'Therefore', ['However', 'For example', 'On the other hand'], [
      'He broke the rules. ___, he was punished.',
      'The road is closed. ___, we must drive around it.',
      'It has not rained for months. ___, the river is dry.',
      'She got the best grade. ___, she won the prize.',
      'The shop had no customers. ___, it closed down.',
      'Smoking causes diseases. ___, you should not smoke.',
    ]),
    ...same('המשפט השני מוסיף עוד נקודה באותו כיוון: Moreover או In addition.', 'Moreover', ['However', 'Therefore', 'On the other hand'], [
      'The app is free. ___, it works without the internet.',
      'Sport keeps you healthy. ___, it helps you sleep.',
      'The hotel is clean. ___, the staff are very friendly.',
      'Reading improves your English. ___, it is fun.',
      'The car is fast. ___, it is very comfortable.',
    ]),
    ...same('המשפט השני נותן דוגמה: For example.', 'For example', ['However', 'On the other hand', 'In conclusion'], [
      'Many animals are in danger. ___, very few tigers are left.',
      'There are many ways to help. ___, you can collect clothes.',
      'Some fruits have a lot of sugar. ___, grapes are very sweet.',
      'Small changes save energy. ___, you can turn off the lights.',
      'English has many irregular verbs. ___, the past of go is went.',
    ]),
    ...same('משפט הסיכום בסוף החיבור מתחיל ב-In conclusion.', 'In conclusion', ['However', 'For example', 'On the other hand'], [
      'I have given three reasons to save water. ___, we must all act now.',
      'As we have seen, sport helps body and mind. ___, everyone should exercise.',
      'These are the main arguments against uniforms. ___, I believe students should choose their clothes.',
      'My essay gave four reasons to protect the forest. ___, we must act today.',
    ]),
    ...same('אחרי Despite בא שם עצם, ולא משפט שלם.', 'Despite', ['Although', 'However', 'Because'], [
      '___ the rain, the match continued.',
      '___ the noise, the baby slept well.',
      '___ his age, he runs every day.',
      '___ the high price, everyone bought it.',
      '___ her fear, she jumped into the water.',
    ]),
    ...same('הביטוי המלא הוא In spite of, בשלוש מילים. אחרי Despite אין of.', 'In spite of', ['In spite', 'Despite of', 'Although'], [
      '___ the cold weather, we went for a walk.',
      '___ his illness, he came to the party.',
      '___ the traffic, we arrived on time.',
      '___ the danger, they climbed the mountain.',
    ]),
    ...same('מציגים את הצד השני: On the one hand, ואז On the other hand.', 'On the other hand', ['For example', 'Therefore', 'In conclusion'], [
      'On the one hand, city life is exciting. ___, it is very noisy.',
      'On the one hand, the job pays well. ___, the hours are long.',
      'On the one hand, I want to travel. ___, I need to save money.',
      'On the one hand, dogs are great friends. ___, they need a lot of care.',
      'On the one hand, homework helps us practice. ___, it takes a lot of time.',
    ]),
  ])

const pairedConnectors = () =>
  pack('paired-connectors', [
    ...same('הזוג הוא both … and: גם וגם.', 'and', ['or', 'nor', 'but'], [
      'She speaks both English ___ French.',
      'Both Dan ___ Tom play the guitar.',
      'The film is both funny ___ sad.',
      'We need both time ___ money.',
      'I like both cats ___ dogs.',
      'The hotel has both a pool ___ a gym.',
    ]),
    ...same('הזוג הוא either … or: או זה או זה.', 'or', ['and', 'nor', 'but'], [
      'You can have either tea ___ coffee.',
      'Either Dana ___ Noa will help you.',
      'We can go either today ___ tomorrow.',
      'He is either at home ___ at the gym.',
      'You either love it ___ hate it.',
      'Press either the red button ___ the green one.',
    ]),
    ...same('הזוג הוא neither … nor: לא זה ולא זה.', 'nor', ['or', 'and', 'but'], [
      'Neither Dan ___ Tom came to class.',
      'The room was neither clean ___ quiet.',
      'She eats neither meat ___ fish.',
      'I have neither the time ___ the money.',
      'He neither called ___ wrote.',
      'The food was neither hot ___ tasty.',
    ]),
    ...same('הזוג הוא not only … but also: לא רק, אלא גם.', 'but also', ['and too', 'nor also', 'or also'], [
      'He is not only smart ___ funny.',
      'She not only sings ___ dances.',
      'The book is not only long ___ boring.',
      'They not only won the game ___ broke a record.',
      'The trip was not only cheap ___ exciting.',
      'He not only cooked dinner ___ washed the dishes.',
    ]),
    ...same('המילה Both מתחברת ל-and, ומדברת על שניים יחד.', 'Both', ['Either', 'Neither', 'Not only'], [
      '___ Dana and Noa love music.',
      '___ the soup and the salad were delicious.',
      '___ my mother and my father are teachers.',
      '___ the cat and the dog are asleep.',
      '___ English and math are important subjects.',
    ]),
    ...same('המילה Neither מתחברת ל-nor, והיא כבר שלילית.', 'Neither', ['Either', 'Both', 'Not only'], [
      '___ the bus nor the train was on time.',
      '___ my brother nor my sister eats fish.',
      '___ the teacher nor the students knew the answer.',
      '___ Dan nor his friend saw the accident.',
      '___ the phone nor the computer works.',
    ]),
    ...rows('עם neither הפועל נשאר חיובי. המילה כבר אומרת "לא".', [
      "Neither of them ___ the answer.|knows|doesn't know|don't know|knowing",
      "Neither of my friends ___ in Haifa.|lives|doesn't live|don't live|living",
      "Neither Dana nor Noa ___ coffee.|likes|doesn't like|don't like|liking",
      "Neither of us ___ the film yesterday.|saw|didn't see|didn't saw|seeing",
    ]),
    ...rows('עם both … and הנושא הוא שניים, ולכן הפועל ברבים.', [
      'Both my sister and my brother ___ here.|are|is|am|be',
      'Both Dan and Maya ___ tennis every week.|play|plays|playing|is playing',
      'Both the door and the window ___ open yesterday.|were|was|is|be',
      'Both the book and the film ___ a happy ending.|have|has|having|is having',
    ]),
  ])

const futureContinuous = () =>
  pack('future-continuous', [
    ...rows('פעולה שתהיה באמצע ברגע מסוים בעתיד: will be ואז ing.', [
      'This time tomorrow I ___ to London.|will be flying|will flying|will be fly|am be flying',
      'At eight tonight we ___ dinner.|will be having|will having|will be have|are be having',
      'This time next week they ___ on the beach.|will be lying|will lying|will be lie|are be lying',
      'At noon tomorrow she ___ a test.|will be taking|will taking|will be take|is be taking',
      "Don't call at nine. I ___.|will be sleeping|will sleeping|will be sleep|am be sleeping",
      'This time next year he ___ at university.|will be studying|will studying|will be study|is be studying',
      'At ten o\'clock we ___ the game.|will be watching|will watching|will be watch|are be watching',
      'All day tomorrow Dad ___ in the garden.|will be working|will working|will be work|is be working',
    ]),
    ...rows('שלילה: won\'t be ואז ing.', [
      "I'm free tonight. I ___.|won't be working|won't working|won't be work|don't be working",
      "She is ill, so she ___ tomorrow.|won't be playing|won't playing|won't be play|doesn't be playing",
      "We ___ the car tomorrow, so you can take it.|won't be using|won't using|won't be use|don't be using",
      "They ___ with us next week.|won't be staying|won't staying|won't be stay|don't be staying",
      "He ___ to the party. He is busy.|won't be coming|won't coming|won't be come|doesn't be coming",
      "I ___ my uniform tomorrow.|won't be wearing|won't wearing|won't be wear|don't be wearing",
    ]),
    ...same('שאלה פותחת ב-Will, ואז הנושא, be ופועל עם ing.', 'Will', ['Are', 'Do', 'Have'], [
      '___ you be using the computer tonight?',
      '___ they be waiting for us at the station?',
      '___ you be working at six tomorrow?',
      '___ your parents be sleeping at ten?',
      '___ we be learning this next year?',
      '___ you be bringing your friends?',
    ]),
    ...same('בין will לבין פועל עם ing תמיד בא be.', 'be', ['is', 'been', 'being'], [
      'This time tomorrow he will ___ driving home.',
      'At five I will ___ doing my homework.',
      'Tonight she will ___ singing at the concert.',
      'Will you ___ sitting next to me?',
      'What will you ___ doing this time next year?',
      "Tomorrow at eight we won't ___ sleeping.",
    ]),
    ...rows('שאלת מידע: מילת השאלה, will, הנושא, be ו-ing.', [
      'What ___ at eight tomorrow?|will you be doing|you will be doing|will be you doing|will you doing',
      'Where ___ next summer?|will they be staying|they will be staying|will be they staying|will they staying',
      'Who ___ with tonight?|will she be dancing|she will be dancing|will be she dancing|will she dancing',
      'When ___ us?|will he be visiting|he will be visiting|will be he visiting|will he visiting',
    ]),
    ...rows('הבטחה או החלטה ברגע הדיבור: will ופועל בסיסי, בלי ing.', [
      'The phone is ringing. I ___ it!|will answer|will answering|will be answer|will to answer',
      'I promise I ___ you.|will help|will helping|will be help|will to help',
      "It's hot in here. I ___ the window.|will open|will opening|will be open|will to open",
      "Don't worry, I ___ anyone.|won't tell|won't telling|won't be tell|won't to tell",
      "You look thirsty. I ___ you some water.|will bring|will bringing|will be bring|will to bring",
    ]),
    ...rows('אחרי while בהקשר של עתיד בא הווה, ולא will.', [
      'I will be cooking while you ___ the table.|are setting|will setting|will be set|will set to',
      'She will be sleeping while we ___.|are driving|will driving|will be drive|will to drive',
      'We will be waiting while he ___ the car.|is parking|will parking|will be park|will to park',
      'They will be playing while I ___.|am studying|will studying|will be study|will to study',
      'Dad will be reading while the baby ___.|is sleeping|will sleeping|will be sleep|will to sleep',
    ]),
  ])

const ifMore = () =>
  pack('if-more', [
    ...same('המילה unless פירושה "אלא אם כן", כמו if … not.', 'unless', ['without', 'so', 'because of'], [
      'You will be late ___ you hurry.',
      "I won't go ___ you come with me.",
      'The plant will die ___ you water it.',
      'You will fail the test ___ you study.',
      "He won't forgive you ___ you say sorry.",
      'We will miss the bus ___ we leave now.',
    ]),
    ...rows('המילה unless כבר שלילית, ולכן אחריה הפועל בחיוב ובהווה.', [
      "Unless you ___ now, you will miss the bus.|leave|don't leave|will leave|won't leave",
      "Unless it ___, we will eat outside.|rains|doesn't rain|will rain|won't rain",
      "Unless she ___ soon, we will start without her.|comes|doesn't come|will come|won't come",
      "Unless they ___ harder, they will lose.|train|don't train|will train|won't train",
      "Unless he ___ the truth, nobody will help him.|tells|doesn't tell|will tell|won't tell",
      "Unless we ___ the planet, animals will disappear.|protect|don't protect|will protect|won't protect",
    ]),
    ...rows('גם בחלק של התוצאה, אחרי can / might / should בא פועל בסיסי.', [
      'If you finish early, you can ___ home.|go|to go|going|went',
      'If it rains, we might ___ inside.|stay|to stay|staying|stayed',
      'If you feel ill, you should ___ a doctor.|see|to see|seeing|saw',
      'If he calls, you must ___ me.|tell|to tell|telling|told',
      'If you are cold, you can ___ my coat.|wear|to wear|wearing|wore',
      'If we hurry, we may ___ the train.|catch|to catch|catching|caught',
    ]),
    ...rows('אחרי as soon as, when ו-until מדברים על העתיד בהווה, בלי will.', [
      'I will call you as soon as I ___.|arrive|will arrive|arriving|am arrive',
      'We will wait until the rain ___.|stops|will stop|stopping|is stop',
      'She will be happy when she ___ the news.|hears|will hear|hearing|is hear',
      'As soon as the film ___, we will go home.|ends|will end|ending|is end',
      "Don't leave until I ___ back.|come|will come|coming|am come",
      'He will tell us when he ___ ready.|is|will be|being|be',
    ]),
    ...same('עושים משהו מראש, למקרה שמשהו יקרה: in case.', 'in case', ['in case of', 'despite', 'case'], [
      'Take an umbrella ___ it rains.',
      'Write it down ___ you forget.',
      'Bring some food ___ we get hungry.',
      'Take my number ___ you need help.',
      'Charge your phone ___ I call you.',
      'Take a coat ___ it gets cold.',
    ]),
    ...same('בתנאי ש...: as long as.', 'as long as', ['as long', 'long as', 'so long'], [
      'You can borrow it ___ you give it back.',
      'You can come ___ you are quiet.',
      'I will help you ___ you try too.',
      'Dogs are allowed ___ they are clean.',
      'You can go out ___ you finish your homework.',
    ]),
    ...rows('הוראה עם תנאי: if בהווה, והציווי בפועל בסיסי.', [
      'If you see Dan, ___ him to call me.|tell|tells|telling|to tell',
      'If the alarm rings, ___ the building.|leave|leaves|leaving|to leave',
      "If you don't know a word, ___ it up.|look|looks|looking|to look",
      'If you need help, ___ your teacher.|ask|asks|asking|to ask',
      'If you get lost, ___ me.|call|calls|calling|to call',
    ]),
  ])

const comparingMore = () =>
  pack('comparing-more', [
    ...same('הכי … שאי פעם: אחרי ההפלגה בא have ever או has ever, ואז V3.', 'have ever', ['ever have', 'am ever', 'did ever'], [
      'This is the best book I ___ read.',
      'It is the funniest film we ___ seen.',
      'She is the kindest person I ___ met.',
      'That was the hardest test they ___ taken.',
      'It is the biggest fish I ___ caught.',
      'This is the worst pizza we ___ eaten.',
    ]),
    ...rows('לפני I have ever באה צורת ההפלגה, עם the.', [
      'It is ___ film I have ever seen.|the funniest|funnier|the funnier|funniest',
      'This is ___ place I have ever visited.|the most beautiful|more beautiful|the more beautiful|most beautiful',
      'He is ___ man I have ever met.|the tallest|taller|the taller|tallest',
      'That was ___ day we have ever had.|the best|better|the better|best',
      'It is ___ thing I have ever bought.|the most expensive|more expensive|the more expensive|most expensive',
      'This is ___ game we have ever played.|the worst|worse|the worse|worst',
    ]),
    ...same('במקום: rather than. שימו לב ל-a: than, לא then.', 'rather than', ['rather', 'rather then', 'more rather'], [
      'He walked to school ___ taking the bus.',
      'She drank water ___ juice.',
      'I would call him ___ write a letter.',
      'They stayed home ___ going out.',
      'We should fix it ___ buy a new one.',
      'He asked for help ___ giving up.',
    ]),
    ...rows('אחרי would rather (מעדיף) בא פועל בסיסי, בלי to.', [
      "I'd rather ___ at home tonight.|stay|to stay|staying|stayed",
      'She would rather ___ than watch TV.|read|to read|reading|to reading',
      "We'd rather ___ pizza.|eat|to eat|eating|ate",
      'Would you rather ___ or drive?|walk|to walk|walking|walked',
      "He'd rather ___ alone.|work|to work|working|worked",
      "They'd rather ___ tomorrow.|leave|to leave|leaving|left",
    ]),
    ...same('אחרי prefer משווים עם to, ולא עם than.', 'to', ['than', 'then', 'from'], [
      'I prefer tea ___ coffee.',
      'She prefers cats ___ dogs.',
      'We prefer walking ___ driving.',
      'He prefers books ___ films.',
      'They prefer the sea ___ the mountains.',
      'Most of my friends prefer pizza ___ salad.',
    ]),
    ...rows('ככל ש… כך …: the עם צורת השוואה בשני החלקים.', [
      'The more you practice, ___ you get.|the better|better|the best|the good',
      'The faster you run, ___ you get tired.|the sooner|sooner|the soonest|the soon',
      'The older he gets, ___ he becomes.|the wiser|wiser|the wisest|the wise',
      'The earlier we leave, ___ we arrive.|the earlier|earlier|the earliest|the early',
      'The more I read, ___ I know.|the more|more|the most|the much',
    ]),
    ...same('מחזקים השוואה עם much או far, ולא עם very.', 'much', ['very', 'more', 'many'], [
      'This phone is ___ better than my old one.',
      'He is ___ taller than his father.',
      'The second test was ___ easier.',
      'It is ___ colder today than yesterday.',
      'Your room is ___ bigger than mine.',
    ]),
  ])

const deduction = () =>
  pack('deduction', [
    ...same('יש סימן ברור, ולכן מסיקים: must be (בטח).', 'must', ["can't", 'has', 'must to'], [
      'He is yawning. He ___ be tired.',
      'All the lights are on. They ___ be at home.',
      'She has three dogs and two cats. She ___ love animals.',
      'You have been working all day. You ___ be exhausted.',
      'Everyone is wearing a coat. It ___ be cold outside.',
      'He got 100 again. He ___ be very smart.',
      'The restaurant is always full. The food ___ be good.',
    ]),
    ...same("לא ייתכן: can't be. במסקנה שלילית לא משתמשים ב-mustn't.", "can't", ["mustn't", 'must', "doesn't"], [
      'You ate an hour ago. You ___ be hungry already!',
      'That ___ be Dan. He is in London this week.',
      'It ___ be midnight. The sun is shining!',
      'She ___ be his mother. She is only twenty.',
      'This ___ be the right street. There is no school here.',
      'The test ___ be that hard. Everyone passed.',
      'He ___ be asleep. I can hear him singing.',
    ]),
    ...same('אפשרות אחת מכמה, בלי ודאות: could be (יכול להיות).', 'could', ['could to', 'must to', 'has'], [
      "I'm not sure where he is. He ___ be at the gym.",
      'Who is at the door? It ___ be the neighbor.',
      "I don't know this bird. It ___ be an eagle.",
      'Take a coat. It ___ get cold later.',
      'Be careful with that dog. It ___ bite.',
      'Ask Maya. She ___ know the answer.',
    ]),
    ...same('מציעים רעיון: We could ופועל בסיסי.', 'could', ['could to', 'are', 'were'], [
      'What shall we do today? We ___ go to the beach.',
      'The bus is late. We ___ walk.',
      "There is no milk. We ___ drink tea without it.",
      "It's Dana's birthday. We ___ bake a cake.",
      "I'm bored. We ___ play cards.",
      "Tom is sad. We ___ invite him.",
    ]),
    ...same('מציעים לעשות משהו יחד: Shall we.', 'Shall', ['Are', 'Have', 'Does'], [
      "It's hot. ___ we go swimming?",
      'The music is great. ___ we dance?',
      "I'm hungry. ___ we order pizza?",
      "It's late. ___ we go home?",
      'Everyone is here. ___ we start?',
    ]),
    ...rows('אחרי must ו-can\'t של מסקנה בא be, ואז פועל עם ing אם זה קורה עכשיו.', [
      'I hear water. He must ___ a shower.|be taking|taking|to take|be take',
      'It is quiet. The baby must ___.|be sleeping|sleeping|to sleep|be sleep',
      "She can't ___ now. It's Saturday.|be working|working|to work|be work",
      'I smell cake. Grandma must ___.|be baking|baking|to bake|be bake',
      "They can't ___. The TV is off.|be watching|watching|to watch|be watch",
    ]),
    ...rows('מודאל של מסקנה לא מקבל s, ואחריו פועל בסיסי.', [
      'He must ___ the way. He grew up here.|know|knows|to know|knowing',
      'She must ___ a lot of money. Look at that house!|have|has|to have|having',
      "He can't ___ meat. He is a vegetarian.|eat|eats|to eat|eating",
      'This key must ___ to that door.|belong|belongs|to belong|belonging',
      "It can't ___ that much!|cost|costs|to cost|costing",
    ]),
  ])

const reportedPast = () =>
  pack('reported-past', [
    ...rows('כשמספרים על דברים שנאמרו מזמן, ההווה הפשוט הופך לעבר פשוט.', [
      'Last year Dan said, "I want a bike." Last year Dan said that he ___ a bike.|wanted|want|wanting|wants to',
      'In 2010 she said, "I live in Eilat." In 2010 she said that she ___ in Eilat.|lived|live|living|lives to',
      'That day Tom said, "I need help." That day Tom said that he ___ help.|needed|need|needing|to need',
      'That night they said, "We are lost." That night they said that they ___ lost.|were|was|be|been',
      'Years ago he said, "I hate school." Years ago he said that he ___ school.|hated|hate|hating|to hate',
    ]),
    ...rows('המילה will הופכת ל-would, ואחריה פועל בסיסי.', [
      '"I will help you." She promised that she ___ me.|would help|would helped|would to help|would helping',
      '"We will win." They were sure that they ___.|would win|would won|would to win|would winning',
      '"It will rain." The man said that it ___.|would rain|would rained|would to rain|would raining',
      '"I will call you." Dan told me that he ___ me.|would call|would called|would to call|would calling',
      '"I will be late." Mom said that she ___ late.|would be|would was|would to be|would being',
    ]),
    ...rows('המילה can הופכת ל-could, ואחריה פועל בסיסי.', [
      '"I can swim." He told us that he ___.|could swim|could swam|could to swim|could swimming',
      '"I can speak French." She said that she ___ French.|could speak|could spoke|could to speak|could speaking',
      '"We can come." They said that they ___.|could come|could came|could to come|could coming',
      '"I can fix it." Dad said that he ___ it.|could fix|could fixed|could to fix|could fixing',
    ]),
    ...rows('עבר פשוט והווה מושלם הופכים ל-had ואז V3.', [
      '"I lost my keys." He said that he ___ his keys.|had lost|had lose|was lost|had losing',
      '"I saw the film." She told me that she ___ the film.|had seen|had saw|was seen|had seeing',
      '"We have eaten." They said that they ___.|had eaten|had ate|had eat|had eating',
      '"I broke the cup." Tom admitted that he ___ the cup.|had broken|had broke|was broken|had breaking',
      '"I wrote to Dana." He said that he ___ to Dana.|had written|had wrote|was written|had writing',
      '"I went home." She explained that she ___ home.|had gone|had went|was go|had going',
    ]),
    ...rows('בשאלה עקיפה הסדר הוא של משפט רגיל, בלי do ובלי did.', [
      '"Where do you live?" She asked me where ___.|I lived|did I live|do I live|I did lived',
      '"What do you want?" He asked me what ___.|I wanted|did I want|do I want|I did wanted',
      '"Where is the bank?" A man asked me where ___.|the bank was|was the bank|is the bank|the bank did',
      '"How old are you?" The doctor asked me how old ___.|I was|was I|am I|did I',
      '"Why are you sad?" Dana asked me why ___.|I was sad|was I sad|am I sad|did I sad',
    ]),
    ...same('שאלת כן / לא נמסרת עם if (האם).', 'if', ['that', 'what', 'did'], [
      '"Are you hungry?" He asked me ___ I was hungry.',
      '"Do you like music?" She asked him ___ he liked music.',
      '"Is it raining?" Mom asked ___ it was raining.',
      '"Can you drive?" They asked her ___ she could drive.',
      '"Did you call?" Dan asked me ___ I had called.',
    ]),
    ...rows('הוראה נמסרת עם told + אדם + to + פועל בסיסי.', [
      '"Be quiet!" The teacher told us ___ quiet.|to be|be|being|that be',
      '"Sit down." He told me ___ down.|to sit|sit|sitting|that sit',
      '"Close the door." She asked him ___ the door.|to close|close|closing|that close',
      '"Wait here." The officer told them ___ there.|to wait|wait|waiting|that wait',
    ]),
    ...rows("הוראה שלילית: not to ואז פועל בסיסי.", [
      "\"Don't touch it!\" Mom told me ___ it.|not to touch|don't touch|to not touching|not touch",
      "\"Don't run!\" The teacher told us ___.|not to run|don't run|to not running|not run",
      "\"Don't be late.\" Dad told her ___ late.|not to be|don't be|to not being|not be",
      "\"Don't worry.\" He told me ___.|not to worry|don't worry|to not worrying|not worry",
    ]),
    ...rows('גם מילות הזמן זזות: tomorrow הופכת ל-the next day, ו-yesterday ל-the day before.', [
      'A month ago Dana said, "I will come tomorrow." She said that she would come ___.|the next day|tomorrow day|next the day|the tomorrow',
      'Last year Tom said, "I saw her yesterday." He said that he had seen her ___.|the day before|before the day|the yesterday|yesterday day',
      'Last summer he said, "I am busy today." He said that he was busy ___.|that day|the today|today day|this the day',
    ]),
  ])

const passiveMore = () =>
  pack('passive-more', [
    ...rows('משהו נעשה ממש עכשיו: is being ואז V3.', [
      'The road ___ right now.|is being repaired|is repairing|is been repaired|is being repair',
      'Dinner ___ at the moment.|is being cooked|is cooking by|is been cooked|is being cook',
      'My car ___ now, so I came by bus.|is being washed|is washing|is been washed|is being wash',
      'A new school ___ near my house.|is being built|is building|is been built|is being build',
      'The patient ___ at the moment.|is being examined|is examining by|is been examined|is being examine',
      'The match ___ live on TV now.|is being shown|is showing by|is been shown|is being show',
    ]),
    ...rows('ברבים: are being ואז V3.', [
      'The tickets ___ now.|are being sold|are sell|are been sold|are being sell',
      'The windows ___ now.|are being washed|are washing|are been washed|are being wash',
      'Two new hotels ___ in the city.|are being built|are building|are been built|are being build',
      'The rooms ___ at the moment. Please wait.|are being cleaned|are cleaning|are been cleaned|are being clean',
      'Many trees ___ in the forest right now.|are being planted|are planting|are been planted|are being plant',
      'The letters ___ now.|are being written|are writing|are been written|are being write',
    ]),
    ...rows('משהו היה באמצע בעבר: was / were being ואז V3.', [
      'The house ___ when we arrived.|was being painted|was painting|was been painted|was being paint',
      'The room ___ when I came in.|was being cleaned|was cleaning|was been cleaned|was being clean',
      'The thieves ___ by the police all night.|were being followed|were following|were been followed|were being follow',
      'The cake ___ when the lights went out.|was being cut|was cutting|was been cut|was being cutting',
      'I had a feeling that we ___.|were being watched|were watching by|were been watched|were being watch',
    ]),
    ...rows('סביל עם מודאל: must / can / should, ואז be ו-V3.', [
      'Homework ___ by Sunday.|must be done|must done|must be do|must to be done',
      'This problem ___ easily.|can be solved|can solved|can be solve|can to be solved',
      'Phones ___ off in class.|should be turned|should turned|should be turn|should to be turned',
      'The park ___ from the hotel.|can be seen|can seen|can be see|can to be seen',
      'Children ___ alone at home.|should not be left|should not left|should not be leave|should be not leave',
      'The medicine ___ in a cool place.|must be kept|must kept|must be keep|must to be kept',
      'The game ___ because of the rain.|might be cancelled|might cancelled|might be cancel|might to be cancelled',
    ]),
    ...same('בין is / are לבין V3 בא being, כשזה קורה עכשיו.', 'being', ['been', 'be', 'were'], [
      'The song is ___ recorded right now.',
      'The bridge is ___ repaired this week.',
      'We are ___ followed! Look behind you.',
      'The food is ___ prepared at the moment.',
      'The results are ___ checked now.',
      'The walls were ___ painted when I called.',
    ]),
    ...same('אחרי has / have בסביל בא been.', 'been', ['being', 'be', 'was'], [
      'The song has ___ recorded already.',
      'The bridge has just ___ repaired.',
      'The tickets have ___ sold. None are left.',
      'My bag has ___ stolen!',
      'The winners have already ___ chosen.',
    ]),
    ...same('אחרי מודאל בסביל בא be.', 'be', ['been', 'being', 'is'], [
      'The door must ___ locked at night.',
      'The work can ___ finished tomorrow.',
      'The truth should ___ told.',
      'The trip may ___ cancelled.',
      'Glass can ___ recycled.',
      'Animals must ___ treated well.',
    ]),
  ])

const emphasis = () =>
  pack('emphasis', [
    ...same('מדגישים משפט בהווה עם I / you / we / they: do לפני הפועל.', 'do', ['does', 'am', 'are'], [
      "You're wrong. I ___ like your cake!",
      'I ___ understand you, believe me.',
      'We ___ want to come, but we are busy.',
      'They ___ work hard, even if you don\'t see it.',
      'I ___ remember your name. It is Noa!',
      'You ___ look tired. Go to bed.',
      'My parents ___ care about me.',
    ]),
    ...same('מדגישים עם he / she / it: does לפני הפועל.', 'does', ['do', 'is', 'has'], [
      'She ___ love you. She told me.',
      'He ___ know the answer. Ask him!',
      'It ___ hurt! I am not joking.',
      'Dan ___ play well, but the team is weak.',
      'My phone ___ work. The battery was empty.',
      'Maya ___ eat fish. I saw her.',
    ]),
    ...same('מדגישים משהו שקרה בעבר: did לפני הפועל.', 'did', ['was', 'does', 'had to have'], [
      'I ___ lock the door last night. I am sure.',
      'She ___ call you yesterday, but you were asleep.',
      'We ___ win in the end!',
      'He ___ tell the truth yesterday, but nobody believed him.',
      'They ___ come last week. You forgot.',
      'I ___ send the email yesterday. Look again.',
    ]),
    ...rows('אחרי do / does / did של הדגשה בא פועל בסיסי.', [
      'She does ___ hard!|work|works|worked|working',
      'I did ___ the door. I am sure.|lock|locked|locks|locking',
      'He does ___ the answer.|know|knows|knew|knowing',
      'We did ___ in the end!|win|won|wins|winning',
      'It does ___ strange.|look|looks|looked|looking',
      'They did ___ us.|help|helped|helps|helping',
      'Dana does ___ milk.|like|likes|liked|liking',
      'I did ___ my homework!|do|did|done|doing',
    ]),
    ...same('הזמנה חמה: Do לפני הציווי.', 'Do', ['Does', 'Are', 'Did'], [
      '___ come in! We are so happy to see you.',
      '___ sit down, please.',
      '___ try the cake. It is delicious.',
      '___ call me when you arrive.',
      '___ be careful on the road.',
      '___ take another cookie.',
    ]),
    ...rows('משתמשים ב-do / does / did כדי להחזיר תשובה הפוכה.', [
      `"You don't like me." "That's not true, I ___ like you!"|do|does|am|did to`,
      `"He doesn't care." "He ___ care, he is just shy."|does|do|is|has`,
      `"You didn't call." "I ___ call, but nobody answered."|did|do|was|does`,
      `"She doesn't eat fruit." "She ___ eat fruit, every day!"|does|do|is|has`,
      `"They didn't pay." "They ___ pay. Here is the receipt."|did|do|were|does`,
      `"We don't have time." "We ___ have time. It's only five."|do|does|are|did to`,
      `"It didn't rain." "It ___ rain. The street was wet."|did|do|was|has`,
    ]),
  ])

const futurePerfect = () =>
  pack('future-perfect', [
    ...rows('משהו יסתיים לפני זמן מסוים בעתיד: will have ואז V3.', [
      'By next June, I ___ school.|will have finished|will finished|will has finished|will have finish',
      'By ten o\'clock, the match ___.|will have ended|will ended|will has ended|will have end',
      'By 2050, many animals ___.|will have disappeared|will disappeared|will has disappeared|will have disappear',
      'By the end of the year, she ___ enough money.|will have saved|will saved|will has saved|will have save',
      'By tomorrow, they ___ the house.|will have painted|will painted|will has painted|will have paint',
      'By next week, he ___ the book.|will have read|will has read|will have reading|will be have read',
      'By Friday, we ___ all the food.|will have eaten|will eaten|will have ate|will has eaten',
      'By noon, Dad ___ the car.|will have fixed|will fixed|will has fixed|will have fix',
    ]),
    ...rows("שלילה: won't have ואז V3.", [
      "I ___ by six. Come at seven.|won't have finished|won't finished|won't has finished|won't have finish",
      "She ___ home by then.|won't have got|won't got|won't has got|won't have getting",
      "They ___ the road by summer.|won't have built|won't built|won't has built|won't have build",
      "We ___ everything by Monday.|won't have learned|won't learned|won't has learned|won't have learn",
      "He ___ by nine.|won't have left|won't left|won't has left|won't have leave",
      "The snow ___ by March.|won't have melted|won't melted|won't has melted|won't have melt",
    ]),
    ...rows('אחרי By the time בא הווה פשוט, בלי will.', [
      'By the time you ___ home, we will have eaten.|get|will get|getting|will have got',
      'By the time she ___ up, I will have left.|wakes|will wake|waking|will have woken',
      'By the time the film ___, it will have got dark.|ends|will end|ending|will have ended',
      'By the time we ___, the shop will have closed.|arrive|will arrive|arriving|will have arrived',
      'By the time he ___ twenty, he will have seen the world.|is|will be|being|will have been',
      'By the time they ___ here, the food will have gone cold.|get|will get|getting|will have got',
    ]),
    ...same('שאלה: Will, נושא, have ואז V3.', 'Will', ['Are', 'Did', 'Has'], [
      '___ you have finished it by Friday?',
      '___ she have arrived by eight?',
      '___ they have built the bridge by May?',
      '___ we have learned all the words by the test?',
      '___ he have sold the car by then?',
      '___ the rain have stopped by tomorrow?',
    ]),
    ...same('המילה By (עד) מראה שהדבר יסתיים לפני הזמן הזה.', 'By', ['Since', 'Until', 'During'], [
      '___ next year, I will have finished school.',
      '___ the end of the week, we will have read the whole book.',
      '___ eight o\'clock, everyone will have left.',
      '___ 2040, scientists will have found a cure.',
      '___ the time you arrive, I will have cooked dinner.',
    ]),
    ...rows('באמצע פעולה ברגע מסוים: will be ו-ing. פעולה שכבר הסתיימה עד אז: will have ו-V3.', [
      'At eight I ___, so please be quiet.|will be sleeping|will sleeping|will have sleeping|will be slept',
      'By eight I ___ my homework, so I can come out.|will have done|will doing|will have doing|will be done',
      'This time tomorrow we ___ over the sea.|will be flying|will be fly|will have flying|will be flown',
      'By tomorrow night we ___ home, so call us there.|will have got|will got|will have getting|will be got',
      "Don't come at six. We ___ dinner then.|will be having|will having|will have having|will be had",
      'Come at nine. We ___ dinner by then.|will have had|will had|will have having|will be had',
    ]),
    ...same('אחרי will תמיד בא have, גם עם he / she / it.', 'have', ['has', 'had', 'having'], [
      'By June she will ___ finished her studies.',
      'By then he will ___ forgotten everything.',
      'By midnight it will ___ stopped raining.',
      'By next year the company will ___ grown.',
      'By Sunday Dan will ___ painted the fence.',
    ]),
  ])

const futureInPast = () =>
  pack('future-in-past', [
    ...same('תכננתי, אבל זה לא קרה: was going to, עם I / he / she / it.', 'was going to', ['is going to', 'were going to', 'was going'], [
      'Yesterday I ___ call you, but I forgot.',
      'She ___ buy the dress, but it was too expensive.',
      'He ___ tell her the truth, but she left.',
      'I ___ make a cake, but there were no eggs.',
      'Dan ___ study medicine, but he changed his mind.',
      'It ___ be a surprise, but Tom told everyone.',
      'I ___ say something, but the bell rang.',
    ]),
    ...same('תכננו, אבל זה לא קרה: were going to, עם you / we / they.', 'were going to', ['was going to', 'are going to', 'were going'], [
      'We ___ meet at six yesterday, but it rained.',
      'They ___ sell the house, but they decided to stay.',
      'You ___ help me yesterday! What happened?',
      'My parents ___ travel last summer, but Dad got ill.',
      'We ___ watch the match, but the TV broke.',
      'The players ___ train last night, but the field was closed.',
    ]),
    ...rows('מסתכלים מהעבר על מה שקרה אחר כך: would ופועל בסיסי.', [
      'In 1950 nobody knew that the village ___ a big city.|would become|will become|would became|would to become',
      'She was sure that one day she ___ famous.|would be|would being|would was|would to be',
      'He left the town in 1990. He ___ until 2020.|would not return|will not return|would not returned|would not to return',
      'They met in 2001. Ten years later they ___.|would marry|will marry|would married|would to marry',
      'I never thought that I ___ this place again.|would see|will see|would saw|would to see',
      'As a child, he didn\'t know that he ___ the world.|would change|will change|would changed|would to change',
    ]),
    ...rows('עמד לקרות ממש עכשיו, בעבר: was / were about to.', [
      'The train ___ to leave, so we ran.|was about|is about|about|was going about',
      'We ___ to eat when the phone rang.|were about|are about|about|was about',
      'I ___ to go to bed when he knocked.|was about|am about|about|were about',
      'They ___ to give up when help arrived.|were about|are about|about|was about',
      'She ___ to cry, but then she laughed.|was about|is about|about|were about',
      'The film ___ to start when we sat down.|was about|is about|about|were about',
    ]),
    ...rows("אחרי didn't know ומילת שאלה: הנושא לפני was going to.", [
      "She didn't know how ___ reply.|she was going to|was she going to|she is going to|she going to",
      "He didn't know what ___ say.|he was going to|was he going to|he is going to|he going to",
      "We didn't know where ___ sleep that night.|we were going to|were we going to|we was going to|we going to",
      "They didn't know when ___ leave.|they were going to|were they going to|they was going to|they going to",
      "I didn't know who ___ meet that day.|I was going to|was I going to|I were going to|I going to",
    ]),
    ...rows('אחרי was going to בא פועל בסיסי.', [
      'I was going to ___ you a letter.|write|wrote|writing|written',
      'We were going to ___ early.|leave|left|leaving|leaves',
      'She was going to ___ the piano.|play|played|playing|plays',
      'They were going to ___ a new car.|buy|bought|buying|buys',
      'He was going to ___ us a story.|tell|told|telling|tells',
    ]),
    ...rows("לא התכוונו: wasn't / weren't going to.", [
      "I ___ going to tell you, but you should know.|wasn't|weren't|didn't|am not be",
      "We ___ going to stop, but we were hungry.|weren't|wasn't|didn't|don't",
      "She ___ going to come, but we asked her again.|wasn't|weren't|didn't|doesn't",
      "They ___ going to play, but the coach needed them.|weren't|wasn't|didn't|don't",
      "He ___ going to buy it, but it was on sale.|wasn't|weren't|didn't|doesn't",
    ]),
  ])

const finePoints = () =>
  pack('fine-points', [
    ...rows('תלונה על הרגל מעצבן: am / is / are always ואז ing.', [
      'He is always ___ his keys! It drives me crazy.|losing|loses|lose|lost',
      'She is always ___ my clothes without asking!|taking|takes|take|took',
      'You are always ___ me when I speak!|interrupting|interrupts|interrupt|interrupted',
      'They are always ___ noise at night!|making|makes|make|made',
      'My brother is always ___ in my room!|sleeping|sleeps|sleep|slept',
      'You are always ___! Stop it.|complaining|complains|complain|complained',
      'This computer is always ___ down!|breaking|breaks|break|broke',
    ]),
    ...same('מרככים דעה או המלצה: I would ופועל בסיסי.', 'would', ['am', 'would to', 'does'], [
      'I ___ recommend the fish. It is excellent.',
      'I ___ say that the second book is better.',
      'I ___ suggest leaving early.',
      'I ___ advise you to wait.',
      'I ___ think twice before buying it.',
      'I ___ call it a success.',
    ]),
    ...same("סירב, או לא הצליח לעבוד, בעבר: wouldn't.", "wouldn't", ["isn't", "aren't", "hasn't"], [
      'I pushed the door, but it ___ open.',
      'We asked him many times, but he ___ tell us.',
      'The car ___ start this morning, so I took the bus.',
      'The baby ___ stop crying last night.',
      'She was angry and ___ talk to me.',
      'I tried to help, but they ___ listen.',
      'The dog ___ leave the kitchen.',
    ]),
    ...same('כשלא יודעים אם זה הוא או היא: their גם על אדם אחד.', 'their', ['they', 'them', 'theirs'], [
      'Someone left ___ phone here.',
      'Every student should bring ___ own lunch.',
      'Nobody finished ___ homework.',
      'Somebody forgot ___ umbrella.',
      'If a player is hurt, ___ coach must call a doctor.',
      'Everyone has ___ own opinion.',
    ]),
    ...same('כשלא יודעים אם זה הוא או היא, אחרי פועל או מילת יחס: them.', 'them', ['they', 'their', 'theirs'], [
      "If anyone calls, tell ___ I'm out.",
      'If someone needs help, help ___.',
      'When a new student comes, show ___ the school.',
      'If anybody asks, give ___ my number.',
      "Someone is at the door. Ask ___ to wait.",
    ]),
    ...rows('הרגל בעבר שחזר שוב ושוב: would ופועל בסיסי.', [
      'When I was little, Grandpa would ___ us stories every night.|tell|told|telling|to tell',
      'Every summer we would ___ to the lake.|go|went|going|to go',
      'As children, they would ___ for hours.|play|played|playing|to play',
      'On Fridays my mother would ___ bread.|bake|baked|baking|to bake',
      'After school he would ___ his grandmother.|visit|visited|visiting|to visit',
      'In winter we would ___ by the fire.|sit|sat|sitting|to sit',
    ]),
    ...rows('כדי שמישהו אחר יעשה בשבילנו: have, הדבר, ואז V3.', [
      'I had my hair ___ yesterday.|cut|cutting|to cut|cuts',
      'She is having her car ___.|repaired|repair|repairing|to repair',
      'We had the house ___ last year.|painted|paint|painting|to paint',
      'He had his bike ___ by a professional.|fixed|fix|fixing|to fix',
      'They had their photo ___ at the wedding.|taken|take|taking|took',
    ]),
  ])

/** What the high-school grammar band (3-5 points) adds. Kept as topics of their own, so younger grades don't meet it early. */
export const highSchool: Record<string, () => Question[]> = {
  contrast,
  purpose,
  'linking-words': linkingWords,
  'paired-connectors': pairedConnectors,
  'future-continuous': futureContinuous,
  'if-more': ifMore,
  'comparing-more': comparingMore,
  deduction,
  'reported-past': reportedPast,
  'passive-more': passiveMore,
  emphasis,
  'future-perfect': futurePerfect,
  'future-in-past': futureInPast,
  'fine-points': finePoints,
}
