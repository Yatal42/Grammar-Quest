import type { Question } from '../topics'
import { choice, order } from './make'

function can(): Question[] {
  return [
    ...['go to the bathroom', 'open the window', 'sit here', 'use your pen', 'leave early today', 'play outside'].map((act) =>
      choice(`___ I ${act}, please?`, 'Can', ['Do', 'Am', 'Does'], 'כשמבקשים רשות פותחים ב-Can I.'),
    ),
    ...['use your phone here', 'park here', 'eat in the library', 'swim in this lake', 'bring a dog inside'].map((act) =>
      choice(`You ___ ${act}. It is not allowed.`, "can't", ['can', "don't can", 'not can'], "כשמשהו אסור אפשר לומר can't, כמו mustn't."),
    ),
    ...['That bag looks heavy. ___ I carry it for you?', 'You look lost. ___ I help you?', 'You look thirsty. ___ I bring you some water?', 'It is dark here. ___ I turn on the light for you?'].map((q) =>
      choice(q, 'Can', ['Does', 'Am', 'Have'], 'כשמציעים עזרה למישהו פותחים ב-Can I.'),
    ),
  ]
}

function modals(): Question[] {
  return [
    ...([
      ['come', 'coming', 'came', 'to my party'],
      ['join', 'joining', 'joined', 'our team'],
      ['eat', 'eating', 'ate', 'with us tonight'],
      ['see', 'seeing', 'saw', 'a movie on Friday'],
      ['go', 'going', 'went', 'to the beach with me'],
    ] as const).map(([base, ing, past, rest]) =>
      choice(`Would you like ___ ${rest}?`, `to ${base}`, [base, ing, past], 'הזמנה מנומסת: Would you like ואחריו to ופועל בסיסי.'),
    ),
    ...['a cup of tea', 'to dance', 'to come with us', 'some cake'].map((thing) =>
      choice(`___ you like ${thing}? Yes, please!`, 'Would', ['Are', 'Have', 'Should'], 'כשמזמינים או מציעים משהו פותחים ב-Would you like.'),
    ),
    ...['call a doctor', 'tell my parents', 'wear a coat', 'buy the blue one', 'say sorry'].map((act) =>
      choice(`What do you think? ___ I ${act}?`, 'Should', ['Am', 'Have', 'Does'], 'כשמבקשים עצה שואלים Should I.'),
    ),
    ...['I lost my wallet. What ___ I do?', 'I have two free hours. Where ___ I go?', 'The project is so big. How ___ I start?'].map((q) =>
      choice(q, 'should', ['am', 'have', 'does'], 'בשאלת עצה עם מילת שאלה: מילת השאלה, should, ואז הנושא.'),
    ),
  ]
}

function questionWords(): Question[] {
  return [
    ...([
      ['made', 'make', 'making', 'this cake', 'Maya did'],
      ['wrote', 'write', 'writing', 'this letter', 'My uncle did'],
      ['broke', 'break', 'breaking', 'the window', 'Tom did'],
      ['won', 'win', 'winning', 'the race', 'Dana did'],
      ['took', 'take', 'taking', 'my pen', 'Ron did'],
      ['ate', 'eat', 'eating', 'my sandwich', 'The dog did'],
    ] as const).map(([past, base, ing, thing, answer]) =>
      choice(`Who ___ ${thing}? ${answer}.`, past, [`did ${past}`, ing, `was ${base}`], 'כשהשאלה היא מי עשה, אין did: אחרי Who בא מיד הפועל בעבר.'),
    ),
    ...([
      ['knows', 'know', 'knowing', 'the answer'],
      ['lives', 'live', 'living', 'in this house'],
      ['wants', 'want', 'wanting', 'ice cream'],
      ['teaches', 'teach', 'teaching', 'you English'],
      ['drives', 'drive', 'driving', 'the bus'],
    ] as const).map(([s, base, ing, rest]) =>
      choice(`Who ___ ${rest}?`, s, [base, ing, `does ${s}`], 'כשהשאלה היא מי עושה, אין does: אחרי Who בא פועל עם s.'),
    ),
    ...['last night? There was a storm', 'to your leg? I fell off my bike', 'at school today? We had a party', 'to the car? It hit a tree'].map((rest) =>
      choice(`What ___ ${rest}.`, 'happened', ['did happened', 'happening', 'was happen'], 'השאלה "מה קרה?" נבנית בלי did: What happened?'),
    ),
  ]
}

function pastProgressive(): Question[] {
  return [
    ...['sleeping when I called', 'watching TV at nine', 'waiting for the bus when it rained', 'studying when the lights went out', 'talking to Dana when I saw you'].map((rest) =>
      choice(`___ you ${rest}?`, 'Were', ['Was', 'Did', 'Do'], 'שאלת כן / לא בעבר מתמשך: עם you ועם רבים פותחים ב-Were.'),
    ),
    ...([
      ['Dana', 'listening when the teacher spoke'],
      ['Tom', 'riding his bike when he fell'],
      ['your brother', 'cooking when the phone rang'],
      ['the baby', 'crying when you came home'],
      ['it', 'raining when you left'],
    ] as const).map(([who, rest]) =>
      choice(`___ ${who} ${rest}?`, 'Was', ['Were', 'Did', 'Does'], 'שאלת כן / לא בעבר מתמשך: עם he / she / it פותחים ב-Was.'),
    ),
    ...['sleeping', 'playing', 'reading', 'working'].map((ing) =>
      choice(`"Were you ${ing}?" "No, I ___."`, "wasn't", ["weren't", "didn't", "am not"], "תשובה קצרה בעבר מתמשך: No, I wasn't."),
    ),
    ...([
      ['They', 'listening when the teacher explained'],
      ['We', 'playing when the rain started'],
      ['The children', 'sleeping when we got home'],
      ['My parents', 'working at ten last night'],
      ['You', 'looking when I waved'],
    ] as const).map(([who, rest]) =>
      choice(`${who} ___ ${rest}.`, "weren't", ["wasn't", "didn't", "don't"], "שלילה בעבר מתמשך עם you ועם רבים: weren't ואז ing."),
    ),
    ...([
      ['Where', 'going when you met them'],
      ['Why', 'laughing when we came in'],
      ['Who', 'talking to when I saw them'],
      ['What', 'looking for in the garden'],
    ] as const).map(([word, rest]) =>
      choice(`${word} ___ they ${rest}?`, 'were', ['was', 'did', 'do'], 'שאלת מידע: מילת השאלה, was או were, ואז הנושא.'),
    ),
  ]
}

function relativeClauses(): Question[] {
  return [
    ...([
      ['My aunt', 'lives in Haifa', 'is a doctor'],
      ['Mr. Levi', 'teaches math', 'is very funny'],
      ['My best friend', 'loves animals', 'has three dogs'],
      ['Our coach', 'played for Israel', 'is very strict'],
      ['Dana', 'is only ten', 'speaks four languages'],
    ] as const).map(([who, extra, rest]) =>
      choice(`${who}, ___ ${extra}, ${rest}.`, 'who', ['that', 'which', 'where'], 'מידע נוסף על אדם, בין פסיקים: who. בין פסיקים לא משתמשים ב-that.'),
    ),
    ...([
      ['Our car', 'is ten years old', 'still works well'],
      ['This phone', 'was very expensive', 'is already broken'],
      ['The museum', 'opened last year', 'is free'],
      ['My bike', 'is blue', 'was a present'],
      ['Emojis', 'everyone uses', 'come from Japan'],
    ] as const).map(([thing, extra, rest]) =>
      choice(`${thing}, ___ ${extra}, ${rest}.`, 'which', ['that', 'who', 'where'], 'מידע נוסף על דבר, בין פסיקים: which. בין פסיקים לא משתמשים ב-that.'),
    ),
    ...([
      ['Eilat', 'we spent the summer', 'is very hot'],
      ['The library', 'I do my homework', 'closes at six'],
      ['London', 'my cousins live', 'is a huge city'],
    ] as const).map(([place, extra, rest]) =>
      choice(`${place}, ___ ${extra}, ${rest}.`, 'where', ['that', 'which', 'who'], 'מידע נוסף על מה שקורה במקום, בין פסיקים: where.'),
    ),
    ...([
      ['book', 'I', 'read'],
      ['movie', 'we', 'saw'],
      ['cake', 'she', 'made'],
      ['song', 'they', 'sang'],
      ['photo', 'he', 'took'],
      ['present', 'you', 'bought'],
    ] as const).map(([thing, who, verb]) =>
      choice(
        `The ${thing} ___ was great.`,
        `${who} ${verb}`,
        [`${who} ${verb} it`, `who ${who} ${verb}`, `${verb} ${who}`],
        'כשאחרי המילה המתוארת בא נושא חדש, אפשר להשמיט את that. לא מוסיפים it.',
      ),
    ),
  ]
}

function comparatives(): Question[] {
  return [
    ...([
      ['bag', 'heavy', 'heavier', 'heaviest'],
      ['room', 'big', 'bigger', 'biggest'],
      ['bike', 'fast', 'faster', 'fastest'],
      ['phone', 'old', 'older', 'oldest'],
      ['test', 'easy', 'easier', 'easiest'],
    ] as const).map(([noun, base, er, est]) =>
      choice(`My ${noun} is as ___ as yours.`, base, [er, est, `more ${base}`], 'בין as ל-as שם התואר נשאר בצורת הבסיס, בלי er.'),
    ),
    ...['tall', 'strong', 'funny', 'quiet', 'busy'].map((adj) =>
      choice(`I am not as ${adj} ___ my brother.`, 'as', ['than', 'then', 'from'], 'אומרים not as … as: "לא כל כך … כמו". than בא רק אחרי er או more.'),
    ),
  ]
}

function thereIs(): Question[] {
  return [
    ...['a storm', 'a party', 'a good film on TV', 'a lot of noise', 'an accident'].map((thing) =>
      choice(`There ___ ${thing} last night.`, 'was', ['were', 'is', 'are'], 'בעבר, לפני יחיד או משהו שלא סופרים: There was.'),
    ),
    ...['many people', 'two dogs', 'some new students', 'a few empty seats', 'three police cars'].map((thing) =>
      choice(`There ___ ${thing} there yesterday.`, 'were', ['was', 'is', 'are'], 'בעבר, לפני רבים: There were.'),
    ),
  ]
}

function passivePast(): Question[] {
  return [
    ...([
      ['Our school', 'painted', 'paint', 'It looks new'],
      ['The bridge', 'repaired', 'repair', 'We can use it again'],
      ['My bike', 'stolen', 'steal', 'I have to walk now'],
      ['The match', 'cancelled', 'cancel', 'We are staying home'],
      ['A new park', 'built', 'build', 'Children play there every day'],
    ] as const).map(([noun, v3, base, now]) =>
      choice(`${noun} ___. ${now}.`, `has been ${v3}`, [`has ${v3}`, `have been ${v3}`, `has been ${base}`], 'סביל בהווה מושלם, יחיד: has been ואז V3. התוצאה חשובה עכשיו.'),
    ),
    ...([
      ['The cookies', 'eaten', 'eat', 'There are none left'],
      ['The letters', 'sent', 'send', 'They will arrive soon'],
      ['The rooms', 'painted', 'paint', 'They look great'],
      ['Two trees', 'planted', 'plant', 'Come and see them'],
      ['The keys', 'found', 'find', 'We can go in'],
    ] as const).map(([noun, v3, base, now]) =>
      choice(`${noun} ___. ${now}.`, `have been ${v3}`, [`have ${v3}`, `has been ${v3}`, `have been ${base}`], 'סביל בהווה מושלם, רבים: have been ואז V3.'),
    ),
  ]
}

function gerunds(): Question[] {
  return [
    ...([
      ['Swimming', 'swim', 'is good for your body'],
      ['Reading', 'read', 'helps you learn new words'],
      ['Smoking', 'smoke', 'is bad for you'],
      ['Cooking', 'cook', 'is my favorite hobby'],
      ['Running', 'run', 'makes me tired'],
      ['Learning', 'learn', 'a language takes time'],
      ['Riding', 'ride', 'a bike is fun'],
    ] as const).map(([ing, base, rest]) => {
      const cap = base[0].toUpperCase() + base.slice(1)
      return choice(`___ ${rest}.`, ing, [cap, `${cap}s`, `Is ${base}`], 'כשהפעולה היא נושא המשפט, משתמשים בפועל עם ing.')
    }),
    ...['Reading books', 'Playing games', 'Drawing animals', 'Watching birds'].map((act) =>
      choice(`${act} ___ fun.`, 'is', ['are', 'am', 'be'], 'פעולה עם ing היא נושא יחיד, גם אם אחריה מילה ברבים: is.'),
    ),
    order('Swimming makes me happy', 'הפעולה עם ing היא הנושא, ולכן היא ראשונה.'),
  ]
}

function firstConditional(): Question[] {
  return [
    ...['help you with that', 'show you the way', 'call them for you', 'lend you my book', 'wait for you'].map((offer) =>
      choice(`If you ___, I can ${offer}.`, 'like', ['likes', 'will like', 'liked'], 'הצעה מנומסת: If you like (אם תרצה), ואז I can.'),
    ),
    ...['stay for dinner', 'sit next to me', 'come with us', 'use my computer'].map((offer) =>
      choice(`If you want, you ___ ${offer}.`, 'can', ['are', 'did', 'have'], 'אחרי If you want אפשר להציע משהו עם can ופועל בסיסי.'),
    ),
  ]
}

function timeClauses(): Question[] {
  return [
    ...['Wait here ___ I come back.', 'Stay in bed ___ you feel better.', 'We played outside ___ it got dark.', "Don't open your eyes ___ I tell you.", 'She studied ___ she knew all the words.'].map((q) =>
      choice(q, 'until', ['during', 'from', 'than'], 'המילה until פירושה "עד ש...": הפעולה נמשכת עד לרגע הזה.'),
    ),
    ...['I listened to music ___ I was running.', 'Dad cooked dinner ___ we were doing homework.', 'She hurt her leg ___ she was playing football.', 'They talked ___ they were waiting for the bus.', 'He fell asleep ___ he was watching TV.'].map((q) =>
      choice(q, 'while', ['during', 'from', 'than'], 'המילה while פירושה "בזמן ש...": שני הדברים קרו באותו זמן.'),
    ),
  ]
}

/** Rules from the Ministry's grammar bands that join topics which already exist. */
export const extraRules: Record<string, () => Question[]> = {
  can,
  modals,
  'question-words': questionWords,
  'past-progressive': pastProgressive,
  'relative-clauses': relativeClauses,
  comparatives,
  'there-is': thereIs,
  'passive-past': passivePast,
  'gerunds-infinitives': gerunds,
  'first-conditional': firstConditional,
  'time-clauses': timeClauses,
}
