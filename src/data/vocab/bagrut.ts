import type { VocabCategory, VocabLevel, Word } from './base'

/**
 * The Ministry's Bagrut word lists A-D. Only the English is kept here: each word is looked up in the
 * categories that already hold it. The grade each list opens in is our own choice.
 */
const LISTS: { id: string; letter: string; emoji: string; level: VocabLevel; text: string }[] = [
  {
    id: 'bagrut-a',
    letter: 'A',
    emoji: '🅰️',
    level: 10,
    text: `
addition|advance|advanced|advertising|among other things|analysis|appear|approach|at least|average|be responsible for|before
besides|challenge|chance|change|characteristic|claim|come first|common|complicated|concern|conditions|conduct
consequence|considerable|cope|critic|current|decrease|delayed|deliberately|demonstrate|design|destruction|development
disagreement|disaster|discovery|dislike|doubt|drop|educate|efficient|emphasis|enjoyable|essay|essentially
even if|even though|event|exactly|except that|exist|extraordinary|feature|feedback|figure|financial|finding
flexible|flood|flu|focus on|focus|frequent|fresh|frighten|gain|generate|guidance|hopefully
ideal|an illness|illustrate|image|in terms of|in actual fact|in connection with|in that case|in the meantime|initial|instruction|intelligence
interest|introduce|invest|investigate|just about|keep on doing|kind of|knowledge|lack|landscape|likely|limited
little|look at|low|material|mean|means|measure|mention|miss|misunderstand|more or less|naturally
nature|necessarily|nevertheless|not at all|not only|notice|objective|occasional|official|on the one hand|on the other hand|once
other|otherwise|out of date|participate|particular|past|perform|personality|personally|planet|planning|plant
point of view|policy|pollution|popular|population|prevent|priority|private|probable|produce|profession|professor
proof|proposed|protest|provided that|psychology|public|purpose|quality|question|questionnaire|react|reasonable
recommend|recycle|regard|region|regular|relevant|reliable|rely on|request|research|result|review
revise|risk|run out of|rural|salary|sample|seldom|sense|set up|significant|skilled|slight
specialist|specific|still|structure|study|supposed|surface|take advantage of|thanks to|theory|throw away|transport
trash|treatment|unfortunately|unhealthy|unique|united|universe|unknown|unlike|unlikely|urban|vary
view|visible|vision|volume|whom|wildlife|within|worthwhile`,
  },
  {
    id: 'bagrut-b',
    letter: 'B',
    emoji: '🅱️',
    level: 10,
    text: `
above|account|acquire|age|agriculture|all of a sudden|altogether|anxious|apparent|appropriate|atmosphere|automatically
bad|be in charge|be situated in|behind|believe in|blame|block|brilliant|bring up|calculate|clothing|competitive
contemporary|contest|continent|copy|criterion|cut down|decade|declare|degree|deliver|demanding|detect
determine|differ|disappointed|divide|domestic|double|economical|editor|either way|element|emerge|emotion
exception|exchange|expected|expedition|expense|export|expression|extend|extreme|farther|fed up|fetch
final|fit|generation|genuine|get rid of|get something wrong|get worse|give away|go out|hidden|highlight|historian
historic|identical|immigration|import|impress|impression|incredible|indoors|infection|input|inside|interaction
interpret|interrupt|involvement|issue|it looks like|jam|journalist|judgment|just as good|justice|keen|keep
kit|learn|lecture|light|living|logical|look forward to|lower|make sense|make up a story|make up your mind|mend
mixture|monthly|mystery|name|native|neither nor|nightmare|nonsense|not say a word|not until|occupation|occupy
oil|on the whole|open|operate|organ|organization|outstanding|part-time|patient|peculiar|place|point
position|potential|preference|present|pressure|prime|principal|promote|put up with|reach|reason|record
reflect|register|regret|relate|relax|remark|remote|replace|rescue|respect|retire|right
role|room|rough|rule|run|rush|satisfy|scale|scene|schedule|sensitive|service
set|setting|shortly|shut down|similarity|slow down|so-called|society|sooner or later|spectacular|speech|spoil
start off|style|sum up|summary|support|survive|take into account|take part|take place|take the opportunity|take seriously|take responsibility for
the headlines|the heart of|the main thing|reality|theme|to start with|treasure|try|turn|uncomfortable|underneath|understand
undo|unemployed|unexpected|up to date|urgent|use up|virtual reality|vowel|waste|wealth|welcome|wherever`,
  },
  {
    id: 'bagrut-c',
    letter: 'C',
    emoji: '🌙',
    level: 11,
    text: `
all on your own|any minute now|in your twenties|absorb|access|ambition|annoy|argue|as a matter of fact|ashamed|aside|assure
at his best|attraction|awareness|barely|barrier|be about to do|be out of|beat|bend|biology|bitter|bold
bother|bottom|breeze|brilliant|can tell|capacity|cash|capture|casual|ceremony|chairperson|chase
cheat|classic|clinic|coach|collector|correspond|costume|courage|cover|a cure|cyberbullying|cycle
deaf|debt|decorate|dedicate|departure|deposit|deserve|destination|direct|disabled|dispute|distinguish
disturb|do a good job|dozen|draft|dramatic|Earth|earthquake|elderly|enter|episode|equal|escape
fare|fire|firm|float|fold|follow|for the sake of|formal|former|fortune|free|free will
frozen|generous|get|get in touch|give in|give up|go ahead|grab|grateful|hardware|headquarters|hold up
honesty|idiom|in turn|incident|laugh|layer|leave behind|let out|let in|light|lightly|liquid
lively|load|loan|log in|log off|lonely|look|lose interest|maker|mark|marvelous|mayor
melt|membership|message|might as well|miss|modest|mood|name|offense|once in a while|or so|organic
pace|partner|pause|peaceful|plot|position|pour|powder|preposition|pride|punish|quarrel
quit|race|raw|reassure|remain calm|reserve|server|shame|shaming|shelter|show up|side
sign|signal|sink|slip|smart|smooth|so did we|some kind of|somewhere between|sound angry|speak about|special offer
speed|spill|spirit|spread|stay|strengthen|strike|strong|struggle|subway|suffer from|super
swear|suspect|switch|symbol|table|take pride in|take someone's place|tear|term|terminal|that kind of thing|that's it
the following day|thief|tight|tip|tired of|tiring|touch|tough|trade|transfer|tribe|trick
turn into|underline|union|use|via|victim|warm|weakness|wear out|weather forecast|weigh|weird
whatever|Who cares?|wise|wrap|Yours sincerely`,
  },
  {
    id: 'bagrut-d',
    letter: 'D',
    emoji: '🎓',
    level: 12,
    text: `
little|aggressive|air force|alarm|all is well|all over the place|ambassador|arrow|artistic|at fault|bank|bank account
bargain|base|bay|be expecting|believe it or not|bell|bench|blow up|boiled|brake|branch|brick
bucket|bug|bull|bunch|burst into tears|bury|butcher|cab|cabin|catalog|cave|certificate
charge|check in|cheers|cold|collar|crash|cross|customs|date|deck|defeat|devil
diagram|difficult|dishonest|disk|divorce|Don't ask me!|Don't ask!|dreadful|drink|drive|drop|drunk
elbow|engagement|explode|fall in love|fasten|fly|folk|fool|for fun|force|forehead|forgetful
garage|gate|gentleman|get away with|get in|ghost|giant|grow old|hang around|hang out|harbor|heaven
heel|hell|horror|hunt|hurry up|hut|immoral|in tears|initial|insult|insurance|iron
jog|jump|jury|knit|laser|lead|learning|lightning|literary|loaf|loose|madam
magnificent|make|marriage|mask|mate|mess|mineral water|mix up|monster|moral|naked|nasty
navy|neat|next door|not believe your eyes|nut|on a diet|on board|on display|on duty|orchestra|pack|painful
pale|passage|pavement|peak|penalty|pill|pin|pity|pray|pregnant|priest|propose
pump|queue|racket|rainbow|range|refund|regards|republic|resort|rob|romantic|rope
rub out|rubber|rubbish|rude|scandal|scratch|sculpture|see off|selfish|separate|shade|shake your head
shave|shore|show around|shut up|sidewalk|sigh|silk|sit up straight|slave|sleeve|sore|split up
sportsman|spot|spy|squeeze|stare|stay over|stay up|steep|step back|step on|stick|strangely enough
stream|stretch|strict|string|stripes|suit|swear|sweep|sword|tail|take a risk|take someone out
tap|temple|territory|terror|tie|tournament|track|tragedy|triangle|tube|undressed|unpack
van|verse|weapon|web|wheat`,
  },
]

export function bagrutLists(categories: VocabCategory[]): VocabCategory[] {
  const byEn = new Map<string, Word>()
  for (const word of categories.flatMap((c) => c.words)) {
    if (!byEn.has(word.en.toLowerCase())) byEn.set(word.en.toLowerCase(), word)
  }
  return LISTS.map(({ id, letter, emoji, level, text }) => ({
    id,
    title: `Bagrut List ${letter}`,
    he: `רשימת בגרות ${letter}`,
    emoji,
    words: text
      .trim()
      .split(/[|\n]/)
      .map((en) => {
        const word = byEn.get(en.toLowerCase())
        if (!word) throw new Error(`bagrut word missing: ${en}`)
        return { ...word, level }
      }),
  }))
}
