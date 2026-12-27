import type { VocabCategory, VocabLevel } from './base'

/** One "english = hebrew" pair per line. These lists come from schools' own word lists for the grade. */
function list(level: VocabLevel, text: string) {
  return text
    .trim()
    .split('\n')
    .map((line) => {
      const [en, he] = line.split('=').map((part) => part.trim())
      return { en, he, level }
    })
}

export const school6: VocabCategory = {
  id: 'school-6',
  title: 'Grade 6 Words',
  he: "המילים של כיתה ו'",
  emoji: '🏠',
  words: list(
    6,
    `
what = מה
when = מתי, כאשר
where = איפה, לאן
why = למה
who = מי
which = איזה
how = איך
how many = כמה (כשאפשר לספור)
how much = כמה (כשאי אפשר לספור)
what kind = איזה סוג
across = מעבר ל, בצד השני של
amazing = מדהים
hill = גבעה
little = קטן
narrow = צר
over = מעל
road = כביש
side = צד
village = כפר
whole = כל, שלם
wide = רחב
bedroom = חדר שינה
bathroom = חדר אמבטיה
kitchen = מטבח
living room = סלון
dining room = פינת אוכל
downstairs = למטה, במורד המדרגות
upstairs = למעלה, במעלה המדרגות
floor = קומה, רצפה
ground floor = קומת קרקע
front = החלק הקדמי
inside = בפנים
roof = גג
stairs = מדרגות
swimming pool = בריכת שחייה
come home = לחזור הביתה
on the left = בצד שמאל
on the right = בצד ימין
on your left = משמאלך
on your right = מימינך
next to = ליד
glasses = משקפיים
hole = חור
jeans = ג'ינס
pair = זוג
pocket = כיס
raincoat = מעיל גשם
suit = חליפה
top = חולצה
watch = שעון יד
comfortable = נוח
pretty = יפה
tidy = מסודר
throw = לזרוק
hang = לתלות
put away = לשים במקום
really = ממש, מאוד
bath = אמבטיה
shower = מקלחת
soap = סבון
toilet = אסלה, שירותים
toothbrush = מברשת שיניים
towel = מגבת
bowl = קערה
dishes = כלים
drawer = מגירה
fork = מזלג
glass = כוס
knife = סכין
mug = ספל
plate = צלחת
refrigerator = מקרר
fridge = מקרר
spoon = כף, כפית
stove = כיריים
only = רק
normal = רגיל
whenever = בכל פעם ש
`,
  ),
}

export const school9: VocabCategory = {
  id: 'school-9',
  title: 'Grade 9 Words',
  he: "המילים של כיתה ט'",
  emoji: '🎒',
  words: list(
    9,
    `
advice = עצה
advise = לייעץ
afford = להרשות לעצמי
arrange = לארגן
awful = נורא
behavior = התנהגות
bored = משועמם
break = הפסקה
breathe = לנשום
chore = מטלה
coach = מאמן
confused = מבולבל
consider = לשקול
counselor = יועץ
coward = פחדן
desperately = נואשות
dislike = לא לאהוב
do my chores = לעשות את המטלות שלי
dramatic = דרמטי
during the break = במהלך ההפסקה
elementary school = בית ספר יסודי
excited = נרגש
expect = לצפות (למשהו)
firm = תקיף
fortunately = למזלי
get home = לחזור הביתה
get insulted = להיעלב
get up = לקום
hard-working = חרוץ
heart-to-heart = שיחת נפש
helpless = חסר אונים
hopeful = מלא תקווה
hurt = לפגוע
in return = בתמורה
keep an eye on = לפקוח עין על
keep up the good work = להמשיך בעבודה הטובה
lawn = מדשאה
lazy = עצלן
lecture = הרצאה
locate = לאתר
lonely = בודד
lose = לאבד
manage time = לנהל זמן
miserable = אומלל
nosy = חטטן
perfect = מושלם
pour = לשפוך
powerful = עוצמתי
pretend = להעמיד פנים
principal = מנהל בית ספר
privacy = פרטיות
proud = גאה
prove = להוכיח
put off = לדחות (למועד אחר)
refuse = לסרב
relationship = מערכת יחסים
respect = לכבד
scared = מפוחד
science = מדע
secret = סוד
self-confident = בטוח בעצמו
selfish = אנוכי
share = לשתף
short-term = לטווח קצר
shy = ביישן
spend time with = לבלות זמן עם
spy on someone = לרגל אחרי מישהו
suffocate = להיחנק
superficial = שטחי
task = משימה
tense = מתוח
terrified = מבועת
make up one's mind = להחליט
trust = לבטוח, לסמוך על
upset = נסער
wait up for = לחכות ל
why should I = למה לי
worried = מודאג
worry = לדאוג
achieve = להשיג
an anniversary = יום שנה
as if = כאילו
attract = למשוך
attraction = משיכה
behave = להתנהג
a body = גוף, גופה
chase = לרדוף אחרי
cheerful = עליז, שמח
create = ליצור
a cure = תרופה, מרפא
deal with = להתמודד עם
direction = כיוון
divide into = לחלק ל
drown = לטבוע
failure = כישלון
fall asleep = להירדם
feel sorry for = לרחם על
feelings = רגשות
focus = להתמקד
get something done = להשלים, לסיים משימה
get together with = להיפגש עם
a grave = קבר
a graveyard = בית קברות
horrible = נורא, איום
hunt = לצוד
an illness = מחלה
importance = חשיבות
in control of = בשליטה על
in the next few days = בימים הקרובים
it may be a good idea = אולי כדאי
it means that = משמעות הדבר היא ש
law = חוק
learn a lesson = ללמוד לקח
life = חיים
like = כמו, לחבב
long-term = לטווח ארוך
lucky = בר מזל
make sure = לוודא
muddy = בוצי
nerves = עצבים
a niece = אחיינית
on the right track = בדרך הנכונה
on your list = ברשימה שלך
pay attention to = לשים לב ל
peace and quiet = שלווה ושקט
plan ahead = לתכנן מראש
prepare for = להתכונן ל
problem = בעיה
a real problem = בעיה אמיתית
reality = מציאות
receive = לקבל
reflect = לשקף, להרהר
relax = להירגע
responsible = אחראי
result = תוצאה
seriously = ברצינות
shiver = לרעוד
slip = להחליק
solve a problem = לפתור בעיה
strangers = אנשים זרים
succeed = להצליח
success = הצלחה
take advice = לקבל עצה ולפעול לפיה
thankful = אסיר תודה
that way = בדרך הזאת, כך
thought = מחשבה
tip = עצה, טיפ
under pressure = תחת לחץ
update = לעדכן
waste time = לבזבז זמן
worse = גרוע יותר
yawn = לפהק
`,
  ),
}
