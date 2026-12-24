// Extra scenario dialogues. addDialog(topic, level, {zh, en}, lines) — one line per turn: "A | English | 中文".
addDialog("food", "inter", { zh: "帶外國朋友逛夜市", en: "Taking a Foreign Friend to a Night Market" }, `
A | Welcome to the night market! This is where locals come for dinner and snacks. | 歡迎來到夜市！這裡是在地人吃晚餐和小吃的地方。
B | Wow, it's so crowded and everything smells amazing. Where do we start? | 哇，人好多，而且每樣東西都好香。我們從哪裡開始？
A | Let's walk around first and share a few small things, so you can try more. | 我們先逛一圈，每樣點一點大家分著吃，這樣你可以多吃幾種。
B | Good idea. Is there anything I should know before we eat? | 好主意。吃之前有什麼我該知道的嗎？
A | Do you have any allergies, or anything you don't eat? | 你有沒有過敏，或什麼東西不吃？
B | No allergies, but I can't handle very spicy food. | 沒有過敏，不過我不太能吃很辣的。
A | No problem. Let's start with this: it's an oyster omelet. | 沒問題。先來這個：這是蚵仔煎。
B | Oysters in an omelet? That's new to me. What's the sauce on top? | 蚵仔加在煎蛋裡？我第一次看到。上面的醬是什麼？
A | It's a sweet and slightly sour sauce. Try a bite with some oyster. | 是一種甜甜、微酸的醬。夾一口連蚵仔一起吃吃看。
B | Hmm, it's chewy and a bit sweet. I actually like it! | 嗯，口感QQ的，有點甜。我還蠻喜歡的！
A | Next, you have to try stinky tofu. Don't let the smell scare you. | 接下來你一定要試試臭豆腐，別被味道嚇到。
B | Okay, I'm brave. Wow, it's crispy outside and soft inside. | 好，我勇敢一點。哇，外酥內嫩耶。
A | Eat it with the pickled cabbage on the side. It cuts the grease. | 配旁邊的泡菜一起吃，可以解膩。
B | That's a great combination. What's that long line over there? | 這搭配太棒了。那邊大排長龍的是什麼？
A | That's the famous fried chicken stand. The line moves fast, so let's join it. | 那是很有名的炸雞排攤，隊伍走得很快，我們去排吧。
B | Sure. By the way, how do I pay? Can I use a credit card? | 好啊。對了，要怎麼付錢？可以刷卡嗎？
A | Most stalls only take cash, but some accept mobile payment. Don't worry, tonight is my treat. | 大部分攤位只收現金，有些可以用行動支付。別擔心，今晚我請。
B | That's so kind of you. Then I'll buy the bubble tea for dessert. | 你人真好。那甜點的珍奶我來買。
A | Deal! And please throw your trash in the bins. There aren't many, so keep it until you find one. | 一言為定！還有垃圾請丟垃圾桶，桶子不多，找到前先拿著。
B | Got it. This is the best food tour I've ever had. Thanks for showing me around! | 了解。這是我吃過最棒的美食之旅，謝謝你帶我逛！
`);

addDialog("education", "basic", { zh: "在書店找書", en: "Finding a Book at the Bookstore" }, `
A | Hi, can I help you find something? | 你好，需要幫你找書嗎？
B | Yes, please. I'm looking for a book called "The Quiet Garden." | 好，麻煩你。我在找一本叫《安靜的花園》的書。
A | Do you know the author's name? | 你知道作者的名字嗎？
B | I think it's Emma Lin. | 我想是艾瑪・林。
A | Let me check. Yes, we have it. It's in the fiction section, on the second floor. | 我查一下。有，我們有這本，在二樓的小說區。
B | Great. Is it in paperback? | 太好了，有平裝本嗎？
A | We only have the hardcover right now. The paperback comes out next month. | 現在只有精裝本，平裝本下個月出。
B | How much is the hardcover? | 精裝本多少錢？
A | It's twenty dollars. Members get ten percent off. | 二十元。會員打九折。
B | I'm not a member. Can I sign up today? | 我不是會員，今天可以辦嗎？
A | Sure, it's free. Just fill out this form at the cashier. | 可以，免費的。在收銀台填這張表就好。
B | Perfect. And could you gift wrap it? It's for my sister. | 太好了。可以幫我包裝成禮物嗎？是要送我妹妹的。
A | Of course. Would you like a bookmark too? It's free. | 當然。要不要再拿一張書籤？免費的。
B | Yes, please. Thank you so much! | 好，謝謝你！
`);

addDialog("health", "inter", { zh: "陪爸爸看醫生（中老年健康）", en: "Taking Dad to the Doctor" }, `
A | Good morning. What brings you in today? | 早安，今天哪裡不舒服？
B | I'm here with my father. He's been feeling dizzy when he stands up. | 我陪我爸爸來。他站起來的時候會頭暈。
A | How long has this been going on? | 這情況多久了？
B | About two weeks. He almost fell in the bathroom last night. | 大約兩個禮拜。他昨晚在浴室差點跌倒。
A | I'm glad he's okay. Is he taking any medication right now? | 還好他沒事。他現在有在吃什麼藥嗎？
B | Yes, pills for high blood pressure and diabetes. Here's the list. | 有，高血壓和糖尿病的藥。這是藥單。
A | Thanks. Sometimes blood pressure medicine can drop it too low. Let me check it lying down and standing. | 謝謝。降血壓的藥有時會讓血壓降太低，我量一下他躺著和站著的血壓。
B | Could that be the reason he's been so tired lately? | 這會是他最近這麼累的原因嗎？
A | It's possible. I'll also order a blood test to check his blood sugar and kidneys. | 有可能。我也會開抽血檢查，看看他的血糖和腎功能。
B | Should we change anything at home? | 我們在家需要做什麼調整嗎？
A | Ask him to stand up slowly, drink enough water, and add grab bars in the bathroom. | 請他慢慢站起來、多喝水，並在浴室加裝扶手。
B | Okay. And should he stop his medicine? | 好的。那他要停藥嗎？
A | No, please don't stop it on your own. I'll adjust the dose after we see the results. | 不，請不要自己停藥。等報告出來我再調整劑量。
B | Got it. When should we come back? | 了解。我們什麼時候回診？
A | Come back in one week. If he faints or has chest pain, go to the ER right away. | 一週後回診。如果他昏倒或胸痛，馬上去急診。
B | Thank you, doctor. That really helps. | 謝謝醫生，這真的很有幫助。
`);

// Job interview scenario dialogues (10 x 20 lines)
addDialog("interview", "basic", { zh: "咖啡店兼職面試", en: "A Part-Time Job Interview at a Café" }, `
A | Hi, are you Kevin? I'm Lisa, the store manager. | 嗨，你是凱文嗎？我是店長麗莎。
B | Yes, hi Lisa. Thank you for seeing me today. | 是的，麗莎你好。謝謝你今天跟我見面。
A | Please have a seat. Would you like some water? | 請坐。要喝點水嗎？
B | No, thank you. I'm fine. | 不用了，謝謝，我很好。
A | So, why do you want to work at our café? | 那麼，你為什麼想來我們咖啡店工作？
B | I come here often, and I love the friendly atmosphere. | 我常來這裡，很喜歡這裡友善的氣氛。
A | Have you ever made coffee before? | 你以前煮過咖啡嗎？
B | Only at home, but I watch a lot of videos and I learn fast. | 只在家裡煮過，不過我看了很多影片，而且學得很快。
A | That's okay. We'll train you. What days can you work? | 沒關係，我們會訓練你。你哪幾天可以上班？
B | I'm free on weekends and on Wednesday afternoons. | 我週末和週三下午有空。
A | Our weekend shift starts at seven in the morning. Is that okay? | 我們週末的班早上七點開始，可以嗎？
B | Yes, I'm an early riser. That's no problem. | 可以，我很早起，沒問題。
A | Great. The pay is 200 dollars an hour, plus tips. | 很好。時薪 200 元，另外有小費。
B | That sounds good. Do staff get free drinks? | 聽起來不錯。員工有免費飲料嗎？
A | Yes, one free drink per shift and half price on food. | 有，每班一杯免費飲料，餐點半價。
B | Nice! Do I need to wear a uniform? | 太好了！需要穿制服嗎？
A | We give you an apron. Just wear black pants and comfortable shoes. | 我們會發圍裙給你，你穿黑色長褲和好走的鞋就好。
B | Got it. When will I hear from you? | 了解。我什麼時候會收到通知？
A | Can you come in on Saturday for a trial shift? | 你週六可以來試做一班嗎？
B | Absolutely. See you on Saturday! | 當然可以。週六見！
`);

addDialog("interview", "basic", { zh: "便利商店夜班面試", en: "Interviewing for a Night Shift at a Convenience Store" }, `
A | Good evening. You're here about the night shift, right? | 晚安。你是來應徵夜班的，對嗎？
B | Yes. I saw the sign on the door. | 對，我看到門上貼的告示。
A | The shift is from 11 p.m. to 7 a.m. Can you stay awake all night? | 班是晚上十一點到早上七點，你能整晚不睡嗎？
B | Yes. I'm a night owl, so it's not hard for me. | 可以，我是夜貓子，對我來說不難。
A | Have you worked in a store before? | 你以前在店裡工作過嗎？
B | Yes, I worked at a supermarket for one year. | 有，我在超市做過一年。
A | What did you do there? | 你在那裡做什麼？
B | I worked the cash register and stocked the shelves. | 我負責收銀和補貨上架。
A | Good. At night we also clean the store and check deliveries. | 很好。晚上我們還要打掃店面、點收進貨。
B | That's fine. I don't mind cleaning. | 沒問題，我不介意打掃。
A | Sometimes drunk customers come in. How would you handle that? | 有時候會有喝醉的客人進來，你會怎麼處理？
B | I'd stay calm and polite, and call the police if there's danger. | 我會保持冷靜、有禮貌，有危險就報警。
A | That's the right answer. Safety comes first. | 這是正確答案，安全第一。
B | Is there a break during the night? | 晚上有休息時間嗎？
A | Yes, you get a one-hour break around 3 a.m. | 有，凌晨三點左右可以休息一小時。
B | And is the night shift paid more? | 夜班薪水比較高嗎？
A | Yes, there's an extra 30 dollars an hour for night work. | 對，夜班每小時多 30 元。
B | Great. I can start next Monday. | 太好了，我下週一就可以開始。
A | Perfect. Bring your ID and bank book on your first day. | 很好。第一天帶身分證和存摺來。
B | I will. Thank you very much! | 我會的，非常謝謝你！
`);

addDialog("interview", "basic", { zh: "接到錄取電話", en: "Getting the Job Offer Call" }, `
A | Hello, is this Mia Wang? | 喂，請問是王米亞嗎？
B | Yes, speaking. | 是，我就是。
A | Hi Mia, this is David from Sunny Bakery. We met last Tuesday. | 嗨米亞，我是陽光麵包店的大衛，我們上週二見過面。
B | Oh, hi David! Nice to hear from you. | 噢，嗨大衛！很高興接到你的電話。
A | I have good news. We'd like to offer you the job. | 我有好消息，我們想錄用你。
B | Really? That's wonderful! Thank you so much! | 真的嗎？太棒了！非常謝謝你！
A | You're welcome. Can you start on the first of next month? | 不客氣。你下個月一號可以開始上班嗎？
B | Yes, I can. What time should I come in? | 可以。我應該幾點到？
A | Please come at 8 a.m. on your first day. | 第一天請早上八點到。
B | Okay. Where should I go when I arrive? | 好。到的時候要去哪裡？
A | Use the back door and ask for Jenny. She'll train you. | 走後門，找珍妮，她會帶你。
B | Should I bring anything? | 我需要帶什麼嗎？
A | Bring your ID and a photo for your staff card. | 帶身分證和一張照片做員工證。
B | No problem. Will I get a contract? | 沒問題。會有合約嗎？
A | Yes, we'll sign it on your first day. Please read it carefully. | 會，第一天簽。請仔細看。
B | I will. And what about the uniform? | 我會的。那制服呢？
A | We'll give you two shirts and a hat. | 我們會給你兩件上衣和一頂帽子。
B | Great. I'm really excited to join the team. | 太好了。我真的很期待加入團隊。
A | We're excited too. See you on the first! | 我們也很期待。一號見！
B | See you then. Thanks again, David! | 到時見。再次謝謝你，大衛！
`);

addDialog("interview", "inter", { zh: "電話初篩面試", en: "A Phone Screening with a Recruiter" }, `
A | Hi, is this Jason Lee? This is Karen from ABC Tech's HR team. | 嗨，請問是李傑森嗎？我是 ABC 科技人資部的凱倫。
B | Yes, hi Karen. Thanks for calling. | 是的，凱倫你好，謝謝你打來。
A | Is now still a good time to talk for about fifteen minutes? | 現在還方便聊十五分鐘左右嗎？
B | Yes, it's a good time. | 方便，現在可以。
A | Great. Could you give me a quick overview of your background? | 很好。可以簡單介紹一下你的背景嗎？
B | Sure. I've worked in IT support for four years, mostly at a logistics company. | 好的。我做 IT 支援四年了，大部分在一家物流公司。
A | What made you apply for our help desk lead position? | 你為什麼應徵我們的服務台主管職位？
B | I've been training new team members, and I'm ready to take on a leadership role. | 我一直在帶新進同仁，已經準備好擔任主管角色。
A | How many tickets does your team handle each day? | 你們團隊每天處理多少張工單？
B | About two hundred, and we resolve most of them within four hours. | 大約兩百張，大部分在四小時內解決。
A | Impressive. Are you comfortable supporting users in English? | 很厲害。你可以用英文支援使用者嗎？
B | Yes, about a third of our users are overseas, so I use English every day. | 可以，我們大約三分之一的使用者在海外，所以我每天都用英文。
A | What are your salary expectations for this role? | 這個職位你的期望薪資是多少？
B | I'm looking for around 60,000 a month, but I'm open to discussion. | 我希望月薪六萬左右，但可以再談。
A | That's within our range. What's your notice period? | 這在我們的範圍內。你的離職預告期是多久？
B | One month. | 一個月。
A | Good. The next step is a video interview with the IT manager. | 好的。下一步是跟 IT 經理視訊面試。
B | Sounds great. Could you tell me what that interview will focus on? | 太好了。可以告訴我那場面試會著重在哪些方面嗎？
A | Mostly technical questions and how you'd lead the team. I'll email you some time slots. | 主要是技術問題和你會怎麼帶團隊。我會把可以的時段寄給你。
B | Thank you, Karen. I look forward to it. | 謝謝你，凱倫，我很期待。
`);

addDialog("interview", "inter", { zh: "視訊面試出狀況", en: "Technical Problems in a Video Interview" }, `
A | Hi Sophie, can you hear me? | 嗨蘇菲，聽得到我嗎？
B | Yes, but your video is frozen. | 聽得到，但你的畫面卡住了。
A | Sorry about that. Is it better now? | 抱歉，現在好一點了嗎？
B | Yes, now I can see you clearly. | 好了，現在看得很清楚。
A | Great. Let's start. Tell me about your current role. | 很好，我們開始吧。說說你現在的工作。
B | I'm a marketing coordinator. I plan events and manage our social media. | 我是行銷專員，負責規劃活動和管理社群媒體。
A | Sorry, you cut out for a second. Could you repeat the last part? | 抱歉，你剛剛斷了一下，可以再說一次最後那段嗎？
B | Of course. I said I manage our social media accounts. | 當然。我說我負責管理社群帳號。
A | Thanks. What results are you most proud of? | 謝謝。你最自豪的成果是什麼？
B | Last year, our Instagram followers doubled, and event sign-ups rose by 40 percent. | 去年我們的 IG 追蹤數翻倍，活動報名人數增加了 40%。
A | How did you achieve that? | 你是怎麼做到的？
B | We posted short videos three times a week and worked with local influencers. | 我們每週發三次短影音，並跟在地網紅合作。
A | Sounds effective. There's some background noise on your side. | 聽起來很有效。你那邊有點背景噪音。
B | I'm sorry, that's construction next door. Let me close the window. | 抱歉，是隔壁在施工，我把窗戶關起來。
A | Thanks, that's much better. Do you have any questions for me? | 謝謝，好多了。你有什麼問題想問我嗎？
B | Yes. How does the marketing team work with the sales team? | 有。行銷團隊和業務團隊怎麼合作？
A | We have a joint meeting every Monday to plan campaigns together. | 我們每週一開聯合會議，一起規劃活動。
B | That sounds great. What are the next steps? | 聽起來很好。下一步是什麼？
A | We'll get back to you by Friday. Thanks for your patience with the technical issues. | 我們週五前會回覆你。謝謝你對技術問題的耐心。
B | No problem at all. Thank you for your time! | 一點都不麻煩，謝謝你撥空！
`);

addDialog("interview", "inter", { zh: "行為面試題（STAR 回答）", en: "Answering Behavioral Questions" }, `
A | Tell me about a time you had to deal with an angry customer. | 說說你處理生氣客人的經驗。
B | Sure. A customer's order was delayed by a week, and he called me very upset. | 好的。有位客人的訂單延遲了一週，他打電話來非常生氣。
A | What did you do? | 你怎麼做？
B | First, I listened without interrupting and apologized for the delay. | 首先，我不打斷地聽他說，並為延遲道歉。
A | And then? | 然後呢？
B | I checked the shipment and found it was stuck at customs. | 我查了貨運，發現卡在海關。
A | How did you solve it? | 你怎麼解決？
B | I worked with our logistics team to speed it up and gave him a discount on his next order. | 我跟物流團隊合作加快處理，並給他下一張訂單折扣。
A | What was the result? | 結果呢？
B | He got the order two days later, and he's still one of our regular customers. | 他兩天後收到貨，現在仍是我們的常客。
A | Good. Now tell me about a time you disagreed with a teammate. | 很好。現在說說你跟隊友意見不合的經驗。
B | A coworker wanted to cut testing to meet a deadline, but I was worried about quality. | 有位同事想為了趕期限減少測試，但我擔心品質。
A | How did you handle it? | 你怎麼處理？
B | I suggested we test only the most important features first and finish the rest after launch. | 我建議先測最重要的功能，其餘上線後再補。
A | Did your coworker agree? | 你同事同意嗎？
B | Yes. We met the deadline, and there were no major bugs. | 同意。我們趕上期限，也沒有重大錯誤。
A | What did you learn from that? | 你從中學到什麼？
B | That a compromise is often better than proving who's right. | 折衷往往比證明誰對更好。
A | That's a good lesson. You give very clear examples. | 這是很好的一課。你舉的例子很清楚。
B | Thank you. I try to prepare real stories before interviews. | 謝謝，我面試前都會準備真實的例子。
`);

addDialog("interview", "inter", { zh: "談錄取條件與福利", en: "Discussing the Offer and Benefits" }, `
A | Hi Daniel, thanks for coming back in. We'd like to offer you the position. | 嗨丹尼爾，謝謝你再來一趟。我們想錄用你。
B | Thank you! I'm very happy to hear that. | 謝謝！聽到這個消息我很開心。
A | The starting salary is 52,000 a month. | 起薪是每月五萬二。
B | Thank you. Could you tell me more about the benefits? | 謝謝。可以多說一點福利嗎？
A | You'll get labor and health insurance, a year-end bonus, and 10 days of annual leave. | 你會有勞健保、年終獎金和十天特休。
B | How is the year-end bonus calculated? | 年終獎金怎麼計算？
A | It's usually two months' salary, depending on company performance. | 通常是兩個月薪水，視公司營運狀況而定。
B | I see. Is there any flexibility on the base salary? | 了解。底薪有調整空間嗎？
A | What did you have in mind? | 你希望多少？
B | Based on my experience and the market rate, I was hoping for 56,000. | 根據我的經驗和市場行情，我希望是五萬六。
A | I can't promise that, but I'll talk to my manager. | 我沒辦法保證，但我會跟主管討論。
B | Thank you. I'd also like to ask about working from home. | 謝謝。我也想問在家工作的事。
A | After the three-month probation, you can work from home two days a week. | 三個月試用期後，每週可以在家工作兩天。
B | That's great. Is there a training budget? | 太好了。有訓練預算嗎？
A | Yes, each employee gets 20,000 a year for courses or certifications. | 有，每位員工每年有兩萬元可以上課或考證照。
B | That's very generous. When do you need my answer? | 很大方。你們需要我什麼時候回覆？
A | Could you let us know by next Wednesday? | 下週三前可以告訴我們嗎？
B | Sure. Could you send me the offer in writing as well? | 可以。也可以把錄取條件以書面寄給我嗎？
A | Of course. I'll email it to you this afternoon. | 當然，我今天下午寄給你。
B | Thank you. I'll review it and get back to you soon. | 謝謝，我看過後會盡快回覆。
`);

addDialog("interview", "adv", { zh: "主管職終面：與總經理對談", en: "Final Round with the General Manager" }, `
A | Thanks for making it to the final round. I've read the panel's notes, so let's go a bit deeper. | 謝謝你進到最後一關。我看過面試小組的紀錄，我們聊得深入一點。
B | Thank you. I appreciate the chance to meet you in person. | 謝謝，很高興有機會當面見到您。
A | Our sales have been flat for two years. What would you do in your first ninety days? | 我們業績已經兩年持平。你上任前九十天會做什麼？
B | I'd start by listening: meeting key clients, the sales team, and product, to understand why growth stalled. | 我會先傾聽：拜訪重要客戶、業務團隊和產品部門，了解成長停滯的原因。
A | And if the answer is that our product is simply outdated? | 如果答案是我們的產品就是過時了呢？
B | Then I'd be honest about it and build a case for investment, backed by customer data. | 那我會坦白說，並用客戶數據建立投資提案。
A | You'd be inheriting a team where two senior people applied for this job. | 你會接手一個團隊，裡面有兩位資深同仁也應徵了這個職位。
B | I'd meet them one-on-one early, acknowledge their experience, and give them real ownership. | 我會盡早跟他們一對一談，肯定他們的經驗，並給他們真正的主導權。
A | What if one of them keeps undermining you? | 如果其中一位一直扯你後腿呢？
B | I'd address it directly and privately, set clear expectations, and document the follow-up. | 我會私下直接處理，設定明確期望，並記錄後續追蹤。
A | Tell me about a strategy of yours that didn't work. | 說說你有哪個策略沒有成功。
B | I pushed a premium pricing model too early, and we lost two mid-sized clients. | 我太早推高價方案，結果流失了兩家中型客戶。
A | What did you change afterward? | 之後你改了什麼？
B | We introduced tiered pricing, won one client back, and now I pilot big changes with a small group first. | 我們推出分級定價，挽回一家客戶，現在重大改變我都會先小規模試行。
A | Why are you leaving a stable role for a company that's struggling? | 你為什麼要離開穩定的工作，來一家正在掙扎的公司？
B | Because turnarounds are where I've had the most impact, and I believe in your product's core. | 因為轉型期是我最能發揮影響力的時候，而且我相信你們產品的核心價值。
A | That's a good answer. What questions do you have for me? | 好答案。你有什麼問題想問我？
B | How much freedom would I have to restructure the team and the budget? | 我在調整團隊和預算上會有多大的自主權？
A | Within the first year, you'd have full authority, as long as we agree on the targets. | 第一年內，只要我們對目標有共識，你有完全的決定權。
B | That's exactly what I was hoping to hear. Thank you for your candor. | 這正是我希望聽到的，謝謝您的坦誠。
`);

addDialog("interview", "adv", { zh: "談薪與比較兩份錄取", en: "Negotiating with a Competing Offer" }, `
A | Hi Rachel, I hear you have some thoughts on our offer. | 嗨瑞秋，聽說你對我們的錄取條件有些想法。
B | Yes. First, I want to say I'm genuinely excited about the role and the team. | 對。首先我想說，我真的很期待這個職位和團隊。
A | We're glad to hear that. What's on your mind? | 很高興聽到這樣說。你在想什麼？
B | I've received another offer with a base salary about 15 percent higher. | 我收到另一份錄取，底薪大約高 15%。
A | I see. Can you share which part of the package matters most to you? | 了解。可以說說整體條件中你最在意哪部分嗎？
B | Base salary is important, but long-term growth matters more. | 底薪很重要，但長期發展更重要。
A | Our base is fairly fixed for this level, but there may be room elsewhere. | 這個職級的底薪相當固定，但其他地方可能有空間。
B | Would a signing bonus or additional stock options be possible? | 有可能給簽約獎金或額外的股票選擇權嗎？
A | I could likely get approval for a one-time signing bonus. | 一次性的簽約獎金我應該能爭取到核准。
B | That would help close the gap. What about the performance review timing? | 那能縮小差距。績效考核的時間呢？
A | Normally it's after twelve months. | 通常是滿十二個月後。
B | Could we agree on a review at six months, with a salary adjustment if I meet the targets? | 我們能否約定六個月考核，達標就調薪？
A | That's reasonable. I'll need to put the targets in writing. | 這很合理，我需要把目標寫成書面。
B | That works for me. Clear targets help both sides. | 我可以接受，明確的目標對雙方都好。
A | If we can do the bonus and the six-month review, are you ready to accept? | 如果我們能給簽約獎金和六個月考核，你準備好接受了嗎？
B | If those are confirmed in the written offer, yes, I'd be happy to accept. | 如果這些都寫進書面錄取通知，是的，我很樂意接受。
A | Great. I'll go back to the hiring manager today. | 很好，我今天就回去跟用人主管談。
B | Thank you for working with me on this. I know these conversations aren't always easy. | 謝謝你願意跟我一起談，我知道這種對話不一定容易。
A | Not at all. It shows you know your value. | 一點也不會，這表示你知道自己的價值。
B | I appreciate that. I look forward to your update. | 謝謝你這樣說，期待你的消息。
`);

addDialog("interview", "adv", { zh: "被拒後請求回饋", en: "Asking for Feedback After a Rejection" }, `
A | Hi Tom, thanks for taking my call. I know you've already sent the decision. | 嗨湯姆，謝謝你接我電話。我知道你已經寄出結果了。
B | Of course, Grace. I'm sorry it wasn't better news. | 當然，葛蕾絲。很抱歉不是好消息。
A | I'm disappointed, but I'd really value any feedback you can share. | 我很失望，但非常希望能聽聽你的回饋。
B | I'm happy to. Honestly, it was a very close decision. | 很樂意。老實說，這是很接近的決定。
A | That's good to know. What tipped the balance? | 很高興知道這點。最後是什麼讓結果傾向另一邊？
B | The other candidate had more hands-on experience with large-scale data migration. | 另一位候選人在大規模資料轉移上有更多實務經驗。
A | That makes sense. Was there anything in how I answered that held me back? | 這說得通。我回答的方式有沒有扣分的地方？
B | Your answers were strong, but sometimes you said "we" so much that it was hard to see your own role. | 你的回答很好，但有時一直說「我們」，比較難看出你個人的角色。
A | That's really helpful. I'll be more specific about my own contributions. | 這很有幫助，我會更具體說明自己的貢獻。
B | Also, the case study was good, but you could have explained your assumptions earlier. | 另外，案例分析不錯，但你可以更早說明你的假設。
A | I see. I jumped into the numbers too quickly. | 了解，我太快跳進數字了。
B | Exactly. Walking us through your thinking first would have helped. | 沒錯，先帶我們了解你的思路會更好。
A | Thank you for being so candid. Would you consider me for future openings? | 謝謝你這麼坦白。未來有職缺時會考慮我嗎？
B | Definitely. The team liked you, and we may open a similar role next quarter. | 一定會。團隊很喜歡你，我們下一季可能會開類似的職位。
A | I'd love to stay in touch. May I connect with you on LinkedIn? | 我很想保持聯絡，可以在 LinkedIn 加你嗎？
B | Please do. I'll let you know if something comes up. | 請加。有機會我會通知你。
A | In the meantime, I'll take a course on data migration to close that gap. | 這段期間，我會去上資料轉移的課來補足不足。
B | That's a great idea. It will make you an even stronger candidate. | 好主意，這會讓你成為更有競爭力的人選。
A | Thanks again, Tom. This conversation was really valuable. | 再次謝謝你，湯姆，這次談話很有價值。
B | My pleasure, Grace. Best of luck, and I hope we work together soon. | 不客氣，葛蕾絲。祝你好運，希望很快能一起共事。
`);

addDialog("interview", "inter", { zh: "面試時被問期望薪資", en: "When the Interviewer Asks About Salary" }, `
A | Before we wrap up, what are you looking for in terms of salary? | 結束前，你對薪資的期望是多少？
B | I'd like to learn more about the role first. Could you share the budgeted range? | 我想先多了解這個職位。可以分享一下預算的範圍嗎？
A | Sure. For this position, it's 55,000 to 68,000 a month. | 當然。這個職位是每月五萬五到六萬八。
B | Thank you. Is that monthly figure for twelve months, or is there a guaranteed year-end bonus? | 謝謝。那是以十二個月計算，還是有保障的年終獎金？
A | We pay fourteen months: twelve months of salary plus two months of guaranteed bonus. | 我們發十四個月：十二個月薪水加兩個月保障年終。
B | That's helpful. Are there any other bonuses on top of that? | 這很有幫助。另外還有其他獎金嗎？
A | There's a performance bonus and profit sharing, depending on the year. | 還有績效獎金和員工分紅，視年度而定。
A | Great. And what's your current salary, if you don't mind me asking? | 好的。方便問一下你目前的薪水嗎？
B | I'm currently at about 1.2 million a year, including bonuses. | 我目前含獎金年薪大約一百二十萬。
A | So what number would make you seriously consider a move? | 那多少數字會讓你認真考慮轉職？
B | Based on the range you shared, I'm looking at 65,000 to 68,000 a month. | 根據你提供的範圍，我希望每月六萬五到六萬八。
A | That's at the top of our range. Can you tell me why? | 那在我們範圍的上緣。可以說說原因嗎？
B | I have five years in testing, and I can lead a project from day one. | 我有五年測試經驗，第一天就能帶專案。
A | Fair enough. Is the number flexible? | 有道理。這個數字有彈性嗎？
B | Somewhat. If the growth path and the benefits are strong, I'm open to discussing it. | 有一些。如果發展路線和福利夠好，我願意討論。
A | Good to know. How soon could you start if we made an offer? | 了解。如果我們錄取，你多快能到職？
B | I'd need to give one month's notice, so about four to five weeks. | 我需要提前一個月離職通知，大約四到五週。
A | That works. I'll share your expectations with the hiring manager. | 可以。我會把你的期望轉達給用人主管。
B | Thank you. I look forward to hearing about the next steps. | 謝謝，期待後續的消息。
`);

addDialog("interview", "adv", { zh: "確認職等與薪資級距", en: "Clarifying the Job Level and Salary Band" }, `
A | Thanks for joining the call. I'd like to walk you through the offer. | 謝謝你上線。我想跟你說明錄取條件。
B | Thank you. Before the numbers, could you tell me what job level the offer is at? | 謝謝。在談數字前，可以告訴我這份錄取是哪個職等嗎？
A | It's a grade 7, which is our mid-level engineer grade. | 是第七職等，也就是我們的中階工程師職等。
B | I see. What's the salary band for grade 7? | 了解。第七職等的薪資級距是多少？
A | It's 60,000 to 80,000 a month, and your offer is 66,000. | 每月六萬到八萬，你的報價是六萬六。
B | So that's below the midpoint of the band. | 所以是低於級距的中位數。
A | Yes. New hires usually start a bit below the midpoint. | 對，新進人員通常從中位數稍低一點開始。
B | I understand. But given my five years of experience, I believe I'm closer to a senior level. | 我理解。但以我五年的經驗，我認為比較接近資深職等。
A | What makes you see it that way? | 你為什麼這樣認為？
B | In my current role, I already lead projects and train new engineers. | 我現在的職位已經在帶專案、訓練新進工程師。
A | That's useful to know. Grade 8 would mean higher expectations, though. | 這點很有用。不過第八職等的期望也會更高。
B | I'm comfortable with that. I'd rather start at the right level than get a higher number at a lower one. | 我可以接受。我寧願職等對，也不要低職等拿較高的數字。
A | I can't promise grade 8 right now, but I'll ask the hiring manager. | 我現在無法保證第八職等，但我會問用人主管。
B | Thank you. If the level is fixed, could we revisit it after six months? | 謝謝。如果職等已經固定，可以六個月後再評估嗎？
A | That's possible. We could put a level review in your offer letter. | 有可能。我們可以把職等評估寫進錄取通知。
B | That would be great. How long does it usually take to move up a level? | 那就太好了。通常要多久才能升一個職等？
A | Usually two to three years, but strong performers can move faster. | 通常兩到三年，但表現好的人可以更快。
B | And is there a separate track for individual contributors? | 不帶人的專業職有獨立的晉升路線嗎？
A | Yes. You can grow to principal engineer without managing people. | 有。你可以不帶人，一路升到首席工程師。
B | That's exactly what I wanted to hear. I look forward to the updated offer. | 這正是我想聽到的。期待更新後的錄取條件。
`);

addDialog("interview", "inter", { zh: "面試結束時詢問後續流程", en: "Asking About Next Steps at the End of an Interview" }, `
A | That's all the questions I have. Do you have any questions for us? | 我的問題就到這裡。你有什麼問題想問我們嗎？
B | Yes, thank you. Could you tell me about the next steps in the process? | 有的，謝謝。可以說明一下接下來的流程嗎？
A | Sure. We're interviewing a few more candidates this week. | 當然。我們這週還會再面試幾位應徵者。
B | I see. How many more rounds are there? | 了解。後面還有幾輪面試？
A | Just one more. The final round is with the department head and someone from HR. | 只剩一輪。最後一輪是跟部門主管和人資面談。
B | Will that be in person or online? | 那會是現場還是線上？
A | In person, at our Hsinchu office. It usually takes about an hour. | 現場，在我們新竹辦公室，通常大約一小時。
B | Great. Is there anything I should prepare for it? | 好的。有什麼需要事先準備的嗎？
A | You may be asked to present a project you've worked on, about ten minutes. | 可能會請你簡報一個你做過的專案，大約十分鐘。
B | Got it. What does the hiring timeline look like? | 了解。整體招募時程大概是怎樣？
A | We hope to make a final decision by the end of the month. | 我們希望在月底前做最後決定。
B | And when can I expect to hear back about this round? | 那這一輪的結果，我大概什麼時候會收到回覆？
A | Within a week. Either way, we'll let you know by email. | 一週內。不論結果如何，我們都會寄信通知你。
B | Is it all right if I follow up if I haven't heard back by then? | 如果到時還沒收到消息，我可以主動追蹤嗎？
A | Of course. You can email me directly. | 當然，可以直接寄信給我。
B | Before I go, do you have any concerns about my fit for the role? | 離開前想請問，您對我是否適合這個職位有任何疑慮嗎？
A | Honestly, you haven't managed a team yet, but your project experience is strong. | 老實說，你還沒帶過團隊，但專案經驗很扎實。
B | Thank you for telling me. I've led cross-team projects, and I'd be happy to talk more about that in the final round. | 謝謝您告訴我。我帶過跨團隊專案，很樂意在最後一輪多談這部分。
A | That would be good. Thanks for coming in today. | 那很好。謝謝你今天過來。
B | Thank you for your time today. I really enjoyed our conversation. | 謝謝您今天撥空，我很喜歡我們的談話。
`);

addDialog("overseas", "inter", { zh: "向人資詢問簽證、居留與報稅協助", en: "Asking HR About Visa, Residence and Tax Support" }, `
A | Hi Kevin, congratulations again on the offer. Do you have any questions before you move to Germany? | 嗨凱文，再次恭喜你錄取。搬去德國前有什麼問題嗎？
B | Yes, quite a few. First, does the company provide visa sponsorship? | 有，還不少。首先，公司有提供簽證擔保嗎？
A | Yes. We'll sponsor your work visa and handle the work permit application. | 有。我們會擔保你的工作簽證，並辦理工作許可申請。
B | Great. What documents do I need for the work visa application? | 太好了。申請工作簽證需要哪些文件？
A | Your passport, degree certificate, a police clearance certificate, and the signed contract. | 護照、學位證書、良民證和簽好的合約。
B | Do the degree certificate and police record need to be translated? | 學位證書和良民證需要翻譯嗎？
A | Yes, and certified as well. Our immigration lawyer will tell you exactly what's needed. | 需要，而且要認證。我們的移民律師會告訴你確切需要什麼。
B | How long does the whole process usually take? | 整個流程通常要多久？
A | About six to eight weeks, so please send the documents as soon as you can. | 大約六到八週，所以請盡快把文件寄來。
B | After I arrive, do I need to apply for a residence permit? | 到了之後，我需要申請居留證嗎？
A | Yes, within 30 days. Our relocation team will book the appointment and go with you. | 要，30 天內。我們的搬遷團隊會幫你預約並陪你去。
B | That's a big help. Can my wife come with me on a dependent visa? | 幫了大忙。我太太可以用依親簽證一起來嗎？
A | Yes, and she'll be allowed to work as well. | 可以，而且她也可以工作。
B | Now, about taxes. Which country will I pay income tax in? | 再來是稅的問題。我要在哪個國家繳所得稅？
A | Since you'll live here more than 183 days, you'll be a tax resident here. | 你會在這裡住超過 183 天，所以會是這裡的稅務居民。
B | Do I still need to file a tax return in Taiwan? | 我還需要在台灣報稅嗎？
A | Possibly, for your first year. That's why we provide a tax advisor for both countries. | 第一年可能要。所以我們提供兩國的稅務顧問。
B | That's reassuring. Is there any relocation assistance for the move itself? | 那讓我安心多了。搬家本身有搬遷協助嗎？
A | You'll get a relocation allowance, a moving company, and one month in a serviced apartment. | 你會有搬遷津貼、搬家公司，以及一個月的服務式公寓。
B | Thank you. Could you send me all of this in writing? | 謝謝。這些可以用書面寄給我嗎？
A | Of course. I'll email you the relocation guide today. | 當然，我今天就把搬遷指南寄給你。
`);

addDialog("overseas", "adv", { zh: "外派美國：與人資談簽證與報稅", en: "A US Assignment: Talking Visas and Taxes with HR" }, `
A | Hi Amy, thanks for meeting me. I've accepted the two-year assignment to our Austin office. | 嗨艾咪，謝謝你跟我見面。我已經接受去奧斯汀辦公室外派兩年。
B | Congratulations, Kevin! Let's go through the visa and tax side so there are no surprises. | 恭喜你，凱文！我們把簽證和稅務的部分過一遍，免得有意外。
A | First, which visa will I be on, an L-1 or an H-1B? | 首先，我會用哪一種簽證，L-1 還是 H-1B？
B | An L-1. You've been with us for more than a year, so you qualify, and there's no lottery. | L-1。你在公司超過一年，符合資格，而且不用抽籤。
A | That's a relief. What do I need to do on my side? | 那就放心了。我這邊需要做什麼？
B | Our immigration lawyer will file the petition. Once it's approved, you book a visa interview at AIT. | 我們的移民律師會遞送申請，核准後你再去 AIT 預約簽證面談。
A | Will the company pay the visa and legal fees? | 公司會付簽證和律師費嗎？
B | Yes, all of them. Your wife and son can apply for L-2 visas at the same time. | 會，全部都付。你太太和兒子可以同時申請 L-2 簽證。
A | Can my wife work in the US on an L-2? | 我太太持 L-2 可以在美國工作嗎？
B | Yes. L-2 spouses are allowed to work, but she should check the latest rules with our lawyer. | 可以，L-2 配偶可以工作，不過最新規定她最好跟我們的律師確認。
A | Great. Now taxes. Will I be a US tax resident in my first year? | 太好了。再來是稅。我第一年會算美國稅務居民嗎？
B | Most likely, under the substantial presence test. That means the US taxes your worldwide income. | 依照實質居留測試，很可能會。這表示美國會對你的全球所得課稅。
A | And Texas has no state income tax, right? | 德州沒有州所得稅，對吧？
B | That's right, but you'll still pay federal tax and FICA. | 對，但你還是要繳聯邦稅和 FICA。
A | Do I need to report my bank accounts in Taiwan? | 我需要申報在台灣的銀行帳戶嗎？
B | If they add up to more than 10,000 dollars, yes. You'll file an FBAR every year. | 如果加起來超過一萬美元就要，每年都要申報 FBAR。
A | That sounds complicated. Will the company pay for a tax firm to prepare my returns? | 聽起來很複雜。公司會付錢請稅務事務所幫我報稅嗎？
B | Yes, for both the US and Taiwan, every year of the assignment. We also have a tax equalization policy. | 會，外派期間每年美國和台灣都會幫你處理。我們也有稅務平衡政策。
A | So I won't pay more tax than I would at home? | 所以我繳的稅不會比留在台灣多？
B | Exactly. We'll gross up your pay if the US tax is higher. | 沒錯。如果美國的稅比較高，我們會把你的薪資加碼補足。
A | That's very reassuring. Could you send me the assignment letter with all of this? | 那讓我安心很多。可以把這些都寫進外派合約寄給我嗎？
B | Of course. You'll have it by Friday. | 當然，星期五前給你。
`);

addDialog("overseas", "inter", { zh: "剛到美國：辦社安號碼和填 W-4", en: "First Week in the US: SSN and W-4" }, `
A | Welcome to Austin, Kevin! How was the flight? | 歡迎來到奧斯汀，凱文！飛行還順利嗎？
B | Long, but fine. Thanks. What do I need to do this week? | 很久，但還好，謝謝。我這週需要做什麼？
A | Two things: apply for your Social Security number and fill out a W-4. | 兩件事：申請社會安全號碼，還有填 W-4。
B | Where do I apply for the Social Security number? | 社會安全號碼要去哪裡申請？
A | At the Social Security office downtown. It's best to wait about ten days after you arrive. | 去市中心的社會安全局。最好入境後等十天左右再去。
B | Why wait? | 為什麼要等？
A | So your arrival record is in the system. Check your I-94 online first and make sure the dates are correct. | 這樣你的入境紀錄才會進系統。先上網查你的 I-94，確認日期正確。
B | OK. What should I bring? | 好的。要帶什麼？
A | Your passport with the L-1 visa, your I-94, and your approval notice. | 有 L-1 簽證的護照、I-94 和核准通知。
B | Can I get paid before I have the number? | 拿到號碼之前可以領薪水嗎？
A | Yes. Payroll can pay you and add the number later. | 可以。薪資部門可以先發薪，之後再補號碼。
B | Good. And what's the W-4 for? | 好。那 W-4 是做什麼的？
A | It tells payroll how much tax to withhold from each paycheck. | 它告訴薪資部門每次發薪要預扣多少稅。
B | My wife isn't working yet. Can I file jointly with her? | 我太太還沒工作。我可以跟她合併報稅嗎？
A | Usually, yes. If she doesn't get an SSN, she can apply for an ITIN when you file. | 通常可以。如果她沒有拿到 SSN，報稅時可以申請 ITIN。
B | The tax firm will help with that, right? | 稅務事務所會幫忙處理，對吧？
A | Yes. Just send them your pay slips and any tax forms from Taiwan. | 對。把薪資單和台灣的稅務文件寄給他們就好。
B | Thanks. One last thing: when are US taxes due? | 謝謝。最後一個問題：美國報稅截止是什麼時候？
A | April 15. You'll get your W-2 from us by the end of January. | 4 月 15 日。我們會在一月底前把 W-2 給你。
B | Got it. Thanks for making this so easy. | 了解。謝謝你讓這一切變得這麼簡單。
`);

addDialog("overseas", "inter", { zh: "在美國看房租公寓", en: "Renting an Apartment in the US" }, `
A | Hi, I'm Kevin. I called yesterday about the one-bedroom apartment. Is it still available? | 嗨，我是凱文。我昨天打電話問過那間一房公寓，還在出租嗎？
B | Yes, it is. Come on in. The rent is 1,600 dollars a month. | 還在，請進。房租是每月 1,600 美元。
A | It's nice and bright. Are utilities included, or do I pay them separately? | 很明亮。水電包含在內，還是另外付？
B | Water and trash are included. You'll set up electricity and internet yourself. | 包含水費和垃圾費。電和網路要你自己申請。
A | I see. How long is the lease? | 了解。租約多長？
B | Twelve months. You'd also pay a security deposit of one month's rent. | 十二個月。另外要付一個月房租的押金。
A | Is there a penalty for breaking the lease early? | 提前解約有違約金嗎？
B | Yes, two months' rent, unless you find someone to take over the lease. | 有，兩個月房租，除非你找到人接手租約。
A | OK. How do I apply? | 好。我要怎麼申請？
B | Fill out the rental application online. There's a 50-dollar application fee for the credit check. | 上網填租屋申請表，有 50 美元的申請費，用來查信用。
A | I just moved here, so I don't have a US credit history yet. | 我剛搬來，還沒有美國的信用紀錄。
B | That's common. Can you show proof of income? | 這很常見。你能提供收入證明嗎？
A | Yes. I can show my offer letter and recent pay slips, and my company can act as a guarantor. | 可以。我可以提供錄取通知和最近的薪資單，公司也可以當保證人。
B | That should work. We may ask for a larger deposit, though. | 這樣應該可以，不過我們可能會要求多一點押金。
A | That's fine. When could I move in? | 沒問題。我什麼時候可以入住？
B | On the 20th. You'd pay prorated rent for the rest of that month. | 20 號。那個月剩下的天數按日計算房租。
A | Do I need renters insurance? | 我需要租屋保險嗎？
B | Yes, the lease requires it. It's usually about 15 dollars a month. | 需要，租約有規定，通常每月大約 15 美元。
A | And who do I call if something needs to be repaired? | 東西壞了要打給誰？
B | Submit a request in the resident app, or call the office for emergencies. | 在住戶 app 上報修，緊急情況就打給管理室。
A | Great. Can we do a walk-through together on move-in day? | 好的。入住那天可以一起做現場檢查嗎？
B | Of course. Take photos of anything damaged so it's not taken out of your deposit. | 當然。有損壞的地方拍照留存，以免從押金裡扣。
`);

addDialog("overseas", "inter", { zh: "在美國銀行開戶", en: "Opening a Bank Account in the US" }, `
A | Good morning. How can I help you today? | 早安，今天有什麼需要幫忙的嗎？
B | Hi. I'd like to open a checking account. I just moved here from Taiwan for work. | 嗨，我想開一個支票帳戶。我剛從台灣搬來工作。
A | Welcome! Could I see your passport and visa? | 歡迎！可以看一下你的護照和簽證嗎？
B | Here you go. I don't have a Social Security number yet. Is that a problem? | 給你。我還沒有社會安全號碼，這樣會有問題嗎？
A | Not at all. You can add it later. Do you have proof of address? | 完全不會，之後再補就好。你有地址證明嗎？
B | Yes, I have a copy of my lease. | 有，我有租約影本。
A | Perfect. Would you like a savings account as well? | 很好。你也想開一個儲蓄帳戶嗎？
B | Yes, please. Is there a monthly fee, and how can I avoid it? | 好的，麻煩了。有帳戶月費嗎？要怎麼免除？
A | The monthly maintenance fee is 12 dollars, but it's waived if you set up direct deposit. | 帳戶月費是 12 美元，但設定薪資直接入帳就免收。
B | Great. I'd like to set up direct deposit for my paycheck. What does payroll need? | 太好了。我想設定薪資直接入帳，薪資部門需要什麼資料？
A | Just your account number and our routing number. I'll print them for you. | 只要你的帳號和我們的銀行代碼，我印給你。
B | Thank you. Can I get a debit card today? | 謝謝。今天可以拿到金融卡嗎？
A | We'll give you a temporary card now, and the regular one will arrive by mail. | 我們現在先給你臨時卡，正式卡會郵寄給你。
B | How much does it cost to send money to Taiwan? | 匯款到台灣要多少手續費？
A | An international wire transfer is 45 dollars, plus the exchange rate margin. | 國際電匯是 45 美元，另外還有匯率差價。
B | That's a bit expensive. And how can I start building my credit score? | 有點貴。那我要怎麼開始建立信用分數？
A | A secured credit card is a good start. You put down a deposit, and it becomes your credit limit. | 擔保信用卡是個好的開始。你先存一筆押金，那就是你的信用額度。
B | Sounds good. Can I pay my roommate or friends easily? | 聽起來不錯。付錢給室友或朋友方便嗎？
A | Yes, you can use Zelle in our app. The money arrives in minutes. | 方便，可以在我們的 app 裡用 Zelle，幾分鐘就到帳。
B | My landlord wants the first month's rent by cashier's check. Can you do that? | 我房東要我用銀行本票付第一個月房租，你們可以開嗎？
A | Sure. Once your account is funded, we can issue one for you today. | 可以。帳戶存入款項後，今天就能幫你開。
B | Thank you so much. You've been very helpful. | 非常感謝，你幫了大忙。
`);

addDialog("overseas", "inter", { zh: "在美國打電話預約家庭醫師", en: "Booking a Primary Care Doctor in the US" }, `
A | Good morning, Westlake Family Clinic. How can I help you? | 早安，西湖家庭診所，有什麼可以幫您？
B | Hi. I'd like to make an appointment with a primary care physician. Are you accepting new patients? | 嗨，我想預約家庭醫師。你們還有接新病人嗎？
A | Yes, we are. What insurance do you have? | 有的。您的保險是哪一家？
B | I have a PPO through my employer. Is this clinic in-network for my insurance? | 我有公司提供的 PPO。你們診所是我保險的網內嗎？
A | Let me check. Could you read me the member ID on your insurance card? | 我查一下。可以唸一下您保險卡上的會員編號嗎？
B | Sure. It's W-8-4-2-7-1-9-0-5. | 好的，是 W84271905。
A | Thank you. Yes, we're in-network. | 謝謝。是的，我們是網內。
B | Great. What's the earliest appointment you have? | 太好了。最早可以約什麼時候？
A | The earliest appointment is in three weeks, on January 12th at 9:30. | 最早是三週後，1 月 12 日 9 點半。
B | That's a long wait. I have a sore throat and a fever now. | 等好久。我現在喉嚨痛又發燒。
A | In that case, you could try a telehealth visit today, or go to urgent care. | 這樣的話，您可以今天試試遠距看診，或去急症診所。
B | Should I go to urgent care or the emergency room? | 我該去急症診所還是急診室？
A | For a sore throat and fever, urgent care is fine. Go to the ER only if you have trouble breathing. | 喉嚨痛和發燒去急症診所就可以。呼吸困難才去急診室。
B | OK. I'll still book the January appointment for a general checkup. | 好。我還是約一月那個時段做一般健康檢查。
A | Sure. As a new patient, please arrive fifteen minutes early to fill out some forms. | 好的。您是新病人，請提早十五分鐘到填表。
B | How much will I have to pay for this visit? | 這次看診我要付多少？
A | An annual checkup is usually covered at no cost, but check with your insurance to be sure. | 年度健康檢查通常免費，但最好跟您的保險確認。
B | Thank you. What should I bring? | 謝謝。要帶什麼？
A | Your insurance card, a photo ID and a list of any medicines you take. | 保險卡、有照片的證件和您正在吃的藥物清單。
B | Got it. Thanks for your help. | 了解，謝謝你的幫忙。
`);

addDialog("overseas", "inter", { zh: "在美國急症診所看病", en: "A Visit to Urgent Care in the US" }, `
A | Hi, welcome to urgent care. Is this your first visit? | 嗨，歡迎來到急症診所。這是您第一次來嗎？
B | Yes. I'm a new patient. Here's my insurance card and my driver's license. | 對，我是新病人。這是我的保險卡和駕照。
A | Thank you. Your copay today is 50 dollars. Please fill out these forms. | 謝謝。今天的定額部分負擔是 50 美元，請填這些表格。
B | Here you go. How long is the wait? | 好了。要等多久？
A | About twenty minutes. | 大約二十分鐘。
A | Hi, I'm Dr. Patel. What brings you in today? | 嗨，我是派特爾醫師。今天哪裡不舒服？
B | I've had a sore throat and a fever since yesterday. | 我從昨天開始喉嚨痛又發燒。
A | How high has your fever been? | 燒到幾度？
B | About 101 degrees. Sorry, I'm used to Celsius. That's around 38.5. | 大約 101 度。抱歉，我習慣攝氏，大概是 38.5 度。
A | No problem. Any cough or trouble breathing? | 沒關係。有咳嗽或呼吸困難嗎？
B | A little cough, but I can breathe fine. | 有一點咳嗽，但呼吸正常。
A | Let me take a look. Open wide and say "ah." | 我看一下。嘴巴張大，說「啊」。
A | I'll do a quick strep test. We'll have the result in ten minutes. | 我做個鏈球菌快篩，十分鐘就有結果。
A | The test is positive for strep throat. I'll prescribe an antibiotic. | 鏈球菌咽喉炎陽性，我開抗生素給你。
B | Can you send the prescription to the pharmacy near my home? | 可以把處方送到我家附近的藥局嗎？
A | Sure. Which pharmacy do you use? | 好。你用哪一家藥局？
B | The one on Oak Street. Is there a cheaper generic version of this medicine? | 橡樹街那家。這個藥有比較便宜的學名藥嗎？
A | Yes, I've prescribed the generic. Take it for the full ten days, even if you feel better. | 有，我開的就是學名藥。即使覺得好多了，也要吃滿十天。
B | Do I need a doctor's note for work? | 我需要給公司的診斷證明嗎？
A | I'll print one for you. Stay home for at least a day after you start the antibiotic. | 我印一張給你。開始吃抗生素後至少在家休息一天。
B | Thank you. Will I get another bill later? | 謝謝。之後還會收到其他帳單嗎？
A | Possibly, for the test. Check your explanation of benefits before you pay anything. | 檢驗費可能會另外寄。付錢前先核對保險給付說明書。
`);

addDialog("overseas", "inter", { zh: "在美國監理所考駕照", en: "Getting a Driver's License at the DMV" }, `
A | Good morning. Do you have an appointment? | 早安。您有預約嗎？
B | Yes, at 10:15. I'm here to apply for a driver's license. I just moved from Taiwan. | 有，10 點 15 分。我來申請駕照，我剛從台灣搬來。
A | Welcome. Do you have a current license from Taiwan? | 歡迎。您有有效的台灣駕照嗎？
B | Yes, and an international driving permit. Can I just exchange my Taiwanese license? | 有，還有國際駕照。我可以直接換照嗎？
A | Not in this state, I'm afraid. You'll need to take the knowledge test and the road test. | 恐怕這州不行。您需要考筆試和路考。
B | OK. What documents do I need? | 好。需要哪些文件？
A | Your passport, I-94, Social Security number and two proofs of address. | 護照、I-94、社會安全號碼和兩份地址證明。
B | Here's my passport and I-94. For proof of address, I have my lease and a bank statement. | 這是護照和 I-94。地址證明我有租約和銀行對帳單。
A | Perfect. First, we'll do a quick vision test. Please read the third line. | 很好。先做簡單的視力檢查，請唸第三行。
B | E, F, P, T, O, Z. | E、F、P、T、O、Z。
A | Good. Now the knowledge test. You can take it on that computer. | 很好。接著是筆試，用那台電腦考。
B | Can I take the knowledge test in Chinese? | 筆試可以考中文嗎？
A | Yes, we have Chinese. You need to get at least 80 percent to pass. | 可以，有中文。至少要答對 80% 才能過。
A | Congratulations, you passed. Would you like to book your road test? | 恭喜，您通過了。要預約路考嗎？
B | Yes, please. Can I use my own car for the road test? | 好，麻煩了。路考可以用自己的車嗎？
A | Yes, as long as it's registered and insured, and the lights and signals work. | 可以，只要車有登記、有保險，車燈和方向燈正常就行。
B | Any tips for the road test? | 路考有什麼建議嗎？
A | Come to a full stop at every stop sign, and know who goes first at a four-way stop. | 每個停車標誌都要完全停下，並且要知道四向停車路口誰先走。
B | What about turning right on red? | 紅燈右轉呢？
A | It's allowed here after a full stop, unless a sign says "No Turn on Red." | 這裡完全停下後可以右轉，除非有「紅燈禁止右轉」的標誌。
B | Thanks. And always stop for a school bus with its red lights flashing, right? | 謝謝。還有校車閃紅燈時一定要停車，對吧？
A | Exactly. You'll do fine. See you on the 14th. | 沒錯，你會考得很好的。14 號見。
`);

addDialog("overseas", "inter", { zh: "在美國車商買二手車", en: "Buying a Used Car at a Dealership" }, `
A | Hi there! Looking for anything in particular? | 嗨！有特別想找什麼車嗎？
B | Yes, a reliable used sedan for commuting. My budget is around 20,000 dollars. | 有，一台通勤用、可靠的二手轎車，預算大約兩萬美元。
A | This certified pre-owned Camry is a great choice. It's a 2022 with a one-year warranty. | 這台原廠認證的 Camry 很不錯，2022 年的，有一年保固。
B | How many miles are on it? | 跑了幾英里？
A | About 31,000. The sticker price is 22,500. | 大約三萬一千英里。標價是兩萬兩千五。
B | Has this car ever been in an accident? | 這台車出過事故嗎？
A | No. Here's the vehicle history report: one owner, no accidents. | 沒有。這是車輛歷史報告：一手車，沒有事故。
B | Great. Can I take it for a test drive? | 很好。可以試駕嗎？
A | Of course. I just need a copy of your driver's license. | 當然，我只需要影印您的駕照。
B | It drives well. Can I have a mechanic inspect it before I buy it? | 開起來很順。買之前可以請技師檢查嗎？
A | Sure, but it's already passed our 150-point inspection. | 可以，不過它已經通過我們的 150 項檢查了。
B | I'd still like an independent check, just to be safe. | 為了保險起見，我還是想請第三方檢查。
A | No problem. So, are you thinking of financing? | 沒問題。那您考慮貸款嗎？
B | I'm going to pay cash, so I don't need financing. What's the out-the-door price, including tax and fees? | 我要付現金，不需要貸款。含稅和所有費用的落地價是多少？
A | With tax, title and registration, it comes to about 24,300. | 加上稅、過戶和登記費，大約兩萬四千三。
B | That's above my budget. Could you do 22,000 out the door? | 超過我的預算了。落地價兩萬兩千可以嗎？
A | Let me talk to my manager. | 我問一下經理。
A | The best we can do is 23,000 out the door. We'll add an extended warranty for free. | 我們最多只能做到落地價兩萬三，再免費送您延長保固。
B | I don't need the extended warranty, thanks. Could you take another 500 off instead? | 我不需要延長保固，謝謝。可以改成再降 500 嗎？
A | All right, 22,500. You have a deal. | 好吧，兩萬兩千五，成交。
B | Great. I need car insurance before I can drive it off the lot. Can I call my insurer now? | 太好了。把車開走之前我要先保車險，我可以現在打給保險公司嗎？
A | Of course. Take your time, and we'll get the paperwork ready. | 當然，慢慢來，我們先把文件準備好。
`);

addDialog("overseas", "inter", { zh: "在美國打電話買車險", en: "Buying Car Insurance in the US" }, `
A | Thanks for calling Lone Star Insurance. How can I help you? | 感謝致電孤星保險，有什麼可以幫您？
B | Hi. I'm buying a used car today, and I need car insurance before I can drive it off the lot. | 嗨，我今天要買一台二手車，開走之前需要先保車險。
A | No problem. What's the year, make and model? | 沒問題。車的年份、廠牌和型號是？
B | A 2022 Toyota Camry. I can read you the VIN. | 2022 年的豐田 Camry。我可以唸車身號碼給你。
A | Great, go ahead. And how long have you been driving in the US? | 好，請說。您在美國開車多久了？
B | I just got my Texas license last week, but I've been driving in Taiwan for ten years. | 我上週才拿到德州駕照，但我在台灣開了十年車。
A | Unfortunately, we can't count foreign driving experience, so your rate will be a bit higher. | 很可惜，國外的駕駛經歷我們無法計入，所以保費會高一點。
B | I see. Car insurance is expensive because I have no US driving record, right? | 了解。因為沒有美國的駕駛紀錄，所以車險比較貴，對吧？
A | That's right. It usually comes down after a year or two with no claims. | 對。通常一兩年沒有理賠紀錄，保費就會降下來。
B | What's the difference between liability only and full coverage? | 只保責任險和全險有什麼差別？
A | Liability covers damage you cause to others. Full coverage also pays for your own car. | 責任險賠償你對別人造成的損害，全險還會賠你自己的車。
B | I'm paying cash, so I don't have to get full coverage, right? | 我是付現金買的，所以不一定要保全險，對吧？
A | Correct, but for a newer car, we'd recommend it. | 對，但車子比較新，我們會建議保全險。
B | OK. How much is full coverage with a 500-dollar deductible? | 好。全險、自負額 500 美元的話，要多少錢？
A | It's 1,080 dollars for six months, or 180 a month. | 半年 1,080 美元，或每月 180 美元。
B | That's a lot. Are there any discounts? | 好貴。有什麼折扣嗎？
A | You can save 10 percent by bundling it with renters insurance, and more if you pay in full. | 跟租屋保險一起保可以省 10%，一次付清還有更多折扣。
B | Let's bundle them and pay in full. | 那就一起保，一次付清。
A | Done. The new total is 930 dollars for six months. I'll email your insurance card now. | 好了，新的總額是半年 930 美元。我現在把保險卡寄到您的信箱。
B | Thanks. Should I keep the card in the car? | 謝謝。保險卡要放在車上嗎？
A | Yes. Police will ask for it if you're pulled over. A digital copy on your phone also works in Texas. | 要。被警察攔下時會要求出示。在德州，手機上的電子版也可以。
B | Perfect. Thanks for your help. | 太好了，謝謝你的幫忙。
`);

addDialog("overseas", "adv", { zh: "第一次在美國報稅", en: "Filing US Taxes for the First Time" }, `
A | Hi Kevin, I'm Linda from the tax firm. Your company asked us to prepare your returns this year. | 嗨凱文，我是稅務事務所的琳達。你們公司請我們今年幫你準備報稅。
B | Thanks, Linda. This is my first time filing in the US, so I'm a bit nervous. | 謝謝你，琳達。這是我第一次在美國報稅，有點緊張。
A | Don't worry. Did you bring your W-2? | 別擔心。你有帶 W-2 嗎？
B | Yes, here it is. I also brought my bank interest statements and my lease. | 有，在這裡。我也帶了銀行利息證明和租約。
A | Good. You arrived in March last year, right? | 好。你是去年三月到的，對嗎？
B | Yes, March 10th. Will I be a US tax resident for the whole year? | 對，3 月 10 日。我整年都算美國稅務居民嗎？
A | You pass the substantial presence test, but since you arrived mid-year, it's a dual-status year. | 你符合實質居留測試，但因為你年中才來，所以這一年是雙重身分。
B | What does that mean for me? | 那對我有什麼影響？
A | Before March, you were a nonresident, and after that, a resident. We can also choose to treat you as a resident for the whole year if you file jointly with your wife. | 三月前你是非居民，之後是居民。如果你和太太合併申報，也可以選擇整年都以居民身分報稅。
B | Which is better? | 哪一個比較好？
A | Filing jointly usually saves money, but then your income in Taiwan from January and February is taxed here too. | 合併申報通常比較省，但這樣你一、二月在台灣的收入也要在這裡課稅。
B | I paid tax on that income in Taiwan. Will I pay twice? | 那筆收入我在台灣已經繳過稅了，會被課兩次嗎？
A | No. You can claim a foreign tax credit for the tax you paid in Taiwan. | 不會。你在台灣繳的稅可以申請國外稅額扣抵。
B | That's a relief. My wife doesn't have a Social Security number. | 那就放心了。我太太沒有社會安全號碼。
A | We'll apply for an ITIN for her with the return. | 我們會在報稅時一起幫她申請 ITIN。
B | Do I need to report my bank accounts in Taiwan? | 我需要申報在台灣的銀行帳戶嗎？
A | Yes. Your Taiwan accounts add up to more than 10,000 dollars, so you'll file an FBAR. It's separate from your tax return. | 要。你在台灣的帳戶加起來超過一萬美元，所以要申報 FBAR，這跟報稅表是分開的。
B | What about state tax? | 那州稅呢？
A | Texas has no state income tax, so it's just the federal return. | 德州沒有州所得稅，所以只要報聯邦稅。
B | Will I get a refund or owe money? | 我會退稅還是要補稅？
A | It looks like a refund of about 1,200 dollars. It should arrive in your bank account within three weeks of e-filing. | 看起來可以退大約 1,200 美元。電子申報後三週內應該會匯入你的帳戶。
B | Great. And under tax equalization, the company covers any extra tax, right? | 太好了。依照稅務平衡，多出來的稅由公司負擔，對吧？
A | Exactly. We'll send the company a calculation once your Taiwan return is done too. | 沒錯。等你台灣的報稅也完成後，我們會把計算結果寄給公司。
`);

addDialog("overseas", "inter", { zh: "在美國急症診所說明運動扭傷", en: "Explaining a Sports Injury at Urgent Care" }, `
A | Hi, I'm Dr. Lopez. What happened? | 嗨，我是羅培茲醫師。發生什麼事了？
B | I was playing basketball last night, and I landed on someone's foot. I think I sprained my ankle. | 我昨晚打籃球，落地時踩到別人的腳。我想我扭傷了腳踝。
A | Which ankle? | 哪一隻腳踝？
B | The right one. It's swollen, and it's turning purple. | 右腳，腫起來了，而且開始變紫。
A | Can you put any weight on it? | 可以踩地嗎？
B | A little, but it hurts a lot when I walk. | 可以一點點，但走路時很痛。
A | Did you hear a pop when it happened? | 受傷時有聽到「啪」一聲嗎？
B | No, I don't think so. | 沒有，應該沒有。
A | On a scale of one to ten, how bad is the pain? | 從一到十，痛的程度是多少？
B | About a six when I'm resting, and an eight when I walk. | 休息時大約六，走路時八。
A | Let me press around the bone. Tell me if it hurts here. | 我按一下骨頭周圍，這裡痛的話跟我說。
B | Ow! Yes, right there, on the outside. | 噢！對，就是那裡，外側。
A | I'd like to get an X-ray to rule out a fracture. | 我想照個 X 光，排除骨折的可能。
B | Is that covered by my insurance? | 我的保險有給付嗎？
A | Usually, yes, after your copay. The front desk can check for you. | 通常有，付完定額部分負擔後就給付。櫃台可以幫你查。
A | Good news. The X-ray shows no fracture. It's a moderate sprain. | 好消息，X 光顯示沒有骨折，是中度扭傷。
B | That's a relief. What should I do? | 那就放心了。我該怎麼做？
A | Rest it, ice it for twenty minutes a few times a day, wrap it, and keep it raised. | 休息、每天冰敷幾次，每次二十分鐘，用彈性繃帶包紮，並把腳抬高。
B | Can I take something for the pain? | 可以吃止痛藥嗎？
A | Ibuprofen is fine. You can buy it over the counter. | 可以吃布洛芬，藥局就買得到。
B | When can I play basketball again? | 我什麼時候可以再打籃球？
A | Probably in three to four weeks. If it's not better in a week, see your primary care doctor. | 大概三到四週。如果一週後沒有好轉，就去看你的家庭醫師。
`);

addDialog("overseas", "inter", { zh: "在美國急診室說明居家受傷", en: "Explaining a Home Injury in the ER" }, `
A | Hi, what brings you to the ER tonight? | 嗨，今晚怎麼會來急診？
B | My son fell off the bunk bed. He bumped his head and cut his forehead. | 我兒子從上下舖摔下來，撞到頭，還割傷了額頭。
A | When did this happen? | 什麼時候發生的？
B | About an hour ago. It was bleeding a lot, so I pressed a towel on it. | 大約一小時前。血流很多，所以我用毛巾壓著。
A | You did the right thing. Did he lose consciousness at all? | 你做得對。他有失去意識嗎？
B | No, he cried right away. | 沒有，他馬上就哭了。
A | Has he thrown up or seemed confused or very sleepy? | 他有嘔吐、意識不清或一直想睡嗎？
B | He threw up once in the car. Could it be a concussion? | 他在車上吐了一次。會是腦震盪嗎？
A | It's possible. I'll do a full exam. Does anything else hurt, buddy? | 有可能，我會做完整的檢查。小朋友，還有哪裡痛嗎？
B | He says his wrist hurts too. He put his hand out when he fell. | 他說手腕也痛，摔下來時他用手撐地。
A | Can you wiggle your fingers for me? Good. We'll X-ray the wrist to check for a fracture. | 可以動動手指給我看嗎？很好。我們會照手腕 X 光，看有沒有骨折。
B | And the cut on his forehead? Does he need stitches? | 那額頭的傷口呢？需要縫嗎？
A | Yes, it's deep. We'll numb it first, so he won't feel much. | 要，傷口很深。我們會先打麻藥，所以他不會太痛。
A | The X-ray shows a small fracture in his wrist. He'll need a cast for about four weeks. | X 光顯示他的手腕有輕微骨折，大約要打四週石膏。
B | Oh no. And what about his head? | 喔不。那他的頭呢？
A | It looks like a mild concussion. No screens, no sports, and plenty of rest for a few days. | 看起來是輕微腦震盪。這幾天不要看螢幕、不要運動，多休息。
B | What signs should I watch for at home? | 在家要注意哪些症狀？
A | Come back right away if he keeps throwing up, gets a bad headache, or is hard to wake up. | 如果他一直吐、頭很痛，或很難叫醒，就馬上回來。
B | When do the stitches come out? | 縫線什麼時候拆？
A | In about a week. Your primary care doctor can take them out. | 大約一週，你的家庭醫師就可以幫他拆。
B | Can I get a note for his school? | 可以開一張給學校的證明嗎？
A | Of course. The nurse will give you the discharge papers and a school note. | 當然，護理師會給你出院文件和學校證明。
`);

addDialog("clothing", "basic", { zh: "在美髮院修頭髮、剪瀏海", en: "Getting a Trim and Bangs at the Hair Salon" }, `
A | Hi, welcome! Do you have an appointment? | 嗨，歡迎！請問有預約嗎？
B | No, I don't. Do you have time for a haircut now? | 沒有。現在有空剪頭髮嗎？
A | Sure, I can take you in ten minutes. Please have a seat. | 可以，十分鐘後幫你剪，請先坐一下。
A | OK, what are we doing today? | 好，今天想怎麼剪？
B | Just a trim, please. I'd like to keep the length. | 修一下就好，我想保留長度。
A | How much should I take off? | 要剪掉多少？
B | About two centimeters. My ends are a little dry. | 大約兩公分，我的髮尾有點乾。
A | Yes, you have some split ends. A trim will help. | 對，你有一些髮尾分岔，修一下會好很多。
B | Can you cut my bangs too? They're getting into my eyes. | 也可以幫我剪瀏海嗎？它們快戳到眼睛了。
A | Sure. Do you want them straight across or a little to the side? | 好。要剪齊瀏海還是稍微斜一點？
B | Can you make it look like this picture? | 可以剪成像這張照片這樣嗎？
A | No problem. I'll wash your hair first. Is the water OK? | 沒問題，我先幫你洗頭。水溫可以嗎？
B | It's a little too hot. | 有點太燙了。
A | Sorry about that. Is this better? | 不好意思，這樣好一點嗎？
B | Yes, that's perfect. | 嗯，剛好。
A | All done. How does it look? | 好了，看起來怎麼樣？
B | The bangs are a bit long. A little shorter, please. Not too short, though! | 瀏海有點長，再短一點，但不要太短喔！
A | How about now? | 現在呢？
B | That's perfect, thank you! How much is it? | 這樣剛好，謝謝！多少錢？
A | It's 600 dollars for the cut and wash. | 剪加洗一共 600 元。
`);

addDialog("clothing", "inter", { zh: "在理髮店跟理髮師說明想要的髮型", en: "Explaining the Haircut You Want at the Barber" }, `
A | Hey, what can I do for you today? | 嘿，今天要怎麼剪？
B | I'd like something short and low-maintenance. Short on the sides and a little longer on top, please. | 我想要短一點、好整理的髮型。兩側短一點，上面留長一點。
A | Do you want a fade on the sides, or just scissors? | 兩側要推漸層，還是只用剪刀剪？
B | Can I get a low fade? | 可以幫我推低漸層嗎？
A | Sure. What number do you want on the sides? | 好。兩側要用幾號推刀？
B | Use a number two on the sides. | 兩側用二號。
A | And how much off the top? | 上面要剪掉多少？
B | Just an inch or so. I still want to be able to style it. | 大概一英吋左右就好，我還想要能抓造型。
A | Your hair's pretty thick. Do you want me to thin it out a little? | 你的頭髮滿厚的，要幫你打薄一點嗎？
B | Yes, please. It gets really puffy in the summer. | 好，麻煩你。夏天它會變得很蓬。
A | Where do you part your hair? | 你頭髮平常怎麼分？
B | I part my hair on the left. | 我是左旁分。
A | Got it. Let me know if anything feels off while I'm cutting. | 了解，剪的時候有哪裡不對再跟我說。
A | OK, take a look in the mirror. What do you think? | 好，看一下鏡子，覺得怎麼樣？
B | It looks great, but could you take a little more off the back? | 很好看，但後面可以再剪短一點嗎？
A | Sure thing. | 沒問題。
B | Also, it looks a bit uneven on this side. | 還有，這一邊看起來好像不太齊。
A | You're right. Let me even that out. How's that? | 你說得對，我修齊一下。這樣呢？
A | Do you want any hair product in it? | 要幫你上點造型品嗎？
B | No product, please. I'm going straight to the gym. | 不用上造型品，謝謝，我等一下直接去健身房。
A | No problem. You're all set. | 沒問題，這樣就好了。
B | Thanks, that looks great. Can I book the same cut in four weeks? | 謝謝，很好看。可以預約四週後再剪一樣的嗎？
`);

addDialog("bank", "basic", { zh: "在銀行櫃台存錢", en: "Making a Deposit at the Bank Counter" }, `
A | Good morning. How can I help you today? | 早安，今天要辦理什麼業務呢？
B | Hi, I'd like to make a deposit. | 你好，我想辦理存款。
A | Sure. Is it cash or a check? | 好的，是現金還是支票？
B | Cash. I'd like to deposit some money into my savings account. | 現金。我想存一些錢到我的儲蓄帳戶。
A | No problem. Could I have your bank card or account number? | 沒問題，可以給我您的金融卡或帳號嗎？
B | Here's my card. | 這是我的卡。
A | Thank you. How much would you like to deposit? | 謝謝。您要存多少錢呢？
B | Twenty thousand dollars. | 兩萬元。
A | Let me count it for you. | 我幫您點一下。
A | That's twenty thousand dollars. Is that correct? | 一共是兩萬元，對嗎？
B | Yes, that's right. | 對，沒錯。
A | Please sign here. | 請在這裡簽名。
B | Sure. Will the money be in my account today? | 好。錢今天就會進到我的帳戶嗎？
A | Yes, it'll show up right away. | 會的，馬上就會入帳。
B | Great. I'm trying to save money for a trip to Japan. | 太好了，我正在存錢準備去日本玩。
A | That sounds fun! Here's your receipt. | 聽起來很棒！這是您的收據。
B | Can I also update my passbook? | 可以順便幫我補登存摺嗎？
A | Of course. Here you go. Anything else? | 當然可以，好了。還有其他需要嗎？
B | No, that's all. Thank you! | 沒有了，謝謝！
A | You're welcome. Have a nice day. | 不客氣，祝您有美好的一天。
`);

addDialog("bank", "inter", { zh: "在銀行臨櫃提領大筆現金", en: "Withdrawing a Large Amount of Cash at the Counter" }, `
A | Next, please. What can I do for you? | 下一位。請問要辦理什麼？
B | Hi, I'd like to make a withdrawal, please. | 你好，我想辦理提款。
A | Certainly. How much would you like to withdraw? | 好的，請問您要提領多少？
B | Two hundred thousand dollars. The ATM won't let me take out that much. | 二十萬元。ATM 沒辦法讓我領那麼多。
A | That's right. The daily limit at the ATM is lower. Could I see your ID and passbook, please? | 沒錯，ATM 每天有提款上限。請給我看一下您的身分證件和存摺。
B | Here you are. | 在這裡。
A | Thank you. For withdrawals this large, I need to ask what the money is for. | 謝謝。提領這麼大筆的金額，我需要詢問一下用途。
B | I'm paying a deposit on an apartment. The landlord wants cash. | 我要付房子的押金，房東要收現金。
A | I see. Has anyone asked you to withdraw this money by phone or online? | 了解。請問有沒有人透過電話或網路要求您提領這筆錢？
B | No, nothing like that. I'm meeting the landlord this afternoon. | 沒有，完全沒有。我今天下午要跟房東見面。
A | Thanks for understanding. We ask everyone to help prevent scams. | 謝謝您的理解，我們會問每位客戶，是為了防範詐騙。
A | How would you like the cash? | 現金您想要什麼面額？
B | Mostly thousand-dollar bills, and a few hundreds, please. | 大部分給我千元鈔，再一些百元鈔，謝謝。
A | Sure. Please fill out this withdrawal slip and sign at the bottom. | 好的，請填這張取款條，在最下面簽名。
B | Is there a fee for withdrawing at the counter? | 臨櫃提款要手續費嗎？
A | No, not from your own account at this branch. | 不用，在本分行提領自己帳戶的錢不收費。
A | Here's your cash. Please count it before you leave the counter. | 這是您的現金，離開櫃台前請先點清楚。
B | It's all here. Do you have an envelope I could use? | 都對。有信封可以給我用嗎？
A | Here you go. Please keep it somewhere safe. | 給您。請收好。
B | Will do. Also, how much can I withdraw per day at the ATM? | 我會的。另外，ATM 一天最多可以領多少？
A | Up to one hundred fifty thousand dollars with your debit card. | 用您的金融卡最多可以領十五萬元。
B | Good to know. Thanks for your help. | 知道了，謝謝你的幫忙。
`);

addDialog("friends", "basic", { zh: "請朋友幫忙設定新電腦", en: "Asking a Friend to Help Set Up a New Computer" }, `
A | Hey, are you busy right now? | 嘿，你現在在忙嗎？
B | Not really. What's up? | 還好，怎麼了？
A | Could you give me a hand setting up my new computer? | 你可以幫我設定一下新電腦嗎？
B | Sure. Is it a laptop? | 當然好。是筆電嗎？
A | Yes. I don't know where to start. | 對，我完全不知道從哪裡開始。
B | Don't worry. It's easy peasy. | 別擔心，簡單得很。
A | Really? It looks hard to me. | 真的嗎？我覺得看起來好難。
B | First, let's connect it to the Wi-Fi. What's the password? | 先連上 Wi-Fi。密碼是什麼？
A | It's on the back of the router. Hang tight, I'll get it. | 在路由器背面。稍等一下，我去看。
B | OK, take your time. | 好，慢慢來。
A | Here it is. | 在這裡。
B | Great, we're online. Now it's downloading some updates. | 太好了，連上網了。現在在下載一些更新。
A | How long will that take? | 那要多久？
B | Maybe ten minutes. Hang tight. | 大概十分鐘，稍等一下。
A | Wow, the screen is so clear. | 哇，螢幕好清楚。
B | Yeah, this screen is top-notch. Good choice! | 對啊，這個螢幕是一流的。你很會挑！
A | Thanks. And thanks for your help. | 謝謝。也謝謝你幫忙。
B | No problem. It's all done. | 不客氣，全部弄好了。
A | Let me buy you a coffee sometime. | 改天請你喝咖啡。
B | Sounds good. I have to go now. Catch you later! | 好啊。我得走了，回頭見！
`);

addDialog("friends", "inter", { zh: "跟朋友聊面試前後的心情", en: "Chatting with a Friend Before and After a Job Interview" }, `
A | So, your big interview is tomorrow, right? How are you feeling? | 你明天就要大面試了，對吧？感覺怎麼樣？
B | Honestly, I'm freaking out. What if I mess it up? | 老實說，我超緊張的。萬一搞砸了怎麼辦？
A | Chill out. You've been preparing for weeks. | 冷靜一點，你已經準備好幾個禮拜了。
B | I know, but the last company kept me waiting for a month and then said no. | 我知道，但上一家公司讓我等了一個月，最後還是拒絕我。
A | That's their loss. With your experience, this job is practically in the bag. | 那是他們的損失。以你的經驗來看，這份工作幾乎是十拿九穩了。
B | I hope so. Can you give me a hand with some practice questions tonight? | 希望如此。你今晚可以幫我練習一些面試題嗎？
A | Sure. You practiced so much already. You're going to ace it! | 當然好。你已經練習這麼多次了，一定會表現得非常出色！
B | Thanks. I just don't want to beat around the bush when they ask about my weaknesses. | 謝謝。他們問到我的缺點時，我不想拐彎抹角。
A | Then don't. Cut to the chase, give one honest example, and say how you're working on it. | 那就別拐彎抹角。直接講重點，舉一個真實的例子，再說你怎麼改進。
B | Good tip. OK, I'll text you after it's over. | 好建議。好，結束後我再傳訊息給你。
A | Deal. Catch you later, and good luck! | 一言為定。回頭見，祝你好運！
B | (The next day, on the phone) Hey! The interview is over. I think I'm home free now. | （隔天，在電話裡）嘿！面試結束了，我想這下總算可以鬆一口氣了。
A | That's great! How did it go? | 太好了！結果怎麼樣？
B | Really well. The manager was friendly, and the office looked top-notch. | 很順利。經理人很好，辦公室看起來也是一流的。
A | Did they ask about your weaknesses? | 他們有問你的缺點嗎？
B | No, not once. I practiced that answer ten times. Go figure! | 沒有，一次都沒問。我那個答案練習了十次耶，真搞不懂！
A | Ha! At least you were ready. So when will you hear back? | 哈！至少你準備好了。那什麼時候會知道結果？
B | They said by Friday. I just have to hang tight until then. | 他們說星期五前。在那之前我只能耐心等了。
A | You'll be fine. Let's get dinner tonight to celebrate. | 你一定沒問題的。今晚一起吃晚餐慶祝吧。
B | Isn't it too early to celebrate? | 現在慶祝會不會太早了？
A | Not at all. Getting through the interview is worth celebrating. | 一點也不會。撐過面試就值得慶祝了。
B | You're right. See you at seven! | 你說得對。七點見！
`);

addDialog("household", "basic", { zh: "晚餐後一起洗碗", en: "Doing the Dishes Together After Dinner" }, `
A | Dinner was great. Let's do the dishes together. | 晚餐很好吃。我們一起洗碗吧。
B | Sure. Do you want to wash or dry? | 好啊。你要洗還是擦？
A | I'll wash. You can dry. | 我來洗，你來擦。
B | OK. Where's the dish towel? | 好。擦碗布在哪裡？
A | It's hanging on the oven door. | 掛在烤箱門上。
B | Got it. Should I put the plug in? | 找到了。要把塞子塞上嗎？
A | Yes, please. Then fill the sink with hot, soapy water. | 要，麻煩你。然後把水槽裝滿熱的肥皂水。
B | Not too hot? | 不會太燙嗎？
A | Just warm enough for your hands. | 溫溫的、手可以放進去就好。
A | First, empty the food scraps into the trash. | 先把廚餘倒進垃圾桶。
B | Done. Let's start with the glasses. | 好了。我們先洗杯子吧。
A | Good idea. Glasses first, then plates, then pots. | 好主意。先洗杯子，再洗盤子，最後洗鍋子。
A | Here's a glass. Shake the water off before you dry it. | 這個杯子給你。擦之前先把水甩掉。
B | Wait, this one still has a spot on it. | 等等，這個還有一塊污漬。
A | Sorry! Hold it up to the light. Is it clean now? | 抱歉！拿到燈光下看看。現在乾淨了嗎？
B | Yes, it's fine now. | 嗯，現在沒問題了。
A | Let's pull the plug and let the water drain. | 我們拔掉塞子，讓水流掉吧。
B | I'll wipe down the sink when you're done. | 等你洗好，我來把水槽擦乾淨。
A | Thanks. Can you hang the dish towel on the rail to dry? | 謝謝。可以把擦碗布掛在架子上晾乾嗎？
B | Sure. That was fast! | 好。這樣好快就洗完了！
`);

addDialog("household", "inter", { zh: "教室友清洗燒焦的鍋子", en: "Showing a Roommate How to Clean a Burnt Pot" }, `
A | Um, I think I burned the rice. The bottom of the pot is black. | 呃，我好像把飯煮焦了，鍋底都黑了。
B | Don't worry, we can save it. Let it soak in hot water for ten minutes first. | 別擔心，還救得回來。先讓它在熱水裡泡十分鐘。
A | Should I just fill it with water? | 直接把水裝進鍋子裡就好嗎？
B | Put the plug in and fill the sink instead. Make sure the pot is fully submerged. | 不如把塞子塞上、把水槽裝滿水。確定鍋子整個浸在水裡。
A | Why the whole pot? | 為什麼要整個泡？
B | The outside is greasy too. Soaking loosens everything. | 鍋子外面也有油。泡過之後全部都會比較好刷。
A | OK. While it soaks, should I wash the glasses? | 好。泡的時候，我要先洗杯子嗎？
B | Yes. Use the bottle brush to brush out the tall ones. | 好。高的杯子用瓶刷把裡面刷乾淨。
A | Got it. These look clean. | 了解。這些看起來乾淨了。
B | Hold one up to the light and inspect it. Any spots? | 拿一個到燈光下檢查一下，有沒有水漬？
A | A few. I'll rinse them again. | 有一些，我再沖一次。
B | OK, the pot's been soaking long enough. Now you'll have to scour it. | 好，鍋子泡得差不多了。現在你得用力刷了。
A | With the yellow sponge? | 用黃色的海綿嗎？
B | No, use the green scrubbing side. And don't use steel wool. It'll scratch the coating. | 不，用綠色那面菜瓜布。還有不要用鋼絲絨，會刮壞塗層。
A | It's coming off! Some of the rice is still burnt on, though. | 刷掉了！不過還有一些飯黏在上面。
B | Add a spoonful of baking soda and scrub a bit more. | 加一匙小蘇打粉，再刷一下。
A | That did it. It looks almost new. | 有效耶，看起來幾乎跟新的一樣。
B | Nice. Now pull the plug and let the water drain. | 很好。現在拔掉塞子，讓水流掉。
A | Should I dump the leftover rice in the sink? | 剩下的飯可以倒進水槽嗎？
B | No, empty it into the trash, or it'll clog the drain. | 不行，倒進垃圾桶，不然會塞住排水孔。
A | Done. I'll wipe down the counter and wring out the dishcloth. | 好了。我來擦流理台，再把抹布擰乾。
B | Perfect. Next time, maybe set a timer for the rice! | 完美。下次煮飯也許設個計時器吧！
`);

addDialog("friends", "inter", { zh: "跟朋友用顏色片語聊近況", en: "Catching Up with a Friend Using Color Idioms" }, `
A | Hey, you look a little down. Is everything OK? | 嘿，你看起來有點沒精神，還好嗎？
B | I've been feeling blue all week. This gray weather isn't helping. | 我整個禮拜都悶悶不樂，這種陰天也讓人更提不起勁。
A | I get that. Did something happen? | 我懂。發生什麼事了嗎？
B | Well, my café has been in the red for three months. | 嗯，我的咖啡店已經連續三個月虧損了。
A | Oh no. I thought business was good. | 噢不，我還以為生意不錯。
B | It was, until a big chain opened across the street. | 本來是啊，直到對面開了一家連鎖店。
A | That's rough. Have you thought about selling online too? | 真辛苦。你有想過也在網路上賣嗎？
B | I tried, but I needed a food permit for delivery. The red tape took forever. | 試過了，但外送需要食品許可證，那些繁瑣的手續弄了超久。
A | I can imagine. Government paperwork makes me see red. | 我能想像。政府的那些文件光想到就讓我火冒三丈。
B | Same here! Anyway, guess who called me out of the blue yesterday? | 我也是！對了，你猜昨天誰突然打電話給我？
A | Who? | 誰？
B | Jenny, from our old office. I hadn't heard from her in ten years. | Jenny，我們以前公司的同事。我十年沒有她的消息了。
A | No way! I only see her once in a blue moon. What did she say? | 不會吧！我也難得才見到她一次。她說了什麼？
B | She married into some blue-blooded family in England. | 她嫁進了英國一個貴族世家。
A | Seriously? Now I'm green with envy. | 真的假的？我現在羨慕死了。
B | Don't let the green-eyed monster get you! | 別被嫉妒心沖昏頭啦！
A | Ha, I'll try. So, did she have any advice for your café? | 哈，我盡量。那她對你的咖啡店有什麼建議嗎？
B | Actually, yes. Her husband invests in small businesses. | 其實有。她先生有在投資小型企業。
A | That's great news! But do you have a business plan ready? | 那是好消息！不過你的營運計畫準備好了嗎？
B | Not yet. I'm still a bit green when it comes to talking to investors. | 還沒。說到跟投資人談，我還是個新手。
A | I can help you with that. Let's work on it this weekend. | 這個我可以幫你。我們這個週末一起弄吧。
B | Thanks! With a little luck, we'll be back in the black by summer. | 謝謝！運氣好的話，我們夏天前就能轉虧為盈了。
`);
