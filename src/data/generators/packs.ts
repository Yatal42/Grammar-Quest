import type { Question } from '../topics'
import { GRADES, type Grade } from '../topics'
import { VOCABULARY, wordLevel, type Word } from '../vocabulary'
import { school6, school9 } from '../vocab/school'
import { choice } from './make'

/** Every word both ways: read the English, and find the English for the Hebrew. */
function words(all: Word[]): Question[] {
  // Hebrew infinitives start with ל, so verbs are mixed with verbs to keep the answer from standing out.
  const verb = (he: string) => /^ל[^\s]{3,}/.test(he)
  return all.flatMap((word, i) => {
    const wrong: Word[] = []
    const others = [...all.slice(i + 1), ...all.slice(0, i)]
    const pool = [
      ...others.filter((o) => verb(o.he) === verb(word.he)),
      ...others.filter((o) => verb(o.he) !== verb(word.he)),
    ]
    const step = i % 3
    for (const o of [...pool.slice(step), ...pool.slice(0, step)]) {
      if (o.he === word.he || wrong.some((x) => x.he === o.he)) continue
      wrong.push(o)
      if (wrong.length === 3) break
    }
    const e = `${word.he} = ${word.en}.`
    return [
      choice(`${word.en} = ___`, word.he, wrong.map((o) => o.he), e),
      choice(`${word.he} = ___`, word.en, wrong.map((o) => o.en), e),
    ]
  })
}

/** Plot questions on Saki's story, for the literature part of the test. */
function openWindow(): Question[] {
  return [
    choice('Mr. Nuttel came to the country to cure his ___.', 'nerves', ['leg', 'cough', 'eyes'], 'הוא הגיע לכפר כדי להירגע ולרפא את העצבים שלו.'),
    choice("Mr. Nuttel's ___ gave him letters to people she knew.", 'sister', ['mother', 'doctor', 'niece'], 'אחותו נתנה לו מכתבי היכרות לאנשים שהכירה שם.'),
    choice("Vera is Mrs. Sappleton's ___.", 'niece', ['daughter', 'sister', 'friend'], 'ורה היא האחיינית של גברת סאפלטון.'),
    choice('Vera is ___ years old.', 'fifteen', ['five', 'ten', 'thirty'], 'ורה היא נערה בת חמש עשרה, בטוחה מאוד בעצמה.'),
    choice('Vera first checks that Mr. Nuttel knows ___ about her aunt.', 'almost nothing', ['everything', 'a secret', 'a sad story'], 'רק כשהיא מבינה שהוא לא יודע כמעט כלום, היא יכולה להמציא סיפור.'),
    choice('Vera says that her uncle went out to ___ three years ago.', 'hunt', ['swim', 'work', 'shop'], 'לפי הסיפור של ורה, הם יצאו לצוד ולא חזרו.'),
    choice("Mrs. Sappleton's husband went out with her two ___.", 'brothers', ['sons', 'cousins', 'neighbors'], 'הבעל יצא עם שני האחים הצעירים שלה.'),
    choice('Vera says the men died in a ___.', 'bog', ['fire', 'car', 'river'], 'לפי ורה, הם טבעו בביצה (bog), אדמה בוצית ומסוכנת.'),
    choice('Vera says her aunt keeps the window open because she thinks the men will ___.', 'come back', ['call her', 'close it', 'sing'], 'לפי ורה, הדודה מאמינה שהם עוד יחזרו דרך החלון.'),
    choice('The men went out with a small brown ___.', 'dog', ['cat', 'bag', 'horse'], 'איתם היה כלב ספנייל חום קטן.'),
    choice('Mrs. Sappleton talks happily about ___.', 'hunting', ['cooking', 'music', 'school'], 'היא מדברת בשמחה על ציד, ומר נאטל חושב שזה נורא.'),
    choice('Mr. Nuttel talks to Mrs. Sappleton about his ___.', 'illness', ['job', 'family', 'house'], 'הוא מספר לה על המחלות שלו, והיא מפהקת משעמום.'),
    choice('When the men come back, Vera pretends to be ___.', 'terrified', ['happy', 'asleep', 'angry'], 'ורה מעמידה פנים שהיא מבועתת, כדי שהוא יאמין לסיפור.'),
    choice('When Mr. Nuttel sees the men, he ___.', 'runs away', ['says hello', 'laughs', 'falls asleep'], 'הוא חושב שהוא רואה רוחות רפאים ובורח.'),
    choice('Mr. Nuttel thinks that the men are ___.', 'ghosts', ['thieves', 'doctors', 'soldiers'], 'הוא האמין לוורה שהם מתו, ולכן חשב שהם רוחות.'),
    choice('In fact, the men went out hunting ___.', 'that same day', ['three years ago', 'last winter', 'a month ago'], 'הם פשוט יצאו לציד באותו יום וחזרו הביתה.'),
    choice('Vera tells her family that Mr. Nuttel is afraid of ___.', 'dogs', ['windows', 'guns', 'girls'], 'ורה ממציאה עוד סיפור: שהוא מפחד מכלבים.'),
    choice('The story shows that Vera is good at ___.', 'making up stories', ['hunting', 'curing people', 'closing windows'], 'ורה טובה בהמצאת סיפורים ברגע. זו ההפתעה שבסוף.'),
  ]
}

/** The school's own list where we have one, else the dictionary words at that level. */
function wordsOf(grade: Grade): Word[] {
  if (grade === 6) return school6.words
  if (grade === 9) return school9.words
  const seen = new Set<string>()
  return VOCABULARY.flatMap((category) => category.words).filter((word) => {
    // Notes in parentheses and slashes would give the answer away or read as two blanks.
    if (wordLevel(word) !== grade || / \/ |\(/.test(word.en + word.he) || seen.has(word.en)) return false
    seen.add(word.en)
    return true
  })
}

export const packs: Record<string, () => Question[]> = {
  ...Object.fromEntries(GRADES.map((grade) => [`words-${grade}`, () => words(wordsOf(grade))])),
  'open-window': openWindow,
}
