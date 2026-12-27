import type { Grade, Question } from '../topics'
import { choice } from './make'

/**
 * Builds a new sentence every time: random subject + verb phrase (or adjective, or thing + place).
 * The rule comes from the topic; the words come from the learner's grade.
 */

type Num = 'I' | 'one' | 'many'
type Leveled = { lv: number }
type Subject = Leveled & { en: string; n: Num }
/** f: how often people do it, so "every ..." sounds natural. here: "Where?" makes sense for it. */
type Verb = Leveled & { b: string; s: string; ing: string; past: string; pp: string; obj: string; f: string; here: boolean }
type Thing = Leveled & { one: string; many: string; places: string[] }

const subject = (lv: number, n: Num, list: string): Subject[] => list.split(', ').map((en) => ({ en, n, lv }))

const SUBJECTS: Subject[] = [
  { en: 'I', n: 'I', lv: 6 },
  ...subject(6, 'one', 'Dana, Tom, Noa, my sister, my brother, my dad, our teacher, she, he, the girl'),
  ...subject(6, 'many', 'my friends, the children, we, they, my parents, Tom and Noa, the boys, you'),
  ...subject(7, 'one', 'our neighbor, my cousin, the new student'),
  ...subject(7, 'many', 'the players, my classmates, our neighbors'),
  ...subject(9, 'one', 'the principal, our coach, my niece, the counselor'),
  ...subject(9, 'many', 'the strangers, my relatives, the coaches'),
  ...subject(10, 'one', 'the researcher, the editor, the candidate'),
  ...subject(10, 'many', 'the scientists, the volunteers, the citizens'),
]

function verbs(lv: number, text: string): Verb[] {
  return text
    .trim()
    .split('\n')
    .map((line) => {
      const [b, s, ing, past, pp, obj, f, here] = line.split('|').map((part) => part.trim())
      return { lv, b, s, ing, past, pp, obj, f, here: here === 'y' }
    })
}

const VERBS: Verb[] = [
  ...verbs(
    6,
    `
play|plays|playing|played|played|football|every day|y
eat|eats|eating|ate|eaten|breakfast|every day|y
clean|cleans|cleaning|cleaned|cleaned|the kitchen|every week|n
wash|washes|washing|washed|washed|the dishes|every day|n
drink|drinks|drinking|drank|drunk|orange juice|every day|y
draw|draws|drawing|drew|drawn|pictures|every day|y
ride|rides|riding|rode|ridden|a bike|every day|y
cook|cooks|cooking|cooked|cooked|dinner|every day|y
write|writes|writing|wrote|written|stories|every week|y
watch|watches|watching|watched|watched|a film|every week|y
sing|sings|singing|sang|sung|songs|every day|y
take|takes|taking|took|taken|a shower|every day|n
throw|throws|throwing|threw|thrown|the ball|every day|y
`,
  ),
  ...verbs(
    7,
    `
borrow|borrows|borrowing|borrowed|borrowed|a book|every week|y
practice|practices|practicing|practiced|practiced|the guitar|every day|y
bake|bakes|baking|baked|baked|cookies|every week|y
visit|visits|visiting|visited|visited|the museum|every year|n
collect|collects|collecting|collected|collected|old coins|every year|y
choose|chooses|choosing|chose|chosen|a new game|every week|n
`,
  ),
  ...verbs(
    9,
    `
solve|solves|solving|solved|solved|a problem|every week|n
waste|wastes|wasting|wasted|wasted|time|every day|n
share|shares|sharing|shared|shared|a secret|every week|y
give|gives|giving|gave|given|good advice|every week|n
arrange|arranges|arranging|arranged|arranged|a meeting|every month|n
achieve|achieves|achieving|achieved|achieved|a goal|every year|n
update|updates|updating|updated|updated|the list|every week|n
prepare|prepares|preparing|prepared|prepared|a short lecture|every month|y
break|breaks|breaking|broke|broken|the rules|every week|n
do|does|doing|did|done|the chores|every day|n
`,
  ),
  ...verbs(
    10,
    `
publish|publishes|publishing|published|published|an article|every month|n
analyze|analyzes|analyzing|analyzed|analyzed|the results|every month|n
present|presents|presenting|presented|presented|new evidence|every year|n
conduct|conducts|conducting|conducted|conducted|a survey|every year|y
write|writes|writing|wrote|written|a detailed report|every month|n
evaluate|evaluates|evaluating|evaluated|evaluated|the data|every week|n
`,
  ),
]

const adjectives = (lv: number, list: string) => list.split(', ').map((en) => ({ en, lv }))
const ADJECTIVES = [
  ...adjectives(6, 'happy, sad, tired, hungry, thirsty, tall, ready, late, funny, angry, busy'),
  ...adjectives(7, 'friendly, nervous, polite, brave, quiet, careful'),
  ...adjectives(9, 'lonely, proud, nosy, lazy, confused, worried, selfish, shy, hopeful, cheerful, responsible, excited'),
  ...adjectives(10, 'reluctant, ambitious, cooperative, skeptical, reliable'),
]

const PLACES = [
  ...adjectives(6, 'in the kitchen, at home, upstairs, in the garden, on the bus, next to the door, in the living room, at the swimming pool'),
  ...adjectives(7, 'at the station, in the library, at the market'),
  ...adjectives(9, "in the school office, on the lawn, at the lecture"),
  ...adjectives(10, 'at the conference, in the laboratory'),
]

const thing = (lv: number, one: string, many: string, places: string): Thing => ({ lv, one, many, places: places.split(', ') })
const THINGS: Thing[] = [
  thing(6, 'a towel', 'towels', 'in the bathroom, next to the shower'),
  thing(6, 'a plate', 'plates', 'on the table, in the kitchen'),
  thing(6, 'a spoon', 'spoons', 'in the drawer, on the plate'),
  thing(6, 'a mug', 'mugs', 'on the table, next to the stove'),
  thing(6, 'a bedroom', 'bedrooms', 'upstairs, downstairs'),
  thing(6, 'a dog', 'dogs', 'in the garden, on the stairs'),
  thing(6, 'a watch', 'watches', 'in the drawer, on the bed'),
  thing(6, 'a raincoat', 'raincoats', 'on the chair, next to the door'),
  thing(7, 'a museum', 'museums', 'in our city, near the station'),
  thing(7, 'a bridge', 'bridges', 'over the river, near the village'),
  thing(9, 'a grave', 'graves', 'behind the old church, on the hill'),
  thing(9, 'a stranger', 'strangers', 'at the door, on the lawn'),
  thing(9, 'a task', 'tasks', 'on your list, on the board'),
  thing(10, 'a mistake', 'mistakes', 'in the report, in the data'),
  thing(10, 'an example', 'examples', 'in the article, in the last chapter'),
]

const STATES = verbs(
  6,
  `
know|knows|knowing|knew|known|the answer||n
want|wants|wanting|wanted|wanted|some water||n
need|needs|needing|needed|needed|help||n
like|likes|liking|liked|liked|this song||n
remember|remembers|remembering|remembered|remembered|the story||n
understand|understands|understanding|understood|understood|the question||n
believe|believes|believing|believed|believed|the story||n
`,
)

const pick = <T>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)]

/** Mostly words new to this level, sometimes easier ones, never harder ones. */
function atLevel<T extends Leveled>(items: T[], grade: Grade): T {
  const known = items.filter((item) => item.lv <= grade)
  const top = Math.max(...known.map((item) => item.lv))
  return pick(Math.random() < 0.65 ? known.filter((item) => item.lv === top) : known)
}

const cap = (text: string) => text[0].toUpperCase() + text.slice(1)

type Parts = { s: Subject; S: string; one: boolean; v: Verb; is: string; was: string; has: string; does: string; now: string }

function parts(grade: Grade, fits: (v: Verb) => boolean = () => true): Parts {
  const s = atLevel(SUBJECTS, grade)
  const one = s.n === 'one'
  const v = atLevel(VERBS.filter(fits), grade)
  return {
    s,
    S: cap(s.en),
    one,
    v,
    is: s.n === 'I' ? 'am' : one ? 'is' : 'are',
    was: s.n === 'many' ? 'were' : 'was',
    has: one ? 'has' : 'have',
    does: one ? 'does' : 'do',
    now: one ? v.s : v.b,
  }
}

type Template = (grade: Grade) => Question

const BE = { am: 'עם I אומרים am.', is: 'עם he / she / it או יחיד אומרים is.', are: 'עם you / we / they או רבים אומרים are.' }
const except = (all: string[], correct: string) => all.filter((item) => item !== correct).slice(0, 3)

const someone = (grade: Grade) => {
  const p = parts(grade)
  return { ...p, about: Math.random() < 0.6 ? atLevel(ADJECTIVES, grade).en : atLevel(PLACES, grade).en, adj: atLevel(ADJECTIVES, grade).en }
}

const TEMPLATES: Record<string, Template[]> = {
  'to-be': [
    (g) => {
      const { S, is, about } = someone(g)
      return choice(`${S} ___ ${about} now.`, is, except(['am', 'is', 'are', 'be'], is), BE[is as keyof typeof BE])
    },
    (g) => {
      const { S, is, adj } = someone(g)
      const no = is === 'am' ? 'am not' : `${is}n't`
      return choice(`${S} ___ ${adj} at all.`, no, except(["isn't", "aren't", 'am not', "don't"], no), `שלילה של be: מוסיפים not. כאן ${no}, ולא don't.`)
    },
    (g) => {
      const { s, is, about } = someone(g)
      return choice(`___ ${s.en} ${about} now?`, cap(is), except(['Is', 'Are', 'Am', 'Do'], cap(is)), `בשאלה be עובר להתחלה, בלי do: ${cap(is)}.`)
    },
  ],
  'was-were': [
    (g) => {
      const { S, was, about } = someone(g)
      return choice(`${S} ___ ${about} yesterday.`, was, except(['was', 'were', 'did', 'be'], was), `המילה yesterday מראה עבר, וכאן הצורה היא ${was}.`)
    },
    (g) => {
      const { S, was, about } = someone(g)
      return choice(`${S} ___ ${about} last night.`, `${was}n't`, except(["wasn't", "weren't", "didn't", "don't"], `${was}n't`), `שלילה של be בעבר: ${was}n't, בלי didn't.`)
    },
    (g) => {
      const { s, was, about } = someone(g)
      return choice(`___ ${s.en} ${about} last night?`, cap(was), except(['Was', 'Were', 'Did', 'Do'], cap(was)), `שאלה עם be בעבר מתחילה ב-${cap(was)}, בלי Did.`)
    },
  ],
  'there-is': [
    (g) => {
      const t = atLevel(THINGS, g)
      return choice(`___ ${t.one} ${pick(t.places)}.`, 'There is', ['There are', 'They are', 'It is'], 'אחרי הרווח בא דבר אחד, ולכן There is.')
    },
    (g) => {
      const t = atLevel(THINGS, g)
      const count = pick(['two', 'three', 'four', 'some', 'many'])
      return choice(`___ ${count} ${t.many} ${pick(t.places)}.`, 'There are', ['There is', 'They are', 'It is'], 'אחרי הרווח בא יותר מאחד, ולכן There are.')
    },
    (g) => {
      const t = atLevel(THINGS, g)
      const one = Math.random() < 0.5
      return choice(
        `___ ${one ? t.one : `any ${t.many}`} ${pick(t.places)}?`,
        one ? 'Is there' : 'Are there',
        [one ? 'Are there' : 'Is there', one ? 'There is' : 'There are', 'Do there'],
        one ? 'שאלה על דבר אחד: Is there.' : 'שאלה על רבים: Are there.',
      )
    },
    (g) => {
      const t = atLevel(THINGS, g)
      return choice(`There ___ any ${t.many} ${pick(t.places)}.`, "aren't", ["isn't", "don't", 'not'], "שלילה ברבים: There aren't.")
    },
  ],
  'present-simple': [
    (g) => {
      const { S, v, now, one } = parts(g)
      return choice(
        `${S} ___ ${v.obj} ${v.f}.`,
        now,
        [one ? v.b : v.s, v.ing, one ? `is ${v.b}` : `are ${v.b}`],
        one ? 'הרגל עם he / she / it או יחיד: מוסיפים s לפועל.' : 'הרגל עם I / you / we / they או רבים: הפועל בלי s.',
      )
    },
    (g) => {
      const { S, v, does, one } = parts(g)
      return choice(`${S} ___ ${v.b} ${v.obj} ${v.f}.`, `${does}n't`, [one ? "don't" : "doesn't", "isn't", "aren't"], `שלילה בהווה פשוט: כאן ${does}n't ואחריו פועל בסיסי.`)
    },
    (g) => {
      const { s, v, does, one } = parts(g)
      return choice(`___ ${s.en} ${v.b} ${v.obj} ${v.f}?`, cap(does), [one ? 'Do' : 'Does', 'Is', 'Are'], `שאלה בהווה פשוט: כאן מתחילים ב-${cap(does)}.`)
    },
    (g) => {
      const { s, v, does, one } = parts(g)
      return choice(`${pick(['When', 'Why', 'How often'])} ___ ${s.en} ${v.b} ${v.obj}?`, does, [one ? 'do' : 'does', 'is', 'are'], `אחרי מילת השאלה בהווה פשוט בא ${does}, ואז הנושא.`)
    },
  ],
  'question-words': [
    (g) => {
      const { s, v, does } = parts(g)
      return choice(`___ ${does} ${s.en} ${v.b} ${v.obj}? ${pick(['On Mondays', 'In the evening', 'At five', 'After school'])}.`, 'When', ['Where', 'Who', 'What'], 'התשובה היא זמן, ולכן When.')
    },
    (g) => {
      const { s, v, does } = parts(g, (x) => x.here)
      return choice(`___ ${does} ${s.en} ${v.b} ${v.obj}? ${pick(['At home', 'In the park', 'At school', 'In the garden'])}.`, 'Where', ['When', 'Who', 'What'], 'התשובה היא מקום, ולכן Where.')
    },
    (g) => {
      const { s, v, does } = parts(g)
      return choice(`___ ${does} ${s.en} ${v.b} ${v.obj}? Because it is important.`, 'Why', ['Where', 'Who', 'What'], 'התשובה מתחילה ב-Because, ולכן Why.')
    },
    (g) => {
      const t = atLevel(THINGS, g)
      return choice(`___ ${t.many} are there ${pick(t.places)}? ${pick(['Two', 'Three', 'Five'])}.`, 'How many', ['How much', 'How old', 'How'], 'התשובה היא מספר של דברים שאפשר לספור, ולכן How many.')
    },
  ],
  'present-progressive': [
    (g) => {
      const { S, v, is, one, s } = parts(g)
      const other = one || s.n === 'I' ? 'are' : 'is'
      return choice(`${S} ___ ${v.obj} right now.`, `${is} ${v.ing}`, [`${other} ${v.ing}`, v.b, v.ing], `קורה ממש עכשיו: ${is} + ing.`)
    },
    (g) => {
      const { s, v, is, one } = parts(g)
      return choice(`___ ${s.en} ${v.ing} ${v.obj} right now?`, cap(is), except(['Is', 'Are', one ? 'Does' : 'Do', 'Am'], cap(is)), `יש ing, ולכן השאלה מתחילה ב-${cap(is)}.`)
    },
  ],
  'past-simple': [
    (g) => {
      const { S, v } = parts(g)
      return choice(`${S} ___ ${v.obj} yesterday.`, v.past, [v.s, v.ing, `did ${v.past}`], 'המילה yesterday מראה עבר, ולכן הפועל בצורת V2.')
    },
    (g) => {
      const { S, v } = parts(g)
      return choice(`${S} ___ ${v.b} ${v.obj} yesterday.`, "didn't", ["doesn't", "wasn't", "don't"], "שלילה בעבר פשוט: didn't ואחריו פועל בסיסי.")
    },
    (g) => {
      const { s, v } = parts(g)
      return choice(`Did ${s.en} ___ ${v.obj} last week?`, v.b, [v.past, v.s, v.ing], 'אחרי Did הפועל חוזר לצורת הבסיס.')
    },
    (g) => {
      const { s, v } = parts(g)
      return choice(`___ ${s.en} ${v.b} ${v.obj} last week?`, 'Did', ['Does', 'Was', 'Do'], 'שאלה בעבר פשוט מתחילה ב-Did.')
    },
  ],
  can: [
    (g) => {
      const { S, v } = parts(g)
      return choice(`${S} can ___ ${v.obj}.`, v.b, [v.s, v.ing, `to ${v.b}`], 'אחרי can בא פועל בסיסי, בלי to ובלי s.')
    },
    (g) => {
      const { S, v } = parts(g)
      return choice(`${S} ___ ${v.b} ${v.obj} today.`, "can't", ["can't to", "isn't can", "don't can"], "שלילה של can היא can't, ומיד אחריה הפועל.")
    },
  ],
  future: [
    (g) => {
      const { S, v } = parts(g)
      return choice(`${S} ___ ${v.obj} tomorrow.`, `will ${v.b}`, [`will ${v.ing}`, `will to ${v.b}`, v.past], 'עתיד: will ואחריו פועל בסיסי.')
    },
    (g) => {
      const { S, v, is } = parts(g)
      return choice(`${S} ${is} going to ___ ${v.obj} next week.`, v.b, [v.ing, v.s, v.past], 'אחרי going to בא פועל בסיסי.')
    },
  ],
  'stative-verbs': [
    (g) => {
      const { S, one, is } = parts(g)
      const v = pick(STATES)
      return choice(`${S} ___ ${v.obj} now.`, one ? v.s : v.b, [`${is} ${v.ing}`, one ? v.b : v.s, v.ing], 'זה פועל מצב, ולכן אין ing גם כשכתוב now.')
    },
    (g) => {
      const { S, v, is, now } = parts(g)
      return choice(`${S} ___ ${v.obj} at the moment.`, `${is} ${v.ing}`, [now, v.ing, `${is} ${v.b}`], 'זו פעולה שקורית עכשיו, ולכן am / is / are + ing.')
    },
  ],
  'tense-contrast': [
    (g) => {
      const { S, v, is, was, now } = parts(g)
      return choice(`${S} usually ___ ${v.obj}.`, now, [`${is} ${v.ing}`, v.ing, `${was} ${v.ing}`], 'המילה usually מראה הרגל, ולכן הווה פשוט.')
    },
    (g) => {
      const { S, v, is, was, now } = parts(g)
      return choice(`${S} ___ ${v.obj} at the moment.`, `${is} ${v.ing}`, [now, `${was} ${v.ing}`, v.ing], 'הביטוי at the moment מראה שזה קורה עכשיו, ולכן הווה מתמשך.')
    },
  ],
  modals: [
    (g) => {
      const { S, v } = parts(g)
      return choice(`${S} ${pick(['must', 'should'])} ___ ${v.obj}.`, v.b, [`to ${v.b}`, v.s, v.ing], 'אחרי must / should בא פועל בסיסי, בלי to.')
    },
    (g) => {
      const { S, v, one, has } = parts(g)
      return choice(`${S} ___ ${v.b} ${v.obj}. It is the rule.`, `${has} to`, [one ? 'have to' : 'has to', 'must to', 'should to'], `חובה: כאן ${has} to. אחרי must / should אין to.`)
    },
  ],
  'modals-advanced': [
    (g) => {
      const { S, v } = parts(g)
      return choice(`${S} might ___ ${v.obj}. Nobody knows yet.`, v.b, [`to ${v.b}`, v.s, v.ing], 'אחרי might (אולי) בא פועל בסיסי, בלי to.')
    },
    (g) => {
      const { S, v } = parts(g)
      return choice(`${S} ___ ${v.b} ${v.obj} tomorrow.`, 'might not', ["don't might", 'not might', 'might no'], 'בשלילה not בא אחרי might: might not (אולי לא).')
    },
  ],
  'semi-modals': [
    (g) => {
      const { S, v } = parts(g)
      return choice(`${S} will be able ___ ${v.obj} next week.`, `to ${v.b}`, [v.b, v.ing, `to ${v.ing}`], 'אחרי be able בא to ופועל בסיסי.')
    },
    (g) => {
      const { s, v } = parts(g)
      return choice(`Last week ${s.en} ___ ${v.b} ${v.obj}, because there was no choice.`, 'had to', ['must', 'has to', 'have to'], 'חובה בעבר: had to. למילה must אין צורת עבר.')
    },
  ],
  'past-progressive': [
    (g) => {
      const { S, v, is, was } = parts(g)
      return choice(`${S} ___ ${v.obj} when the phone rang.`, `${was} ${v.ing}`, [`${was === 'was' ? 'were' : 'was'} ${v.ing}`, `${is} ${v.ing}`, v.ing], `באמצע פעולה בעבר: כאן ${was} + ing.`)
    },
    (g) => {
      const { s, v, was } = parts(g)
      return choice(`While ${s.en} ___ ${v.obj}, it started to rain.`, `${was} ${v.ing}`, [`${was === 'was' ? 'were' : 'was'} ${v.ing}`, v.ing, `${was} ${v.b}`], `אחרי While באה פעולה שנמשכה: כאן ${was} + ing.`)
    },
  ],
  'present-perfect': [
    (g) => {
      const { S, v, has } = parts(g)
      return choice(`${S} ${has} never ___ ${v.obj}.`, v.pp, [v.b, v.s, v.ing], 'אחרי have / has never בא הפועל בצורת V3.')
    },
    (g) => {
      const { S, v, has, one, is } = parts(g)
      return choice(`${S} ___ already ${v.pp} ${v.obj}.`, has, [one ? 'have' : 'has', is, 'did'], `הווה מושלם: כאן ${has} ואחריו V3.`)
    },
  ],
  'used-to': [
    (g) => {
      const { S, v, is } = parts(g)
      return choice(`${S} ___ ${v.b} ${v.obj}, but not anymore.`, 'used to', ['use to', `${is} used to`, 'used'], 'הרגל שהיה ונגמר: used to ואחריו פועל בסיסי.')
    },
    (g) => {
      const { s, v } = parts(g)
      return choice(`Did ${s.en} ___ ${v.b} ${v.obj} in the past?`, 'use to', ['used to', 'uses to', 'using to'], 'אחרי Did חוזרים לצורת הבסיס: use to.')
    },
  ],
  'gerunds-infinitives': [
    (g) => {
      const { S, v, one } = parts(g)
      return choice(`${S} ${one ? 'enjoys' : 'enjoy'} ___ ${v.obj}.`, v.ing, [v.b, `to ${v.b}`, `to ${v.ing}`], 'אחרי enjoy בא פועל עם ing.')
    },
    (g) => {
      const { S, v } = parts(g)
      return choice(`${S} decided ___ ${v.obj}.`, `to ${v.b}`, [v.b, v.ing, `to ${v.ing}`], 'אחרי decide בא to ופועל בסיסי.')
    },
  ],
  'first-conditional': [
    (g) => {
      const { s, v, now } = parts(g)
      return choice(`If ${s.en} ___ ${v.obj}, everyone will be happy.`, now, [`will ${v.b}`, v.ing, `would ${v.b}`], 'אחרי If בתנאי ראשון בא הווה פשוט, בלי will.')
    },
    (g) => {
      const { s, v } = parts(g)
      return choice(`If it rains, ${s.en} ___ ${v.obj} another day.`, `will ${v.b}`, [v.past, `will ${v.ing}`, v.ing], 'התוצאה בתנאי ראשון: will ופועל בסיסי.')
    },
  ],
  'second-conditional': [
    (g) => {
      const { s, v } = parts(g)
      return choice(`If ${s.en} ___ ${v.obj}, everyone would be surprised.`, v.past, [`will ${v.b}`, `would ${v.b}`, v.ing], 'אחרי If בתנאי שני בא עבר פשוט, בלי would.')
    },
    (g) => {
      const { s, v } = parts(g)
      return choice(`If it were possible, ${s.en} ___ ${v.obj}.`, `would ${v.b}`, [`will ${v.b}`, `would ${v.past}`, `would ${v.ing}`], 'התוצאה בתנאי שני: would ופועל בסיסי.')
    },
  ],
}

export const canBuild = (topicId: string) => topicId in TEMPLATES

/** A new sentence for the topic, or for one of its rules when `rule` (an explanation) is given. */
export function buildQuestion(topicId: string, grade: Grade, rule?: string): Question | undefined {
  const templates = TEMPLATES[topicId]
  if (!templates) return undefined
  for (let i = 0; i < (rule ? 60 : 8); i++) {
    const question = pick(templates)(grade)
    if (!rule || question.e === rule) return question
  }
  return undefined
}
