import { theme } from './theme'

/** Words and phrases from the Ministry's official lists (Pre-Band I to Band II) that the other files don't have. */
export const ministry = [
  theme('moe6-people', 'People & Family Words', 'אנשים וקרובים', '🧑', 6, `
boy=ילד, בן|girl=ילדה, בת|man=גבר|woman=אישה|kid=ילד קטן|people=אנשים|person=בן אדם|group=קבוצה|daddy=אבא'לה|age=גיל
name=שם|surname=שם משפחה|Mr=מר|Mrs=גברת|worker=עובד|homemaker=עקרת בית|visitor=מבקר, אורח|reader=קורא|company=חברה עסקית|model=דוגמן, דגם
animal=בעל חיים|hall=אולם|farm=חווה|center=מרכז|place=מקום|home=בית, הביתה|camp=מחנה|university=אוניברסיטה|picture=תמונה|photo=צילום`),
  theme('moe6-class', 'In the Classroom', 'בכיתה', '🏫', 6, `
class=שיעור, כיתה|book=ספר|word=מילה|sentence=משפט|letter=אות, מכתב|capital letter=אות גדולה|alphabet=אלפבית|verb=פועל|vocabulary=אוצר מילים|exam=מבחן
example=דוגמה|mark=ציון|note=פתק, הערה|form=טופס|program=תוכנית|idea=רעיון|information=מידע|conversation=שיחה|story=סיפור|writing=כתיבה
meeting=פגישה|part=חלק|piece=חתיכה|step=צעד|set=סט, ערכה|middle=אמצע|bottom=תחתית|end=סוף|depth=עומק|sound=צליל`),
  theme('moe6-things', 'Things Around Us', 'דברים מסביב', '📻', 6, `
thing=דבר|food=אוכל|supper=ארוחת ערב|biscuit=ביסקוויט|ice=קרח|wine=יין|beer=בירה|radio=רדיו|phone=טלפון|telephone=מכשיר טלפון
mobile=נייד|cellphone=טלפון סלולרי|film=סרט קולנוע|film star=כוכב קולנוע|seat=מושב|stamp=בול|paint=צבע לציור|prize=פרס|surprise=הפתעה|noise=רעש
sport=ספורט|football=כדורגל|Olympic Games=המשחקים האולימפיים|dance=ריקוד|kiss=נשיקה|gun=אקדח|peace=שלום ושלווה|plan=תוכנית לעתיד|fun=כיף|way=דרך`),
  theme('moe6-verbs', 'Everyday Verbs', 'פעלים של כל יום', '🏃', 6, `
get=לקבל, להשיג|make=להכין, ליצור|say=להגיד|teach=ללמד|draw=לצייר|sing=לשיר|play=לשחק, לנגן|stay=להישאר|pass=לעבור|lie=לשקר, לשכב
care=להיות אכפת|pick=לקטוף, לבחור|act=לשחק בהצגה|agree=להסכים|die=למות|thank=להודות|direct=לביים, להפנות|need to=להיות צריך|plan to=לתכנן לעשות|remember to=לזכור לעשות
ask for=לבקש משהו|wait for=לחכות ל|come from=לבוא מ|come along=להצטרף|go down=לרדת|get down=להתכופף, לרדת למטה|get better=להשתפר, להחלים|give out=לחלק לכולם
put out=לכבות אש|take away=לקחת מכאן|wash up=לשטוף כלים|hang on=לחכות רגע|take a picture=לצלם תמונה
be called=להיקרא בשם|enjoy yourself=ליהנות`),
  theme('moe6-describe', 'Describing Words', 'מילים שמתארות', '✨', 6, `
bad=רע|great=נהדר|fine=בסדר גמור|lovely=מקסים|pleasant=נעים|crazy=משוגע|mad=כועס מאוד|dear=יקר ואהוב|dead=מת|asleep=ישן, רדום
busy=עסוק|ready=מוכן|sure=בטוח|large=גדול|extra=נוסף|final=סופי|medical=רפואי|opposite=מנוגד, ממול|left-hand=שמאלי|right-hand=ימני
happy to=ישמח לעשות|not bad=לא רע|all right=בסדר|badly=באופן גרוע|well=היטב|earlier=מוקדם יותר|away=הרחק|perhaps=אולי|ever=אי פעם|very much=מאוד מאוד`),
  theme('moe6-small', 'Small Useful Words', 'מילים קטנות ושימושיות', '🔗', 6, `
all=כל, כולם|none=אף אחד מהם|several=כמה, אחדים|a lot=הרבה|lot=כמות גדולה|bit=קצת, חתיכה קטנה|a bit=במקצת|too much=יותר מדי|not too=לא יותר מדי|all sorts of=כל מיני
the whole of=כל ה, במלואו|the middle=האמצע|among=בין, בתוך קבוצה|against=נגד|without=בלי|except=חוץ מ|except for=מלבד|since=מאז|until=עד|till=עד ש
here=כאן|there=שם|a.m.=לפני הצהריים|as usual=כרגיל|as well=גם כן|anything else=עוד משהו|anywhere else=במקום אחר|at home=בבית
all the time=כל הזמן|in a minute=בעוד דקה|let's=בואו|would like=היה רוצה|had better=מוטב ש|action=פעולה`),
  theme('moe6-talk', 'Things We Say', 'דברים שאומרים', '💬', 6, `
hi=היי|hey=הֵיי, שים לב|bye=ביי|Fine!=בסדר!|Happy birthday!=יום הולדת שמח!|Have a good day!=שיהיה לך יום טוב!|Take care!=שמור על עצמך!|Are you ready?=אתם מוכנים?|I'm ready=אני מוכן
I feel well=אני מרגיש טוב|What's the matter?=מה הבעיה?|What is it?=מה זה?|Who is this?=מי זה?|Where do you live?=איפה אתה גר?|What color is it?=איזה צבע זה?|How do you say it?=איך אומרים את זה?|Say it again please=תגיד שוב בבקשה|Show me=תראה לי|It's not fair=זה לא הוגן
it doesn't matter=זה לא משנה|once upon a time=היה היה פעם|don't worry=אל תדאג|Don't forget=אל תשכח|How about this?=מה דעתך על זה?|Would you like some?=תרצה קצת?|Do you mind?=אכפת לך?|I don't mind=לא אכפת לי|I mean=אני מתכוון|Guess what!=נחש מה!`),

  theme('moe7-people', 'People & Peoples', 'אנשים ועמים', '🌍', 7, `
human=אנושי, בן אנוש|guy=בחור|sir=אדוני|boyfriend=חבר, בן זוג|girlfriend=חברה, בת זוג|housewife=עקרת הבית|traveler=מטייל|officer=קצין|staff=צוות|nation=אומה
nationality=לאום|Arab=ערבי|Jew=יהודי|Muslim=מוסלמי|Christian=נוצרי|Catholic=קתולי|Druze=דרוזי|Bedouin=בדואי|Circassian=צ'רקסי|Judaism=יהדות
Islam=אסלאם|Bible=תנ"ך|god=אל|state=מדינה|military=צבאי|jail=בית כלא|date of birth=תאריך לידה|education=חינוך|teaching=הוראה|diploma=תעודה`),
  theme('moe7-language', 'Words About Language', 'מילים על שפה', '📝', 7, `
noun=שם עצם|adjective=שם תואר|adverb=תואר הפועל|comma=פסיק|full stop=נקודה בסוף משפט|question mark=סימן שאלה|title=כותרת|topic=נושא|description=תיאור|explanation=הסבר
dictation=הכתבה|course=קורס|unit=יחידה|item=פריט|code=קוד|diary=יומן|error=טעות|communication=תקשורת|information technology=טכנולוגיית מידע|technology=טכנולוגיה
activity=פעילות|preparation=הכנה|understanding=הבנה|difficulty=קושי|position=עמדה, מיקום|option=אפשרות בחירה|possibility=אפשרות|proposal=הצעה|reaction=תגובה|interest=עניין
voice=קול|image=דימוי, תמונה|sense=חוש, היגיון|mind=מוח, שכל|attention=תשומת לב`),
  theme('moe7-things', 'At Home & in Town', 'בבית ובעיר', '🏙️', 7, `
cupboard=ארון מטבח|furniture=רהיטים|garbage=אשפה|dirt=לכלוך|equipment=ציוד|instrument=כלי נגינה, מכשיר|envelope=מעטפה|mail=דואר|package=חבילה|parcel=חבילה בדואר
noticeboard=לוח מודעות|object=חפץ|frame=מסגרת|tin=פחית|trousers=מכנסיים|crisp=חטיף תפוחי אדמה|chip=צ'יפס|bar=חטיף, מוט|stone=אבן|sitting room=סלון
petrol=בנזין|traffic=תנועה בכביש|crossing=מעבר חציה|turning=פנייה|path=שביל|spot=נקודה, מקום|row=שורה|property=רכוש|shopping=קניות|deal=עסקה
business=עסק|credit=אשראי|euro=אירו|event=אירוע|circus=קרקס|performance=הופעה|magic=קסם|beauty=יופי|shadow=צל|sight=מראה, ראייה
silence=דממה|luck=מזל|trouble=צרות|situation=מצב|case=מקרה, נרתיק|connection=קשר, חיבור|relations=יחסים|range=טווח|standard=תקן, רמה|style=סגנון
apology=התנצלות|fresh air=אוויר צח`),
  theme('moe7-health', 'Body & Health', 'גוף ובריאות', '🩹', 7, `
health=בריאות|ill=חולה|ache=כאב|stomach ache=כאב בטן|disease=מחלה|death=מוות|hunger=רעב|alive=חי|awake=ער|be wrong=לטעות`),
  theme('moe7-verbs', 'Useful Verbs', 'פעלים שימושיים', '🛠️', 7, `
advertise=לפרסם|manage=לנהל, להסתדר|marry=להתחתן|operate=להפעיל|organize=לארגן|skate=להחליק על גלגיליות|ski=לעשות סקי|hunting=ציד|suppose=לשער|belong to=להשתייך ל
come down=לרדת לכאן|cut up=לחתוך לחתיכות|get together=להיפגש יחד|get to know=להכיר|go back=לחזור לשם
hear from=לשמוע ממישהו|laugh at=לצחוק על|let me know=תודיע לי|look up=לחפש במילון|make a face=לעשות פרצוף|put up=להקים, לתלות|put together=להרכיב|read out=להקריא
refer to=להתייחס ל|shake hands=ללחוץ ידיים|take an exam=לגשת למבחן|take out=להוציא|tend to=לנטות ל|think of=לחשוב על|wrap up=לעטוף
catch fire=להתלקח|put in writing=להעלות על הכתב|have an idea=לעלות על רעיון`),
  theme('moe7-be', 'Phrases with be & can', 'ביטויים עם be ו-can', '🧩', 7, `
be able to=להיות מסוגל|be unable to=לא להיות מסוגל|be crazy about=להשתגע על|be made of=להיות עשוי מ|be off=לצאת לדרך|be responsible for=להיות אחראי על|be supposed to=להיות אמור|be worth=להיות שווה|be worth it=להיות שווה את זה
can afford=יכול להרשות לעצמו|can't stand=לא סובל|can't wait=לא יכול לחכות|have got to=חייב|used to=היה נוהג|would love to=ישמח מאוד|would prefer=יעדיף|lack of=חוסר ב`),
  theme('moe7-describe', 'Describing Better', 'לתאר טוב יותר', '🎨', 7, `
certain=מסוים, בטוח|digital=דיגיטלי|everyday=יומיומי|general=כללי|immediate=מיידי|included=כלול|latest=הכי חדש|maximum=מקסימום|medium=בינוני|musical=מוזיקלי
natural=טבעי|nearby=קרוב, בסביבה|original=מקורי|pleased=מרוצה|pure=טהור|recent=מהזמן האחרון|ugly=מכוער|unnecessary=מיותר|unpleasant=לא נעים|usual=רגיל
well-made=עשוי היטב|wild=פראי|due=אמור להגיע|for sale=למכירה|on offer=במבצע|on fire=עולה באש|in love=מאוהב`),
  theme('moe7-how', 'How & When', 'איך ומתי', '⏱️', 7, `
afterwards=לאחר מכן|aloud=בקול|anymore=כבר לא, יותר|backwards=אחורה|forward=קדימה|differently=אחרת|even=אפילו|fully=במלואו|hardly=בקושי|heavily=בכבדות
largely=במידה רבה|normally=בדרך כלל|quite=די, למדי|somehow=איכשהו|strongly=בחוזקה|widely=באופן נרחב|though=אם כי|midday=צהרי היום|p.m.=אחרי הצהריים|at present=כרגע
so far=עד כה|one day=יום אחד|first of all=קודם כול|as soon as=ברגע ש|according to=לפי|in case of=במקרה של|in front=מלפנים|on foot=ברגל|on business=לרגל עסקים|by the way=אגב
a little bit=קצת|a variety of=מגוון של|part of=חלק מ|or something=או משהו כזה|whether or not=בין אם כן ובין אם לא`),
  theme('moe7-self', 'Self & Each Other', 'עצמי ואחד את השני', '🪞', 7, `
himself=את עצמו|herself=את עצמה|ourselves=את עצמנו|yourself=את עצמך|yourselves=את עצמכם|themselves=את עצמם|each other=אחד את השני|one another=זה את זה`),
  theme('moe7-talk', 'Conversation Phrases', 'ביטויים לשיחה', '🗨️', 7, `
thanks=תודה|wow!=וואו!|How do you do?=נעים להכיר, מה שלומך?|just a moment=רק רגע|of course not=ברור שלא|too bad=חבל|that's all right=זה בסדר גמור|Why not?=למה לא?|Why don't you?=למה שלא תנסה?|you know=אתה יודע
as you know=כידוע לך|I'm afraid=אני חושש, לצערי|if you like=אם תרצה|it depends=זה תלוי|there's no doubt=אין ספק|all the best=כל טוב`),

  theme('moe8-people', 'People & Roles', 'אנשים ותפקידים', '👥', 8, `
athlete=אתלט|barber=ספר גברים|celebrity=סלבריטאי|chief=ראש, מפקד|client=לקוח|lady=גברת, ליידי|male=זכר|female=נקבה|master=אדון, רב-אמן|angel=מלאך
lioness=לביאה|committee=ועדה|council=מועצה|college=מכללה|agency=סוכנות|league=ליגה|royal=מלכותי|crown=כתר|whoever=מי שלא יהיה|gay=הומו
birth=לידה|babysit=לשמור על ילדים|Koran=קוראן|the Holocaust=השואה`),
  theme('moe8-things', 'Objects & Materials', 'חפצים וחומרים', '📦', 8, `
bin=פח|basin=כיור, אגן|burger=המבורגר|flavor=טעם|spice=תבלין|metal=מתכת|rubber=גומי|pipe=צינור|pile=ערימה|chain=שרשרת
label=תווית|material=חומר|motor=מנוע|make-up=איפור|photocopy=צילום מסמך|desktop=מחשב שולחני|stuff=חפצים, דברים|things=דברים|bomb=פצצה|drug=סם, תרופה
alcohol=אלכוהול|aircraft=כלי טיס|driving license=רישיון נהיגה|edge=קצה|base=בסיס|figure=דמות, נתון|system=מערכת|track=מסלול|target=מטרה|heat=חום`),
  theme('moe8-places', 'Places & Time Off', 'מקומות ופנאי', '🎭', 8, `
accommodation=מקום לינה|district=אזור, מחוז|county=מחוז|zone=אזור מוגדר|site=אתר|studio=סטודיו|gallery=גלריה|opera=אופרה|pop=פופ|lab=מעבדה
underground=מתחת לאדמה|outdoors=בחוץ, באוויר הפתוח|leisure=פנאי|occasion=אירוע מיוחד|session=מפגש|housework=עבודות בית|facilities=מתקנים|facility=מתקן|the sights=אתרי התיירות|climate=אקלים
self-service=שירות עצמי|social networking=רשתות חברתיות`),
  theme('moe8-verbs', 'Phrasal Verbs & Actions', 'פעלים עם מילת יחס', '🔄', 8, `
disappoint=לאכזב|sew=לתפור|concern=להדאיג|excuse=תירוץ|represent=לייצג|report=דוח|call for=לדרוש, לקרוא ל|catch up with=להדביק את הקצב|come out=לצאת החוצה
get used to=להתרגל ל|get to sleep=להירדם|go out=לצאת לבלות|go up=לעלות|hope to=לקוות לעשות|lay down=להניח|lay the table=לערוך שולחן|lean against=להישען על|remind of=להזכיר מישהו
result in=לגרום ל, להסתיים ב|see to=לטפל ב|send back=לשלוח בחזרה|set a date=לקבוע תאריך|switch off=לכבות|switch on=להדליק|take up=להתחיל תחביב|play a joke on=לעבוד על מישהו
blow your nose=לקנח את האף|hold your breath=לעצור את הנשימה|take a deep breath=לנשום עמוק|do badly=להיכשל, להצליח פחות|bring happiness=להביא אושר|wish you luck=לאחל לך בהצלחה`),
  theme('moe8-talk', 'Sounding Natural', 'לדבר כמו דוברי אנגלית', '🎙️', 8, `
Good for you!=כל הכבוד לך!|You're kidding!=אתה צוחק!|What's up?=מה קורה?|What about you?=מה איתך?|What if it rains?=ומה אם ירד גשם?|Would you mind?=יהיה לך אכפת?|pleased to meet you=נעים להכיר אותך|help yourself=תתכבד|I bet=אני מתערב
I guess=אני מניח|I suppose=אני משער|It seems=נראה ש|if I were you=אם הייתי במקומך|if only=הלוואי|if so=אם כך|no way=אין מצב|not really=לא ממש|not even=אפילו לא|or not=או שלא
to be honest=אם לומר את האמת|as far as I know=עד כמה שידוע לי|things like that=דברים כאלה|and so on=וכן הלאה|etc.=וכו'|Dear Sir=אדון נכבד|Dear Madam=גברת נכבדה`),

  theme('moe9-ideas', 'Ideas & Society', 'רעיונות וחברה', '🏛️', 9, `
application=בקשה, יישום|basis=יסוד|certainty=ודאות|conference=כנס|confusion=בלבול|consciousness=הכרה|construction=בנייה|employment=תעסוקה|labor=עבודה, עמל
expression=ביטוי|extent=מידה, היקף|fault=אשמה|favor=טובה|flow=זרימה|institution=מוסד|length=אורך|mathematics=מתמטיקה|matter=עניין|phrase=צירוף מילים
plural=צורת רבים|singular=צורת יחיד|politics=פוליטיקה|presence=נוכחות|rate=שיעור, קצב|security=אבטחה|tax=מס|telecommunications=טלקומוניקציה|term=מונח|thirst=צמא
violence=אלימות|blank=ריק, מקום ריק|breath=נשימה|common sense=שכל ישר|daily life=חיי היומיום|likes and dislikes=מה שאוהבים ומה שלא|the same thing=אותו הדבר`),
  theme('moe9-describe', 'Precise Adjectives', 'תארים מדויקים', '🔍', 9, `
active=פעיל|actual=ממשי|alike=דומים זה לזה|alphabetical=לפי סדר האלפבית|annual=שנתי|aware=מודע|basic=בסיסי|brief=קצר ותמציתי|broad=רחב|central=מרכזי
circular=מעגלי|combined=משולב|definite=מוחלט, ודאי|dressed=לבוש|electric=חשמלי|electronic=אלקטרוני|elementary=יסודי|entire=שלם|face-to-face=פנים אל פנים|following=הבא אחריו
high-tech=היי-טק|historical=היסטורי|incorrect=שגוי|interested=מתעניין|killed=נהרג|missing=חסר, נעדר|nuclear=גרעיני|permanent=קבוע|temporary=זמני|proper=ראוי, הולם
regular=סדיר|spare=רזרבי|stupid=טיפש|sudden=פתאומי|terrific=פנטסטי|typical=אופייני|unimportant=לא חשוב|various=שונים, מגוונים|viral=ויראלי|written=כתוב
environmentally friendly=ידידותי לסביבה|out of date=לא מעודכן|up to date=מעודכן|out of work=מובטל|capable of=מסוגל ל`),
  theme('moe9-link', 'Linking & Time', 'מילות קישור וזמן', '⛓️', 9, `
ahead=קדימה, לפנים|anyhow=בכל אופן|apart=בנפרד|apart from=מלבד, חוץ מ|beneath=מתחת ל|beyond=מעבר ל|forever=לעולם ועד|indeed=אכן|somewhat=במידת מה|rather=למדי, די
per=לכל, עבור כל|nor=וגם לא|plenty=שפע|such=כזה|onto=אל תוך, על גבי|shall=מילת עתיד רשמית|either or=או זה או זה|at all=בכלל
just in case=ליתר ביטחון|in a way=במובן מסוים|in common=במשותף|in detail=בפירוט|no longer=כבר לא|once again=שוב פעם|again and again=שוב ושוב|ever since=מאז ועד היום|later on=בהמשך|some day=מתישהו
for days=במשך ימים|for years=במשך שנים|for sure=בטוח, בוודאות|to begin with=ראשית|on the way to=בדרך ל|with the help of=בעזרת|without delay=ללא דיחוי|over here=כאן, בצד הזה|over there=שם, בצד ההוא|out loud=בקול רם
by hand=ביד|by oneself=לבד|every single=כל אחד ואחד|loads of=המון|quite a bit=לא מעט|quite a few=לא מעטים|quite a while=זמן לא קצר`),
  theme('moe9-phrases', 'Phrases with be & have', 'ביטויים עם be ו-have', '🧷', 9, `
base on=לבסס על|be dying for=להשתוקק ל|be expecting=לצפות למישהו, להיות בהיריון|be familiar with=להכיר היטב|be friends=להיות חברים|be in doubt=להיות בספק|be into=להתלהב מ|be known as=להיות ידוע בתור|be short of=להיות במחסור|be up to=להיות תלוי ב
be welcome to=להיות מוזמן|can't help=לא יכול להימנע|catch someone's attention=לתפוס את תשומת הלב|feel bad about=להצטער על|have no doubt=לא להטיל ספק|have no idea=לא לדעת בכלל|have in common=להיות דומים במשהו|make someone do=לגרום למישהו לעשות|ought to=כדאי ש|would rather=היה מעדיף
walk someone home=ללוות מישהו הביתה`),
]
