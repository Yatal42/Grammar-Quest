import { passage } from './passage'

/** Scripts the device reads aloud: conversations, announcements, messages and interviews, three for each grade. */
export const listening = [
  passage('listen', 6, 'pizza', 'Ordering Pizza', 'מזמינים פיצה', '🍕', `
Waiter: Hello! What would you like?
Dana: Hi! Can I have a large pizza with olives, please?
Waiter: Sorry, we don't have olives today. We have mushrooms and corn.
Dana: Corn, please. And two bottles of water.
Waiter: Do you want to eat here?
Dana: No, I want to take it home.
Waiter: OK. It is fifty shekels. Please wait ten minutes.`, `
  What does the restaurant not have today?|Olives|Corn|Mushrooms|Water|המלצר אמר: we don't have olives today.
  What does Dana drink?|Water|Juice|Milk|Tea|היא ביקשה two bottles of water.
  Where is Dana going to eat?|At home|In the restaurant|At school|In the park|היא אמרה: I want to take it home.
  How long does she need to wait?|Ten minutes|Two minutes|Fifteen minutes|Fifty minutes|המלצר אמר: wait ten minutes. חמישים זה המחיר.`),
  passage('listen', 6, 'zoo', 'At the Zoo', 'בגן החיות', '🦒', `
Good morning, children, and welcome to the zoo!
The zoo is open today from nine to four.
At eleven o'clock you can see the monkeys eat their fruit.
The lions are sleeping now, so please be quiet near them.
Don't give your food to the animals. It is bad for them.
The new baby giraffe is next to the lake. Her name is Luna.
Have a great day!`, `
  When does the zoo close?|At four|At nine|At eleven|At five|נאמר: from nine to four.
  What happens at eleven?|The monkeys eat|The lions wake up|The zoo opens|The children eat|נאמר: At eleven o'clock you can see the monkeys eat.
  Why must the children be quiet near the lions?|The lions are asleep|The lions are hungry|The lions are ill|The lions are babies|נאמר: The lions are sleeping now.
  Who is Luna?|A giraffe|A lion|A monkey|A teacher|לונה היא הג'ירפה התינוקת החדשה.`),
  passage('listen', 6, 'lost-bag', 'Where Is My Bag?', 'איפה התיק שלי?', '🎒', `
Tom: Mom, I can't find my school bag!
Mom: Is it under your bed?
Tom: No, it isn't. I looked there.
Mom: What about the kitchen?
Tom: No. Only my lunch is there.
Mom: You were at Ben's house yesterday. Maybe it is there.
Tom: Oh no, you're right! I left it next to his computer.
Mom: Call him now. He can bring it to school.`, `
  What is Tom looking for?|His bag|His lunch|His computer|His bed|תום אמר: I can't find my school bag.
  What is in the kitchen?|His lunch|His bag|His books|His phone|תום אמר: Only my lunch is there.
  Where is the bag?|At Ben's house|Under the bed|At school|In the car|תום נזכר שהוא השאיר אותו אצל בן.
  What does Mom tell Tom to do?|Call Ben|Stay at home|Buy a new bag|Clean his room|אמא אמרה: Call him now.`),

  passage('listen', 7, 'weather', 'The Weekend Weather', 'מזג האוויר לסוף השבוע', '⛅', `
Good evening. Here is the weather for the weekend.
Friday will be sunny in the morning, but clouds will come in from the sea in the afternoon.
On Friday night it will start to rain in the north.
On Saturday it will rain all over the country, and it will be very windy near the beach.
Please don't swim in the sea on Saturday. It is dangerous.
On Sunday the rain will stop, but it will still be cold. Don't forget your coats on the way to school!`, `
  What will the weather be like on Friday morning?|Sunny|Rainy|Windy|Cloudy|נאמר: Friday will be sunny in the morning.
  Where will it start to rain?|In the north|In the south|Near the beach|In the city|נאמר: it will start to rain in the north.
  What shouldn't people do on Saturday?|Swim in the sea|Drive to the north|Go to school|Stay at home|נאמר: Please don't swim in the sea on Saturday.
  How will Sunday be different from Saturday?|It won't rain|It will be hot|It will be windy|It will be dangerous|ביום ראשון הגשם ייפסק, אבל עדיין יהיה קר.`),
  passage('listen', 7, 'doctor', 'At the Doctor', 'אצל הרופאה', '🩺', `
Doctor: Good morning, Omar. What's the matter?
Omar: My stomach hurts, and I feel tired.
Doctor: When did it start?
Omar: Last night, after dinner.
Doctor: What did you eat?
Omar: Some rice, and then a whole box of chocolates. It was my sister's birthday.
Doctor: A whole box! Well, I think we found the problem. You don't need medicine. Drink a lot of water and rest today.
Omar: Can I go to football practice this evening?
Doctor: No, not today. You can play again tomorrow.`, `
  What is Omar's problem?|His stomach hurts|His leg hurts|He has a bad cold|He can't sleep|עומר אמר: My stomach hurts.
  What probably caused it?|Too much chocolate|The rice|Football practice|Cold water|הרופאה שמעה על קופסה שלמה של שוקולדים, ואמרה: we found the problem.
  What should Omar do today?|Rest|Take medicine|Play football|Eat more|הרופאה אמרה: Drink a lot of water and rest today.
  When can he play again?|Tomorrow|This evening|Next week|In two days|הרופאה אמרה: You can play again tomorrow.`),
  passage('listen', 7, 'trip', 'The Class Trip', 'הטיול השנתי', '🚌', `
Listen carefully, everyone. This is about our trip on Wednesday.
The bus leaves at seven o'clock, not at eight, so please be at the gate at a quarter to seven.
We are going to walk for about five kilometers, so wear good shoes. No sandals!
Bring a hat, three liters of water and lunch. You don't need money, because there are no shops there.
We will be back at five in the afternoon.
If you still haven't given me the form from your parents, bring it tomorrow. Without the form, you can't come.`, `
  When does the bus leave?|At seven|At eight|At a quarter to seven|At five|האוטובוס יוצא בשבע. ברבע לשבע צריך להיות בשער.
  Why don't the students need money?|There is nowhere to buy things|The trip is free|The teacher will pay for everyone|They will eat at school|נאמר: there are no shops there.
  What must they wear?|Good shoes|Sandals|A coat|A uniform|נאמר: wear good shoes. No sandals.
  What happens to a student without a form?|The student can't come|The student must pay|The student comes later|The student calls home|נאמר: Without the form, you can't come.`),

  passage('listen', 8, 'interview', 'The Young Chef', 'השפית הצעירה', '👩‍🍳', `
Host: Today we are talking to Maya Levi, who won the Young Chef contest last month. Maya, how old were you when you started cooking?
Maya: I was seven. My parents worked late, so my grandfather taught me to make soup.
Host: And what did you cook in the contest?
Maya: Fish with lemon and herbs. I had practiced it about forty times. My family can't look at fish anymore!
Host: Were you nervous?
Maya: Very. In the middle of the contest I burned the first fish, and I had to start again with only fifteen minutes left.
Host: Wow! And you still won. What are you going to do with the prize money?
Maya: Everyone thinks I'll open a restaurant, but I want to travel to Italy first and learn from the cooks there.`, `
  Who taught Maya to cook?|Her grandfather|Her mother|A famous chef|Her teacher|מאיה אמרה: my grandfather taught me to make soup.
  Why can't her family look at fish anymore?|They ate it too many times|They are ill because of it|It is too expensive|She burned it|היא התאמנה על המנה כארבעים פעם.
  What went wrong in the contest?|She burned the food|She was late|She forgot the lemon|She cut her hand|היא אמרה: I burned the first fish.
  How much time did she have to start again?|Fifteen minutes|Forty minutes|Seven minutes|Fifty minutes|היא אמרה: with only fifteen minutes left.
  What will she do with the money?|Travel to Italy|Open a restaurant|Buy a kitchen|Give it to her family|כולם חושבים שתפתח מסעדה, אבל היא רוצה לנסוע קודם לאיטליה.`),
  passage('listen', 8, 'shop', 'The Wrong Size', 'המידה הלא נכונה', '👟', `
Clerk: Hi, can I help you?
Ben: Yes, please. I bought these shoes here last week, but they're too small.
Clerk: Have you worn them outside?
Ben: No, only at home for five minutes. They hurt my feet.
Clerk: That's fine. Do you have the receipt?
Ben: Yes, here it is.
Clerk: Let me check. I'm sorry, we don't have a bigger size in blue. We have it in black, or I can give you your money back.
Ben: Hmm. I really wanted blue. When will you get more?
Clerk: Probably in two weeks.
Ben: I need them for a wedding on Sunday, so I'll take the black ones.`, `
  What is wrong with the shoes?|They are too small|They are broken|They are the wrong color|They are dirty|בן אמר: they're too small.
  What does the clerk ask for?|The receipt|His name|More money|The box|המוכרת שאלה: Do you have the receipt?
  Why can't Ben get blue shoes now?|The bigger size isn't in the shop|They cost more|Blue shoes are only for women|The shop is closing|אין מידה גדולה יותר בכחול.
  Why doesn't he wait two weeks?|He has a wedding on Sunday|He doesn't like blue|He is going abroad tomorrow|He lost the receipt|הוא צריך נעליים לחתונה ביום ראשון.
  What does Ben decide?|To take the black shoes|To get his money back|To keep the small shoes|To come back later|הוא אמר: I'll take the black ones.`),
  passage('listen', 8, 'museum', 'The Dinosaur Tour', 'סיור הדינוזאורים', '🦕', `
Adam: Welcome to the Natural History Museum. My name is Adam, and I'll be your guide for the next forty minutes.
Adam: We'll start on the second floor with the dinosaurs. The big one was found by a farmer who was looking for water.
Adam: You may take photos, but please don't use a flash, because the light damages the old bones.
Adam: After that, we'll go down to the ocean room. It is quite dark there, so hold the hands of small children.
Adam: The tour ends at the gift shop. If you get lost, don't worry. Go to the front desk and they will call me.
Adam: Before we go, please put your bags in the lockers on the left. Any questions?`, `
  How long is the tour?|Forty minutes|Fourteen minutes|Two hours|One hour|אדם אמר: for the next forty minutes.
  Who found the big dinosaur?|A farmer|A scientist|A guide|A child|נאמר: found by a farmer who was looking for water.
  Why is it forbidden to use a flash?|It harms the bones|It frightens children|The room is dark|It disturbs the guide|נאמר: the light damages the old bones.
  What should lost visitors do?|Go to the front desk|Wait in the ocean room|Call the police|Go home|נאמר: Go to the front desk and they will call me.
  Where should the visitors leave their bags?|In the lockers|At the gift shop|On the second floor|With the guide|נאמר: put your bags in the lockers on the left.`),

  passage('listen', 9, 'volunteer', 'A Summer Job', 'עבודת קיץ', '🐕', `
Noa: Hi, I'm calling about the job at the animal shelter. Is it still available?
Manager: Yes, it is. How old are you?
Noa: I'll be fifteen in June.
Manager: Good, you have to be at least fifteen. Have you ever worked with animals?
Noa: Not really, but I've looked after my neighbor's dogs when they were abroad.
Manager: That counts! The work isn't always fun, you know. You'll spend more time cleaning than playing.
Noa: I don't mind. What are the hours?
Manager: From eight to one, four days a week. We can't pay much, but we give you a certificate at the end.
Noa: That sounds great. Should I send you something?
Manager: Just come on Thursday at ten, so we can meet. And wear old clothes!`, `
  How old must workers be?|At least fifteen|At least fourteen|Exactly sixteen|Over eighteen|המנהלת אמרה: you have to be at least fifteen.
  What experience does Noa have?|She looked after a neighbor's dogs|She worked in a shelter last summer|She has three cats|She has no experience at all|נועה שמרה על הכלבים של השכנים.
  What does the manager warn her about?|There is a lot of cleaning|The dogs are dangerous|The hours are long|The shelter is far away|היא אמרה: You'll spend more time cleaning than playing.
  What will Noa get at the end?|A certificate|A dog|A high salary|A letter from a neighbor|נאמר: we give you a certificate at the end.
  What should Noa do next?|Come to a meeting|Send a letter|Call again|Start working tomorrow|המנהלת ביקשה שתבוא ביום חמישי בעשר.`),
  passage('listen', 9, 'podcast', 'The Man Who Hated Mornings', 'האיש ששנא בקרים', '⏰', `
Hello, and welcome to Small Inventions, the podcast about little things that changed our lives.
This week, let's imagine a baker called Leo. Leo had to get up at three every morning, and he hated it.
He had tried everything. He had put his clock in a metal bowl to make it louder. It woke up the neighbors, but not him.
One night he tied a string from the clock to his blanket. When the clock rang, the string pulled the blanket off the bed.
It worked perfectly, until winter came. Then Leo woke up on time, but he was always ill!
Our story is invented, but the problem is real. Next week we'll hear from a woman who builds alarm clocks that run away from you. Until then, sleep well!`, `
  Why did Leo have to get up at three?|He was a baker|He was a night guard|He had a baby|He lived far away|ליאו היה אופה, ולכן קם מוקדם.
  What was the result of the metal bowl?|Only the neighbors woke up|Leo woke up|The clock broke|Nobody in the house heard it|נאמר: It woke up the neighbors, but not him.
  What did the string do?|It pulled off the blanket|It rang the bell|It opened the bedroom window|It stopped the clock|החוט משך את השמיכה מהמיטה.
  What was the problem in winter?|Leo became ill|The clock stopped|The string broke|He slept too long|בחורף הוא קם בזמן, אבל היה חולה כי נשאר בלי שמיכה.
  What does the speaker say about the story?|It isn't true|It happened last winter|It is about his father|It is very old|נאמר: Our story is invented.`),
  passage('listen', 9, 'argument', 'Too Much Homework?', 'יותר מדי שיעורי בית?', '📚', `
Dan: Did you hear? The principal wants to cancel homework for a month!
Lia: Really? That's a terrible idea.
Dan: Terrible? It's the best news I've heard all year!
Lia: I learn better when I practice at home. If we stop for a month, I'll forget everything.
Dan: But some people work after school. My brother gets home at nine, and then he has to start writing essays.
Lia: That's true. I hadn't thought about that. Maybe they could give less homework instead of nothing.
Dan: Or let each student choose. Whoever wants to practice can practice.
Lia: Hmm, and how many students would choose it?
Dan: OK, maybe just you.
Lia: Let's write to the principal. I'll suggest less homework, and you can correct my spelling.
Dan: Is that homework?`, `
  What does the principal want to do?|Stop homework for a month|Give more homework|Change the exams|Close the school early|דן אמר: The principal wants to cancel homework for a month.
  Why does Lia disagree at first?|Practice helps her learn|She likes the principal|She works after school|She has no hobbies|ליה אמרה: I learn better when I practice at home.
  What makes Lia change her mind a little?|Dan's brother comes home late|The principal calls her at home|She forgets everything|Dan gets angry|דן סיפר על אחיו שחוזר בתשע ורק אז מתחיל לכתוב.
  What does Lia finally suggest?|Giving less homework|Cancelling all homework|Finding a new principal|Studying with Dan|ליה אמרה: less homework instead of nothing.
  How does the conversation end?|With a joke|With a fight|With an apology|With bad news|דן שואל אם גם המכתב הוא שיעורי בית. זו בדיחה.`),

  passage('listen', 10, 'radio', 'City Bees', 'דבורים בעיר', '🐝', `
Host: My guest today keeps two hundred thousand bees on the roof of an office building. Ronit, don't your neighbors complain?
Ronit: At first they were terrified. Then I gave each of them a jar of honey, and nobody has complained since.
Host: Why the city? I would have thought that bees prefer the countryside.
Ronit: So did I. But many fields today grow only one kind of plant, and it flowers for just a few weeks. In a city there are gardens, trees and balconies, so something is in flower almost all year round.
Host: And isn't the honey polluted?
Ronit: We test it twice a year, and so far it has always been clean.
Host: Can anybody do this?
Ronit: Not without training. People buy a hive on the internet, get frightened after a month, and then call me to take it away. Take a course first. And if you don't want bees at all, just plant some flowers on your windowsill. That helps more than you'd think.`, `
  How did Ronit deal with the neighbors' fear?|She gave them honey|She moved the bees|She invited them to a course|She ignored them|היא נתנה לכל שכן צנצנת דבש.
  Why can a city be good for bees?|There are flowers for most of the year|There is less wind|There are fewer people on the high roofs|Nobody grows plants there|בעיר תמיד משהו פורח, ובשדות יש לרוב צמח אחד לכמה שבועות.
  What does Ronit say about the honey?|It has always passed the tests|It is slightly polluted|It is never tested|It is better than country honey|נאמר: so far it has always been clean.
  What mistake do some people make?|They start without learning|They buy too much honey|They plant the wrong flowers|They keep bees in the countryside|הם קונים כוורת בלי הכשרה ונבהלים אחרי חודש.
  What can people without bees do?|Plant flowers|Buy a hive|Test the honey|Move to the country|נאמר: just plant some flowers on your windowsill.`),
  passage('listen', 10, 'airport', 'Flight Delay', 'עיכוב בטיסה', '✈️', `
Attention, please. This is an announcement for passengers on flight 482 to Athens.
Due to heavy fog in Athens, your flight has been delayed. The new departure time is ten past four.
Please note that the gate has also changed. The flight will leave from gate 17, and not from gate 12, as printed on your boarding pass.
Passengers may collect a free sandwich and a drink from the café next to gate 15. You will be asked to show your boarding pass.
If you have a connecting flight from Athens, please speak to our staff at the information desk before three o'clock. They will help you to find another flight.
We apologize for the delay, and thank you for your patience.`, `
  Why is the flight delayed?|Bad weather in Athens|A problem with the plane|Missing passengers|A strike at the airport|נאמר: Due to heavy fog in Athens.
  Which gate should passengers go to?|17|12|15|10|השער השתנה מ-12 ל-17. ליד שער 15 נמצא בית הקפה.
  What do passengers need in order to get food?|A boarding pass|A passport|Money|A ticket from the information desk|נאמר: You will be asked to show your boarding pass.
  Who should go to the information desk?|People with another flight after Athens|Everyone on the flight|People who have lost a bag or a passport|Parents with children|הפנייה היא לנוסעים עם טיסת המשך מאתונה.
  By what time should they go there?|Three o'clock|Ten past four|A quarter to five|Two o'clock|נאמר: before three o'clock. עשר דקות אחרי ארבע היא שעת ההמראה.`),
  passage('listen', 10, 'band', 'Leaving the Band', 'עוזב את הלהקה', '🎸', `
Amit: I need to tell you something, and you're not going to like it. I'm leaving the band.
Shir: What? The concert is in three weeks!
Amit: I know. I'll play in the concert, of course. I'm talking about afterwards.
Shir: Is it because of the argument about the new song?
Amit: No, that was nothing. It's my dad. He's had to close the shop, and I've found a job in the evenings.
Shir: Oh, Amit. Why didn't you say anything?
Amit: I was going to tell you last week, but everybody was so excited about the concert.
Shir: Listen, we could practice on Saturday mornings instead.
Amit: You hate mornings. You once slept through a fire alarm.
Shir: I hate looking for a new guitarist even more. Let me talk to the others. Don't decide anything yet, all right?
Amit: All right. Thanks, Shir.`, `
  When does Amit want to leave the band?|After the concert|Immediately|In a year|Before the concert|הוא אמר שינגן בהופעה, ושמדובר על אחר כך.
  What is the real reason?|He has to work in the evenings|He had an argument about a song|He is bored with music|He is moving away|אבא שלו סגר את החנות, ועמית מצא עבודה בערבים.
  Why didn't Amit tell her earlier?|He didn't want to spoil the excitement|He forgot|He was angry with her about the concert|He was ill|כולם התרגשו לקראת ההופעה.
  What does Shir suggest?|Changing the practice time|Cancelling the concert|Finding a new guitarist|Lending him money|היא הציעה להתאמן בשבת בבוקר.
  Why does Amit mention the fire alarm?|To joke that Shir can't get up|To warn her about a fire|To change the subject|To explain why he is late|הוא צוחק על זה שהיא ישנה עמוק ושונאת בקרים.`),

  passage('listen', 11, 'lecture', 'Why We Forget Names', 'למה שוכחים שמות', '🧠', `
Good morning. I'd like to begin with an experiment you've all taken part in without knowing it. You meet someone at a party. She tells you her name. Ten seconds later, it's gone.
Why does this happen? One reason is that a name, unlike a job, has no meaning. If I tell you that a man is a baker, you imagine bread, an oven, a white hat. If I tell you that his name is Baker, you imagine nothing at all. Psychologists have actually tested this, and people remember the job far better than the name, even though it's the same word.
The second reason is simpler. You weren't listening. You were busy thinking about what you were going to say next.
So what can we do? Repeat the name aloud as soon as you hear it. Then connect it to a picture, and the sillier it is, the better. And if you forget anyway, just ask. Most people are not offended. They've probably forgotten yours, too.`, `
  What is the topic of the lecture?|Why names are hard to remember|How to behave at parties|Why bakers are happy|How to become a psychologist|ההרצאה מסבירה למה קשה לזכור שמות.
  What does the "baker" example show?|Meaning helps memory|Bakers have common names|Jobs are hard to remember|People dislike names|המקצוע מעלה תמונות, והשם לא, אף שזו אותה מילה.
  What is the second reason that we forget names?|We aren't paying attention|We are tired|The music is usually too loud|Names are too long|נאמר: You weren't listening.
  What kind of picture does the speaker recommend?|A silly one|A photograph|A small one|A serious one|נאמר: the sillier it is, the better.
  What should you do if you forget a name?|Ask the person|Pretend you remember|Leave the party|Guess the name|נאמר: just ask. Most people are not offended.`),
  passage('listen', 11, 'job', 'The Job Interview', 'ריאיון עבודה', '💼', `
Interviewer: Thank you for coming, Yoav. I see that you left your last job after only three months. May I ask why?
Yoav: Of course. I was hired to write for the website, but in practice I was answering phones all day. I spoke to my manager twice, and nothing changed.
Interviewer: I see. And what would your manager say about you?
Yoav: That I'm reliable, I hope. And probably that I ask too many questions.
Interviewer: In this job, that might be an advantage. Tell me about a mistake you've made at work.
Yoav: Once I published an article with the wrong date for a concert. Two hundred people came on the wrong evening. I wrote to every one of them and apologized, and the hall gave them free tickets. Since then, I always ask someone else to check dates and numbers.
Interviewer: That's an honest answer. We'd need you to start on the first of May. Would that be a problem?
Yoav: I have an exam on the second. Could I start on the third?
Interviewer: I don't see why not. We'll be in touch by the end of the week.`, `
  Why did Yoav leave his last job?|It wasn't the work he was hired for|He made a serious mistake|He argued with customers on the phone|The pay was too low|הוא התקבל לכתוב לאתר, ובפועל ענה לטלפונים.
  What does the interviewer think about asking questions?|It could be useful|It wastes time|It is rude|It shows a lack of knowledge|נאמר: In this job, that might be an advantage.
  What was Yoav's mistake?|He published a wrong date|He lost two hundred tickets|He missed a concert|He forgot to apologize|הוא פרסם תאריך שגוי של הופעה.
  What did he learn from it?|To have facts checked|To avoid writing about concerts|To work alone|To write shorter articles|מאז הוא מבקש ממישהו לבדוק תאריכים ומספרים.
  When would Yoav like to start?|On May third|On May first|On May second|At the end of the week|יש לו מבחן בשני במאי, ולכן ביקש להתחיל בשלישי.`),
  passage('listen', 11, 'documentary', 'The Town That Moved', 'העיירה שעברה דירה', '🏘️', `
Imagine being told that your whole town has to move three kilometers to the east. That is what happened in Kiruna, in the far north of Sweden.
Kiruna was built around an enormous iron mine at the beginning of the twentieth century. The mine gave the town its jobs and its reason to exist. But as the digging went deeper, the ground under the houses began to crack.
There were two possibilities: to close the mine, or to move the town. Without the mine, there would be no work. So they decided to move.
Many buildings are being pulled down and replaced with new ones. But some are too important to lose. The old wooden church, which is loved by the whole town, was lifted onto huge vehicles and driven slowly to its new place.
Some residents are excited about modern apartments and new shops. Others say that a home isn't only walls. As one old woman put it: "They can move my house. But who will move the view from my window?"`, `
  Why does the town have to move?|The mine is damaging the ground|The winters are too cold|The river has flooded it|There isn't enough work in the area|האדמה מתחת לבתים התחילה להיסדק בגלל הכרייה.
  Why wasn't the mine closed?|The town depends on it for work|It is protected by law|It was too expensive to close|The iron had run out|נאמר: Without the mine, there would be no work.
  What happens to most of the buildings mentioned?|They are pulled down and replaced|They are all moved on vehicles|They become museums|They are left empty|נאמר: Many buildings are being pulled down and replaced.
  Why was the church treated differently?|The people love it|It is made of stone|It is the newest building|It belongs to the mine|נאמר שהכנסייה אהובה על כל העיירה.
  What did the old woman mean?|Some things can't be replaced|Her windows are broken|She wants a bigger and newer house|The new view is better|את הבית אפשר להזיז, אבל לא את הנוף ואת הזיכרונות.`),

  passage('listen', 12, 'debate', 'A Four-Day Week', 'שבוע עבודה של ארבעה ימים', '🗓️', `
Host: Should we all be working four days a week? With me are Dr. Tamar Gal, an economist, and Eli Stern, who owns a chain of bakeries. Tamar, you're in favor.
Tamar: I am. In several trials, companies cut working hours without cutting salaries, and most of them reported that people got roughly the same amount done. They had shorter meetings, and fewer workers were ill.
Host: Eli, you're shaking your head.
Eli: Because those are mostly offices. I can't bake five days' bread in four days. If my workers stay home on Thursday, I have to hire somebody else for Thursday, and bread becomes more expensive.
Tamar: That's a fair point. I'm not claiming that it suits every business in the same way. But you told me before the program that you can't find enough bakers. Perhaps a shorter week would attract them.
Eli: Perhaps. Or they would use the free day to work for my competitor!
Tamar: Some would. Nevertheless, most people in the trials used the extra day to sleep, to see their families and to go to the doctor.
Host: Would you be willing to try it, Eli?
Eli: In one bakery, for three months. If the bread is still warm and I'm not bankrupt, invite me again.`, `
  What did the trials show, according to Tamar?|The same work was done in less time|Salaries went down|Meetings became longer|Most of the companies lost money|נאמר: people got roughly the same amount done.
  What is Eli's main argument?|It doesn't suit businesses like his|Workers are lazy|Offices should close|Bread is already too expensive|הוא אומר שהניסויים נעשו בעיקר במשרדים, ואי אפשר לאפות כך לחם.
  How does Tamar react to his argument?|She partly agrees|She ignores it|She gets angry|She changes her opinion completely|היא אמרה: That's a fair point, אבל המשיכה לטעון את שלה.
  What problem does Eli have in his business?|A lack of bakers|Too many workers|Cold bread|High rent|תמר הזכירה שהוא לא מוצא מספיק אופים.
  What does Eli agree to at the end?|A limited trial|Closing on Thursdays|Raising salaries|Selling a bakery|הוא מוכן לנסות במאפייה אחת, לשלושה חודשים.`),
  passage('listen', 12, 'graduation', 'A Graduation Speech', 'נאום בטקס הסיום', '🎓', `
Speaker: Dear graduates, parents and teachers. When the principal asked me to speak, I assumed that she had confused me with somebody else. I was not a good student here. My math teacher, who is sitting in the second row, can confirm that.
Speaker: People who stand where I'm standing usually tell you to follow your dreams. I'd like to suggest something different, because at eighteen I didn't have a dream. I had a summer job in a garage, and I was ashamed of it.
Speaker: But I noticed that I liked listening to engines. You can hear what's wrong before you see it. Years later, somebody asked me whether the same could be done with the human heart. Today our small device listens to hearts in forty countries, in places where the nearest doctor is a day's journey away.
Speaker: I didn't follow a dream. I followed something that made me curious, and I was too stubborn to stop.
Speaker: So if you know exactly what you want, congratulations. And if you don't, please don't panic. Pay attention to what you're doing when you forget to look at your phone. That's probably it.
Speaker: And be kind to your math teacher. You may need her one day. I did. She works for us now.`, `
  What was the speaker like as a student?|Not very successful|The best in class|Famous for his dreams|Interested in medicine|נאמר: I was not a good student here.
  How did the speaker feel about the garage job?|Embarrassed|Proud|Bored|Frightened|נאמר: I was ashamed of it.
  What does the device do?|It listens to hearts|It repairs engines|It teaches math|It finds doctors|נאמר: our small device listens to hearts.
  What advice does the speaker give?|Follow your curiosity|Follow your dreams|Stop using phones|Study harder|הדובר אומר שהוא לא הלך אחרי חלום, אלא אחרי מה שסקרן אותו.
  What is surprising about the math teacher?|She works for the speaker's company|She invented the device|She isn't at the ceremony|She didn't remember the speaker|נאמר בסוף: She works for us now.`),
  passage('listen', 12, 'science', 'The Quiet Planet', 'הכוכב השקט', '🔇', `
Host: Professor Amir, you record silence for a living. Is there any left?
Professor: Very little. A few years ago I went to a forest that's a two-day walk from the nearest road. In twenty-four hours of recording, there were eleven planes.
Host: But why does it matter? Animals can live with a bit of noise, can't they?
Professor: Some can. Certain birds in cities have started singing higher, so that they can be heard above the traffic. Others simply leave. And in the sea it's worse, since whales depend on sound to find each other. The noise of a ship is to a whale what thick fog is to a driver.
Host: Is there anything optimistic you can tell us?
Professor: Actually, yes. Noise isn't like plastic. If you throw a bottle into the sea, it will still be there long after you've died. If you turn off an engine, the noise is gone within a second. In the spring of 2020, when traffic stopped in many places, people heard birds that they thought had disappeared. They had been there all along.
Host: So what should we do?
Professor: Ships could slow down, for a start. And the rest of us could go outside, and for five minutes, say nothing at all.`, `
  What does the example of the eleven planes show?|Real silence is hard to find|The forest is near an airport|Recording equipment is expensive|Planes are getting quieter|גם יומיים הליכה מהכביש, נשמעו אחד עשר מטוסים ביממה.
  How have some city birds changed?|They sing higher|They sing at night only|They have stopped singing|They fly further|נאמר: have started singing higher, כדי שישמעו אותן מעל התנועה.
  Why does the professor compare noise to fog?|Whales use sound the way drivers use sight|Ships cause fog|Whales can't see|Drivers don't hear whales when it is foggy|הרעש מונע מהלווייתן למצוא את הדרך, כמו ערפל לנהג.
  Why is noise different from plastic?|It disappears immediately|It is more dangerous|It is much easier to see|It stays in the sea|נאמר: the noise is gone within a second.
  What did people discover in the spring of 2020?|The birds had never left|New birds had arrived|Traffic makes birds sing|Birds prefer cities|נאמר: They had been there all along.`),
]
