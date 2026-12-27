/** Irregular forms, so a tap on "went" in a text finds "go". Base first, then its forms. */
const IRREGULAR = `
be am is are was were been being|have has had having|do does did done doing|go goes went gone|say said|tell told|make made|give gave given|come came|get got gotten|find found
see saw seen|take took taken|teach taught|speak spoke spoken|hear heard|become became|keep kept|write wrote written|ring rang rung|buy bought|begin began begun|sit sat|win won|wake woke woken
ride rode ridden|know knew known|bring brought|hold held|meet met|run ran|choose chose chosen|fall fell fallen|tear tore torn|draw drew drawn|show shown|stand stood|drive drove driven|forbid forbade forbidden
throw threw thrown|wear wore worn|sleep slept|forget forgot forgotten|build built|leave left|lose lost|think thought|feel felt|lay laid|lie lay lain|send sent|spend spent|pay paid|sell sold|eat ate eaten|drink drank drunk
sing sang sung|swim swam swum|fly flew flown|grow grew grown|break broke broken|steal stole stolen|hide hid hidden|bite bit bitten|catch caught|fight fought|seek sought|mean meant|understand understood|light lit|rise rose risen|shake shook shaken
child children|man men|woman women|person people|foot feet|tooth teeth|mouse mice|body bodies|seem seems|depend depends|shelf shelves|life lives|good better best|bad worse worst|little less least|many more most|far further farther furthest
silly sillier silliest|dream dreamt|learn learnt|burn burnt|read read|cut cut|put put|let let|hit hit|hurt hurt|shut shut`

/** The little words that hold sentences together. The dictionary leaves them out. */
const SMALL = `
the=ה (הידיעה)|a=אחד, אחת|an=אחד, אחת|to=אל, ל|and=ו, וגם|in=ב, בתוך|that=ש, ההוא|i=אני|be=להיות|you=אתה, את, אתם|of=של|at=ב, ליד|for=בשביל, במשך|on=על|we=אנחנו|she=היא|he=הוא|they=הם, הן|it=זה, הוא, היא|my=שלי|have=יש ל|with=עם
can=יכול|could=היה יכול, יכול היה|your=שלך|her=אותה, שלה|not=לא|from=מ|this=זה, זאת|these=אלה|those=ההם, אלה|so=אז, כל כך|them=אותם|if=אם|will=יהיה (עתיד)|would=היה (תנאי)|me=אותי|about=על, בערך|our=שלנו|his=שלו|him=אותו|its=שלו, שלה|their=שלהם|us=אותנו|as=כמו, בתור|by=על ידי, ליד|than=מאשר
some=כמה, קצת|any=כלשהו|or=או|but=אבל|do=לעשות|up=למעלה|down=למטה|off=מ, כבוי|out=החוצה|more=יותר|most=הכי, רוב|less=פחות|many=הרבה|much=הרבה|few=מעט|every=כל|should=צריך, כדאי ש|must=חייב|might=אולי, עשוי|may=אולי, מותר|also=גם|else=אחר, עוד|then=אז|nobody=אף אחד|somebody=מישהו|anybody=מישהו|everybody=כולם|anything=משהו, שום דבר|itself=את עצמו|good=טוב|live=לגור, לחיות
yet=עדיין|ever=אי פעם|too=גם, יותר מדי|very=מאוד|there=שם|here=כאן|when=כאשר, מתי|what=מה|who=מי, ש|where=איפה|why=למה|how=איך|which=איזה, ש|because=כי|no=לא|yes=כן|oh=אה|wow=וואו|merely=רק, בלבד|roughly=בערך|cannot=לא יכול|let's=בואו|hi=היי
bike=אופניים|bikes=אופניים|grey=אפור|body=גוף|lived=גר, חי|worth=שווה|hmm=אממ|automatic=אוטומטי|seem=להיראות|depend=להיות תלוי|media=תקשורת|social=חברתי|navigation=ניווט|recordings=הקלטות|linguists=בלשנים|flirt=לפלרטט|economist=כלכלן|economists=כלכלנים|shoppers=קונים
selection=מבחר|unbearable=בלתי נסבל|beside=ליד|fuss=מהומה|handwritten=כתוב ביד|tend=לנטות|educators=אנשי חינוך|vague=מעורפל|willing=מוכן, נכון ל|bankrupt=פושט רגל|polluted=מזוהם|hive=כוורת|announcement=הודעה, כריזה|guitarist=גיטריסט|yours=שלך|twentieth=העשרים|fewer=פחות
according=לפי|ground=קרקע|preschools=גני ילדים|café=בית קפה|hippocampus=היפוקמפוס (חלק במוח)`

const CONTRACTIONS: Record<string, string> = { "n't": 'not', "'m": 'am', "'re": 'are', "'ll": 'will', "'ve": 'have', "'d": 'would' }

export const BASE_OF = new Map<string, string[]>()
for (const row of IRREGULAR.trim().split(/[|\n]/)) {
  const [base, ...forms] = row.split(' ')
  for (const form of forms) if (form !== base) BASE_OF.set(form, [...(BASE_OF.get(form) ?? []), base])
}

export const SMALL_WORDS = new Map<string, string>(SMALL.trim().split(/[|\n]/).map((row) => row.split('=') as [string, string]))

/** "don't" → do + not, "Grandma's" → grandma. */
export function splitContraction(token: string): string[] {
  if (token === "can't") return ['can', 'not']
  if (token === "won't") return ['will', 'not']
  if (SMALL_WORDS.has(token)) return [token]
  for (const [end, word] of Object.entries(CONTRACTIONS)) if (token.endsWith(end)) return [token.slice(0, -end.length), word]
  return [token.replace(/'s$/, '')]
}
