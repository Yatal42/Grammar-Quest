import { theme } from './theme'

/** People, places and free time, for building word lists. */
export const topicsB = [
  theme('t-family', 'Family & Life Events', 'משפחה ואירועי חיים', '👨‍👩‍👧', 7, `
great-grandfather=סבא רבא|great-grandchild=נין|grandchild=נכד או נכדה|stepbrother=אח חורג|stepsister=אחות חורגת|half-brother=אח למחצה|mother-in-law=חמות|father-in-law=חם, אבי בן הזוג|sister-in-law=גיסה|brother-in-law=גיס
son-in-law=חתן, בעל הבת|daughter-in-law=כלה, אשת הבן|foster family=משפחה אומנת|single parent=הורה יחיד|firstborn=בכור|middle child=ילד סנדוויץ'|newborn=תינוק שזה עתה נולד|triplets=שלישייה|spouse=בן או בת זוג|fiancé=ארוס
bride=כלה בחתונה|groom=חתן בחתונה|bridesmaid=שושבינה|best man=שושבין|wedding dress=שמלת כלה|honeymoon=ירח דבש|engagement ring=טבעת אירוסין|marriage=נישואים|divorce=גירושים|funeral=הלוויה
widow=אלמנה|widower=אלמן|guardian=אפוטרופוס|godmother=סנדקית|relative=קרוב משפחה|extended family=משפחה מורחבת|nuclear family=משפחה גרעינית|family gathering=מפגש משפחתי|family name=שם משפחה|first name=שם פרטי
middle name=שם אמצעי|maiden name=שם נעורים|raise a family=להקים משפחה|bring up=לגדל ילדים|look alike=להיות דומים|take after=לרשת תכונות מ|get married=להתחתן|get engaged=להתארס|get divorced=להתגרש|fall in love=להתאהב
break up=להיפרד|make up after a fight=להשלים אחרי ריב|be born=להיוולד|babyhood=ינקות|adulthood=בגרות|old age=זקנה|middle age=גיל העמידה|senior citizen=אזרח ותיק|housewarming=חנוכת בית|baby shower=מסיבת לידה
stay-at-home parent=הורה שנשאר בבית|only daughter=בת יחידה|playmate=חבר למשחק|pen pal=חבר לעט|flatmate=שותף לדירה|neighborhood friend=חבר מהשכונה|close-knit=מלוכד|supportive=תומך|affectionate=חם ואוהב|protective=מגונן`),
  theme('t-character', 'What People Are Like', 'תכונות אופי', '🧑‍🎤', 8, `
well-mannered=מנומס, בעל נימוסים|bad-tempered=רגזן|easygoing=נוח לבריות|laid-back=רגוע וזורם|outspoken=אומר מה שהוא חושב|soft-spoken=מדבר בעדינות|quick-witted=חד מחשבה|absentminded=מפוזר|big-headed=שוויצר|down-to-earth=עם רגליים על הקרקע
hot-headed=חמום מוח|cold-hearted=קר לב|kindhearted=טוב לב|strong-willed=בעל רצון חזק|short-tempered=קצר רוח|talkative=דברן|quiet type=טיפוס שקט|introvert=מופנם|extrovert=מוחצן|perfectionist=פרפקציוניסט
daydreamer=חולם בהקיץ|optimist=אופטימיסט|pessimist=פסימיסט|realist=ריאליסט|joker=ליצן הכיתה|troublemaker=עושה צרות|know-it-all=יודע-כול|chatterbox=פטפטן|early bird=ציפור בוקר, משכים קום|night owl=ינשוף לילה, אדם שער מאוחר
couch potato=בטטת כורסה|copycat=חקיין|crybaby=בכיין|sore loser=מפסיד עצבני|team player=שחקן קבוצתי|role model=מודל לחיקוי|loner=מתבודד|snob=סנוב|show-off=שווצר|tattletale=מלשן
nerd=חנון|rookie=טירון|amateur=חובבן|prodigy=ילד פלא|bold=נועז|timid=ביישן וחששן|cocky=יהיר|sly=ערמומי|sneaky=חמקמק|witless=חסר שכל
tactful=בעל טאקט|tactless=חסר טאקט|considerate=מתחשב|inconsiderate=לא מתחשב|thoughtless=לא מתחשב, פזיז|selfless=לא אנוכי|unselfish=נדיב, לא אנוכי|greedy person=רודף בצע|stingy=קמצן|thrifty=חסכן
punctual=דייקן|organized=מאורגן|disorganized=לא מאורגן|dependable=שאפשר לסמוך עליו|unreliable=לא אמין|careless=רשלן|reckless=פזיז|cheeky=חצוף|mischievous=שובב|rebellious=מרדן
passionate=נלהב|ruthless=חסר רחמים|merciless=אכזרי, בלי רחמים|spoiled=מפונק|pampered=מפונק מאוד|sociable=אוהב חברה|unfriendly=לא ידידותי|approachable=שנעים לפנות אליו|likable=חביב|grouchy=נרגן`),
  theme('t-looks', 'Looks & Hair', 'מראה ושיער', '💇', 7, `
good looks=מראה טוב|slender=דק גזרה|skinny=רזה מאוד|plump=שמנמן|chubby=עגלגל|well-built=חסון|petite=קטנת גוף|broad-shouldered=רחב כתפיים|medium height=גובה בינוני|long-legged=ארוך רגליים
rosy cheeks=לחיים ורודות|round face=פנים עגולות|oval face=פנים אובליות|pointed chin=סנטר מחודד|full lips=שפתיים מלאות|tanned=שזוף|fair-skinned=בהיר עור|dark-skinned=כהה עור|wrinkled=מקומט|clean-shaven=מגולח
blue-eyed=כחול עיניים|brown-eyed=חום עיניים|red-haired=ג'ינג'י|dark-haired=כהה שיער|gray-haired=אפור שיער|wavy hair=שיער גלי|straight hair=שיער חלק|shoulder-length=עד הכתפיים|braid=צמה|ponytail=קוקו
pigtails=שתי קוקיות|bun=פקעת שיער|bangs=פוני, תספורת|sideburns=פאות לחיים|mustache=שפם|goatee=זקנקן|hairstyle=תסרוקת|haircut=תספורת|dyed hair=שיער צבוע|highlights=גוונים בשיער
wig=פאה|hair gel=ג'ל לשיער|hair dryer=מייבש שיער|conditioner=מרכך שיער|comb your hair=להסתרק|shave=להתגלח|razor=סכין גילוח|nail polish=לק|lipstick=שפתון|mascara=מסקרה
eye shadow=צללית|blush makeup=סומק|makeup=איפור|perfume=בושם|deodorant=דאודורנט|hand cream=קרם ידיים|lip balm=שפתון לחות|cotton pad=פד צמר גפן|nail clipper=קוצץ ציפורניים|tattoo=קעקוע
piercing=פירסינג|dimpled=עם גומות|toothless=חסר שיניים|well-dressed=לבוש היטב|scruffy=מרושל|neat=מסודר|elegant look=מראה אלגנטי|resemblance=דמיון|look your best=להיראות במיטבך|in good shape=בכושר טוב`),
  theme('t-jobs', 'Jobs & Workplaces', 'מקצועות ומקומות עבודה', '👷', 7, `
carpenter=נגר|blacksmith=נפח|locksmith=מנעולן|auto mechanic=מכונאי רכב|tailor=חייט|seamstress=תופרת|shoemaker=סנדלר|jeweler=צורף|baker=אופה|butcher=קצב
fisherman=דייג|gardener=גנן|florist=מוכר פרחים|beekeeper=כוורן|lumberjack=חוטב עצים|miner=כורה|welder=רתך|bricklayer=בנאי|roofer=מתקין גגות|house painter=צבעי
truck driver=נהג משאית|bus driver=נהג אוטובוס|taxi driver=נהג מונית|flight attendant=דיילת|air traffic controller=פקח טיסה|ship captain=קברניט אונייה|courier=שליח|garbage collector=פועל ניקיון|street cleaner=מנקה רחובות|window cleaner=מנקה חלונות
security guard=מאבטח|prison guard=סוהר|firewoman=כבאית|bodyguard=שומר ראש|private investigator=חוקר פרטי|magistrate=שופט שלום|notary=נוטריון|tax advisor=יועץ מס|bookkeeper=מנהל חשבונות|bank teller=פקיד בנק
stockbroker=סוכן בורסה|real estate agent=מתווך דירות|insurance agent=סוכן ביטוח|travel agent=סוכן נסיעות|tour guide=מדריך טיולים|receptionist=פקידת קבלה|secretary=מזכירה|office manager=מנהלת משרד|cleaner=מנקה|housekeeper=סוכנת בית
nanny=מטפלת|social worker=עובד סוציאלי|kindergarten teacher=גננת|librarian=ספרנית|translator=מתרגם|interpreter=מתורגמן|copywriter=קופירייטר|graphic designer=מעצב גרפי|interior designer=מעצב פנים|fashion designer=מעצב אופנה
web developer=מפתח אתרים|data analyst=מנתח נתונים|game designer=מעצב משחקים|lab technician=טכנאי מעבדה|biologist=ביולוג|chemist=כימאי|physicist=פיזיקאי|mathematician=מתמטיקאי|historian=היסטוריון|archaeologist=ארכאולוג
geologist=גאולוג|astronomer=אסטרונום|meteorologist=חזאי|zookeeper=מטפל בגן חיות|animal trainer=מאלף חיות|stuntman=פעלולן|makeup artist=מאפר|sound technician=טכנאי סאונד|cameraman=צלם טלוויזיה|playwright=מחזאי`),
  theme('t-office', 'Work & Business', 'עבודה ועסקים', '💼', 9, `
workplace=מקום עבודה|open office=משרד פתוח|meeting room=חדר ישיבות|coffee break=הפסקת קפה|lunch break=הפסקת צהריים|night shift=משמרת לילה|shift work=עבודה במשמרות|paycheck=תלוש שכר|minimum wage=שכר מינימום|pay raise=העלאת שכר
bonus=בונוס|pension=פנסיה|retirement age=גיל פרישה|day off=יום חופש|paid vacation=חופשה בתשלום|parental leave=חופשת לידה|work permit=אישור עבודה|job interview=ריאיון עבודה|cover letter=מכתב מקדים|resume=קורות חיים
job offer=הצעת עבודה|job opening=משרה פנויה|job seeker=מחפש עבודה|vacancy=מקום פנוי|probation period=תקופת ניסיון|trainee=חניך בעבודה|intern=מתמחה|internship=התמחות|apprentice=שוליה|coworker=עמית לעבודה
supervisor=ממונה|executive=מנהל בכיר|chairman=יושב ראש|board of directors=דירקטוריון|shareholder=בעל מניות|business owner=בעל עסק|freelancer=פרילנסר|self-employed=עצמאי|unemployed=מובטל|part-timer=עובד במשרה חלקית
lay off=לפטר בגלל צמצומים|get fired=להיות מפוטר|resign from a job=להתפטר מעבודה|get promoted=לקבל קידום|run a business=לנהל עסק|go bankrupt=לפשוט רגל|make a profit=להפיק רווח|sign a contract=לחתום על חוזה|close a deal=לסגור עסקה|meet a deadline=לעמוד בזמנים
work overtime=לעבוד שעות נוספות|work from home=לעבוד מהבית|call in sick=להודיע שחולים|take a day off=לקחת יום חופש|commute=לנסוע לעבודה|teamwork=עבודת צוות|workload=עומס עבודה|to-do list=רשימת מטלות|brainstorm=לחשוב יחד על רעיונות|minutes of a meeting=פרוטוקול ישיבה
invoice=חשבונית|purchase order=הזמנת רכש|warehouse=מחסן|supplier=ספק|retailer=קמעונאי|wholesale=סיטונאי|franchise=זיכיון|branch office=סניף|target market=שוק יעד|market research=מחקר שוק
business card=כרטיס ביקור|trademark=סימן מסחרי|patent=פטנט|merger=מיזוג|investor=משקיע|investment=השקעה|stock market=בורסה|share price=מחיר מניה|exchange rate=שער חליפין|bankruptcy=פשיטת רגל`),
  theme('t-money', 'Shopping & Money', 'קניות וכסף', '💳', 8, `
cashback=החזר כספי על קנייה|piggy bank=קופת חיסכון|bank account=חשבון בנק|bank statement=דף חשבון|cash machine=כספומט|PIN code=קוד סודי|debit card=כרטיס חיוב|gift card=כרטיס מתנה|small change=כסף קטן|banknote=שטר כסף
withdraw money=למשוך כסף|deposit=להפקיד|transfer money=להעביר כסף|save up for=לחסוך בשביל|owe=להיות חייב כסף|lend a hand=להושיט יד|pay by card=לשלם בכרטיס|pay in cash=לשלם במזומן|in installments=בתשלומים|down payment=מקדמה
mortgage=משכנתה|rent=שכר דירה|electricity bill=חשבון חשמל|tax return=דוח מס|income tax=מס הכנסה|sales tax=מס קנייה|toll=אגרת כביש|fee=עמלה|admission fee=דמי כניסה|late fee=קנס איחור
penny=פרוטה|money-saving=חסכוני בכסף|pricey=יקר, לא זול|overpriced=יקר מדי|good value=תמורה טובה למחיר|on sale=במבצע|out of stock=אזל מהמלאי|in stock=קיים במלאי|half price=חצי מחיר|buy one get one free=אחד פלוס אחד
coupon=קופון|price tag=תג מחיר|barcode=ברקוד|checkout=קופה|shopping bag=שקית קניות|shopping list=רשימת קניות|shopping spree=מסע קניות|window shopping=להסתכל בחלונות ראווה|shop window=חלון ראווה|shoplifter=גנב חנויות
shopkeeper=חנווני|shop assistant=מוכרת|customer service=שירות לקוחות|money back guarantee=החזר כספי מובטח|warranty=תעודת אחריות|return policy=מדיניות החזרות|store credit=זיכוי בחנות|free delivery=משלוח חינם|home delivery=משלוח עד הבית|second-hand shop=חנות יד שנייה
grocery store=מכולת|bakery counter=דלפק מאפייה|butcher shop=אטליז|bookstore=חנות ספרים|toy store=חנות צעצועים|shoe store=חנות נעליים|department store=כלבו|flea market=שוק פשפשים|street vendor=רוכל|vending machine=מכונת חטיפים
aisle seat=מושב ליד המעבר|escalator=מדרגות נעות|parking garage=חניון|opening hours=שעות פתיחה|closing time=שעת סגירה|fully booked=מלא, אין מקום|queue=תור|cut in line=לעקוף בתור|try something on=למדוד בגד|haggle=להתמקח`),
  theme('t-city', 'Around Town', 'בעיר', '🏙️', 7, `
town square=כיכר העיר|city hall=עירייה|city center=מרכז העיר|suburb=פרוור|outskirts=שולי העיר|alleyway=סמטה|dead end=רחוב ללא מוצא|one-way street=רחוב חד-סטרי|crossroads=צומת דרכים|traffic circle=כיכר תנועה
speed bump=פס האטה|streetlight=פנס רחוב|manhole=פתח ביוב|fire hydrant=ברז כיבוי|park bench=ספסל בפארק|bus shelter=תחנת אוטובוס מקורה|taxi stand=תחנת מוניות|subway station=תחנת רכבת תחתית|train platform=רציף רכבת|ticket office=משרד כרטיסים
newsstand=דוכן עיתונים|food stall=דוכן אוכל|ice cream parlor=גלידרייה|coffee shop=בית קפה|pizzeria=פיצרייה|steakhouse=מסעדת בשרים|snack bar=מזנון|barbershop=מספרה|beauty salon=מכון יופי|laundromat=מכבסה
dry cleaner=ניקוי יבש|travel agency=סוכנות נסיעות|embassy=שגרירות|consulate=קונסוליה|town library=ספרייה עירונית|art gallery=גלריה לאמנות|concert hall=אולם קונצרטים|opera house=בית אופרה|amusement park=לונה פארק|water park=פארק מים
bowling alley=אולם באולינג|ice rink=משטח החלקה|skate park=סקייטפארק|sports center=מרכז ספורט|swimming lane=מסלול שחייה|nature museum=מוזיאון הטבע|planetarium=פלנטריום|aquarium=אקווריום|botanical garden=גן בוטני|petting zoo=פינת ליטוף
retirement home=בית אבות|orphanage=בית יתומים|homeless shelter=מקלט לדרי רחוב|animal shelter=צער בעלי חיים, מקלט לחיות|day care=מעון יום|construction site=אתר בנייה|construction crane=מנוף|bulldozer=דחפור|cement mixer=מערבל בטון|scaffolding=פיגומים
apartment building=בניין דירות|high-rise=רב-קומות|penthouse=פנטהאוז|studio apartment=דירת סטודיו|cottage=קוטג', בית קטן|mansion=אחוזה|villa=וילה|hut=בקתה|cabin=בקתת עץ|treehouse=בית עץ
windmill=טחנת רוח|lighthouse=מגדלור|water tower=מגדל מים|dam=סכר|canal=תעלה|pier=מזח|dock=רציף אוניות|city walls=חומות העיר|gatehouse=בית השער|landmark building=בניין מפורסם`),
  theme('t-transport', 'Cars, Trains & Planes', 'רכבים, רכבות ומטוסים', '🚗', 8, `
van=טנדר סגור|pickup truck=טנדר|minibus=מיניבוס|double-decker bus=אוטובוס דו-קומתי|motorbike=אופנוע קל|moped=קטנוע|electric scooter=קורקינט חשמלי|electric bike=אופניים חשמליים|tricycle=תלת-אופן|unicycle=חד-אופן
sports car=מכונית ספורט|convertible=מכונית עם גג נפתח|jeep=ג'יפ|trailer truck=משאית גוררת|tow truck=גרר|fire engine=כבאית, רכב|police car=ניידת|garbage truck=משאית אשפה|forklift=מלגזה|tank=טנק
cable car=רכבל|tram=חשמלית|freight train=רכבת משא|high-speed train=רכבת מהירה|steam engine=קטר קיטור|railroad crossing=מפגש רכבת|train track=פסי רכבת|train conductor=כרטיסן|sleeper car=קרון שינה|dining car=קרון מסעדה
rowboat=סירת משוטים|sailboat=מפרשית|motorboat=סירת מנוע|ferry=מעבורת|yacht=יאכטה|canoe=קאנו|kayak=קיאק|raft=רפסודה|submarine=צוללת|cargo ship=אוניית משא
life jacket=חגורת הצלה|anchor=עוגן|mast=תורן|sail=מפרש|oar=משוט|deck=סיפון|cockpit=תא הטייס|jet=מטוס סילון|helicopter=מסוק|glider=דאון
hot-air balloon=כדור פורח|parachute=מצנח|propeller=מדחף|emergency landing=נחיתת חירום|turbulence=מערבולות אוויר|cabin crew=צוות אוויר|boarding gate=שער עלייה למטוס|connecting flight=טיסת המשך|direct flight=טיסה ישירה|departure lounge=אולם נוסעים יוצאים
driver's license=רישיון נהיגה|license plate=לוחית רישוי|windshield=שמשה קדמית|windshield wiper=מגב|rearview mirror=מראה אחורית|side mirror=מראה צדדית|headlights=פנסים קדמיים|turn signal=מאותת|car horn=צופר|dashboard=לוח מחוונים
gas pedal=דוושת גז|handbrake=בלם יד|gearbox=תיבת הילוכים|spare tire=גלגל רזרבי|car trunk=תא מטען|hood of a car=מכסה מנוע|bumper=פגוש|exhaust pipe=אגזוז|car seat=כיסא בטיחות|jumper cables=כבלים להתנעה
fasten your seat belt=לחגור חגורה|pull over=לעצור בצד|run a red light=לעבור באדום|make a U-turn=לעשות פניית פרסה|get a ticket=לקבל דוח|hit the brakes=ללחוץ על הבלמים|give a ride=לתת טרמפ|hitchhike=לתפוס טרמפים|carpool=לנסוע יחד ברכב אחד|rush hour=שעת עומס`),
  theme('t-travel', 'Vacations & Travel', 'חופשות וטיולים', '🧳', 8, `
carry-on bag=תיק עלייה למטוס|backpacking trip=טיול תרמילאים|travel guide=מדריך נסיעות, ספר|travel insurance=ביטוח נסיעות|plane ticket=כרטיס טיסה|window shade=וילון חלון במטוס|passport control=ביקורת דרכונים|security check=בידוק ביטחוני|metal detector=גלאי מתכות|customs officer=פקיד מכס
duty-free=פטור ממכס|lost and found=אבדות ומציאות|lost luggage=מזוודה אבודה|front desk=דלפק קבלה|room service=שירות חדרים|room key=מפתח חדר|single room=חדר ליחיד|twin beds=מיטות נפרדות|breakfast included=כולל ארוחת בוקר|full board=פנסיון מלא
half board=חצי פנסיון|check out=לעזוב את המלון|book a room=להזמין חדר|make a reservation=לעשות הזמנה|cancel a flight=לבטל טיסה|miss a flight=לפספס טיסה|catch a train=לתפוס רכבת|board a plane=לעלות למטוס|pack a suitcase=לארוז מזוודה|unpack your bags=לפרוק מזוודות
go abroad=לנסוע לחו"ל|go sightseeing=לצאת לסיור אתרים|go camping=לצאת לקמפינג|go on a cruise=לצאת לשיט|day trip=טיול יום|weekend getaway=חופשת סוף שבוע|road trip=טיול ברכב|guided tour=סיור מודרך|walking tour=סיור רגלי|safari=ספארי
beach resort=אתר נופש בחוף|ski resort=אתר סקי|campground=אתר קמפינג|bonfire=מדורה|sleeping mat=מזרן שטח|hammock=ערסל|water bottle=בקבוק מים|hiking trail=שביל הליכה|trail marker=סימון שבילים|scenic view=נוף יפה
viewpoint=נקודת תצפית|cable car ride=נסיעה ברכבל|local food=אוכל מקומי|street food=אוכל רחוב|tourist attraction=אטרקציה תיירותית|tourist trap=מלכודת תיירים|hidden gem=פנינה נסתרת|must-see=חובה לראות|off the beaten track=מחוץ למסלול הרגיל|ancient ruins=חורבות עתיקות
postcard=גלויה|fridge magnet=מגנט למקרר|travel diary=יומן מסע|world map=מפת עולם|phrasebook=שיחון|foreign currency=מטבע זר|native speaker=דובר שפת אם|language barrier=מחסום שפה|culture shock=הלם תרבות|bon voyage=נסיעה טובה
round the world=מסביב לעולם|peak season=עונת השיא|off-season=מחוץ לעונה|last-minute deal=עסקת הרגע האחרון|all-inclusive=הכול כלול|sea view=נוף לים|suntan=שיזוף|sunbathe=להשתזף|sandcastle=ארמון חול|beach towel=מגבת חוף`),
  theme('t-countries', 'Countries, Peoples & Places', 'מדינות, עמים ומקומות', '🌍', 7, `
sweden=שוודיה|norway=נורווגיה|denmark=דנמרק|finland=פינלנד|iceland=איסלנד|ireland=אירלנד|scotland=סקוטלנד|wales=ויילס|the netherlands=הולנד|belgium=בלגיה
switzerland=שווייץ|austria=אוסטריה|poland=פולין|hungary=הונגריה|romania=רומניה|bulgaria=בולגריה|portugal=פורטוגל|ukraine=אוקראינה|cyprus=קפריסין|czech republic=צ'כיה
jordan=ירדן|lebanon=לבנון|syria=סוריה|iraq=עיראק|iran=איראן|saudi arabia=ערב הסעודית|morocco=מרוקו|tunisia=תוניסיה|algeria=אלג'יריה|yemen=תימן
kenya=קניה|nigeria=ניגריה|south africa=דרום אפריקה|ghana=גאנה|tanzania=טנזניה|thailand=תאילנד|vietnam=וייטנאם|philippines=הפיליפינים|indonesia=אינדונזיה|singapore=סינגפור
south korea=קוריאה הדרומית|nepal=נפאל|pakistan=פקיסטן|mongolia=מונגוליה|new zealand=ניו זילנד|mexico=מקסיקו|argentina=ארגנטינה|chile=צ'ילה|peru=פרו|colombia=קולומביה
cuba=קובה|costa rica=קוסטה ריקה|antarctica=אנטארקטיקה|south america=דרום אמריקה|north america=צפון אמריקה|middle east=המזרח התיכון|far east=המזרח הרחוק|north pole=הקוטב הצפוני|south pole=הקוטב הדרומי|equator=קו המשווה
dutch=הולנדי|swedish=שוודי|hungarian=הונגרי|turkish=טורקי|greek=יווני|portuguese=פורטוגזי|korean=קוריאני|thai=תאילנדי|indian=הודי|mexican=מקסיקני
british=בריטי|american=אמריקאי|australian=אוסטרלי|canadian=קנדי|egyptian=מצרי|israeli=ישראלי|european=אירופי|african=אפריקאי|asian=אסייתי|scandinavian=סקנדינבי
mediterranean sea=הים התיכון|dead sea=ים המלח|red sea=ים סוף|sea of galilee=הכנרת|atlantic ocean=האוקיינוס האטלנטי|pacific ocean=האוקיינוס השקט|jerusalem=ירושלים|galilee=הגליל|golan heights=רמת הגולן|negev desert=מדבר הנגב
north=צפון|south=דרום|east=מזרח|west=מערב|northern=צפוני|southern=דרומי|eastern=מזרחי|western=מערבי|hemisphere=חצי כדור|capital city=עיר בירה`),
  theme('t-sports', 'Sports & Exercise', 'ספורט וכושר', '🏅', 7, `
goalkeeper=שוער|defender=מגן בכדורגל|striker=חלוץ|midfielder=קשר בכדורגל|captain=קפטן|substitute player=שחקן מחליף|linesman=קוון|penalty kick=בעיטת עונשין|corner kick=בעיטת קרן|free kick=בעיטה חופשית
offside=נבדל|red card=כרטיס אדום|yellow card=כרטיס צהוב|halftime=מחצית|extra time=הארכה|final whistle=שריקת סיום|final score=תוצאה סופית|tie game=משחק תיקו|hat trick=שלושער|own goal=שער עצמי
slam dunk=הטבעה|free throw=זריקת עונשין|three-pointer=שלשה בכדורסל|rebound=כדור חוזר|dribble=לכדרר|backhand=בק-הנד|racket=מחבט טניס|tennis court=מגרש טניס|baseball bat=אלת בייסבול|home run=הום-ראן
hockey stick=מקל הוקי|puck=דיסקית הוקי|golf course=מגרש גולף|golf club=מקל גולף|badminton=בדמינטון|rugby=רוגבי|baseball=בייסבול|american football=פוטבול|water polo=כדור מים|table tennis=טניס שולחן
fencing=סיף|boxing=אגרוף, ספורט|wrestling=היאבקות|taekwondo=טאקוונדו|archery=קשתות|bow and arrow=חץ וקשת|weightlifting=הרמת משקולות|dumbbell=משקולת יד|push-up=שכיבת סמיכה|sit-up=כפיפת בטן
pull-up=מתח, תרגיל|squat=סקוואט|treadmill=הליכון|exercise bike=אופני כושר|skipping rope=חבל קפיצה|trampoline=טרמפולינה|balance beam=קורת שיווי משקל|cartwheel=גלגלון|somersault=סלטה|handstand=עמידת ידיים
long jump=קפיצה לרוחק|high jump=קפיצה לגובה|pole vault=קפיצה במוט|relay race=מרוץ שליחים|hurdles=מרוץ משוכות|marathon=מרתון|finish line=קו הסיום|starting line=קו הזינוק|lap=הקפה|track and field=אתלטיקה קלה
backstroke=שחיית גב|breaststroke=שחיית חזה|diving board=מקפצה|scuba diving=צלילה|snorkeling=שנורקלינג|rock climbing=טיפוס צוקים|horse race=מרוץ סוסים|ice skating=החלקה על הקרח|snowboarding=סנובורד|sledding=החלקה במזחלת
gold medal=מדליית זהב|silver medal=מדליית כסף|bronze medal=מדליית ארד|podium=פודיום|scoreboard=לוח תוצאות|championship=אליפות|semifinal=חצי גמר|quarterfinal=רבע גמר|world cup=גביע העולם|world record=שיא עולמי
break a record=לשבור שיא|score a goal=להבקיע שער|win by a mile=לנצח בגדול|lose a match=להפסיד במשחק|warm-up=חימום|cool down=להתקרר, לסיים אימון|stay in shape=לשמור על כושר|pull a muscle=למתוח שריר|fair play=משחק הוגן|good sport=מפסיד בכבוד`),
  theme('t-hobbies', 'Art, Crafts & Free Time', 'אמנות, יצירה ופנאי', '🎨', 7, `
sketch=רישום|sketchbook=פנקס ציור|watercolors=צבעי מים|oil paint=צבעי שמן|canvas=בד ציור|easel=כן ציור|palette=פלטת צבעים|portrait=דיוקן|self-portrait=דיוקן עצמי|landscape painting=ציור נוף
sculpture=פסל|sculptor=פסל, אמן|pottery=קדרות|mosaic=פסיפס|collage=קולאז'|graffiti=גרפיטי|mural=ציור קיר|masterpiece=יצירת מופת|exhibition hall=אולם תצוגה|artwork=יצירת אמנות
embroidery=רקמה|crochet=סריגה במסרגה אחת|knit a scarf=לסרוג צעיף|yarn=חוט צמר|thread=חוט תפירה|pincushion=כרית סיכות|sewing machine=מכונת תפירה|beads=חרוזים|glitter=נצנצים|stickers=מדבקות
scrapbook=אלבום גזרים|coloring book=חוברת צביעה|construction paper=בריסטול צבעוני|cardboard=קרטון|glue stick=דבק סטיק|tape=נייר דבק|stencil=שבלונה|rubber stamp=חותמת|stamp collection=אוסף בולים|coin collection=אוסף מטבעות
jigsaw puzzle=פאזל|crossword puzzle=תשבץ|word search=תפזורת|board game night=ערב משחקי קופסה|deck of cards=חפיסת קלפים|checkers=דמקה|backgammon=שש-בש|dominoes=דומינו|chessboard=לוח שחמט|checkmate=שחמט, סוף המשחק
playing piece=כלי משחק|roll the dice=להטיל קובייה|hopscotch=קלאס|tag game=תופסת|tug of war=משיכת חבל|treasure hunt=חפש את המטמון|hide-and-seek=משחק מחבואים|seesaw=נדנדת עלה ורד|swings=נדנדות|monkey bars=סולם ידיים
sandbox=ארגז חול|merry-go-round=קרוסלה|roller coaster=רכבת הרים|ferris wheel=גלגל ענק|bumper cars=מכוניות מתנגשות|haunted house=בית רדוף רוחות|yo-yo=יו-יו|teddy bear=דובי|stuffed animal=בובת פרווה|puppet=בובת תיאטרון
puppet show=הצגת בובות|marionette=מריונטה|toy car=מכונית צעצוע|model airplane=דגם מטוס|building bricks=קוביות בנייה|water gun=אקדח מים|bubble wrap=ניילון בועות|soap bubbles=בועות סבון|balloon animal=חיה מבלון|face painting=ציורי פנים`),
  theme('t-music-stage', 'Music, Stage & Screen', 'מוזיקה, במה ומסך', '🎭', 8, `
cello=צ'לו|double bass=קונטרבס|harp=נבל|saxophone=סקסופון|clarinet=קלרינט|trombone=טרומבון|tambourine=תוף מרים|cymbals=מצלתיים|xylophone=קסילופון|harmonica=מפוחית
accordion=אקורדיון|bagpipes=חמת חלילים|electric guitar=גיטרה חשמלית|bass guitar=גיטרה בס|drumsticks=מקלות תיפוף|piano keys=קלידי פסנתר|sheet music=תווים|musical note=תו מוזיקלי|chord=אקורד|tune=מנגינה
in tune=מכוון, לא מזייף|out of tune=מזייף|sing along=לשיר יחד|choir=מקהלה|orchestra=תזמורת|composer=מלחין|songwriter=כותב שירים|lead singer=סולן|backup singer=זמר ליווי|solo=סולו
duet=דואט|chorus=פזמון|verse=בית בשיר|lullaby=שיר ערש|folk song=שיר עם|classical music=מוזיקה קלאסית|jazz=ג'ז|rap=ראפ|heavy metal=הבי מטאל|top ten=עשרת הגדולים
ballet=בלט|tap dance=ריקוד סטפס|folk dance=ריקוד עם|choreographer=כוריאוגרף|rehearsal=חזרה להצגה|dress rehearsal=חזרה גנרלית|opening night=ערב בכורה|premiere=הקרנת בכורה|curtain call=קידת סיום|standing ovation=תשואות בעמידה
stage fright=פחד קהל|backstage=מאחורי הקלעים|spotlight=זרקור|props=אביזרי במה|script=תסריט|leading role=תפקיד ראשי|movie extra=ניצב בסרט|lines to learn=שורות ללמוד בעל פה|improvise=לאלתר|audition=אודישן
animated film=סרט מצויר|science fiction=מדע בדיוני|thriller=מותחן|romantic comedy=קומדיה רומנטית|western film=מערבון|silent film=סרט אילם|sequel=סרט המשך|prequel=סרט שקודם לסיפור|plot twist=תפנית בעלילה|spoiler=ספוילר
film director=במאי קולנוע|screenwriter=תסריטאי|stunt=פעלול|close-up=תקריב|slow motion=הילוך איטי|voice-over=קריינות|dubbing=דיבוב|film crew=צוות צילום|movie theater=בית קולנוע|box office=קופת קולנוע
binge-watch=לצפות ברצף|tv guide=לוח שידורים|commercial break=הפסקת פרסומות|season finale=פרק סיום העונה|rerun=שידור חוזר|live broadcast=שידור חי|talk show=תוכנית אירוח|cooking show=תוכנית בישול|game show host=מנחה שעשועון|channel surfing=זפזופ`),
  theme('t-celebrate', 'Holidays & Traditions', 'חגים ומסורת', '🎉', 7, `
birthday cake=עוגת יום הולדת|blow out candles=לכבות נרות|make a wish=להביע משאלה|gift wrap=נייר עטיפה|ribbon=סרט למתנה|party hat=כובע מסיבה|confetti=קונפטי|birthday card=כרטיס ברכה ליום הולדת|goody bag=שקית הפתעות|piñata=פיניאטה
invite guests=להזמין אורחים|throw a party=לעשות מסיבה|costume party=מסיבת תחפושות|farewell party=מסיבת פרידה|pajama party=מסיבת פיג'מות|family reunion=איחוד משפחתי|festive=חגיגי|greeting card=כרטיס ברכה|best wishes=מיטב האיחולים|cheers=לחיים
candle lighting=הדלקת נרות|shabbat dinner=ארוחת שישי|havdalah=הבדלה|menorah=חנוכייה|dreidel=סביבון חנוכה|jelly doughnut=סופגנייה|potato pancake=לביבה|passover seder=ליל הסדר|haggadah=הגדה|four questions=ארבע הקושיות
hidden matzah=אפיקומן|noisemaker=רעשן|mishloach manot=משלוח מנות|hamantaschen=אוזני המן|sukkah=סוכה|palm branch=לולב|etrog=אתרוג|shofar=שופר|apple and honey=תפוח בדבש|fasting=צום
prayer book=סידור|prayer shawl=טלית|skullcap=כיפה|torah scroll=ספר תורה|kosher=כשר|mezuzah=מזוזה|holocaust remembrance day=יום השואה|moment of silence=דקת דומייה|torch lighting=הדלקת משואות|barbecue=על האש
arbor day=ט"ו בשבט|plant a tree=לנטוע עץ|simchat torah=שמחת תורה|lag baomer=ל"ג בעומר|valentine's day=יום האהבה|mother's day=יום האם|halloween=ליל כל הקדושים|jack-o'-lantern=דלעת מוארת|trick or treat=ממתק או תעלול|thanksgiving=חג ההודיה
christmas tree=עץ אשוח|santa claus=סנטה קלאוס|christmas carol=שיר חג מולד|easter egg=ביצת פסחא|easter bunny=ארנב הפסחא|new year's eve=ערב ראש השנה האזרחית|new year's resolution=החלטה לשנה החדשה|countdown=ספירה לאחור|eid al-fitr=עיד אל-פיטר|chinese new year=ראש השנה הסיני
parade float=רכב תצוגה|marching band=תזמורת צועדת|torch=לפיד|folk festival=פסטיבל עממי|national holiday=חג לאומי|long weekend=סוף שבוע ארוך|bank holiday=יום שבתון|ancestral=של אבות אבותינו|passed down=עבר מדור לדור|family recipe=מתכון משפחתי`),
]
