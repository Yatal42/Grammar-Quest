import { TOPICS, type Topic } from './topics'

export type Place = 'kitchen' | 'garden' | 'class' | 'street'
export type BodyId = 'arrow' | 'mouth' | 'eye' | 'dash' | 'cloud' | 'box' | 'chef'

export type Mystery = {
  place: Place
  /** The mistake this topic's creature is named after, and what it should have been. */
  wrong: string
  right: string
  title: string
  intro: string
  body: BodyId
  color: number
}

type Row = [place: Place, wrong: string, right: string, title: string, intro: string]

const ROWS: Record<string, Row> = {
  'to-be': ['class', 'I is', 'I am', 'מי שיבש את כרטיסי השם?', 'בכל כרטיס כתוב משהו מוזר. מישהו כתב "I is" והלך.'],
  plurals: ['kitchen', 'mouses', 'mice', 'כמה עכברים היו במטבח?', 'אחד אמר mouse, אחר אמר mouses. הגבינה לא מחכה לתשובה.'],
  'present-simple': ['kitchen', 'she go', 'she goes', 'לאן נעלמה האות s?', 'כל בוקר נעלמת עוד s אחת. זה כבר הרגל.'],
  'question-words': ['street', 'When do you live?', 'Where do you live?', 'מי ערבב את השאלות?', 'שאלו איפה, וקיבלו תשובה על מתי. מישהו החליף את השלטים.'],
  'there-is': ['class', 'there is cats', 'there are cats', 'מה באמת יש בכיתה?', 'ברשימת הציוד רשום כיסא אחד. סופרים שלושים.'],
  pronouns: ['class', 'Her is', 'She is', 'מי זו היא?', 'מישהו החליף בין she ל-her, ואף אחד כבר לא יודע על מי מדברים.'],
  articles: ['kitchen', 'a apple', 'an apple', 'מי לקח את ה-n?', 'על השולחן היה an apple. עכשיו נשאר a apple, וזה נשמע רע.'],
  prepositions: ['kitchen', 'in Monday', 'on Monday', 'איפה החתול?', 'על השולחן, בשולחן או מתחת לשולחן? החתול מסרב להגיב.'],
  can: ['garden', 'cans play', 'can play', 'מי יודע לעשות מה?', 'בחוג הכישרונות מישהו הוסיף s ל-can. ההופעה נעצרה.'],
  imperatives: ['street', 'To turn left', 'Turn left', 'מי הפך את ההוראות?', 'השלטים ברחוב מבקשים דברים מוזרים. כולם פנו לאותו עץ.'],
  adverbs: ['garden', 'slowley', 'slowly', 'למה הצב ממהר?', 'מישהו החליף לו slow ב-slowly. הצב עדיין בודק מה זה אומר.'],
  'present-progressive': ['garden', 'is sleep', 'is sleeping', 'מה קורה כאן עכשיו?', 'מישהו עושה רעש ברגע זה. ה-ing ברחה יחד איתו.'],
  'was-were': ['class', 'they was', 'they were', 'מי היה בתמונה?', 'בתמונה מאתמול חסרות דמויות. הן היו שם, או היה שם?'],
  'past-simple': ['kitchen', 'eated', 'ate', 'מי אכל את העוגה?', 'האורחים כבר בדרך, והצלחת ריקה. מישהו כאן יודע מה קרה אתמול.'],
  quantifiers: ['kitchen', 'many milk', 'much milk', 'כמה חלב נשאר?', 'במתכון כתוב many milk. אף אחד לא מצליח לספור חלב.'],
  connectors: ['garden', 'happy but I won', 'happy because I won', 'מי קרע את המשפטים?', 'נשארו חצאי משפטים בכל הגינה. צריך משהו שיחבר אותם.'],
  future: ['street', 'will goes', 'will go', 'מה יקרה מחר?', 'לוח התוכניות של מחר השתבש. מישהו כבר מתחרט מראש.'],
  comparatives: ['garden', 'gooder', 'better', 'מי גנב את הגביע?', 'שלושה טוענים שהם the best. אחד מהם אמר gooder.'],
  'stative-verbs': ['class', 'am knowing', 'know', 'מי יודע את הסוד?', 'מישהו אומר I am knowing. מי שבאמת יודע לא מדבר ככה.'],
  modals: ['class', 'must to', 'must', 'מי שינה את התקנון?', 'בתקנון החדש כתוב שחובה לישון בשיעור. נחמד, אבל חשוד.'],
  'zero-article': ['kitchen', 'the sugar is bad', 'sugar is bad', 'מי פיזר the בכל מקום?', 'יש the גם במקומות שלא ביקשו. אפילו הסוכר התלונן.'],
  'describing-nouns': ['street', 'stop bus', 'bus stop', 'איפה תחנת האוטובוס?', 'השלט אומר stop bus. האוטובוס עצר, והתחנה נעלמה.'],
  'possessive-pronouns': ['class', 'It is my', 'It is mine', 'של מי התיק?', 'תיק אחד, חמישה בעלים, ואף אחד לא אומר mine כמו שצריך.'],
  'reflexive-pronouns': ['garden', 'hisself', 'himself', 'מי במראה?', 'מישהו ראה את hisself במראה. גם המראה לא הכירה אותו.'],
  sequencing: ['kitchen', 'Than, stir', 'Then, stir', 'מה עושים קודם?', 'מישהו ערבב את שלבי המתכון. קודם אוכלים, אחר כך מבשלים.'],
  'time-clauses': ['class', 'when I will see', 'when I see', 'מה קרה לפני הצלצול?', 'כולם זוכרים מה קרה, אבל אף אחד לא זוכר באיזה סדר.'],
  'reported-speech': ['class', 'said me', 'told me', 'מי אמר למי?', 'שמועה עברה בכיתה והגיעה הפוכה. מתחילים מהמקור.'],
  'past-progressive': ['kitchen', 'was sleep', 'was sleeping', 'מה עשיתם כשכבה האור?', 'בשמונה בערב כבה האור. לכל אחד יש סיפור על מה שעשה באותו רגע.'],
  'tense-contrast': ['street', 'usually is walking', 'usually walks', 'הרגל, או רק היום?', 'השכן אומר שהוא תמיד עובר כאן. היום הוא עובר עם שפם מודבק.'],
  'future-forms': ['street', 'train leave', 'train leaves', 'מתי יוצאת הרכבת?', 'לוח הזמנים אומר דבר אחד, והכרוז אומר דבר אחר. הרכבת לא מחכה.'],
  containers: ['kitchen', 'a loaf of water', 'a bottle of water', 'מי ארז את הקניות?', 'קיבלנו כיכר מים ובקבוק לחם. האריזות הסתבכו.'],
  'present-perfect': ['class', 'have went', 'have gone', 'מי כבר היה כאן?', 'מישהו כבר ביקר בכיתה, והשאיר אחריו have בלי המשך.'],
  'relative-clauses': ['street', 'the girl which', 'the girl who', 'מי האדם ש...?', 'העדים מתארים חשוד, אבל המשפט נקטע תמיד באותו מקום.'],
  passive: ['class', 'is make', 'is made', 'מי עשה את זה?', 'הדברים נעשים, ואף אחד לא מודה שעשה אותם.'],
  'perfect-vs-past': ['street', 'have gone in 2019', 'went in 2019', 'מתי זה קרה בדיוק?', 'לעד יש שנה מדויקת ופועל לא מתאים. אחד מהם משקר.'],
  'modals-advanced': ['garden', 'might to rain', 'might rain', 'אולי יירד גשם?', 'התחזית אומרת אולי. מישהו הוסיף to, ועכשיו אף אחד לא בטוח בכלום.'],
  'used-to': ['garden', 'uses to', 'used to', 'מה היה כאן פעם?', 'פעם היה כאן עץ אחר. הטעות טוענת שהיא גדלה עליו.'],
  'semi-modals': ['class', 'must to', 'have to', 'מי חייב ומי לא?', 'הפתק על הדלת לא ברור: חובה להביא, או לא צריך?'],
  'gerunds-infinitives': ['garden', 'enjoy to read', 'enjoy reading', 'to או ing?', 'שתי סיומות רבות על אותו פועל. רק לאחת מהן יש הזמנה.'],
  'zero-conditional': ['kitchen', 'ice will melts', 'ice melts', 'מה תמיד קורה?', 'ניסוי פשוט, תוצאה קבועה. ובכל זאת מישהו שינה את הסוף.'],
  'first-conditional': ['garden', 'if it will rain', 'if it rains', 'ומה אם יירד גשם?', 'יש תוכנית ויש תוכנית גיבוי. ה-will נחת בחצי הלא נכון.'],
  'second-conditional': ['street', 'if I would have', 'if I had', 'מה הייתם עושים עם מיליון?', 'כולם כבר תכננו איך לבזבז. רק הפועל עוד לא הגיע.'],
  'passive-past': ['class', 'was paint', 'was painted', 'מי צייר את התמונה?', 'התמונה צוירה, נתלתה והוזזה. החתימה טושטשה.'],
  contrast: ['garden', 'although...but', 'although', 'למרות מה, בעצם?', 'שיחקו בחוץ למרות הגשם. מישהו הוסיף but, ליתר ביטחון.'],
  'present-perfect-progressive': ['street', 'am waiting since', 'have been waiting since', 'כמה זמן מחכים כאן?', 'התור לא זז. לפי העדויות, גם הפועל לא.'],
  'past-perfect': ['street', 'has already left', 'had already left', 'מה קרה קודם?', 'כשהגענו, הראיה כבר נעלמה. צריך לסדר את ציר הזמן.'],
  'past-perfect-progressive': ['garden', 'has been working', 'had been working', 'למה הידיים מלוכלכות?', 'העד עבד קודם במשך שעות. במה, הוא מעדיף לא לפרט.'],
  'reported-past': ['class', 'said he will', 'said he would', 'מה באמת נאמר?', 'הציטוט עבר דרך שלושה אנשים. הזמן במשפט לא שרד.'],
  'if-more': ['street', 'unless you don\'t', 'unless you', 'באילו תנאים?', 'בחוזה יש סעיף שמתחיל ב-unless. מי שניסח אותו כבר לא כאן.'],
  purpose: ['class', 'for catch', 'in order to catch', 'לשם מה?', 'לכל פעולה כאן יש מטרה. במסמך היא נמחקה.'],
  'linking-words': ['class', 'Despite of', 'Despite', 'הטיעון הזה לא מחזיק', 'החיבור נראה משכנע עד מילת הקישור הראשונה.'],
  'paired-connectors': ['kitchen', 'neither...or', 'neither...nor', 'לאן נעלם החצי השני?', 'המילים האלה עובדות רק בזוגות. אחת מהן יצאה לבד.'],
  'comparing-more': ['street', 'rather to stay', 'rather stay', 'הכי טוב אי פעם?', 'הביקורת מתלהבת מדי. בודקים אם גם הדקדוק עומד בזה.'],
  deduction: ['street', 'mustn\'t be him', 'can\'t be him', 'זה לא יכול להיות הוא', 'יש לו אליבי. נשאר להסיק מסקנה, רצוי עם הפועל הנכון.'],
  'future-continuous': ['street', 'will flying', 'will be flying', 'איפה תהיו מחר בשמונה?', 'מישהו יהיה באמצע טיסה. ה-be לא עלה למטוס.'],
  'tag-questions': ['class', 'You can, can you', 'You can, can\'t you', 'זה נכון, לא?', 'העד מסיים כל משפט בשאלה, ותמיד בשאלה הלא נכונה.'],
  'adjectives-ed-ing': ['class', 'I am boring', 'I am bored', 'מי כאן משעמם?', 'העד אמר I am boring. הוא התכוון למשהו אחר לגמרי.'],
  'third-conditional': ['street', 'if I would have known', 'if I had known', 'מה היה קורה אילו?', 'את העבר כבר אי אפשר לשנות. את המשפט עדיין אפשר.'],
  wishes: ['garden', 'I wish I have', 'I wish I had', 'מי שיבש את המשאלות?', 'המשאלה התגשמה בזמן הלא נכון. אין החזרים.'],
  'modal-perfects': ['street', 'should have went', 'should have gone', 'מה היה צריך לקרות?', 'בדיעבד כולם חכמים. חסרה רק הצורה השלישית.'],
  'passive-more': ['street', 'is been repaired', 'is being repaired', 'מי מתקן את הכביש?', 'הכביש בתיקון כבר שנה. גם המשפט על השלט.'],
  emphasis: ['class', 'he do know', 'he does know', 'אתם בטוחים?', 'העד מתעקש. ככל שהוא מדגיש יותר, הדקדוק מאמין לו פחות.'],
  'future-perfect': ['class', 'will have finish', 'will have finished', 'האם זה יהיה מוכן עד יוני?', 'הובטח שהכול יסתיים בזמן. הפועל עצמו נשאר באמצע.'],
  'future-in-past': ['street', 'was going call', 'was going to call', 'מה היה אמור לקרות?', 'הייתה תוכנית. מה שקרה בסוף הוא כבר תיק אחר.'],
  'fine-points': ['class', 'had it paint', 'had it painted', 'האותיות הקטנות', 'טעויות קטנות שאפילו המורה כמעט פספסה. כמעט.'],
}

const BODY_IDS: BodyId[] = ['arrow', 'mouth', 'eye', 'dash', 'cloud', 'box', 'chef']
const FIXED: Record<string, BodyId> = { 'past-simple': 'mouth' }

export const MYSTERIES: Record<string, Mystery> = Object.fromEntries(
  TOPICS.map((topic) => {
    const row = ROWS[topic.id]
    if (!row) throw new Error(`missing mystery ${topic.id}`)
    const [place, wrong, right, title, intro] = row
    const at = TOPICS.filter((t) => t.grade === topic.grade).findIndex((t) => t.id === topic.id)
    const body = FIXED[topic.id] ?? BODY_IDS[at % BODY_IDS.length]
    return [topic.id, { place, wrong, right, title, intro, body, color: (BODY_IDS.indexOf(body) + (FIXED[topic.id] ? 0 : Math.floor(at / 7) * 3)) % 7 }]
  }),
)

export const mysteryOf = (topic: Topic) => MYSTERIES[topic.id]

/** Word topics have no mystery of their own; the word eater stands in. */
export const lookOf = (topic: Topic): Pick<Mystery, 'body' | 'color'> => MYSTERIES[topic.id] ?? { body: 'mouth', color: topic.grade % 7 }

export const BODIES = BODY_IDS

export const LINES: Record<BodyId, { hi: string[]; bye: string; got: string }> = {
  arrow: { hi: ['אני בטוח בכיוון. לגמרי בטוח.', 'המשפט הזה? משם, ימינה.'], bye: 'נתראה בסיבוב הלא נכון!', got: 'טוב, נכנע. גם אני הלכתי לאיבוד.' },
  mouth: { hi: ['מילה? איזו מילה? לא ראיתי מילה.', 'אני לא אוכל אותיות. כמעט.'], bye: 'רגע, את זה עוד אוכלים?', got: 'תפסתם. ואני עדיין רעב.' },
  eye: { hi: ['אני רואה אתכם. אתם רואים אותי?', 'חיפשתם כאן? לא כדאי.'], bye: 'מצאתי יציאה!', got: 'סוף סוף מישהו מצא אותי.' },
  dash: { hi: ['לא תתפסו אותי! רגע, הנעל נפתחה.', 'אני כאן רק לשנייה.'], bye: 'אמרתי לכם שאני מהיר!', got: 'האמת, בדיוק התעייפתי.' },
  cloud: { hi: ['חמש דקות. רק עוד חמש דקות.', 'תעירו אותי כשזה יהיה נכון.'], bye: 'הולך לישון במשפט אחר.', got: 'אפשר לחזור לישון עכשיו?' },
  box: { hi: ['יש לי סוד. שכחתי מהו.', 'אין כאן שום טעות. תתקדמו.'], bye: 'הקופסה באה איתי!', got: 'טוב. הסוד היה שאני טעות.' },
  chef: { hi: ['הכנתי את המשפט לבד! טוב, כמעט.', 'קורט דקדוק, והכול הסתדר. לא?'], bye: 'השף לא מקבל תלונות!', got: 'בסדר, המתכון היה שגוי.' },
}
