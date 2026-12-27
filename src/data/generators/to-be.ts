import type { Question } from '../topics'
import { choice, pack } from './make'

type Row = [question: string, correct: string]

/** One skill: many sentences that share a rule and an explanation per answer. */
function skill(rows: Row[], options: string[], why: Record<string, string>): Question[] {
  return rows.map(([q, correct]) =>
    choice(q, correct, options.filter((o) => o !== correct).slice(0, 3), why[correct]),
  )
}

function toBe(): Question[] {
  return pack('to-be', [
    ...skill(
      [
        ['I ___ a student.', 'am'],
        ['I ___ very happy today.', 'am'],
        ['I ___ from Israel.', 'am'],
        ['I ___ in the kitchen.', 'am'],
        ['She ___ my sister.', 'is'],
        ['He ___ a good player.', 'is'],
        ['It ___ cold outside.', 'is'],
        ['She ___ at the library now.', 'is'],
        ['You ___ my best friend.', 'are'],
        ['We ___ in the same class.', 'are'],
        ['They ___ on the bus.', 'are'],
        ['We ___ ready for the test.', 'are'],
      ],
      ['am', 'is', 'are', 'be'],
      {
        am: 'עם I תמיד אומרים am.',
        is: 'עם he / she / it אומרים is.',
        are: 'עם you / we / they אומרים are.',
      },
    ),
    ...skill(
      [
        ['My brother ___ tall.', 'is'],
        ['The pizza ___ hot.', 'is'],
        ['Dana ___ in the garden.', 'is'],
        ['Our teacher ___ very funny.', 'is'],
        ['My hair ___ long.', 'is'],
        ['The homework ___ easy.', 'is'],
        ['My parents ___ at work.', 'are'],
        ['Noa and Tom ___ good friends.', 'are'],
        ['The children ___ hungry.', 'are'],
        ['These shoes ___ new.', 'are'],
        ['My friends and I ___ in the park.', 'are'],
        ['The boys in my class ___ nice.', 'are'],
      ],
      ['is', 'are', 'am', 'be'],
      {
        is: 'הנושא הוא דבר אחד או אדם אחד, כמו he / she / it, ולכן is.',
        are: 'הנושא הוא יותר מאחד, כמו they או we, ולכן are.',
      },
    ),
    ...skill(
      [
        ['I ___ tired. I want to play!', 'am not'],
        ['I ___ a teacher. I am a student.', 'am not'],
        ['She ___ at home. She is at school.', "isn't"],
        ['The water ___ hot. It is cold.', "isn't"],
        ['My dad ___ a doctor. He is a cook.', "isn't"],
        ['This book ___ boring. I love it!', "isn't"],
        ['We ___ late. We have time.', "aren't"],
        ['They ___ from London. They are from Paris.', "aren't"],
        ['The windows ___ clean. They are dirty.', "aren't"],
        ['You ___ short. You are tall!', "aren't"],
      ],
      ['am not', "isn't", "aren't", "don't"],
      {
        'am not': 'שלילה עם I: am not. אין קיצור amn\'t.',
        "isn't": "שלילה עם he / she / it: isn't. לא משתמשים ב-don't או doesn't עם be.",
        "aren't": "שלילה עם you / we / they: aren't. לא משתמשים ב-don't עם be.",
      },
    ),
    ...skill(
      [
        ['___ you hungry?', 'Are'],
        ['___ they in your class?', 'Are'],
        ['___ your friends at the party?', 'Are'],
        ['___ we ready to go?', 'Are'],
        ['___ she your cousin?', 'Is'],
        ['___ it cold in the room?', 'Is'],
        ['___ your dad a teacher?', 'Is'],
        ['___ the shop open today?', 'Is'],
        ['___ I late for the lesson?', 'Am'],
        ['___ I in the right room?', 'Am'],
      ],
      ['Are', 'Is', 'Am', 'Do'],
      {
        Are: 'בשאלה be עובר להתחלה. עם you / we / they או רבים: Are.',
        Is: 'בשאלה be עובר להתחלה. עם he / she / it או יחיד: Is.',
        Am: 'בשאלה be עובר להתחלה. עם I: Am.',
      },
    ),
    ...skill(
      [
        ['Where ___ my shoes?', 'are'],
        ['Why ___ you sad?', 'are'],
        ['Who ___ those girls?', 'are'],
        ['How ___ your parents?', 'are'],
        ['What ___ your name?', 'is'],
        ['How old ___ your brother?', 'is'],
        ['Where ___ the bus stop?', 'is'],
        ['What color ___ your bag?', 'is'],
      ],
      ['are', 'is', 'am', 'do'],
      {
        are: 'אחרי מילת השאלה be מתאים לנושא שאחריו: כאן you או רבים, ולכן are.',
        is: 'אחרי מילת השאלה be מתאים לנושא שאחריו: כאן יחיד, ולכן is.',
      },
    ),
    ...skill(
      [
        ['The fridge ___ in the kitchen.', 'is'],
        ['The towel ___ blue and pink.', 'is'],
        ['My bedroom ___ upstairs.', 'is'],
        ['The living room ___ big and comfortable.', 'is'],
        ['The stairs ___ next to the kitchen.', 'are'],
        ['The plates ___ on the table.', 'are'],
        ['The bedrooms ___ tidy.', 'are'],
        ['The spoons and forks ___ in the drawer.', 'are'],
      ],
      ['is', 'are', 'am', 'be'],
      {
        is: 'חפץ אחד או חדר אחד: is.',
        are: 'יותר מחפץ אחד: are.',
      },
    ),
    ...skill(
      [
        ['The dog ___ in the bath. It is in the garden.', "isn't"],
        ['My room ___ tidy. My clothes are on the floor!', "isn't"],
        ['The swimming pool ___ big. It is very little.', "isn't"],
        ['The towels ___ pink. They are purple.', "aren't"],
        ['The bedrooms ___ downstairs. They are upstairs.', "aren't"],
        ['The dishes ___ in the drawer. They are on the table.', "aren't"],
      ],
      ["isn't", "aren't", 'am not', "don't"],
      {
        "isn't": "המשפט השני מראה שזה לא נכון, והנושא יחיד: isn't.",
        "aren't": "המשפט השני מראה שזה לא נכון, והנושא ברבים: aren't.",
      },
    ),
    choice('Are you tired? Yes, ___.', 'I am', ["I'm", 'I are', 'you am'], 'תשובה קצרה עם Yes לא מקצרים: Yes, I am.'),
    choice('Is it cold today? Yes, ___.', 'it is', ["it's", 'it does', 'they are'], 'תשובה קצרה עם Yes לא מקצרים: Yes, it is.'),
    choice('Are they students? Yes, ___.', 'they are', ["they're", 'they do', 'he is'], 'תשובה קצרה עם Yes לא מקצרים: Yes, they are.'),
    choice('Is Maya your friend? Yes, ___.', 'she is', ["she's", 'she does', 'he is'], 'תשובה קצרה עם Yes לא מקצרים: Yes, she is.'),
    choice('Is Tom at home? No, ___.', "he isn't", ["he doesn't", "he aren't", "she isn't"], "שאלה עם Is מקבלת תשובה עם isn't."),
    choice('Is the test hard? No, ___.', "it isn't", ["it doesn't", "it aren't", "they isn't"], "שאלה עם Is מקבלת תשובה עם isn't."),
    choice('Are your parents at work? No, ___.', "they aren't", ["they don't", "they isn't", "he aren't"], "שאלה עם Are מקבלת תשובה עם aren't, לא עם don't."),
    choice('Are you angry? No, ___.', "I'm not", ["I don't", "I isn't", "I aren't"], "תשובה קצרה שלילית עם I: No, I'm not."),
    choice('___ my best friend. I love her.', "She's", ['Her', 'She', 'His'], "כאן She's הוא קיצור של She is. Her זה 'שלה'."),
    choice('___ my favorite teacher, Mr. Levi!', "You're", ['Your', 'You', 'You is'], "כאן You're הוא קיצור של You are. Your זה 'שלך'."),
    choice('Dan and Gil are new here. ___ from Haifa.', "They're", ['Their', 'They', 'There'], "כאן They're הוא קיצור של They are. Their זה 'שלהם'."),
    choice('I love this song. ___ so good!', "It's", ['Its', 'It', "They're"], "כאן It's הוא קיצור של It is. Its זה 'שלו'."),
    choice('Hi! ___ Noa, and this is my dog.', "I'm", ['I', 'My', 'Me'], "כאן I'm הוא קיצור של I am. חייבים את ה-be."),
    choice('This is my dad. ___ a police officer.', "He's", ['His', 'He', 'Him'], "כאן He's הוא קיצור של He is. His זה 'שלו'."),
    choice('I ___ thirteen years old.', 'am', ['have', 'has', 'is'], 'גיל באנגלית אומרים עם be: I am thirteen.'),
    choice('My sister ___ ten years old.', 'is', ['has', 'have', 'are'], 'גיל באנגלית אומרים עם be: She is ten.'),
    choice('Can I have a sandwich? I ___ hungry.', 'am', ['have', 'do', 'is'], 'רעב וצמא באנגלית הם תארים, ולכן באים עם be.'),
    choice('My little brother ___ afraid of dogs.', 'is', ['has', 'does', 'are'], 'כאן afraid הוא תואר, ולכן צריך be: is afraid.'),
    choice('You ___ right! The answer is five.', 'are', ['have', 'do', 'is'], "צודק באנגלית זה be + right: You are right."),
    choice('I ___ football every Friday.', 'play', ['am play', 'is play', 'are play'], 'יש כבר פועל (play), ולכן לא מוסיפים am / is / are.'),
    choice('We ___ English at school.', 'learn', ['are learn', 'is learn', 'am learn'], 'יש כבר פועל (learn), ולכן לא מוסיפים are.'),
    choice('They ___ pizza very much.', 'like', ['are like', 'is like', 'be like'], 'יש כבר פועל (like), ולכן לא מוסיפים are.'),
    choice('I ___ twelve and my sister ___ nine.', 'am / is', ['is / am', 'am / are', 'are / is'], 'כאן I הולך עם am, ו-my sister (she) הולך עם is.'),
    choice('My mom ___ at work, but my brothers ___ at home.', 'is / are', ['are / is', 'is / is', 'am / are'], 'כאן mom היא יחיד: is. brothers הם רבים: are.'),
    choice('The dog ___ big, but the cats ___ small.', 'is / are', ['are / is', 'is / is', 'are / are'], 'כאן dog הוא יחיד: is. cats הם רבים: are.'),
    choice('You ___ tall, and he ___ short.', 'are / is', ['is / are', 'are / are', 'am / is'], 'כאן you הולך עם are, ו-he הולך עם is.'),
  ])
}

function wasWere(): Question[] {
  return pack('was-were', [
    ...skill(
      [
        ['I ___ at home yesterday.', 'was'],
        ['She ___ sick last week.', 'was'],
        ['The movie last night ___ great.', 'was'],
        ['My grandpa ___ a pilot many years ago.', 'was'],
        ['It ___ very hot last summer.', 'was'],
        ['You ___ late yesterday.', 'were'],
        ['We ___ in Eilat last summer.', 'were'],
        ['My friends ___ at the party last night.', 'were'],
        ['The tickets ___ cheap last year.', 'were'],
        ['Tom and Dana ___ in my class last year.', 'were'],
      ],
      ['was', 'were', 'did', 'be'],
      {
        was: 'בעבר, עם I / he / she / it אומרים was.',
        were: 'בעבר, עם you / we / they או רבים אומרים were.',
      },
    ),
    ...skill(
      [
        ['I ___ at school yesterday. I was sick.', "wasn't"],
        ['The food last night ___ good. It was cold.', "wasn't"],
        ['Dan ___ at practice yesterday.', "wasn't"],
        ['The test last week ___ hard.', "wasn't"],
        ['We ___ at home last weekend.', "weren't"],
        ['The shops ___ busy last Saturday.', "weren't"],
        ['They ___ happy after the game yesterday.', "weren't"],
        ['You ___ in class yesterday. Where were you?', "weren't"],
      ],
      ["wasn't", "weren't", "didn't", "don't"],
      {
        "wasn't": "שלילה בעבר עם I / he / she / it: wasn't. לא משתמשים ב-didn't עם be.",
        "weren't": "שלילה בעבר עם you / we / they: weren't. לא משתמשים ב-didn't עם be.",
      },
    ),
    ...skill(
      [
        ['___ you at the beach yesterday?', 'Were'],
        ['___ they at the concert last night?', 'Were'],
        ['___ your parents angry last night?', 'Were'],
        ['___ the shops busy last night?', 'Were'],
        ['___ she at the party last week?', 'Was'],
        ['___ the film good last night?', 'Was'],
        ['___ your brother at home yesterday?', 'Was'],
        ['___ it cold in London last week?', 'Was'],
      ],
      ['Were', 'Was', 'Did', 'Do'],
      {
        Were: 'שאלה בעבר עם you / we / they או רבים מתחילה ב-Were, לא ב-Did.',
        Was: 'שאלה בעבר עם he / she / it או יחיד מתחילה ב-Was, לא ב-Did.',
      },
    ),
    ...skill(
      [
        ['Where ___ you last night?', 'were'],
        ['Why ___ they late yesterday?', 'were'],
        ['How ___ your holidays last year?', 'were'],
        ['How ___ the party last night?', 'was'],
        ['Who ___ at the door five minutes ago?', 'was'],
        ['What ___ the score in the game yesterday?', 'was'],
      ],
      ['were', 'was', 'did', 'do'],
      {
        were: 'אחרי מילת השאלה be מתאים לנושא: כאן you או רבים בעבר, ולכן were.',
        was: 'אחרי מילת השאלה be מתאים לנושא: כאן יחיד בעבר, ולכן was.',
      },
    ),
    choice('Were you at home yesterday? Yes, ___.', 'I was', ['I were', 'I did', 'I am'], 'השאלה עם you, אבל התשובה עם I: Yes, I was.'),
    choice('Were they late last night? Yes, ___.', 'they were', ['they was', 'they did', 'they are'], 'שאלה עם Were מקבלת תשובה עם were.'),
    choice('Was the film good? No, ___.', "it wasn't", ["it didn't", "it weren't", "it don't"], "שאלה עם Was מקבלת תשובה עם wasn't."),
    choice('Was Maya at school yesterday? Yes, ___.', 'she was', ['she were', 'she did', 'she is'], 'שאלה עם Was מקבלת תשובה עם was.'),
    choice('Were your friends there yesterday? No, ___.', "they weren't", ["they didn't", "they wasn't", "they aren't"], "שאלה עם Were מקבלת תשובה עם weren't."),
    choice('Today it ___ hot, but yesterday it ___ cold.', 'is / was', ['was / is', 'is / were', 'are / was'], 'כאן today זה הווה: is. yesterday זה עבר: was.'),
    choice('Last year I ___ eleven. Now I ___ twelve.', 'was / am', ['am / was', 'were / am', 'was / is'], 'כאן last year זה עבר: was. now זה הווה: am.'),
    choice('We ___ at school now, but an hour ago we ___ at home.', 'are / were', ['were / are', 'are / was', 'is / were'], 'כאן now זה הווה: are. an hour ago זה עבר: were.'),
    choice('He ___ short last year, but now he ___ tall!', 'was / is', ['is / was', 'were / is', 'was / are'], 'כאן last year זה עבר: was. now זה הווה: is.'),
    choice('The shoes ___ new last year, but now they ___ old.', 'were / are', ['are / were', 'was / are', 'were / is'], 'כאן shoes הם רבים. בעבר were, בהווה are.'),
    choice('I ___ born in Haifa.', 'was', ['am', 'were', 'did'], "המילה 'נולדתי' באנגלית היא תמיד בעבר: I was born."),
    choice('Where ___ you born?', 'were', ['are', 'was', 'did'], "הביטוי 'איפה נולדת' הוא be בעבר, ועם you אומרים were."),
    choice('The twins ___ born in 2014.', 'were', ['are', 'was', 'did'], "הביטוי 'נולדו' הוא be בעבר, וברבים אומרים were."),
  ])
}

export const toBeTopics: Record<string, () => Question[]> = {
  'to-be': toBe,
  'was-were': wasWere,
}
