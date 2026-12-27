import type { Question } from '../topics'
import { choice, order, pack } from './make'

const FRAMES = ['I can see three ___.', 'There are two ___ in the picture.', 'She drew five ___.']

function plurals(): Question[] {
  const out: Question[] = []
  const ask = (one: string, many: string, wrongs: [string, string, string], e: string) =>
    out.push(choice(FRAMES[one.length % FRAMES.length], many, wrongs, e))

  for (const one of ['cat', 'book', 'chair', 'friend', 'apple', 'table']) {
    ask(one, `${one}s`, [one, `${one}es`.replace('ees', 'eses'), `${one}'s`], "ברוב המילים מוסיפים s לרבים, בלי גרש.")
  }
  for (const one of ['box', 'bus', 'class', 'sandwich', 'dish', 'brush', 'glass', 'fox']) {
    ask(one, `${one}es`, [`${one}s`, one, `${one}'s`], 'אחרי s, x, ch ו-sh מוסיפים es, כדי שיהיה אפשר לבטא את המילה.')
  }
  for (const stem of ['bab', 'cit', 'stor', 'part', 'famil', 'pupp', 'strawberr']) {
    ask(`${stem}y`, `${stem}ies`, [`${stem}ys`, `${stem}y`, `${stem}yes`], 'לפני ה-y יש עיצור, ולכן ה-y הופכת ל-ies.')
  }
  for (const stem of ['bo', 'ke', 'to', 'monke', 'tra', 'donke']) {
    ask(`${stem}y`, `${stem}ys`, [`${stem}ies`, `${stem}y`, `${stem}yes`], 'לפני ה-y יש תנועה (a, e, o), ולכן רק מוסיפים s.')
  }
  for (const [one, many] of [['knife', 'knives'], ['leaf', 'leaves'], ['wolf', 'wolves'], ['shelf', 'shelves'], ['loaf', 'loaves']] as const) {
    ask(one, many, [`${one}s`, one, many.slice(0, -2)], 'במילים כמו knife ו-leaf האות f הופכת ל-ves ברבים.')
  }
  for (const one of ['tomato', 'potato', 'hero']) {
    ask(one, `${one}es`, [`${one}s`, one, `${one}'s`], 'המילים tomato, potato ו-hero מקבלות es ברבים.')
  }
  const irregular = [
    ['child', 'children', 'childs', 'childrens'],
    ['man', 'men', 'mans', 'mens'],
    ['woman', 'women', 'womans', 'womens'],
    ['foot', 'feet', 'foots', 'feets'],
    ['tooth', 'teeth', 'tooths', 'teeths'],
    ['mouse', 'mice', 'mouses', 'mices'],
    ['goose', 'geese', 'gooses', 'geeses'],
  ] as const
  for (const [one, many, a, b] of irregular) {
    ask(one, many, [a, b, one], 'זו מילה חריגה: היא משתנה ברבים ולא מקבלת s. צריך לזכור אותה.')
  }
  for (const [one, many, a, b] of irregular.slice(0, 6)) {
    out.push(choice(`I can see only one ___.`, one, [many, a, b], 'אחרי one באה צורת היחיד.'))
  }
  for (const q of ['There are ten ___ on the farm.', 'The farmer has fifty ___.']) {
    out.push(choice(q, 'sheep', ['sheeps', 'sheepes', "sheep's"], 'המילים sheep ו-deer נשארות אותו דבר ביחיד וברבים.'))
  }
  for (const q of ['We saw two ___ in the forest.', 'Many ___ live in this park.']) {
    out.push(choice(q, 'deer', ['deers', 'deeres', "deer's"], 'המילים sheep ו-deer נשארות אותו דבר ביחיד וברבים.'))
  }
  for (const who of ['children', 'people', 'women', 'men', 'mice', 'geese']) {
    out.push(choice(`The ${who} ___ outside now.`, 'are', ['is', 'am', 'be'], 'מילים כמו people, children ו-mice הן ברבים גם בלי s, ולכן are.'))
  }
  return pack('plurals', out)
}

function imperatives(): Question[] {
  const out: Question[] = []
  for (const [verb, ing, rest] of [
    ['Turn', 'Turning', 'left at the corner'],
    ['Cross', 'Crossing', 'the road at the light'],
    ['Walk', 'Walking', 'to the end of the street'],
    ['Take', 'Taking', 'the second street on the right'],
    ['Stop', 'Stopping', 'next to the bank'],
    ['Follow', 'Following', 'the signs to the museum'],
  ] as const) {
    out.push(
      choice(
        `How do I get there? ___ ${rest}.`,
        verb,
        [verb === 'Cross' ? 'Crosses' : `${verb}s`, ing, `To ${verb.toLowerCase()}`],
        'כשנותנים הוראות דרך פותחים בפועל בצורת הבסיס, בלי נושא.',
      ),
    )
  }
  for (const [name, verb, ing, rest] of [
    ['Dan', 'open', 'opening', 'your book'],
    ['Noa', 'close', 'closing', 'the window'],
    ['Tom', 'read', 'reading', 'the first line'],
    ['Maya', 'write', 'writing', 'your name'],
    ['Ron', 'clean', 'cleaning', 'the board'],
    ['Yael', 'bring', 'bringing', 'me the ball'],
    ['Omar', 'answer', 'answering', 'the question'],
  ] as const) {
    out.push(
      choice(
        `${name}, please ___ ${rest}.`,
        verb,
        [`${verb}s`, ing, `to ${verb}`],
        'גם כשפונים לאדם אחד בשמו, בציווי הפועל בצורת הבסיס, בלי s.',
      ),
    )
  }
  for (const line of [
    'touch the stove! It is hot',
    'run near the pool! It is wet',
    'open the door! The dog is outside',
    'eat that! It is old',
    'be late! The bus leaves at eight',
    'forget your keys! They are on the table',
    'worry! Everything is fine',
  ]) {
    out.push(choice(`___ ${line}.`, "Don't", ["Doesn't", 'Not', 'No'], "כדי לומר למישהו לא לעשות משהו פותחים ב-Don't."))
  }
  for (const [verb, ing, rest] of [
    ['run', 'running', 'in the hallway'],
    ['shout', 'shouting', 'in class'],
    ['feed', 'feeding', 'the monkeys'],
    ['use', 'using', 'your phone now'],
    ['sit', 'sitting', 'on the table'],
    ['swim', 'swimming', 'here'],
  ] as const) {
    out.push(choice(`Don't ___ ${rest}!`, verb, [ing, `${verb}s`, `to ${verb}`], "אחרי Don't בא פועל בצורת הבסיס."))
  }
  for (const [why, verb, ing, rest] of [
    ["I'm hungry.", 'eat', 'eating', 'something'],
    ["It's hot today.", 'go', 'going', 'to the beach'],
    ['The room is a mess.', 'clean', 'cleaning', 'it together'],
    ["We're tired.", 'take', 'taking', 'a break'],
    ["I'm bored.", 'play', 'playing', 'a game'],
    ["It's Dana's birthday.", 'bake', 'baking', 'a cake'],
  ] as const) {
    out.push(
      choice(
        `${why} Let's ___ ${rest}!`,
        verb,
        [ing, verb === 'go' ? 'goes' : `${verb}s`, `to ${verb}`],
        "אחרי Let's (בואו) בא פועל בצורת הבסיס, בלי to.",
      ),
    )
  }
  for (const rest of ['watch a movie tonight', 'go home together', 'ask the teacher', 'play outside']) {
    out.push(choice(`I have an idea! ___ ${rest}!`, "Let's", ['Let', 'Lets to', 'Let we'], "כדי להציע משהו לעשות ביחד אומרים Let's, עם גרש."))
  }
  for (const [why, rest] of [
    ["It's too cold.", 'swim today'],
    ["It's late.", 'watch another movie'],
    ["It's raining.", 'walk home'],
    ['This cafe is expensive.', 'eat here'],
  ] as const) {
    out.push(choice(`${why} Let's ___ ${rest}.`, 'not', ['no', "doesn't", "isn't"], "הצעה לא לעשות משהו: Let's not ואז הפועל."))
  }
  for (const line of ['careful! The floor is wet', 'quiet, please! The baby is sleeping', 'nice to your little sister', 'ready at seven, please']) {
    out.push(choice(`___ ${line}.`, 'Be', ['Are', 'Is', 'Being'], 'הציווי של am / is / are הוא Be.'))
  }
  out.push(
    order('Turn left at the corner', 'הוראה מתחילה בפועל, ואחריו הכיוון והמקום.'),
    order('Put your phone in the bag', 'ציווי מתחיל בפועל, בלי נושא לפניו.'),
    order('Write your name on the board', 'ציווי מתחיל בפועל, בלי נושא לפניו.'),
  )
  return pack('imperatives', out)
}

function sequencing(): Question[] {
  const out: Question[] = []
  const tasks = [
    ['boil the water', 'add the tea bag', 'drink your tea'],
    ['mix the eggs and the flour', 'put the cake in the oven', 'eat the cake'],
    ['open the box', 'read the instructions', 'play the game'],
    ['write your name', 'answer the questions', 'give the test to the teacher'],
    ['wash the vegetables', 'cut them', 'serve the salad'],
    ['choose a book', 'show your card', 'take the book home'],
    ['put on your helmet', 'get on the bike', 'ride to the park'],
    ['turn on the computer', 'type the password', 'send the email'],
  ] as const
  for (const [a, b, c] of tasks) {
    out.push(
      choice(`___, ${a}. Then, ${b}. After that, ${c}.`, 'First', ['Finally', 'After that', 'Than'], 'הצעד שפותח את ההוראות מתחיל ב-First.'),
      choice(`First, ${a}. ___, ${b}. Finally, ${c}.`, 'After that', ['First', 'Finally', 'Before'], 'צעד באמצע, בין First ל-Finally: After that (או Then).'),
      choice(`First, ${a}. Then, ${b}. ___, ${c}. That is all!`, 'Finally', ['First', 'Before', 'Because'], 'הצעד האחרון מתחיל ב-Finally.'),
    )
  }
  for (const [a, b] of [
    ['We had dinner', 'we went to the movies'],
    ['I finished my homework', 'I called Dana'],
    ['The bell rang', 'the lesson started'],
    ['He got up', 'he took a shower'],
    ['They bought tickets', 'they found their seats'],
    ['She fed the dog', 'she took him for a walk'],
  ] as const) {
    out.push(choice(`First, ${a[0] === 'I' ? a : a[0].toLowerCase() + a.slice(1)}, and ___ ${b}.`, 'then', ['than', 'them', 'that'], 'המילה then פירושה "אחר כך". than משמשת רק להשוואה.'))
  }
  for (const [a, b] of [
    ['We visited the museum', 'we ate lunch'],
    ['Tom cleaned his room', 'he went out'],
    ['I read the text twice', 'I answered the questions'],
    ['The team practiced for an hour', 'they played a match'],
    ['Maya painted the picture', 'she showed it to us'],
  ] as const) {
    out.push(choice(`${a}. After ___, ${b}.`, 'that', ['then', 'than', 'of'], 'הביטוי After that פותח משפט חדש: "אחרי זה".'))
  }
  for (const line of ['check that you have your passport', 'read all the questions', 'turn off the electricity', 'wash your hands']) {
    out.push(choice(`___ of all, ${line}.`, 'First', ['Finally', 'Then', 'Than'], 'הביטוי First of all פירושו "קודם כול".'))
  }
  out.push(
    order('First we ate lunch together', 'מילת הסדר באה בתחילת המשפט, ואחריה נושא ופועל.'),
    order('Then she opened the door', 'מילת הסדר באה בתחילת המשפט, ואחריה נושא ופועל.'),
    order('Finally they found the key', 'מילת הסדר באה בתחילת המשפט, ואחריה נושא ופועל.'),
  )
  return pack('sequencing', out)
}

function describingNouns(): Question[] {
  const out: Question[] = []
  for (const [before, a, b, after] of [
    ['We are waiting at the', 'bus', 'stop', ''],
    ['Dan is playing in a', 'football', 'match', ''],
    ['I left my book in my', 'school', 'bag', ''],
    ['Dana is having a', 'birthday', 'party', ' on Friday'],
    ['We meet at the', 'train', 'station', ''],
    ['He plays a new', 'computer', 'game', ''],
    ['I need a', 'tennis', 'racket', ''],
    ['We talked about the', 'summer', 'vacation', ''],
    ['She is reading a', 'history', 'book', ''],
  ] as const) {
    out.push(
      choice(
        `${before} ___${after}.`,
        `${a} ${b}`,
        [`${b} ${a}`, `${b} the ${a}`, `${a}s ${b}`],
        'שם עצם יכול לתאר שם עצם אחר. בעברית המתאר בא אחרי, ובאנגלית הוא בא לפני.',
      ),
    )
  }
  for (const [one, place] of [['shoe', 'shop'], ['toy', 'store'], ['flower', 'garden'], ['vegetable', 'soup'], ['apple', 'pie'], ['picture', 'book']] as const) {
    out.push(
      choice(
        `This is a wonderful ___.`,
        `${one} ${place}`,
        [`${one}s ${place}`, `${place} ${one}s`, `${place} ${one}`],
        'שם העצם שמתאר נשאר ביחיד, גם אם מדובר בהרבה.',
      ),
    )
  }
  for (const [a, b, x, y] of [
    ['race', 'car', 'shoe', 'tree'],
    ['car', 'race', 'driver', 'road'],
    ['chocolate', 'milk', 'cookie', 'cup'],
    ['milk', 'chocolate', 'glass', 'cow'],
    ['garden', 'flower', 'house', 'gate'],
    ['flower', 'garden', 'tree', 'bee'],
  ] as const) {
    out.push(choice(`A "${a} ${b}" is a kind of ___.`, b, [a, x, y], 'המילה האחרונה אומרת מה זה, והמילה שלפניה רק מתארת.'))
  }
  for (const [adj, noun] of [['big', 'eyes'], ['long', 'legs'], ['short', 'stories'], ['good', 'friends'], ['old', 'photos']] as const) {
    out.push(
      choice(
        `She has ___.`,
        `${adj} ${noun}`,
        [`${noun} ${adj}`, `${adj}s ${noun}`, `${noun} ${adj}s`],
        'שם התואר בא לפני שם העצם, ולא מקבל s ברבים.',
      ),
    )
  }
  for (const [size, color, noun] of [
    ['big', 'black', 'dog'],
    ['small', 'white', 'cat'],
    ['long', 'red', 'scarf'],
    ['tiny', 'green', 'frog'],
    ['large', 'blue', 'bag'],
    ['short', 'brown', 'coat'],
  ] as const) {
    out.push(
      choice(
        `Look! There is a ___ on the chair.`,
        `${size} ${color} ${noun}`,
        [`${color} ${size} ${noun}`, `${noun} ${size} ${color}`, `${size} ${noun} ${color}`],
        'כשיש כמה תארים: קודם גודל, אחר כך צבע, ובסוף שם העצם.',
      ),
    )
  }
  for (const [opinion, fact, noun] of [
    ['beautiful', 'old', 'house'],
    ['nice', 'new', 'car'],
    ['lovely', 'little', 'village'],
    ['wonderful', 'long', 'story'],
    ['strange', 'old', 'clock'],
  ] as const) {
    out.push(
      choice(
        `It is a ___.`,
        `${opinion} ${fact} ${noun}`,
        [`${fact} ${opinion} ${noun}`, `${noun} ${opinion} ${fact}`, `${opinion} ${noun} ${fact}`],
        'כשיש כמה תארים: קודם מה חושבים (יפה, נחמד), ואז עובדה כמו גודל או גיל.',
      ),
    )
  }
  out.push(
    order('She wore a long red dress', 'התארים באים לפני שם העצם: גודל, צבע, ואז הדבר.'),
    order('We watched a football match', 'שם העצם שמתאר (football) בא לפני שם העצם העיקרי.'),
    order('They live near the train station', 'שם העצם שמתאר (train) בא לפני שם העצם העיקרי.'),
    order('He found a small gold ring', 'התארים באים לפני שם העצם, והגודל ראשון.'),
  )
  return pack('describing-nouns', out)
}

function zeroArticle(): Question[] {
  const out: Question[] = []
  for (const [noun, rest] of [
    ['Sugar', 'is bad for your teeth'],
    ['Salt', 'makes food taste better'],
    ['Milk', 'is good for children'],
    ['Exercise', 'is good for your heart'],
    ['Water', 'is important for life'],
    ['Music', 'makes people happy'],
    ['Honey', 'is very sweet'],
  ] as const) {
    out.push(
      choice(
        `In general, ___ ${rest}.`,
        noun.toLowerCase(),
        [`the ${noun.toLowerCase()}`, `a ${noun.toLowerCase()}`, `${noun.toLowerCase()}s`],
        'מדברים על משהו שלא סופרים, באופן כללי, ולכן בלי the ובלי a.',
      ),
    )
  }
  for (const [one, rest] of [
    ['dolphin', 'are very clever'],
    ['dog', 'love people'],
    ['car', 'make the air dirty'],
    ['teacher', 'work hard'],
    ['phone', 'are expensive'],
    ['bird', 'build nests'],
    ['book', 'teach us a lot'],
  ] as const) {
    out.push(
      choice(
        `In general, ___ ${rest}.`,
        `${one}s`,
        [`the ${one}`, `a ${one}s`, one],
        'מדברים על כל הסוג באופן כללי, ולכן רבים בלי the.',
      ),
    )
  }
  for (const [noun, rest] of [
    ['water', 'in this glass is cold'],
    ['cookies', 'on this table are for you'],
    ['music', 'at the party last night was too loud'],
    ['books', 'in my bag are heavy'],
    ['milk', 'in our fridge is old'],
    ['students', 'in my class are funny'],
  ] as const) {
    out.push(
      choice(
        `___ ${noun} ${rest}.`,
        'The',
        ['A', 'An', 'Every'],
        'כאן מדובר במשהו מסוים שיודעים איפה הוא, ולכן צריך the.',
      ),
    )
  }
  for (const [q, noun] of [
    ['We play ___ after school.', 'tennis'],
    ['They play ___ in the yard.', 'basketball'],
    ['My cousins speak ___ at home.', 'French'],
    ['We learn ___ on Mondays.', 'English'],
    ['I eat ___ at seven every morning.', 'breakfast'],
    ['We usually have ___ at one.', 'lunch'],
    ['My favorite subject is ___.', 'history'],
  ] as const) {
    out.push(choice(q, noun, [`the ${noun}`, `a ${noun}`, `an ${noun}`], 'לפני ספורט, שפות, מקצועות לימוד וארוחות לא שמים the או a.'))
  }
  for (const [q, ok, wrongs] of [
    ['I am tired. I am going to ___.', 'bed', ['the bed', 'a bed', 'beds']],
    ['We go to school by ___.', 'bus', ['the bus', 'a bus', 'buses']],
    ['She goes to work by ___.', 'train', ['the train', 'a train', 'trains']],
    ['The lesson is over. Let\'s go ___.', 'home', ['to home', 'to the home', 'the home']],
    ['My grandparents came by ___.', 'car', ['the car', 'a car', 'cars']],
  ] as const) {
    out.push(choice(q, ok, [...wrongs], 'יש ביטויים קבועים בלי the: go to bed, go home, by bus, by car.'))
  }
  for (const [place, rest] of [
    ['Israel', 'is a small country'],
    ['France', 'is famous for its cheese'],
    ['Japan', 'is far from here'],
    ['Haifa', 'is near the sea'],
    ['Italy', 'is a beautiful country'],
  ] as const) {
    out.push(choice(`___ ${rest}.`, place, [`The ${place}`, `A ${place}`, `An ${place}`], 'לפני שמות של רוב המדינות והערים לא שמים the.'))
  }
  for (const [q, noun] of [
    ['My mom is ___.', 'doctor'],
    ['We have ___ at home.', 'cat'],
    ['Dan wants ___ for his birthday.', 'bike'],
    ['She is ___ at our school.', 'teacher'],
    ['There is ___ in the tree.', 'bird'],
  ] as const) {
    out.push(choice(q, `a ${noun}`, [noun, `an ${noun}`, `a ${noun}s`], 'דבר אחד שאפשר לספור לא יכול לעמוד לבד: צריך a.'))
  }
  out.push(
    order('Many people drink coffee', 'מדברים על קפה באופן כללי, ולכן בלי the.'),
    order('Most children love chocolate', 'מדברים על שוקולד באופן כללי, ולכן בלי the.'),
    order('Small birds eat seeds', 'מדברים על כל הסוג באופן כללי, ולכן בלי the.'),
  )
  return pack('zero-article', out)
}

function containers(): Question[] {
  const out: Question[] = []
  for (const [box, noun, wrongs] of [
    ['bottle', 'water', ['loaf', 'slice', 'bar']],
    ['loaf', 'bread', ['bottle', 'cup', 'glass']],
    ['cup', 'tea', ['slice', 'loaf', 'bar']],
    ['slice', 'pizza', ['bottle', 'cup', 'glass']],
    ['bar', 'chocolate', ['loaf', 'pair', 'crowd']],
    ['glass', 'orange juice', ['slice', 'loaf', 'piece']],
    ['bowl', 'soup', ['slice', 'loaf', 'bar']],
    ['jar', 'honey', ['slice', 'loaf', 'pair']],
    ['piece', 'paper', ['bottle', 'cup', 'glass']],
    ['piece', 'advice', ['bottle', 'loaf', 'glass']],
    ['pair', 'shoes', ['slice', 'loaf', 'bottle']],
  ] as const) {
    out.push(choice(`I need a ___ of ${noun}.`, box, [...wrongs], 'לכל דבר יש כלי או יחידה שמתאימים לו: a bottle of water, a loaf of bread.'))
  }
  for (const [one, many, noun] of [
    ['bottle', 'bottles', 'water'],
    ['cup', 'cups', 'coffee'],
    ['slice', 'slices', 'cheese'],
    ['bag', 'bags', 'rice'],
    ['piece', 'pieces', 'cake'],
    ['loaf', 'loaves', 'bread'],
  ] as const) {
    out.push(
      choice(`We need three ___ of ${noun}.`, many, [one, `${one}'s`, `a ${one}`], 'סופרים את הכלי ולא את מה שבתוכו, ולכן הכלי הוא זה שמקבל s.'),
    )
  }
  for (const [box, noun] of [['cup', 'tea'], ['bottle', 'milk'], ['bowl', 'rice'], ['slice', 'bread'], ['box', 'chocolates'], ['glass', 'juice']] as const) {
    out.push(choice(`Can I have a ${box} ___ ${noun}, please?`, 'of', ['to', 'a', 'by'], 'בין הכלי לבין מה שבתוכו תמיד בא of.'))
  }
  for (const [boxes, noun] of [
    ['glasses', 'milk'],
    ['bottles', 'water'],
    ['bowls', 'soup'],
    ['slices', 'bread'],
    ['cups', 'coffee'],
    ['bags', 'sugar'],
  ] as const) {
    out.push(choice(`There are two ${boxes} of ___ on the table.`, noun, [`${noun}s`, `a ${noun}`, `the ${noun}s`], 'דבר שלא סופרים נשאר בלי s, גם כשיש כמה כלים.'))
  }
  for (const [box, one] of [['bag', 'apple'], ['box', 'egg'], ['basket', 'orange'], ['packet', 'cookie'], ['bunch', 'flower']] as const) {
    out.push(choice(`She bought a ${box} of ___.`, `${one}s`, [one, `an ${one}`, `${one}'s`], 'דברים שסופרים באים ברבים אחרי הכלי: a bag of apples.'))
  }
  for (const noun of ['help', 'time', 'luck', 'salt']) {
    out.push(choice(`We just need a little ___ of ${noun}.`, 'bit', ['few', 'many', 'much'], 'הביטוי a little bit of פירושו "קצת", עם דברים שלא סופרים.'))
  }
  for (const noun of ['milk', 'money', 'sugar', 'water', 'time']) {
    out.push(choice(`I have a ___ ${noun}, but not much.`, 'little', ['few', 'many', 'bit'], 'עם דברים שלא סופרים אומרים a little, או a bit of.'))
  }
  for (const boxes of ['bottles of water', 'slices of pizza', 'cups of tea', 'bags of rice']) {
    out.push(choice(`How ___ ${boxes} do we need?`, 'many', ['much', 'lot', 'little'], 'את הכלים אפשר לספור, ולכן שואלים How many.'))
  }
  out.push(
    order('We drank two bottles of juice', 'הסדר: מספר, כלי, of, ומה שבתוכו.'),
    order('Dan bought three bags of rice', 'הסדר: מספר, כלי, of, ומה שבתוכו.'),
    order('She ate one slice of pizza', 'הסדר: מספר, כלי, of, ומה שבתוכו.'),
  )
  return pack('containers', out)
}

/** Building blocks the Ministry's grammar bands list for grades 4-9, plus containers from the high-school band. */
export const foundations: Record<string, () => Question[]> = {
  plurals,
  imperatives,
  sequencing,
  'describing-nouns': describingNouns,
  'zero-article': zeroArticle,
  containers,
}
