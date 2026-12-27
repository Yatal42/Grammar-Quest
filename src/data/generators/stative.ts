import type { Question } from '../topics'
import { choice, pack } from './make'

const STATE = 'הפועל מתאר מצב (מחשבה, רגש, צורך או שייכות) ולא פעולה, ולכן אין ing גם כשכתוב now.'
const ACTION = 'זו פעולה שקורה עכשיו, ולכן הווה מתמשך: am / is / are + ing.'
const HABIT = 'זה הרגל או עובדה, ולכן הווה פשוט.'

type Row = [q: string, base: string, s: string, ing: string]

function stative(): Question[] {
  const one: Row[] = [
    ['My brother ___ the answer now.', 'know', 'knows', 'knowing'],
    ['Dana ___ a new phone right now.', 'want', 'wants', 'wanting'],
    ['She ___ your help at the moment.', 'need', 'needs', 'needing'],
    ['He ___ this song very much.', 'love', 'loves', 'loving'],
    ['Our coach ___ in us.', 'believe', 'believes', 'believing'],
    ['This bag ___ to Maya.', 'belong', 'belongs', 'belonging'],
    ['Tom ___ the question now.', 'understand', 'understands', 'understanding'],
    ['My sister ___ mushrooms.', 'hate', 'hates', 'hating'],
    ['She ___ my name now.', 'remember', 'remembers', 'remembering'],
    ['This word ___ "house" in English.', 'mean', 'means', 'meaning'],
    ['The soup ___ delicious.', 'taste', 'tastes', 'tasting'],
    ['He ___ tea to coffee.', 'prefer', 'prefers', 'preferring'],
  ]
  const many: Row[] = [
    ['I ___ what you mean now.', 'understand', 'understands', 'understanding'],
    ['We ___ more time right now.', 'need', 'needs', 'needing'],
    ['They ___ the new teacher.', 'like', 'likes', 'liking'],
    ['I ___ you! You are right.', 'believe', 'believes', 'believing'],
    ['You ___ tired today.', 'seem', 'seems', 'seeming'],
    ['We ___ the way home now.', 'know', 'knows', 'knowing'],
    ['I ___ to go home now.', 'want', 'wants', 'wanting'],
    ['My parents ___ a big car.', 'own', 'owns', 'owning'],
    ['These shoes ___ a lot of money.', 'cost', 'costs', 'costing'],
    ['I ___ his face, but not his name.', 'remember', 'remembers', 'remembering'],
  ]
  const nowOne: Row[] = [
    ['Look! The dog ___ after the cat.', 'run', 'runs', 'running'],
    ['Be quiet! The baby ___.', 'sleep', 'sleeps', 'sleeping'],
    ['She ___ to her friend at the moment.', 'talk', 'talks', 'talking'],
    ['Listen! Somebody ___ the piano.', 'play', 'plays', 'playing'],
    ['Dad ___ dinner right now.', 'cook', 'cooks', 'cooking'],
  ]
  const habit: Row[] = [
    ['She usually ___ to school.', 'walk', 'walks', 'walking'],
    ['My dad ___ coffee every morning.', 'drink', 'drinks', 'drinking'],
    ['He often ___ his homework in the evening.', 'do', 'does', 'doing'],
    ['The shop ___ at nine every day.', 'open', 'opens', 'opening'],
    ['Noa never ___ breakfast.', 'eat', 'eats', 'eating'],
  ]
  return pack('stative-verbs', [
    ...one.map(([q, base, s, ing]) => choice(q, s, [`is ${ing}`, base, ing], STATE)),
    ...many.map(([q, base, s, ing]) => choice(q, base, [q.startsWith('I ') ? `am ${ing}` : `are ${ing}`, s, ing], STATE)),
    ...nowOne.map(([q, base, s, ing]) => choice(q, `is ${ing}`, [s, base, ing], ACTION)),
    ...habit.map(([q, base, s, ing]) => choice(q, s, [`is ${ing}`, base, ing], HABIT)),
    choice('We ___ lunch right now. Call us later.', 'are having', ['have', 'has', 'having'], 'כאן have זה "לאכול", כלומר פעולה, ולכן מותר ing.'),
    choice('I ___ two brothers.', 'have', ['am having', 'has', 'having'], 'כאן have זה שייכות (יש לי), ולכן אין ing.'),
    choice('They ___ a great time at the party now!', 'are having', ['have', 'has', 'having'], 'הביטוי have a great time מתאר חוויה שקורית עכשיו, ולכן מותר ing.'),
    choice('She ___ a red bike.', 'has', ['is having', 'have', 'having'], 'כאן have זה שייכות (יש לה), ולכן אין ing.'),
    choice('I ___ this film is great.', 'think', ['am thinking', 'thinks', 'thinking'], 'כאן think זו דעה, ולכן אין ing.'),
    choice('Shh! I ___ about the question.', 'am thinking', ['think', 'thinks', 'thinking'], 'כאן think זו פעולה שקורית עכשיו בראש, ולכן מותר ing.'),
    choice('The chef ___ the soup now to check the salt.', 'is tasting', ['tastes', 'taste', 'tasting'], 'כאן הטבח טועם, זו פעולה, ולכן מותר ing.'),
    choice('This cake ___ like chocolate.', 'tastes', ['is tasting', 'taste', 'tasting'], 'כאן מתארים איזה טעם יש לעוגה, זה מצב, ולכן אין ing.'),
    choice('___ you know the answer?', 'Do', ['Are', 'Is', 'Does'], 'הפועל know הוא פועל מצב, ולכן שואלים עם Do ולא עם Are.'),
    choice('___ she want some water now?', 'Does', ['Is', 'Do', 'Are'], 'הפועל want הוא פועל מצב, ולכן שואלים עם Does ולא עם Is.'),
    choice('___ they playing outside now?', 'Are', ['Do', 'Does', 'Is'], 'יש ing ופעולה שקורית עכשיו, ולכן שואלים עם Are.'),
    choice('I ___ understand this exercise.', "don't", ['am not', "doesn't", "isn't"], "הפועל understand הוא פועל מצב, ולכן השלילה היא don't."),
    choice('He ___ like cold weather.', "doesn't", ["isn't", "don't", "aren't"], "הפועל like הוא פועל מצב, ולכן השלילה היא doesn't."),
    choice('He ___ listening to me right now!', "isn't", ["doesn't", "don't", "aren't"], "יש ing ופעולה שקורית עכשיו, ולכן השלילה היא isn't."),
    choice('Which verb is a stative verb? ___', 'believe', ['jump', 'write', 'cook'], 'המילה believe (להאמין) מתארת מצב בראש, לא פעולה.'),
    choice('Which verb is a stative verb? It is ___.', 'own', ['open', 'run', 'build'], 'המילה own (להיות הבעלים) מתארת שייכות, לא פעולה.'),
  ])
}

export const statives: Record<string, () => Question[]> = { 'stative-verbs': stative }
