import { theme } from './theme'

/** Everyday topics, for building word lists. */
export const topicsA = [
  theme('t-numbers', 'Numbers & Order', 'מספרים וסדר', '🔢', 6, `
zero=אפס|one=אחת|two=שתיים|three=שלוש|four=ארבע|five=חמש|six=שש|seven=שבע|eight=שמונה|nine=תשע
ten=עשר|eleven=אחת עשרה|twelve=שתים עשרה|thirteen=שלוש עשרה|fourteen=ארבע עשרה|fifteen=חמש עשרה|sixteen=שש עשרה|seventeen=שבע עשרה|eighteen=שמונה עשרה|nineteen=תשע עשרה
twenty=עשרים|thirty=שלושים|forty=ארבעים|fifty=חמישים|sixty=שישים|seventy=שבעים|eighty=שמונים|ninety=תשעים|hundred=מאה|thousand=אלף
million=מיליון|billion=מיליארד|third=שלישי|fourth=רביעי|fifth=חמישי|sixth=שישי|seventh=שביעי|eighth=שמיני|ninth=תשיעי|tenth=עשירי
dozen=תריסר|couple=זוג, כמה|single=יחיד|double=כפול|triple=פי שלושה|number=מספר|amount=כמות כוללת|total=סך הכול|plus=ועוד|minus=פחות
sum=סכום|multiply=להכפיל|divide=לחלק|subtract=לחסר|add=להוסיף|even number=מספר זוגי|odd number=מספר אי-זוגי|digit=ספרה|centimeter=סנטימטר|meter=מטר
kilometer=קילומטר|gram=גרם|kilogram=קילוגרם|liter=ליטר|inch=אינץ'|mile=מייל|pound=ליש"ט|dollar=דולר|shekel=שקל|cent=סנט`),
  theme('t-kitchen', 'Cooking & Baking', 'מבשלים ואופים', '👩‍🍳', 6, `
frying pan=מחבת טיגון|saucepan=סיר עם ידית|baking tray=תבנית אפייה|rolling pin=מערוך|whisk=מטרפה|ladle=מצקת|spatula=מרית|cutting board=קרש חיתוך|corkscrew=חולץ פקקים|colander=מסננת
grater=פומפייה|peeler=קולפן|oven mitt=כפפת תנור|lunch box=קופסת אוכל|thermos=תרמוס|teapot=קומקום תה|saucer=צלחת לספל|tablespoon=כף גדולה|pitcher=קנקן|ice cube=קוביית קרח
baking powder=אבקת אפייה|baking soda=סודה לשתייה|cocoa=קקאו|brown sugar=סוכר חום|powdered sugar=אבקת סוכר|cornflour=קורנפלור|bread crumbs=פירורי לחם|olive oil=שמן זית|sunflower seeds=גרעיני חמנייה|poppy seeds=פרג
frosting=ציפוי לעוגה|filling=מילוי|cupcake=קאפקייק|brownie=בראוניז|cheesecake=עוגת גבינה|tart=טארט|croissant=קרואסון|pastry=מאפה|burger bun=לחמניית המבורגר|pita bread=פיתה
challah=חלה|toast bread=לחם לקלייה|cornflakes=קורנפלקס|oatmeal=דייסת שיבולת שועל|granola=גרנולה|peanut butter=חמאת בוטנים|chocolate spread=ממרח שוקולד|date syrup=סילאן|maple syrup=סירופ מייפל|soup bowl=קערת מרק
boil water=להרתיח מים|knead=ללוש|melt butter=להמיס חמאה|sprinkle=לפזר מעל|drizzle oil=לזלף שמן|marinate=להשרות בתיבול|garnish=לקשט מנה|simmer=לבשל על אש קטנה|reheat=לחמם שוב|defrost=להפשיר
overcooked=מבושל מדי|undercooked=לא מבושל מספיק|crunchy=פריך|crispy=קריספי|creamy=קרמי|chewy=לעיס|juicy steak=סטייק עסיסי|savory=מלוח, לא מתוק|tasteless=חסר טעם|mouthwatering=מעורר תיאבון`),
  theme('t-food', 'Food Around the World', 'אוכל מכל העולם', '🍜', 7, `
sushi=סושי|ramen=ראמן|dumplings=כיסונים|spring roll=אגרול|stir-fry=מוקפץ|curry=קארי|taco=טאקו|burrito=בוריטו|lasagna=לזניה|spaghetti=ספגטי
risotto=ריזוטו|quiche=קיש|casserole=תבשיל בתנור|stew=נזיד|broth=ציר|gravy=רוטב בשר|mashed potatoes=פירה|baked potato=תפוח אדמה אפוי|onion rings=טבעות בצל|chicken wings=כנפי עוף
drumstick=שוק עוף|chicken breast=חזה עוף|ground beef=בשר טחון|meatloaf=קציץ בשר|hot dog=נקניקייה בלחמנייה|kebab=קבב|shawarma=שווארמה|shakshuka=שקשוקה|couscous=קוסקוס|bulgur=בורגול
tofu=טופו|quinoa=קינואה|seafood=פירות ים|shellfish=צדפות וסרטנים|cod=בקלה|herring=דג מלוח|sardines=סרדינים|lobster=לובסטר|fish and chips=דג וצ'יפס|smoked salmon=סלמון מעושן
scrambled eggs=ביצה מקושקשת|fried egg=ביצת עין|hard-boiled egg=ביצה קשה|egg yolk=חלמון|egg white=חלבון ביצה|cheddar=צ'דר|parmesan=פרמזן|feta cheese=גבינת פטה|cream cheese=גבינת שמנת|melted cheese=גבינה מותכת
side salad=סלט בצד|salad dressing=רוטב לסלט|hot sauce=רוטב חריף|tomato sauce=רוטב עגבניות|guacamole=גוואקמולי|pickles=חמוצים|soft drink=משקה קל|lemonade=לימונדה|iced tea=תה קר|milkshake=מילקשייק
smoothie=שייק פירות|hot chocolate=שוקו חם|sparkling water=מים מוגזים|tap water=מי ברז|energy bar=חטיף אנרגיה|cotton candy=שערות סבתא|lollipop=סוכרייה על מקל|chewing gum=מסטיק|marshmallow=מרשמלו|gummy bears=דובוני גומי`),
  theme('t-plants-food', 'More Fruit, Vegetables & Nuts', 'עוד פירות, ירקות ואגוזים', '🥝', 7, `
blackberry=פטל שחור|cranberry=חמוצית|cantaloupe=מלון כתום|nectarine=נקטרינה|pomelo=פומלה|guava=גויאבה|prickly pear=סברס|dragon fruit=פיטאיה|prune=שזיף מיובש|date palm=עץ תמר
clementine=קלמנטינה|lemon peel=קליפת לימון|kumquat=תפוז סיני|quince=חבוש|mulberry=תות עץ|loquat=שסק|brussels sprouts=כרוב ניצנים|kale=קייל|beetroot=סלק אדום|turnip=לפת
kohlrabi=קולורבי|fennel=שומר|okra=במיה|green beans=שעועית ירוקה|kidney beans=שעועית אדומה|soybeans=פולי סויה|split peas=אפונה יבשה|scallion=בצל ירוק|shallot=בצל שאלוט|chili pepper=פלפל חריף
cherry tomato=עגבניית שרי|baby carrots=גזר גמדי|bean sprouts=נבטים|arugula=רוקט|romaine lettuce=חסה ערבית|cilantro=כוסברה|dill=שמיר|oregano=אורגנו|thyme=טימין|rosemary=רוזמרין
sage=מרווה|bay leaf=עלה דפנה|turmeric=כורכום|nutmeg=אגוז מוסקט|cloves=ציפורן, תבלין|cardamom=הל|saffron=זעפרן|sumac=סומק|cashew=קשיו|pistachio=פיסטוק חלבי
hazelnut=אגוז לוז|pecan=אגוז פקאן|chestnut=ערמון|pine nuts=צנוברים|flaxseed=זרעי פשתן|chia seeds=זרעי צ'יה|seedless=ללא חרצנים|overripe=בשל מדי|unripe=לא בשל|rotten=רקוב
pit=גלעין|pulp=ציפת הפרי|bunch of grapes=אשכול ענבים|slice of melon=פלח מלון|clove of garlic=שן שום|head of lettuce=ראש חסה|citrus fruit=פרי הדר|dried fruit=פירות יבשים|fruit salad=סלט פירות|freshly squeezed=סחוט טרי`),
  theme('t-home', 'Rooms, Furniture & Repairs', 'חדרים, רהיטים ותיקונים', '🛋️', 7, `
couch=ספה נוחה|coffee table=שולחן סלון|bedside table=שידה ליד המיטה|dresser=שידת מגירות|wardrobe=ארון בגדים|bookshelf=מדף ספרים|rocking chair=כיסא נדנדה|footstool=הדום|crib=מיטת תינוק|high chair=כיסא תינוק
cabinet=ארונית|countertop=משטח עבודה במטבח|faucet=ברז|showerhead=ראש מקלחת|shower curtain=וילון אמבטיה|bath mat=שטיח אמבטיה|towel rack=מתלה מגבות|toilet paper=נייר טואלט|plunger=פומפה|drainpipe=מרזב
light switch=מתג אור|power outlet=שקע חשמל|extension cord=כבל מאריך|fuse=נתיך|smoke detector=גלאי עשן|doorknob=ידית עגולה|keyhole=חור מנעול|hinge=ציר דלת|threshold=סף, מפתן|windowsill=אדן חלון
shutters=תריסים|blinds=תריס ונציאני|skylight=חלון בתקרה|fireplace=אח|staircase=חדר מדרגות|banister=מעקה מדרגות|closet door=דלת הארון|pantry=מזווה|laundry room=חדר כביסה|guest room=חדר אורחים
playroom=חדר משחקים|porch=מרפסת כניסה|patio=חצר מרוצפת|driveway=שביל לרכב|backyard=חצר אחורית|shed=מחסן בחצר|hose=צינור השקיה|lawnmower=מכסחת דשא|rake=מגרפה|shovel=את חפירה
wheelbarrow=מריצה|flowerpot=עציץ|watering can=משפך|ladder rung=שלב בסולם|toolbox=ארגז כלים|screwdriver=מברג|screw=בורג|wrench=מפתח ברגים|pliers=פלייר|saw=מסור
drill=מקדחה|measuring tape=סרט מדידה|sandpaper=נייר זכוכית|paintbrush=מכחול|bucket of paint=דלי צבע|wallpaper=טפט|tile=אריח|brick=לבנה|cement=מלט|plank=קורת עץ
detergent=אבקת כביסה|fabric softener=מרכך כביסה|bleach=אקונומיקה|dishcloth=מטלית כלים|dustpan=יעה|feather duster=מברשת נוצות|laundry basket=סל כביסה|clothesline=חבל כביסה|clothespin=אטב כביסה|ironing board=קרש גיהוץ`),
  theme('t-clothes', 'Clothes, Shoes & Style', 'בגדים, נעליים וסגנון', '👗', 7, `
blouse=חולצת נשים|tank top=גופייה|turtleneck=גולף|vest=וסט|cardigan=קרדיגן|sweatshirt=סווטשירט|sweatpants=מכנסי טרנינג|leggings=טייץ|tights=גרביונים|overalls=אוברול
suit jacket=ז'קט של חליפה|tuxedo=טוקסידו|bow tie=עניבת פרפר|evening gown=שמלת ערב|bathrobe=חלוק רחצה|nightgown=כותונת לילה|underwear=תחתונים|undershirt=גופיית בד|raincoat hood=ברדס למעיל גשם|windbreaker=מעיל רוח
winter coat=מעיל חורף|earmuffs=מחממי אוזניים|mittens=כפפות בלי אצבעות|beanie=כובע גרב|baseball cap=כובע מצחייה|sun hat=כובע שמש|headband=קשת לשיער|hair tie=גומייה לשיער|hairpin=סיכת ראש|bracelet=צמיד
anklet=צמיד לרגל|pendant=תליון|brooch=סיכת נוי|wedding ring=טבעת נישואין|wristwatch=שעון יד|handbag=תיק יד|purse=ארנק נשים|fanny pack=פאוץ'|suspenders=כתפיות|buckle=אבזם
shoelace=שרוך|high heels=נעלי עקב|flip-flops=כפכפי אצבע|hiking boots=נעלי הליכה|rain boots=מגפי גומי|ballet shoes=נעלי בלט|insole=מדרס|collar=צווארון|cuff=חפת|hem=מכפלת
seam=תפר|zip up=לרכוס רוכסן|unbutton=לפתוח כפתורים|lining=בטנה|silk=משי|wool=צמר|denim=ג'ינס, בד|velvet=קטיפה|lace=תחרה|linen=פשתן
polyester=פוליאסטר|striped=מפוספס|checkered=משובץ|polka dot=מנוקד|floral=פרחוני|plain shirt=חולצה חלקה|sleeveless=ללא שרוולים|long-sleeved=עם שרוולים ארוכים|waterproof=עמיד במים|baggy=רחב ורפוי
tight-fitting=צמוד לגוף|stylish=מסוגנן|trendy=טרנדי|outfit=תלבושת|dress code=קוד לבוש|secondhand=יד שנייה|worn-out=בלוי|fitting room=תא מדידה|shoe size=מידת נעליים|sew a button=לתפור כפתור`),
  theme('t-body', 'Parts of the Body', 'איברי הגוף', '🦴', 7, `
scalp=קרקפת|earwax=שעוות אוזניים|jawbone=עצם הלסת|nostrils=נחיריים|gums=חניכיים|molar=שן טוחנת|wisdom tooth=שן בינה|baby tooth=שן חלב|tonsils=שקדים|vocal cords=מיתרי הקול
windpipe=קנה הנשימה|esophagus=ושט|eardrum=עור התוף|pupil=אישון|iris=קשתית|retina=רשתית|eye socket=ארובת העין|cheekbone=עצם הלחי|double chin=סנטר כפול|nape=עורף
collarbone=עצם הבריח|shoulder blade=שכמה|armpit=בית השחי|forearm=אמה|fist=אגרוף|index finger=אצבע מורה|middle finger=האצבע האמצעית|ring finger=קמיצה|little finger=זרת|fingertip=קצה האצבע
fingernail=ציפורן היד|toenail=ציפורן הרגל|fingerprint=טביעת אצבע|belly=בטן|belly button=טבור|waistline=קו המותניים|lower back=גב תחתון|ribcage=בית החזה|backbone=שדרה|tailbone=עצם הזנב
pelvis=אגן|thighbone=עצם הירך|kneecap=פיקת הברך|shin=שוקה|sole of the foot=כף הרגל התחתונה|big toe=בוהן|arch of the foot=קשת כף הרגל|ligament=רצועה בגוף|tendon=גיד|cartilage=סחוס
bone marrow=מח עצם|bloodstream=זרם הדם|artery=עורק|spleen=טחול|pancreas=לבלב|bladder=שלפוחית השתן|gallbladder=כיס המרה|intestines=מעיים|large intestine=המעי הגס|diaphragm=סרעפת
twitch=עווית קלה|reflex=רפלקס|goosebumps=צמרמורת בעור|birthmark=כתם לידה|callus=יבלת עבה|dandruff=קשקשים|complexion=גוון עור|eyesight=ראייה|sense of smell=חוש ריח|sense of touch=חוש מישוש
taste buds=פקעיות טעם|heartbeat=פעימת לב|saliva=רוק|bloodshot=אדום מדם, עיניים|limb=גפה|flesh=בשר הגוף|bony=גרמי|flexed=מכופף|hearing=שמיעה|breathing=נשימה`),
  theme('t-health', 'At the Doctor', 'אצל הרופא', '🩺', 8, `
pediatrician=רופא ילדים|dermatologist=רופא עור|cardiologist=רופא לב|eye doctor=רופא עיניים|orthodontist=אורתודונט|paramedic=פרמדיק|midwife=מיילדת|veterinarian=וטרינר|general practitioner=רופא משפחה|specialist=רופא מומחה
stethoscope=סטטוסקופ|syringe=מזרק|needle=מחט|tweezers=פינצטה|plaster cast=גבס|sling=מתלה ליד שבורה|stitches=תפרים|ointment=משחה|eye drops=טיפות עיניים|cough syrup=סירופ לשיעול
painkiller=משכך כאבים|sleeping pill=כדור שינה|anesthetic=חומר הרדמה|disinfectant=חומר חיטוי|cotton swab=מטוש|surgical mask=מסכה רפואית|hospital bed=מיטת בית חולים|operating room=חדר ניתוח|intensive care=טיפול נמרץ|maternity ward=מחלקת יולדות
runny nose=נזלת|stuffy nose=אף סתום|chickenpox=אבעבועות רוח|measles=חצבת|pneumonia=דלקת ריאות|bronchitis=ברונכיטיס|migraine=מיגרנה|food poisoning=הרעלת קיבה|ear infection=דלקת אוזניים|heatstroke=מכת חום
frostbite=כוויית קור|concussion=זעזוע מוח|broken bone=עצם שבורה|black eye=פנס בעין|nosebleed=דימום מהאף|bump on the head=בליטה בראש|splinter=קוץ בעור|insect bite=עקיצת חרק|allergic reaction=תגובה אלרגית|side stitch=דקירה בצד
diabetes=סוכרת|epilepsy=אפילפסיה|anemia=אנמיה|cancer=סרטן, מחלה|tumor=גידול|stroke=שבץ מוחי|heart attack=התקף לב|high cholesterol=כולסטרול גבוה|contagion=הידבקות|quarantine=בידוד
faint feeling=תחושת עילפון|vomit=להקיא|constipation=עצירות|diarrhea=שלשול|indigestion=קלקול קיבה|hoarse=צרוד|numb=חסר תחושה|swollen=נפוח|sore=כואב|itchy=מגרד
feverish=קודח|pregnant=בהיריון|give birth=ללדת|get well soon=תרגיש טוב|catch a cold=להצטנן|feel dizzy=להרגיש סחרחורת|break a leg=לשבור רגל|take medicine=לקחת תרופה|recover from=להחלים מ|under the weather=לא מרגיש טוב
health insurance=ביטוח בריאות|medical record=תיק רפואי|sick leave=חופשת מחלה|donate an organ=לתרום איבר|hearing aid=מכשיר שמיעה|contact lenses=עדשות מגע|braces=גשר לשיניים|dentures=שיניים תותבות|filling at the dentist=סתימה בשן|walking stick=מקל הליכה`),
  theme('t-animals', 'Wild Animals', 'חיות בר', '🦏', 7, `
wild boar=חזיר בר|wolf cub=גור זאבים|jackal=תן|hyena=צבוע|badger=גירית|otter=לוטרה|beaver=בונה|raccoon=דביבון|skunk=בואש|porcupine=דורבן
bat cave=מערת עטלפים|chipmunk=סנאי מפוספס|chameleon=זיקית|gecko=שממית|iguana=איגואנה|tortoise=צב יבשה|sea turtle=צב ים|alligator=אליגטור|python=פיתון|cobra=קוברה
viper=צפע|toad=קרפדה|tadpole=ראשן|salamander=סלמנדרה|newt=טריטון|walrus=סוס ים ארקטי|sea lion=אריה ים|seahorse=סוסון ים|stingray=טריגון|swordfish=דג חרב
hammerhead shark=כריש פטיש|killer whale=לווייתן קטלן|squid=דיונון|oyster=צדפה|clam=צדפה גדולה|sea urchin=קיפוד ים|coral=אלמוג|plankton=פלנקטון|polar bear=דוב קוטב|grizzly bear=דוב גריזלי
reindeer=אייל הצפון|moose=אייל קורא|antelope=אנטילופה|gazelle=צבי|ibex=יעל|buffalo=באפלו|bison=ביזון|llama=למה|alpaca=אלפקה|panther=פנתר
jaguar=יגואר|lynx=חתול בר|cougar=פומה|cub=גור חיות טרף|foal=סייח|colt=סייח זכר|mare=סוסה|stallion=סוס זכר בוגר|pony=פוני|mule=פרד
chimpanzee=שימפנזה|orangutan=אורנגאוטן|baboon=בבון|sloth=עצלן|armadillo=ארמדיל|anteater=דוב נמלים|platypus=ברווזן|wombat=וומבט|kangaroo pouch=כיס של קנגורו|tasmanian devil=שד טסמני
predatory=טורף|nocturnal=פעיל בלילה|cold-blooded=בעל דם קר|warm-blooded=בעל דם חם|camouflage=הסוואה|hoof=פרסה|antlers=קרני אייל|tusk=חט|fang=ניב ארסי|whiskers=שפם של חתול
mane=רעמה|fin=סנפיר|gills=זימים|scales=קשקשי דג|venom=ארס|burrow=מחילה|den=מאורה|pack of wolves=להקת זאבים|school of fish=להקת דגים|herd of cows=עדר פרות`),
  theme('t-birds-bugs', 'Birds & Bugs', 'ציפורים וחרקים', '🐦', 7, `
sparrow=דרור|barn swallow=סנונית|robin=אדום החזה|crow=עורב|raven=עורב שחור|magpie=עקעק|nightingale=זמיר|hummingbird=יונק דבש|hoopoe=דוכיפת|kingfisher=שלדג
stork=חסידה|crane=עגור|heron=אנפה|pelican=שקנאי|hawk=נץ|falcon=בז|vulture=נשר|barn owl=תנשמת|parakeet=תוכון|canary=קנרית
cockatoo=קקדו|dove=יונה לבנה|quail=שליו|partridge=חוגלה|pheasant=פסיון|duckling=ברווזון|gosling=אווזון|cygnet=ברבורון|hatch=לבקוע מהביצה|feathered=מנוצה
birdhouse=תיבת קינון|birdcage=כלוב ציפורים|flock of birds=להקת ציפורים|wingspan=מוטת כנפיים|perch=לעמוד על ענף|chirp=לצייץ|tweet=ציוץ|bumblebee=דבורת בומבוס|wasp=צרעה|hornet=צרעה גדולה
moth=עש|firefly=גחלילית|flea=פרעוש|tick=קרצייה|louse=כינה|termite=טרמיט|cockroach=מקק|housefly=זבוב הבית|gnat=יבחוש|cricket=צרצר
praying mantis=גמל שלמה|centipede=נדל|millipede=מרבה רגליים|earthworm=תולעת אדמה|slug=חשופית|leech=עלוקה|tarantula=טרנטולה|black widow=אלמנה שחורה|spiderweb=קורי עכביש|cocoon=גולם
larva=זחל|beehive=כוורת|honeycomb=חלת דבש|anthill=קן נמלים|swarm of bees=נחיל דבורים|sting=לעקוץ|buzz=לזמזם|antenna=מחוש|insect repellent=דוחה חרקים|pest=מזיק`),
  theme('t-nature', 'Landscapes & Plants', 'נוף וצמחים', '🌄', 7, `
hilltop=ראש גבעה|mountain range=רכס הרים|peak=פסגה|ridge=רכס|foothills=מרגלות ההר|plain=מישור|meadow=אחו|prairie=ערבה|savanna=סוואנה|tundra=טונדרה
oasis=נווה מדבר|sand dune=דיונת חול|wadi=ואדי|gorge=נקיק|ravine=ערוץ עמוק|crater=מכתש|cliff edge=קצה המצוק|boulder=סלע גדול|gravel=חצץ|clay=חימר
mud=בוץ|marsh=אדמת ביצה|lagoon=לגונה|creek=פלג|riverbank=גדת נהר|riverbed=ערוץ הנהר|delta=דלתא|estuary=שפך נהר|rapids=אשדות|whirlpool=מערבולת
strait=מצר ים|waterway=נתיב מים|peninsula=חצי אי|cape=כף, לשון יבשה|archipelago=ארכיפלג|reef=שונית|seashore=שפת הים|seabed=קרקעית הים|high tide=גאות|low tide=שפל
tree trunk=גזע עץ|treetop=צמרת|twig=זרד|tree bark=קליפת עץ|stump=גדם|sapling=שתיל עץ|seedling=נבט|sprout=לנבוט|bud=ניצן|blossom=פריחה
bloom=לפרוח|pollen=אבקת פרחים|nectar=צוף|thorn=קוץ|ivy=קיסוס|moss=טחב|fern=שרך|weed=עשב שוטה|shrub=שיח|bamboo=במבוק
cedar=ארז|cypress=ברוש|eucalyptus=אקליפטוס|maple=אדר|willow=ערבה בוכייה|birch=ליבנה|fir=אשוח|carob=חרוב|olive grove=כרם זיתים|vineyard=כרם
lily=שושן|orchid=סחלב|poppy=פרג, פרח|anemone=כלנית|cyclamen=רקפת|daffodil=נרקיס|lavender=לבנדר|jasmine=יסמין|dandelion=סביון|violet=סיגלית
bouquet=זר פרחים|wreath=זר עגול|evergreen=ירוק-עד|deciduous=נשיר|leafy=מלא עלים|wilted=נבול|lush=שופע ירק|barren land=אדמה צחיחה|wilderness=טבע פראי|countryside=אזור כפרי`),
  theme('t-weather', 'Weather & Disasters', 'מזג אוויר ואסונות טבע', '⛈️', 7, `
sunshine=אור שמש|sunbeam=קרן שמש|clear skies=שמיים בהירים|overcast=מעונן לגמרי|partly cloudy=מעונן חלקית|raindrop=טיפת גשם|rainfall=כמות גשם|downpour=מבול|shower of rain=ממטר|sleet=גשם מעורב בשלג
snowflake=פתית שלג|snowman=איש שלג|snowball=כדור שלג|snowstorm=סופת שלג|black ice=קרח שקוף|frosty=קפוא מכפור|chilly=קריר|freezing cold=קור מקפיא|boiling hot=חום לוהט|humidity=לחות
dew=טל|mist=ערפל קל|foggy=ערפילי|haze=אובך|dust storm=סופת אבק|sandstorm=סופת חול|gust=משב רוח|breezy=עם רוח נעימה|calm sea=ים רגוע|rough sea=ים סוער
thunderstorm=סופת רעמים|lightning bolt=מכת ברק|hailstone=כדור ברד|typhoon=טייפון|cyclone=ציקלון|tsunami=צונאמי|tidal wave=גל ענק|mudslide=מפולת בוץ|forest fire=שריפת יער|volcanic eruption=התפרצות הר געש
flash flood=שיטפון פתאומי|dry season=עונה יבשה|rainy season=עונת הגשמים|monsoon=מונסון|temperature drop=ירידת טמפרטורה|below zero=מתחת לאפס|weather forecast=תחזית מזג אוויר|weather balloon=בלון מטאורולוגי|barometer=ברומטר|wind speed=מהירות רוח
heavy rain=גשם חזק|light rain=גשם קל|pour with rain=לרדת גשם שוטף|clear up=להתבהר|soaking wet=רטוב עד העצם|blow away=להתעופף ברוח|melting snow=שלג נמס|shady=מוצל|scorching=יוקד|mild winter=חורף מתון`),
  theme('t-school', 'School Life', 'חיי בית הספר', '🏫', 6, `
schoolbag=ילקוט|homeroom teacher=מחנכת|headmaster=מנהל בית ספר|substitute teacher=מורה מחליפה|janitor=אב בית|school nurse=אחות בית הספר|classroom rules=כללי הכיתה|bulletin board=לוח מודעות|whiteboard=לוח מחיק|blackboard=לוח גיר
chalk=גיר|marker=טוש|highlighter=מרקר זוהר|crayon=צבע פנדה|colored pencils=עפרונות צבעוניים|paper clip=מהדק נייר|stapler=שדכן|staple=סיכת שדכן|hole punch=מחורר|binder=קלסר
sticky note=פתקית דביקה|correction fluid=טיפקס|drawing compass=מחוגה|protractor=מד זווית|calculator=מחשבון|globe=גלובוס|locker=תא אישי|cafeteria=קפיטריה|schoolyard=חצר בית הספר|assembly hall=אולם כינוסים
break time=הפסקה|first period=שעה ראשונה|double lesson=שיעור כפול|free period=שעה חופשית|pop quiz=בוחן פתע|spelling test=מבחן איות|extra credit=ניקוד בונוס|full marks=ציון מלא|pass a test=לעבור מבחן|fail a test=להיכשל במבחן
cheat sheet=שליף|answer key=דף תשובות|raise your hand=להרים יד|line up at the door=להסתדר בטור ליד הדלת|hand in=להגיש עבודה|hand out=לחלק דפים|look up a word=לחפש מילה במילון|underline=לסמן בקו|circle the answer=להקיף את התשובה|cross out=למחוק בקו
fill in the blank=להשלים את החסר|true or false=נכון או לא נכון|group work=עבודה בקבוצות|in pairs=בזוגות|class trip=טיול כיתתי|school bus=הסעה לבית הספר|school play=הצגה בבית הספר|graduation=סיום לימודים|kindergarten=גן ילדים|high school=תיכון
first grade=כיתה א|skip class=להבריז משיעור|be late=לאחר|absent=נעדר|present=נוכח|well prepared=מוכן היטב|teacher's pet=חביב המורה|bookworm=תולעת ספרים|study group=קבוצת לימוד|summer break=חופש גדול`),
  theme('t-time', 'Days, Months & Time', 'זמנים, ימים ושעות', '🕰️', 6, `
the day before yesterday=שלשום|the day after tomorrow=מחרתיים|last night=אמש|tonight=הלילה|this morning=הבוקר|next week=בשבוע הבא|last year=בשנה שעברה|next month=בחודש הבא|every day=בכל יום|every other day=כל יומיים
all day long=כל היום|half an hour=חצי שעה|quarter past=ורבע|quarter to=רבע ל|half past=וחצי|at noon=בצהריים|at midnight=בחצות|in the morning=בבוקר|in the evening=בערב|at night=בלילה
hourly=בכל שעה|daily=יומי|weekly=שבועי|monthly=חודשי|yearly=שנתי|weekday=יום חול|bedtime=שעת שינה|lunchtime=שעת צהריים|sundown=שקיעה, רדת היום|daybreak=שחר
stopwatch=שעון עצר|wall clock=שעון קיר|hourglass=שעון חול|sundial=שעון שמש|leap year=שנה מעוברת|fortnight=שבועיים|century-old=בן מאה שנה|springtime=תקופת האביב|summertime=זמן קיץ|wintertime=ימות החורף
moment=רגע|a while=זמן מה|a long time ago=לפני הרבה זמן|just now=ממש עכשיו|right away=מיד|any minute now=בכל רגע|sooner=מוקדם יותר|nowadays=בימינו|these days=בימים אלה|in the past=בעבר
in the future=בעתיד|at the moment=כרגע|at the same time=באותו הזמן|from time to time=מדי פעם|day by day=מיום ליום|all year round=כל השנה|on weekends=בסופי שבוע|twice a week=פעמיים בשבוע|once a month=פעם בחודש|run late=להתעכב
on schedule=לפי לוח הזמנים|ahead of time=לפני הזמן|spare time=זמן פנוי|time zone=אזור זמן|jet lag=יעפת|deadline day=יום ההגשה|eve=ערב חג|millennium=אלף שנים|bronze age=תקופת הברונזה|stone age=תקופת האבן`),
  theme('t-describe', 'Opposites & Descriptions', 'הפכים ותיאורים', '↔️', 6, `
enormous crowd=קהל עצום|wide open=פתוח לרווחה|closed=סגור|locked=נעול|unlocked=לא נעול|deep water=מים עמוקים|shallow end=צד רדוד|heavier=כבד יותר|lighter=קל יותר|tallest=הכי גבוה
shortest=הכי נמוך|biggest=הכי גדול|smallest=הכי קטן|best=הטוב ביותר|worst=הגרוע ביותר|better=טוב יותר|oldest=המבוגר ביותר|youngest=הצעיר ביותר|fastest=הכי מהיר|slowest=הכי איטי
easier=קל יותר לביצוע|harder=קשה יותר|closer=קרוב יותר|farther=רחוק יותר|left side=צד שמאל|right side=צד ימין|upper=עליון|lower=תחתון|inner=פנימי|outer=חיצוני
front door=דלת כניסה|back door=דלת אחורית|upside down=הפוך|inside out=הפוך, הפנים בחוץ|back to front=קדמה לאחור|broken in half=שבור לשניים|brand new=חדש לגמרי|used car=מכונית משומשת|spotless=נקי בלי רבב|filthy=מטונף
stained=מוכתם|greasy=שמנוני|dusty shelf=מדף מאובק|bumpy=מלא בליטות|rounded=מעוגל|pointy=מחודד|flat tire=תקר בגלגל|crooked=עקום|bent=כפוף|steady=יציב
wobbly=מתנדנד|transparent glass=זכוכית שקופה|see-through=שרואים דרכו|dim=עמום|pitch-black=חשוך לגמרי|bright red=אדום עז|light blue=תכלת|dark blue=כחול כהה|navy=כחול צי|golden=זהוב
silver-gray=אפור כסוף|cream-colored=בצבע שמנת|maroon=אדום כהה|peach-colored=אפרסקי|multicolored=רב-צבעי|colorless=חסר צבע|noiseless=ללא רעש|deafening=מחריש אוזניים|silent=דומם|lonely road=דרך שוממת
packed=עמוס מפה לפה|half-empty=חצי ריק|overflowing=עולה על גדותיו|one-sided=חד-צדדי|double-sided=דו-צדדי|handmade=עבודת יד|man-made=מעשה ידי אדם|homegrown=מגידול ביתי|one of a kind=יחיד במינו|out of place=לא במקום`),
]
