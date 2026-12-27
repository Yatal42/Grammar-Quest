import { passage } from './passage'

/** Short original texts, three for each grade, growing in length and difficulty. */
export const reading = [
  passage('read', 6, 'cat', 'The Cat at School', 'החתול בבית הספר', '🐈', `
Every morning, a small grey cat waits at the gate of our school. His name is Pepper. He doesn't live with a family. He lives in the school garden, under a big tree.
Pepper likes the children, but he doesn't like noise. When the bell rings, he runs back to the garden. At ten o'clock he comes out again, because that is when we eat our sandwiches.
Last week it rained a lot. Pepper was wet and cold. Mr. Cohen, our science teacher, made a little house for him from an old box. Now Pepper has a dry place to sleep.`, `
  Where does Pepper live?|In the school garden|In the classroom|With a family|In Mr. Cohen's house|כתוב: He lives in the school garden, under a big tree.
  Why does Pepper run away when the bell rings?|He doesn't like noise|He is hungry|He is afraid of the rain|He wants to sleep|כתוב שהוא לא אוהב רעש, והפעמון מרעיש.
  What happens at ten o'clock?|The children eat|The bell rings for the last time|Mr. Cohen goes home|It starts to rain|בעשר הילדים אוכלים את הכריכים שלהם.
  What did Mr. Cohen do?|He made a little house for the cat|He took the cat home to his family|He bought food for the cat|He closed the gate|כתוב: made a little house for him from an old box.`),
  passage('read', 6, 'birthday', "Noa's Birthday Plan", 'התוכנית של נועה ליום ההולדת', '🎂', `
Noa is going to be twelve on Friday. She doesn't want a big party this year. She wants to go to the beach with three friends.
They are going to take the bus at nine o'clock. Noa's mother is going to bring the food: pizza, watermelon and a chocolate cake. Her brother Dan can't come, because he has a football game.
There is one problem. Maya, Noa's best friend, can't swim. "Don't worry," Noa says. "We can build a sand castle together!" Maya is happy now.`, `
  What does Noa want to do on her birthday?|Go to the beach|Have a big party|Play football|Stay at home|כתוב: She wants to go to the beach with three friends.
  How are the friends going to get there?|By bus|By car|By train|On foot|כתוב: They are going to take the bus.
  Why can't Dan come?|He has a game|He is ill|He can't swim|He doesn't like cake|לדן יש משחק כדורגל.
  What is Maya's problem?|She can't swim|She doesn't eat pizza|She is late|She lost her bag|כתוב: Maya can't swim.`),
  passage('read', 6, 'bike', 'The Red Bike', 'האופניים האדומים', '🚲', `
Tom had an old red bike. It was his father's bike many years ago. The bike was slow, and one wheel was noisy. Tom's friends had new bikes, and sometimes they laughed at him.
One day the friends rode to the lake. On the way home, Ben's new bike stopped. The chain was broken. Ben was sad, because his house was far away.
Tom knew what to do. He always fixed his old bike, so he had tools in his bag. After ten minutes, Ben's bike was fine again. "Thank you!" Ben said. "Your bike is old, but you are the best rider here!"`, `
  Whose bike was the red bike in the past?|Tom's father's|Ben's|Tom's friend's|A teacher's|כתוב: It was his father's bike many years ago.
  What happened to Ben's bike?|The chain broke|Someone took it|It fell into the lake|The wheel was noisy|כתוב: The chain was broken.
  Why did Tom have tools?|He often fixed his bike|He found them at the lake|Ben gave them to him|He worked in a shop|תום תמיד תיקן את האופניים הישנים שלו.
  How did Ben feel at the end?|Thankful|Angry|Disappointed|Afraid|בן אמר Thank you ושיבח את תום.`),

  passage('read', 7, 'market', 'Saturday at the Market', 'שבת בשוק', '🍓', `
My grandmother sells jam at a small market near our village. Every summer I help her. We get up at five in the morning, because the best places go to the people who come first.
Grandma makes the jam herself. She uses fruit from her own garden: strawberries, figs and plums. She never tells anyone what is in her fig jam. "It's a secret," she says, and smiles.
Last Saturday, a man in a suit tasted the fig jam. He asked if he could sell it in his shops in the city. He wanted a thousand jars every month! I was very excited, but Grandma said no. "If I make a thousand jars," she told me later, "I won't have time to enjoy making one."`, `
  Why do they get up so early?|To get a good place|To pick the fruit|To make the jam|To catch the bus|כתוב שהמקומות הטובים הולכים למי שמגיע ראשון.
  Where does the fruit come from?|Grandma's garden|The market|A shop in the city|The man in the suit|כתוב: She uses fruit from her own garden.
  What did the man want?|To sell the jam in his shops|To learn the secret of the fig jam|To buy the garden|To work with the writer|הוא שאל אם הוא יכול למכור את הריבה בחנויות שלו.
  Why did Grandma say no?|She wants to enjoy her work|She didn't like the man|She has no fruit|The price was too low|היא אמרה שלא יהיה לה זמן ליהנות מההכנה.`),
  passage('read', 7, 'octopus', 'The Clever Octopus', 'התמנון החכם', '🐙', `
An octopus has eight arms, three hearts and blue blood. But the most surprising thing about it is its brain. Scientists think that the octopus is one of the cleverest animals in the sea.
An octopus can open a jar to get the food inside. It can also change its color in less than a second. It does this to hide from bigger animals, such as sharks. Because it has no bones, it can go through very small holes.
Octopuses usually live alone, and most of them live for only one or two years. After the mother lays her eggs, she stays with them and doesn't eat. She protects them until the babies come out.`, `
  What surprises people most about the octopus?|How clever it is|How big it is|How long it lives|How fast it swims|כתוב שהדבר הכי מפתיע הוא המוח שלו.
  Why does an octopus change its color?|To hide|To find a friend|To sleep|To open jars|כתוב: It does this to hide from bigger animals.
  Why can it go through small holes?|It has no bones|It has eight arms|It is very young|It has three hearts|כתוב: Because it has no bones.
  What does the mother do after she lays eggs?|She stays and protects them|She leaves them to look for food|She looks for food|She changes her color|היא נשארת עם הביצים, שומרת עליהן ולא אוכלת.`),
  passage('read', 7, 'phone', 'A Week Without a Phone', 'שבוע בלי טלפון', '📵', `
Our teacher asked us to try something difficult: a week without phones. Nobody had to do it, but eleven students in my class said yes. I was one of them.
The first day was terrible. I put my hand in my pocket every five minutes. On the bus, I didn't know where to look! But on the third day, something changed. I started talking to a girl who always sits next to me on the bus. Her name is Lia, and she plays the drums, just like me.
At the end of the week, seven of us were still in the game. I was happy to get my phone back, of course. But now I leave it at home every Tuesday. On Tuesdays, Lia and I play music together.`, `
  Who had to stop using a phone?|Only students who agreed|The whole class|Everyone in the school|Only the teacher|כתוב: Nobody had to do it, but eleven students said yes.
  How did the writer feel on the first day?|Bad|Proud|Happy|Calm|כתוב: The first day was terrible.
  What do Lia and the writer have in common?|They play the drums|They hate buses|They have the same phone|They are in the same class|כתוב: she plays the drums, just like me.
  How many students finished the week?|Seven|Eleven|Three|Five|בסוף השבוע נשארו שבעה.`),

  passage('read', 8, 'lighthouse', 'The Last Light', 'האור האחרון', '🗼', `
For thirty-one years, Mr. Barak looked after the lighthouse on the hill. Every evening he climbed 142 steps and turned on the light, so that ships could find their way in the dark.
Two years ago, the light became automatic. A computer turned it on and off, and Mr. Barak wasn't needed anymore. The town gave him a watch and said goodbye. However, he kept climbing the steps every evening. "I like the view," he told anyone who asked.
Last January there was a terrible storm. The electricity stopped, and the computer stopped too. A fishing boat with four people on it was still at sea. Mr. Barak was already at the top. He had brought his old lamp with him, and he held it in the window for three hours.
The boat came home safely. The next day, the town gave Mr. Barak something better than a watch: the key to the lighthouse.`, `
  What was the light for?|To help ships|To light the town|To stop the storm|To show the view|האור עזר לאוניות למצוא את הדרך בחושך.
  Why did Mr. Barak lose his job?|A computer did it instead|He was too old to climb|The lighthouse was closed|He was often late|כתוב שהאור הפך לאוטומטי, ולא היו זקוקים לו.
  What happened during the storm?|There was no electricity|Mr. Barak fell down the steps|The lighthouse was broken|The boat was lost|כתוב: The electricity stopped.
  How did Mr. Barak help the boat?|He used his old lamp|He fixed the computer|He called the police|He sailed out to sea|הוא החזיק את המנורה הישנה שלו בחלון שלוש שעות.
  Why was the key better than the watch?|It showed that the town needed him|It was made of gold|It opened his house|It was much more expensive to buy|המפתח אומר שהוא שוב חלק מהמגדלור. זו מסקנה, היא לא כתובה במילים.`),
  passage('read', 8, 'sleep', 'Why Teenagers Are Tired', 'למה בני נוער עייפים', '😴', `
Do you find it hard to get up in the morning? You are not lazy. Your body clock has changed. When children become teenagers, their bodies start to feel tired later at night. As a result, many teenagers can't fall asleep before eleven.
The problem is that school still starts early. Doctors say that teenagers need between eight and ten hours of sleep, but many get only seven. When we don't sleep enough, it is harder to learn, to remember and even to be patient with our friends.
What can you do? First, try to go to bed at the same time every night. Second, put your phone in another room, because its light tells your brain that it is still day. Finally, don't sleep until noon on Saturday. It feels great, but it makes Sunday morning even harder.`, `
  Why do teenagers fall asleep late?|Their body clock changes|They are lazy|They do too much sport|They drink coffee|כתוב: Your body clock has changed.
  How much sleep do teenagers need?|Eight to ten hours|Seven hours|Eleven hours|Six to seven hours|הרופאים אומרים בין שמונה לעשר שעות. שבע זה מה שרבים ישנים בפועל.
  Why is a phone bad at night?|Its light keeps the brain awake|It makes noise|It is expensive|It gives us bad dreams all night|כתוב שהאור אומר למוח שעדיין יום.
  What is wrong with sleeping until noon on Saturday?|It makes Sunday harder|It makes you hungry|It is bad for your eyes|You miss school|כתוב: it makes Sunday morning even harder.
  What is the main purpose of the text?|To explain a problem and give advice|To tell a funny story about a tired student|To sell something|To describe a school|הקטע מסביר למה עייפים, ואז נותן שלוש עצות.`),
  passage('read', 8, 'library', 'The Library of Things', 'ספריית החפצים', '🔨', `
In a small street in our town there is a library without books. Instead, you can borrow a drill, a tent, a cake pan or even a guitar. It is called the Library of Things.
The idea came from two neighbors, Rina and Sami. Rina needed a ladder for one afternoon, and Sami had one that he had used only twice. "Every house on this street has a ladder," Sami said. "Why do we all need our own?"
They opened the library in Sami's garage. At first there were only twenty things on the shelves. Today there are more than six hundred, and all of them have been given by people in the town. Members pay a little money every year and can take three things a week.
The library saves money and space, and it is good for the environment too. But Rina says that the best part is something else. "People come to borrow a hammer," she says, "and stay for coffee."`, `
  What can you NOT borrow in this library?|Books|A guitar|A tent|Tools|כתוב: a library without books.
  How did the idea start?|Rina needed a ladder|Sami opened a shop|The town had no library|A teacher suggested it|רינה הייתה צריכה סולם לאחר צהריים אחד.
  Where do the things come from?|People in the town gave them|Rina and Sami bought them|A big company|Another library|כתוב: all of them have been given by people in the town.
  How many things can a member take each week?|Three|Twenty|Six|As many as they want|כתוב: can take three things a week.
  What does Rina like most?|That people meet|That it saves money|That it is big|That coffee is free|היא אומרת שאנשים באים לשאול פטיש ונשארים לקפה, כלומר נפגשים.`),

  passage('read', 9, 'violin', 'The Violin on the Train', 'הכינור ברכבת', '🎻', `
When Yael got off the train, she realized that her hands were empty. Her violin was still under the seat, and the train was already moving. The violin wasn't expensive, but it had belonged to her grandfather, who had carried it with him across three countries.
She called the train company, but nobody had found anything. She wrote a message on the internet, and hundreds of people shared it. Days passed. Yael stopped sleeping well, and she refused to play on the new violin that her parents offered to buy.
Two weeks later, the phone rang. A man called Amir said that he had found the violin and had been looking for its owner. He didn't use social media, so he hadn't seen her message. Instead, he had gone from one music school to another with a photo of it.
When they met, Yael offered him money, but he refused. "If you want to thank me," he said, "play something." So she did, right there in the station, while people with suitcases stopped to listen.`, `
  Why was the violin important to Yael?|It had been her grandfather's|It was very expensive|She needed it for a test|It was a present from Amir|הכינור היה שייך לסבא שלה, והוא לא היה יקר.
  Why did it take Amir so long to find Yael?|He hadn't seen her message|He wanted to keep the violin|He was abroad|He lost her phone number|הוא לא משתמש ברשתות חברתיות, ולכן לא ראה את ההודעה.
  How did Amir look for the owner?|He visited music schools|He called the train company|He wrote on the internet|He waited at the station|הוא עבר מבית ספר למוזיקה אחד לאחר עם תמונה.
  What did Amir ask for?|To hear her play|Money|A new violin|Nothing at all|הוא אמר: play something.
  The word "refused" in the text means that someone|said no|said thank you|forgot|agreed|המילה refused פירושה סירב. אמיר לא רצה כסף.`),
  passage('read', 9, 'plastic', 'Is Recycling Enough?', 'האם מיחזור מספיק?', '♻️', `
Most of us feel good when we throw a plastic bottle into the recycling bin. We believe that the bottle will become a new bottle, and that the problem is solved. Unfortunately, the truth is more complicated.
Only a small part of the plastic in the world is really recycled. Some kinds of plastic can't be recycled at all, and others are too dirty. In addition, plastic usually gets weaker each time it is recycled. A bottle may become a carpet or a bag, but in the end it will probably become garbage.
Does this mean that we should stop recycling? Not at all. Recycling is still better than burying plastic in the ground. However, experts say that there are two more important steps, and they come first: use less, and use things again. If you carry your own bottle, you won't need to recycle a new one every day.
In other words, the best plastic bottle is the one that was never made.`, `
  What do most people believe about recycled bottles?|They become new bottles|They are dangerous to people|They are too dirty|They are buried|כתוב: We believe that the bottle will become a new bottle.
  What happens to plastic each time it is recycled?|It gets weaker|It gets cleaner|It gets more expensive|It disappears|כתוב: plastic usually gets weaker each time.
  What is the writer's opinion about recycling?|It is good, but not enough|It should be stopped at once|It solves the problem|It is too expensive|הכותב אומר להמשיך למחזר, אבל שיש שני צעדים חשובים יותר.
  What should come before recycling?|Using less and using again|Burying plastic|Making stronger plastic bottles|Cleaning the bins|כתוב: use less, and use things again.
  What does the last sentence mean?|We should make fewer bottles|Old bottles are the best|Glass is worse than plastic|Bottles are hard to make|הבקבוק הכי טוב הוא זה שלא ייצרו, כלומר עדיף לצמצם.`),
  passage('read', 9, 'coach', 'The Girl Who Was Too Short', 'הילדה שהייתה נמוכה מדי', '🏀', `
"You're a wonderful player," the coach told Shira, "but you're too short for this team." She was fourteen, and basketball was her whole life. She cried all the way home.
That evening, her older brother asked her a strange question: "What can a short player do that a tall player can't?" Shira thought about it for days. Tall players were strong near the basket. But they were slower, and it was hard for them to protect the ball when it was close to the floor.
So Shira changed the way she trained. While others practiced shooting, she practiced moving with the ball, for two hours a day. She learned to pass without looking. She became so fast that nobody could take the ball from her.
A year later she tried again. The coach put his three tallest players in front of her, and she ran between them as if they were trees. This time he didn't say anything about her height. He only asked, "What size shirt do you need?"`, `
  Why wasn't Shira accepted at first?|Because of her height|Because of her age|Because she was slow|Because she was late|המאמן אמר שהיא נמוכה מדי.
  What did her brother do?|He made her think|He talked to the coach|He trained with her|He told her to stop|הוא שאל אותה שאלה שגרמה לה לחשוב אחרת.
  What did Shira practice most?|Moving with the ball|Shooting|Jumping|Running long distances|האחרים התאמנו בזריקות, והיא בתנועה עם הכדור.
  What did the coach's last question mean?|She was on the team|Her shirt was dirty|She was still too small|The game was over|אם הוא שואל על מידת חולצה, היא התקבלה לקבוצה.
  What is the message of the story?|A weakness can become a strength|Tall people play better|Coaches are never right|Sport is only for the strong|שירה הפכה את הגובה שלה ליתרון.`),

  passage('read', 10, 'maps', 'Lost Without a Map', 'אבודים בלי מפה', '🗺️', `
Thirty years ago, a driver who wanted to reach a new place opened a paper map, chose a road and remembered the turns. Today, most of us simply follow a voice. It is easy, fast and usually correct. But what does it do to our brains?
Researchers who study memory have an interesting answer. When we find our own way, we use a part of the brain called the hippocampus. It builds a picture of the area and connects places to each other. When we follow instructions from an app, this part of the brain has much less work to do. We arrive, but we often can't explain how we got there.
A famous study of London taxi drivers supports this idea. In order to get a license, these drivers must learn thousands of streets by heart, which takes about three or four years. Scientists found that a part of the hippocampus was larger in taxi drivers than in other people. Moreover, it was larger in those who had worked for many years.
This doesn't mean that we should throw away our phones. Navigation apps save time, and they help people who might otherwise be afraid to travel. Nevertheless, the brain is similar to a muscle: what we don't use becomes weak. The researchers recommend a simple exercise. Look at the route before you leave, turn off the voice, and try to get there on your own. You may get lost once or twice, but your brain will thank you.`, `
  What is the main idea of the first paragraph?|The way we find places has changed|Paper maps were better|Driving was more dangerous in the past|Apps are often wrong|הפסקה משווה בין נהג עם מפה לפני שלושים שנה לבין היום.
  What happens when we follow an app?|Part of the brain works less|We remember the route better|We always get lost|The brain builds a picture|כתוב: this part of the brain has much less work to do.
  Why are London taxi drivers mentioned?|To support the claim about the brain|To explain how to get a license|To show that London is big|To recommend taking taxis|המחקר מובא כתמיכה ברעיון: supports this idea.
  What was true about drivers with many years of work?|Their hippocampus was larger|They used apps more|They forgot many streets|They stopped using maps|כתוב: it was larger in those who had worked for many years.
  What does the writer recommend?|Sometimes finding the way alone|Never using an app|Learning every street in the city by heart|Buying a paper map|ההמלצה: להסתכל במסלול מראש, לכבות את הקול ולנסות לבד.
  The word "Nevertheless" introduces|a contrast|an example|a result|a definition|המילה Nevertheless פירושה "למרות זאת", ופותחת ניגוד.`),
  passage('read', 10, 'chair', 'The Empty Chair', 'הכיסא הריק', '🪑', `
There was always an empty chair at my grandmother's Friday table. When I was little, I thought she had simply counted wrong. There were nine of us, and there were always ten plates.
"Who is it for?" I asked her once. She was cutting tomatoes and didn't look up. "For whoever comes," she said.
And people did come. A neighbor whose wife was in hospital. A soldier who had missed the last bus. Once, a woman who had knocked on the wrong door by mistake stayed until midnight and taught us a song in Portuguese. Grandma never asked any questions before the soup. "Hungry people don't have answers," she used to say.
It was only at her funeral that I learned the whole story. An old man I had never seen before told us that in 1951 he and my grandmother had both arrived in the country alone, at the age of sixteen. On her first Friday she had walked along a street, looking through the windows at families eating together. She hadn't knocked on any door. "She told me that she had made a promise that night," he said.
Last week I moved into my first apartment. I bought a table, a lamp and two chairs. I live alone. My friends think that I counted wrong.`, `
  What did the writer think when he or she was little?|Grandma had made a mistake|Someone was always late|The chair was broken|A cousin was missing|כתוב: I thought she had simply counted wrong.
  What does "Grandma never asked any questions before the soup" show?|She helped people without conditions|She was a quiet person|She was busy cooking|She didn't trust strangers in her house|היא קודם נתנה לאכול, בלי לבדוק מי האורח.
  When did the writer learn the whole story?|After Grandma died|On a Friday evening|In 1951|When a neighbor came|הסיפור נודע בהלוויה.
  What probably was the promise?|To always have a place for a guest|To return one day to her country|To learn to cook|To buy a bigger house|היא עמדה לבד בחוץ והבטיחה שאצלה תמיד יהיה מקום. זו מסקנה מהסיפור.
  Why did the writer buy two chairs?|To continue Grandma's custom|Because of a mistake|Because a friend is moving in|Because they were cheap|הכותב גר לבד, והכיסא השני הוא לאורח, כמו אצל סבתא.`),
  passage('read', 10, 'uniform', 'Should Schools Have Uniforms?', 'תלבושת אחידה: בעד ונגד', '👕', `
In many Israeli schools, students wear a simple shirt with the school's symbol. Some people consider it an excellent custom, while others believe it should be cancelled.
Those who support uniforms claim that they reduce social pressure. When everyone wears the same shirt, it is harder to see whose parents have more money. In addition, uniforms save time in the morning, and they help teachers notice strangers who enter the school.
On the other hand, many teenagers feel that clothes are a way to express who they are. They argue that a school that teaches independent thinking should not decide what its students wear. Furthermore, they say that uniforms do not really hide differences between rich and poor, since shoes, phones and bags still show them.
Some schools have found a compromise. Students must wear a school shirt, but they can choose its color and design. In one school near Haifa, the students' council designs a new shirt every year, and the whole school votes for the winner. According to the principal, arguments about clothing have almost disappeared. "The rule hasn't changed much," she says. "What has changed is who makes it."`, `
  According to supporters, uniforms|reduce social pressure|cost more money|help students think|make mornings longer|כתוב: they reduce social pressure.
  Which claim do opponents make?|Differences can still be seen|Uniforms are ugly|Teachers should wear them too|Strangers can enter more easily|הם אומרים שנעליים, טלפונים ותיקים עדיין מראים את ההבדלים.
  What is special about the school near Haifa?|Students design the shirt|There is no uniform|The principal chooses the color|Uniforms are free|מועצת התלמידים מעצבת, וכל בית הספר מצביע.
  What does the principal think made the difference?|Students take part in the decision|The old rule was cancelled completely|The shirts became cheaper|Teachers are stricter|היא אומרת שמה שהשתנה הוא מי קובע את הכלל.
  What kind of text is this?|One that presents both sides|A personal story|An advertisement|A news report about a crime|הקטע מציג טיעונים בעד, טיעונים נגד ופשרה.`),

  passage('read', 11, 'boredom', 'In Praise of Boredom', 'בשבחי השעמום', '🥱', `
We do almost anything to avoid being bored. We check our phones in the elevator, listen to podcasts while washing the dishes and panic when a meeting starts five minutes late. Boredom seems like a waste of time. A growing number of psychologists, however, suggest that we may be running away from something useful.
In one well-known experiment, people were asked to copy numbers from a telephone book, a task that was chosen because it is extremely dull. Afterwards, they had to think of as many uses as possible for two plastic cups. They came up with more ideas than people who had not done the boring task first. The researchers' explanation is that when the outside world offers nothing interesting, the mind begins to wander, and a wandering mind makes unexpected connections.
This does not mean that all boredom is good. People who are bored for long periods, for example in a job that offers no challenge, may become unhappy and even ill. What matters is the kind of boredom and what we do with it. If we reach for a screen the moment we feel it, the mind never gets the opportunity to wander at all.
Parents often ask experts how to keep their children busy during the summer vacation. One psychologist's answer surprises them. "Don't," she says. "A child who complains of having nothing to do is about to invent something. Your job is to wait."`, `
  Why does the writer mention elevators and podcasts?|To show how we avoid boredom|To recommend good habits|To describe new technology|To explain an experiment|אלה דוגמאות לדברים שאנחנו עושים כדי לא להשתעמם.
  Why was the telephone book chosen for the experiment?|Copying from it is boring|It was easy to find|It is a useful book at work|It tests memory|כתוב שהמשימה נבחרה כי היא משעממת מאוד.
  What did the experiment show?|A boring task can lead to more ideas|Cups have many uses|People hate copying|Creative people are never bored|מי שעשה קודם משימה משעממת העלה יותר רעיונות.
  When can boredom be harmful?|When it lasts a long time|When it happens in summer|When we are with children|When the mind wanders|כתוב על אנשים שמשועממים לתקופות ארוכות.
  What does the psychologist advise parents?|To let children be bored|To plan more activities|To buy educational games|To limit vacations|התשובה שלה היא Don't, ולחכות שהילד ימציא משהו.
  The word "dull" is closest in meaning to|boring|difficult|new|dangerous|המילה dull פירושה משעמם, וזו גם הסיבה שהמשימה נבחרה.`),
  passage('read', 11, 'letter', 'The Letter', 'המכתב', '✉️', `
The envelope had been in the drawer for eleven years before Michal opened it. It was addressed to her mother, in handwriting she didn't recognize, and it had never been opened.
"Dear Ruth," it began. "You probably don't remember me. In the autumn of 1998, I was a student in your eighth-grade class. I sat by the window, and I hardly ever spoke. One day you gave back our essays, and instead of a grade you had written on mine: You see things that other people miss. Please keep writing."
Michal sat down on the floor. Her mother had taught for thirty-four years, and towards the end she had been convinced that none of it had mattered. "They forget you before the summer is over," she used to say.
"I had already decided to leave school," the letter continued. "I didn't tell anyone. I kept that page in my pocket until it fell apart. I am writing to let you know that my first book will be published in March, and that your name is on the first page."
Michal looked at the date on the envelope. It had arrived a week after her mother went into hospital for the last time. She must have put it aside with the bills, intending to open it later.
The next morning, Michal went to the library. The book was there. It had been borrowed so many times that the cover was torn. She opened it to the first page, and read her mother's name aloud.`, `
  Who wrote the letter?|A former student|Michal's mother|A friend from the hospital|A librarian|הכותב היה תלמיד בכיתה ח' של רות.
  What had Ruth written on the essay?|Words of encouragement|A low grade|A question about her family|Her address|היא כתבה: Please keep writing, במקום ציון.
  How did Ruth feel about her work near the end?|That it hadn't mattered|That it was too easy|Proud of her students|Glad to retire|כתוב: she had been convinced that none of it had mattered.
  Why hadn't Ruth read the letter?|She was seriously ill when it came|She didn't like the writer|Michal hid it|It was sent to the wrong address|המכתב הגיע שבוע אחרי שנכנסה לבית החולים בפעם האחרונה.
  What does the torn cover tell us?|Many people had read the book|The library was poor|The book was very old|Nobody cared about the book|הכריכה נקרעה כי הספר הושאל פעמים רבות.
  What is sad about the story?|Ruth never knew how much she had helped|The student's book was never published in the end|Michal lost the letter|The student left school|רות מתה בלי לדעת שהשפיעה על התלמיד.`),
  passage('read', 11, 'language', 'Saving a Language', 'להציל שפה', '🗣️', `
Of the roughly seven thousand languages spoken today, many may disappear by the end of this century. When the last speaker of a language dies, we lose more than words. We lose songs, jokes, names of plants, and a particular way of describing the world.
Languages rarely die because people forget them. More often, parents stop speaking them to their children. They believe, sometimes correctly, that the language of the majority will open more doors at school and at work. Within two or three generations, the language of the home becomes the language of the grandparents, and then of nobody.
Can the process be reversed? Hebrew is often mentioned as an example. For centuries it was used mainly for prayer and writing, and then, within a few decades, it became the everyday language of a whole society. Other communities have tried different methods. In New Zealand, for instance, grandparents who still spoke Maori were invited to preschools in the 1980s to talk, sing and play with small children in that language.
Technology can also help. Recordings, dictionaries and phone apps make it possible to learn a language even when its speakers live far away. Still, linguists warn that an app cannot save a language by itself. A language lives only if people have a reason to use it: to argue, to flirt, to tell a child to put on a coat.`, `
  According to the text, why do languages usually die?|Parents stop passing them on|People have bad memories|Governments forbid them|There are too many of them|כתוב: parents stop speaking them to their children.
  Why do parents choose the majority language?|To give their children more opportunities|Because it is easier|Because grandparents ask them to|To protect the culture of their grandparents|הם מאמינים שהיא תפתח יותר דלתות בלימודים ובעבודה.
  What is unusual about Hebrew?|It became an everyday language again|It has never been written in books|It is spoken in New Zealand|It has no grandparents|העברית חזרה להיות שפה יומיומית אחרי מאות שנים.
  What did the preschools in New Zealand do?|They brought in older speakers|They used phone apps|They taught the children only English|They trained linguists|הם הזמינו סבים וסבתות שדיברו מאורית לשחק ולשיר עם הילדים.
  What do linguists think about apps?|They help, but they aren't enough|They are harmful|They will save every language|They replace dictionaries|כתוב: an app cannot save a language by itself.
  Why does the writer mention putting on a coat?|As an example of everyday use|To describe the weather|To give advice to parents|To explain a grammar rule|זו דוגמה לשימוש יומיומי פשוט, שמחזיק שפה בחיים.`),

  passage('read', 12, 'choice', 'The Problem with Too Many Choices', 'יותר מדי אפשרויות', '🍦', `
Imagine an ice cream shop that sells only three flavors, and another that sells sixty. Most of us would be drawn to the second one. Surely more choice means more freedom, and more freedom means more happiness. For a long time, economists took this for granted. The evidence, however, turns out to be mixed.
In an often-quoted study, shoppers at a supermarket were offered jam to taste. On some days there were twenty-four kinds on the table, and on others only six. The large selection attracted more people, but those who had been offered six kinds were far more likely to buy a jar. Having too many options, the researchers concluded, can make it so difficult to decide that we would rather not decide at all.
Later studies have shown that the picture is more complicated. When researchers combined the results of dozens of similar experiments, the average effect was close to zero: in some situations a wide choice discouraged people, while in others it helped them. The effect seems to depend on how well we know what we want. Someone who has always loved lemon ice cream will not be troubled by fifty-nine other flavors. It is the person who has no clear preference who stands in front of the counter, holding up the line.
There is another cost, which appears only after we have chosen. The more options we have rejected, the easier it is to imagine that one of them would have been better. Psychologists distinguish between people who look for the best possible option and those who are satisfied with one that is good enough. The former may end up with better results on paper, yet they often report being less pleased with them.
None of this is an argument for a world with a single flavor. It does suggest, though, that it is worth deciding in advance which decisions deserve our time. Choosing a profession probably does. Choosing a jam probably does not.`, `
  What did economists assume for a long time?|That more choice makes people happier|That people prefer jam to ice cream|That shoppers dislike tasting|That freedom is expensive|כתוב שהם לקחו כמובן מאליו שיותר בחירה פירושה יותר אושר.
  What did the jam study find?|A smaller selection led to more sales|A larger selection led to more sales|Nobody wanted to taste jam|People bought every kind|מי שהוצעו לו שישה סוגים קנה יותר.
  How did later studies change the picture?|They showed that the effect depends on the situation|They proved the jam study was invented|They showed that a wide choice is always harmful|They found exactly the same result|האפקט הממוצע היה קרוב לאפס, והוא תלוי בנסיבות.
  Who is most likely to have trouble choosing?|Someone without a clear preference|Someone who loves lemon|Someone who is in a hurry|Someone who works in the shop|כתוב: the person who has no clear preference.
  What is said about people who look for the best option?|They are often less satisfied|They always choose badly in the end|They decide more quickly|They have fewer options|התוצאות שלהם אולי טובות יותר, אבל הם פחות מרוצים מהן.
  "The former" refers to people who|want the best possible option|accept a good enough option|study psychology|dislike making decisions|המילה the former מתייחסת לראשון מבין השניים שהוזכרו.
  What is the writer's conclusion?|Save your effort for important decisions|Buy only one kind of jam at the supermarket|Avoid making decisions|Shops should offer more|הכותב מציע להחליט מראש אילו החלטות שוות את הזמן.`),
  passage('read', 12, 'bridge', 'The Bridge Builder', 'בונה הגשרים', '🌉', `
My father designed bridges, and he never crossed one without getting out of the car first. My sister and I would sit in the back seat, embarrassed, while he walked along the side with his hands behind him, looking at things nobody else could see.
"Is it going to fall?" my sister asked him once, when she was six.
"Everything is going to fall," he answered, getting back behind the wheel. "The question is whether somebody is paying attention."
As a teenager I found this unbearable. Other fathers told jokes. Mine told us about a bridge that had collapsed because of a crack no longer than a finger, a crack that three different people had noticed and that each had assumed one of the others would report. I decided that he was simply a man who expected the worst.
I became a nurse. I didn't see any connection until one night in my second year at the hospital, when I passed the bed of a patient who wasn't mine. His nurse was at the desk; the doctor had just left. Nothing on the screen was wrong. But there was something about the color of his hands. I stood there for a moment, thinking that they must have seen it, that it wasn't my place to say anything. And then I heard, as clearly as if he had been standing beside me, my father's shoes on the metal of a bridge.
The patient lived. Nobody made a fuss; that is not what happens in hospitals. I drove home in the early morning, and where the road crosses the river I stopped the car, got out, and walked along the side with my hands behind me.`, `
  Why were the children embarrassed?|Their father behaved in an unusual way|Their car was old|Their father told bad jokes to strangers|They were afraid of bridges|האב עצר ויצא מהמכונית בכל גשר, והם התביישו.
  Why did the bridge in the father's story collapse?|Everyone thought someone else would report the crack|Nobody saw the crack|The crack was too long for the workers to repair|The design was wrong|שלושה אנשים ראו את הסדק, וכל אחד הניח שאחר ידווח.
  How did the narrator see the father as a teenager?|As a pessimist|As a hero|As a funny man|As a bad driver|כתוב: a man who expected the worst.
  What made the narrator hesitate at the hospital?|The patient was someone else's responsibility|The screen showed a problem with the machine|The doctor told her to leave|She didn't know the patient's name|החולה לא היה באחריותה, והיא חשבה שאחרים בטח שמו לב.
  What did the memory of the father's shoes do?|It made the narrator act|It made the narrator cry|It frightened the patient|It caused a mistake|הזיכרון הזכיר שצריך לשים לב ולדווח, והחולה ניצל.
  What does the ending show?|The narrator has become like the father|The bridge was in danger|The narrator lost the job|The father was waiting there in the morning|בסוף היא יוצאת מהמכונית והולכת על הגשר בדיוק כמוהו.`),
  passage('read', 12, 'ai', 'Who Wrote This?', 'מי כתב את זה?', '🤖', `
A few years ago, a teacher who suspected that an essay had been copied could simply search for a sentence online. Today the sentence may never have existed before. It may have been produced, in seconds, by a computer program that has learned from an enormous amount of human writing.
Schools have responded in different ways. Some have forbidden such tools altogether and returned to handwritten exams. Others use software that claims to detect texts written by machines. The trouble is that this software makes mistakes, and it may accuse honest students, especially those who write in a second language and tend to use simple, regular sentences.
A third group of educators argues that both approaches miss the point. If a program can complete a task without any understanding, they say, perhaps it was the task that needed to be changed. Instead of asking students to summarize a novel, a teacher might ask them to criticize a summary written by a machine, to find its errors and to explain what it failed to notice.
Critics of this view are not convinced. Writing, they point out, is not merely a way of showing what we think; it is often the way in which we find out what we think. A student who has never struggled to turn a vague idea into a clear paragraph may not have a clear idea at all. By the time such students leave school, they will have read many good sentences without ever having had to build one.
Perhaps the two sides are closer than they seem. Both agree that what matters is not the essay itself, which will probably be thrown away in June, but what happens in the mind of the person who writes it. The question that remains is an old one: how do we persuade a seventeen-year-old, at eleven o'clock at night, that the difficult way is worth taking?`, `
  Why is searching online no longer enough?|The text may be completely new|The internet is too slow|Teachers aren't allowed to search|Students write by hand|המשפט אולי לא היה קיים קודם, ולכן אין מה למצוא.
  What is the problem with detection software?|It can blame innocent students|It is too expensive|It only works on novels|Students can use it to cheat again|כתוב: it may accuse honest students.
  What does the third group suggest?|Changing the kind of tasks|Forbidding computers|Giving more handwritten exams|Cancelling homework|לדבריהם אולי המשימה היא מה שצריך להשתנות.
  According to the critics, why is writing important?|It helps us discover our own thoughts|It improves our handwriting|It prepares us for exams at university|It is faster than speaking|כתוב: it is often the way in which we find out what we think.
  On what do both sides agree?|The process matters more than the essay|Machines write better than people|Essays should be kept|Software solves the problem|שני הצדדים מסכימים שמה שחשוב הוא מה שקורה בראש של הכותב.
  How does the text end?|With an open question|With a clear solution|With a warning about June|With a personal story|הקטע מסתיים בשאלה איך משכנעים תלמיד לבחור בדרך הקשה.`),
]
