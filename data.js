// Lesson data. Each level has:
//   v: vocabulary  [english, 中文, example sentence (must contain the word, used for the quiz)]
//   p: phrases     [english, 中文]
//   d: dialogue    [speaker, english, 中文]
// To add a topic, copy one block below and edit it.
// More words per topic are added from vocab-1.js, vocab-2.js and vocab-3.js.
window.TOPICS = [
  {
    id: "food", icon: "🍜", zh: "食・飲食", en: "Food & Dining",
    basic: {
      v: [
        ["breakfast", "早餐", "I eat breakfast at seven."],
        ["hungry", "餓的", "I'm hungry. Let's eat."],
        ["menu", "菜單", "Can I see the menu, please?"],
        ["delicious", "美味的", "This soup is delicious."],
        ["order", "點餐", "Are you ready to order?"],
        ["bill", "帳單", "Can we have the bill, please?"]
      ],
      p: [
        ["What would you like to eat?", "你想吃什麼？"],
        ["I'd like a cup of coffee, please.", "我想要一杯咖啡，謝謝。"],
        ["For here or to go?", "內用還是外帶？"]
      ],
      d: [
        ["A", "Hi! Are you ready to order?", "嗨！準備好點餐了嗎？"],
        ["B", "Yes, I'd like the beef noodles, please.", "好了，我要牛肉麵。"],
        ["A", "Anything to drink?", "要喝點什麼嗎？"],
        ["B", "Just water, thanks.", "白開水就好，謝謝。"]
      ]
    },
    inter: {
      v: [
        ["appetizer", "開胃菜", "We shared an appetizer before the main course."],
        ["reservation", "訂位", "I made a reservation for six people."],
        ["vegetarian", "素食者", "My sister is a vegetarian, so she doesn't eat meat."],
        ["spicy", "辣的", "Is this dish very spicy?"],
        ["leftovers", "剩菜", "Can I take the leftovers home?"],
        ["recommend", "推薦", "What do you recommend?"]
      ],
      p: [
        ["Could we get a table by the window?", "我們可以坐靠窗的位子嗎？"],
        ["I'm allergic to peanuts.", "我對花生過敏。"],
        ["Let's split the bill.", "我們各付各的吧。"]
      ],
      d: [
        ["A", "Good evening. Do you have a reservation?", "晚安，請問有訂位嗎？"],
        ["B", "Yes, under the name Chen, for four.", "有，陳先生，四位。"],
        ["A", "Right this way. Would you like to start with an appetizer?", "這邊請。要先來份開胃菜嗎？"],
        ["B", "Sure. What do you recommend? Nothing too spicy, please.", "好啊，你推薦什麼？請不要太辣的。"]
      ]
    },
    adv: {
      v: [
        ["palate", "味覺；品味", "The wine has a complex flavor that appeals to a refined palate."],
        ["savory", "鹹香的", "I prefer savory snacks to sweet ones."],
        ["culinary", "烹飪的", "Taipei has a vibrant culinary scene."],
        ["indulge", "盡情享受", "We decided to indulge in a seven-course tasting menu."],
        ["sustainable", "永續的", "The restaurant only serves sustainable seafood."],
        ["acquired taste", "後天培養的口味", "Stinky tofu is an acquired taste for many visitors."]
      ],
      p: [
        ["This dish really hits the spot.", "這道菜真是太對味了。"],
        ["I'm trying to cut back on sugar.", "我正在努力減少吃糖。"],
        ["The flavors are well balanced, though the sauce is a bit overpowering.", "味道很平衡，不過醬汁有點太搶味。"]
      ],
      d: [
        ["A", "How's the tasting menu so far?", "目前覺得這套品嚐菜單如何？"],
        ["B", "The scallop course was exquisite, but the dessert was a bit too rich for my palate.", "扇貝那道非常精緻，但甜點對我的口味來說有點太膩。"],
        ["A", "I agree. Still, the chef clearly has a bold culinary vision.", "同意。不過主廚顯然有大膽的烹飪理念。"],
        ["B", "Definitely worth the splurge for a special occasion.", "特殊場合絕對值得這樣奢侈一下。"]
      ]
    }
  },
  {
    id: "clothing", icon: "👕", zh: "衣・穿著", en: "Clothing & Fashion",
    basic: {
      v: [
        ["shirt", "襯衫", "He is wearing a blue shirt."],
        ["shoes", "鞋子", "These shoes are too small."],
        ["size", "尺寸", "What size do you wear?"],
        ["try on", "試穿", "Can I try on this jacket?"],
        ["cheap", "便宜的", "This T-shirt is very cheap."],
        ["wear", "穿；戴", "I wear a coat in winter."]
      ],
      p: [
        ["How much is this?", "這個多少錢？"],
        ["Do you have this in a larger size?", "這件有大一點的尺寸嗎？"],
        ["Where is the fitting room?", "試衣間在哪裡？"]
      ],
      d: [
        ["A", "Can I help you?", "需要幫忙嗎？"],
        ["B", "Yes. Can I try on this jacket?", "是的，我可以試穿這件外套嗎？"],
        ["A", "Sure. The fitting room is over there.", "當然，試衣間在那邊。"],
        ["B", "Thanks. Oh, it fits perfectly!", "謝謝。哇，剛剛好！"]
      ]
    },
    inter: {
      v: [
        ["outfit", "一套服裝", "I love your outfit today!"],
        ["casual", "休閒的", "The dress code is casual on Fridays."],
        ["fit", "合身", "These jeans fit me well."],
        ["refund", "退款", "I'd like a refund for this sweater."],
        ["on sale", "特價", "Everything in this store is on sale."],
        ["match", "搭配", "Does this tie match my suit?"]
      ],
      p: [
        ["It looks good on you.", "你穿起來很好看。"],
        ["Can I exchange this for a different color?", "我可以換別的顏色嗎？"],
        ["What's the dress code for the party?", "派對的服裝規定是什麼？"]
      ],
      d: [
        ["A", "What's the dress code for the wedding?", "婚禮的服裝規定是什麼？"],
        ["B", "Semi-formal, so a suit without a tie is fine.", "半正式，所以穿西裝不打領帶也可以。"],
        ["A", "Does this jacket match these pants?", "這件外套配這條褲子嗎？"],
        ["B", "It looks good on you, but try a darker shirt.", "你穿起來很好看，不過試試深色一點的襯衫。"]
      ]
    },
    adv: {
      v: [
        ["tailored", "量身訂做的", "He wore a tailored suit to the interview."],
        ["fast fashion", "快時尚", "Fast fashion has a huge environmental cost."],
        ["understated", "低調的", "Her style is elegant and understated."],
        ["versatile", "百搭的；多用途的", "A navy blazer is a versatile piece."],
        ["secondhand", "二手的", "I buy most of my clothes secondhand."],
        ["trendsetter", "潮流引領者", "She has become a trendsetter on social media."]
      ],
      p: [
        ["That color really brings out your eyes.", "那個顏色很襯你的眼睛。"],
        ["I'd rather invest in a few quality pieces than follow every trend.", "我寧可投資幾件好衣服，也不想追每個潮流。"],
        ["It's a bit too flashy for a business setting.", "這在商務場合有點太花俏了。"]
      ],
      d: [
        ["A", "I'm trying to build a capsule wardrobe.", "我在試著打造膠囊衣櫥。"],
        ["B", "Smart move. Fast fashion is cheap, but it doesn't last.", "聰明。快時尚便宜，但不耐穿。"],
        ["A", "Exactly. I'd rather invest in versatile, well-tailored pieces.", "沒錯，我寧可投資百搭又剪裁好的單品。"],
        ["B", "Secondhand shops are great for that, too.", "二手店也很適合找這種衣服。"]
      ]
    }
  },
  {
    id: "housing", icon: "🏠", zh: "住・居住", en: "Housing & Home",
    basic: {
      v: [
        ["apartment", "公寓", "I live in a small apartment."],
        ["kitchen", "廚房", "My mom is cooking in the kitchen."],
        ["bedroom", "臥室", "My bedroom is next to the bathroom."],
        ["rent", "租金；租", "The rent is ten thousand dollars a month."],
        ["neighbor", "鄰居", "Our neighbor is very friendly."],
        ["clean", "打掃", "I clean my room every Sunday."]
      ],
      p: [
        ["Where do you live?", "你住在哪裡？"],
        ["I live with my parents.", "我和父母一起住。"],
        ["Make yourself at home.", "別客氣，當自己家。"]
      ],
      d: [
        ["A", "Welcome! Come on in.", "歡迎！請進。"],
        ["B", "Thanks. What a nice apartment!", "謝謝，好漂亮的公寓！"],
        ["A", "Make yourself at home. The kitchen is over there.", "別客氣，當自己家。廚房在那邊。"],
        ["B", "It's so bright and clean!", "好明亮又好乾淨！"]
      ]
    },
    inter: {
      v: [
        ["landlord", "房東", "I need to call the landlord about the leak."],
        ["lease", "租約", "I signed a one-year lease."],
        ["utilities", "水電瓦斯費", "Are utilities included in the rent?"],
        ["furnished", "附家具的", "We're looking for a furnished apartment."],
        ["move in", "搬進來", "When can I move in?"],
        ["deposit", "押金", "The deposit is two months' rent."]
      ],
      p: [
        ["Is the apartment close to public transportation?", "公寓離大眾運輸近嗎？"],
        ["The sink is leaking. Could you send someone to fix it?", "水槽漏水了，可以派人來修嗎？"],
        ["Are pets allowed?", "可以養寵物嗎？"]
      ],
      d: [
        ["A", "Hi, is the apartment still available?", "你好，公寓還在出租嗎？"],
        ["B", "Yes. It's fully furnished, and the rent includes utilities.", "還在。家具齊全，租金含水電。"],
        ["A", "Great. How much is the deposit?", "太好了。押金多少？"],
        ["B", "Two months' rent, and the lease is for one year.", "兩個月租金，租約一年。"]
      ]
    },
    adv: {
      v: [
        ["mortgage", "房貸", "We took out a thirty-year mortgage."],
        ["down payment", "頭期款", "Saving for a down payment takes years."],
        ["renovate", "翻修", "They plan to renovate the old house."],
        ["gentrification", "仕紳化", "Gentrification has pushed rents higher in this neighborhood."],
        ["affordable", "負擔得起的", "There is a shortage of affordable housing."],
        ["zoning", "分區規劃", "Zoning laws limit how tall buildings can be."]
      ],
      p: [
        ["Property prices have skyrocketed in recent years.", "近年來房價飆漲。"],
        ["We're weighing the pros and cons of renting versus buying.", "我們在權衡租房與買房的利弊。"],
        ["Location is everything when it comes to real estate.", "談到房地產，地點就是一切。"]
      ],
      d: [
        ["A", "Are you still thinking of buying a place?", "你還在考慮買房嗎？"],
        ["B", "Yes, but prices have skyrocketed, and the down payment alone is daunting.", "是啊，但房價飆漲，光頭期款就很嚇人。"],
        ["A", "Have you considered an older unit you could renovate?", "有考慮買舊房子來翻修嗎？"],
        ["B", "That's an option, though I'd have to factor in renovation costs on top of the mortgage.", "是個選項，不過除了房貸還得把翻修費用算進去。"]
      ]
    }
  },
  {
    id: "household", icon: "🧺", zh: "居家用品", en: "Household Items",
    basic: {
      v: [
        ["toothbrush", "牙刷", "I need a new toothbrush."],
        ["toothpaste", "牙膏", "We're out of toothpaste."],
        ["shampoo", "洗髮精", "This shampoo smells nice."],
        ["toilet paper", "衛生紙（捲筒）", "Buy some toilet paper, please."],
        ["hair dryer", "吹風機", "Can I borrow your hair dryer?"],
        ["comb", "梳子", "Where is my comb?"]
      ],
      p: [
        ["Where do you keep the scissors?", "剪刀放在哪裡？"],
        ["We're out of toilet paper.", "衛生紙用完了。"],
        ["Can you hand me a towel?", "可以拿條毛巾給我嗎？"]
      ],
      d: [
        ["A", "Mom, where's the toothpaste?", "媽，牙膏在哪裡？"],
        ["B", "It's in the bathroom cabinet.", "在浴室的櫃子裡。"],
        ["A", "I can't find it. Oh, we're out!", "找不到。喔，用完了！"],
        ["B", "OK, I'll buy some today.", "好，我今天去買。"]
      ]
    },
    inter: {
      v: [
        ["detergent", "洗衣精", "Use less detergent for small loads."],
        ["extension cord", "延長線", "Plug the lamp into the extension cord."],
        ["ironing board", "燙衣板", "Set up the ironing board in the bedroom."],
        ["drying rack", "曬衣架", "Hang the shirts on the drying rack."],
        ["first aid kit", "急救箱", "Keep a first aid kit in the kitchen."],
        ["batteries", "電池", "The remote needs new batteries."]
      ],
      p: [
        ["The light bulb in the hallway burned out.", "走廊的燈泡燒壞了。"],
        ["Could you unplug the iron when you're done?", "用完可以把熨斗插頭拔掉嗎？"],
        ["The vacuum cleaner isn't picking anything up.", "吸塵器吸不起東西了。"]
      ],
      d: [
        ["A", "The washing machine is making a weird noise.", "洗衣機發出奇怪的聲音。"],
        ["B", "Did you leave something in your pockets?", "你口袋裡有留東西嗎？"],
        ["A", "Oh, a coin! That's probably it.", "喔，一枚硬幣！大概就是這個。"],
        ["B", "Take it out before it damages the drum.", "趁它還沒弄壞滾筒前拿出來。"]
      ]
    },
    adv: {
      v: [
        ["air purifier", "空氣清淨機", "An air purifier helps with allergies."],
        ["water filter", "濾水器", "Change the water filter every three months."],
        ["circuit breaker", "斷路器", "The circuit breaker tripped when we ran two heaters."],
        ["surge protector", "突波保護器", "Plug your computer into a surge protector."],
        ["warranty", "保固", "The fridge is still under warranty."],
        ["ergonomic", "符合人體工學的", "I bought an ergonomic office chair."]
      ],
      p: [
        ["It's more cost-effective to repair it than to replace it.", "修理比換新更划算。"],
        ["Look for appliances with a high energy-efficiency rating.", "挑選能源效率等級高的家電。"],
        ["Decluttering made our small apartment feel twice as big.", "斷捨離讓我們的小公寓感覺大了一倍。"]
      ],
      d: [
        ["A", "Our dryer keeps tripping the circuit breaker.", "我們的烘衣機一直讓斷路器跳掉。"],
        ["B", "It might be drawing too much current on a shared circuit.", "可能是共用迴路的電流太大。"],
        ["A", "Should we call an electrician or just replace it?", "要叫電工還是直接換掉？"],
        ["B", "Get it inspected first. It's still under warranty, so the repair might be free.", "先請人檢查。還在保固期內，維修可能免費。"]
      ]
    }
  },
  {
    // All words and phrases for this topic are in vocab-22.js and sent-18.js.
    id: "repairs", icon: "🔧", zh: "居家水電故障", en: "Home Repairs",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "The bathroom light won't turn on.", "浴室的燈打不開。"],
        ["B", "Maybe the bulb is burned out.", "可能是燈泡燒壞了。"],
        ["A", "I changed it. Still nothing.", "我換過了，還是不亮。"],
        ["B", "Check the breaker box. Maybe the power tripped.", "去看一下電箱，可能跳電了。"],
        ["A", "You're right! One switch was down. Now it works.", "你說得對！有一個開關跳下來了，現在好了。"],
        ["B", "Great. If it trips again, call an electrician.", "太好了。如果又跳電，就找電工來看。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "Water is dripping from my bathroom ceiling.", "我浴室的天花板在滴水。"],
        ["B", "It's probably a leak from the upstairs neighbor's pipes.", "可能是樓上鄰居的水管漏水。"],
        ["A", "Should I call the landlord first?", "我應該先打給房東嗎？"],
        ["B", "Yes. Take photos and videos first, then ask the building manager to contact upstairs.", "對，先拍照錄影，再請管理員聯絡樓上。"],
        ["A", "The plumber says he needs to do leak detection.", "水電師傅說要先抓漏。"],
        ["B", "Ask for a quote before he starts, and find out who pays.", "動工前先請他報價，也要弄清楚誰付錢。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "The breaker trips whenever the air conditioner and microwave run together.", "冷氣和微波爐一起開就跳電。"],
        ["B", "The circuit is overloaded. The AC should have its own dedicated circuit.", "這個迴路超載了，冷氣應該要有專用迴路。"],
        ["A", "The electrician also said the outlets aren't grounded. The wiring is forty years old.", "電工也說插座沒有接地，線路已經四十年了。"],
        ["B", "Then rewiring is worth it. It's expensive, but much cheaper than a fire.", "那重新配線很值得，雖然貴，但比火災便宜多了。"],
        ["A", "And our gas water heater is on the enclosed balcony.", "還有我們的瓦斯熱水器裝在加蓋的陽台。"],
        ["B", "Move it outside or switch to a forced-exhaust model. Carbon monoxide poisoning happens every winter.", "把它移到室外，或換成強制排氣型。每年冬天都有一氧化碳中毒事件。"]
      ]
    }
  },
  {
    id: "transport", icon: "🚇", zh: "行・交通", en: "Transportation",
    basic: {
      v: [
        ["bus", "公車", "I take the bus to school."],
        ["train", "火車", "The train leaves at nine."],
        ["ticket", "票", "I need a ticket to Taichung."],
        ["station", "車站", "Where is the train station?"],
        ["left", "左邊", "Turn left at the corner."],
        ["walk", "走路", "I walk to work every day."]
      ],
      p: [
        ["How do I get to the MRT station?", "捷運站怎麼走？"],
        ["Go straight and turn right.", "直走然後右轉。"],
        ["How long does it take?", "要花多久時間？"]
      ],
      d: [
        ["A", "Excuse me, how do I get to the train station?", "不好意思，火車站怎麼走？"],
        ["B", "Go straight and turn left at the bank.", "直走，在銀行那裡左轉。"],
        ["A", "How long does it take to walk there?", "走路過去要多久？"],
        ["B", "About ten minutes.", "大約十分鐘。"]
      ]
    },
    inter: {
      v: [
        ["commute", "通勤", "My commute takes about forty minutes."],
        ["transfer", "轉乘", "You need to transfer at Taipei Main Station."],
        ["delay", "延誤", "There's a delay because of the heavy rain."],
        ["rush hour", "尖峰時刻", "The MRT is crowded during rush hour."],
        ["fare", "車資", "The fare is thirty dollars."],
        ["traffic jam", "塞車", "Sorry I'm late. I got stuck in a traffic jam."]
      ],
      p: [
        ["Which platform does the train leave from?", "火車從哪個月台出發？"],
        ["I missed my stop.", "我坐過站了。"],
        ["Could you give me a ride?", "可以載我一程嗎？"]
      ],
      d: [
        ["A", "Sorry I'm late. I got stuck in a traffic jam.", "抱歉我遲到了，遇到塞車。"],
        ["B", "No worries. Rush hour is terrible around here.", "沒關係，這附近尖峰時刻很糟。"],
        ["A", "Next time I'll take the MRT, even if I have to transfer.", "下次我搭捷運，就算要轉乘也沒關係。"],
        ["B", "Good idea. It's usually faster.", "好主意，通常比較快。"]
      ]
    },
    adv: {
      v: [
        ["infrastructure", "基礎建設", "The government is investing in rail infrastructure."],
        ["congestion", "擁塞", "Congestion pricing could reduce traffic downtown."],
        ["emissions", "排放", "Electric buses cut carbon emissions."],
        ["autonomous", "自動駕駛的；自主的", "Autonomous vehicles are still being tested."],
        ["itinerary", "行程", "Let me send you our itinerary."],
        ["layover", "轉機停留", "We have a five-hour layover in Tokyo."]
      ],
      p: [
        ["Public transit should be the backbone of urban mobility.", "大眾運輸應該是都市交通的骨幹。"],
        ["Our flight was rerouted due to bad weather.", "我們的班機因天候不佳改道。"],
        ["It's not worth the hassle of driving downtown.", "開車進市區不值得那個麻煩。"]
      ],
      d: [
        ["A", "Do you think the city should introduce congestion pricing?", "你覺得城市該實施擁塞收費嗎？"],
        ["B", "In principle, yes. It would cut emissions and ease traffic.", "原則上贊成，能減少排放並紓解交通。"],
        ["A", "But wouldn't it hit low-income commuters the hardest?", "但這不是對低收入通勤族衝擊最大嗎？"],
        ["B", "That's why the revenue should be reinvested in public transit infrastructure.", "所以收入應該再投入大眾運輸的基礎建設。"]
      ]
    }
  },
  {
    // All words and phrases for this topic are in vocab-23.js and sent-19.js.
    id: "accident", icon: "🚑", zh: "交通事故", en: "Traffic Accidents",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Are you okay? Are you hurt?", "你還好嗎？有受傷嗎？"],
        ["B", "I think I'm fine, but my knee hurts a little.", "我應該沒事，但膝蓋有點痛。"],
        ["A", "Don't move too fast. I'll call 110 and 119.", "先別急著動，我來打 110 和 119。"],
        ["B", "Thank you. My scooter is badly scratched.", "謝謝你。我的機車刮得很嚴重。"],
        ["A", "Take pictures of everything before anyone moves the vehicles.", "在任何人移動車輛前，先把現場都拍下來。"],
        ["B", "Good idea. Did you see what happened?", "好主意。你有看到發生什麼事嗎？"],
        ["A", "Yes. The car turned right without looking. I'll stay as a witness.", "有，那台車沒看就右轉。我會留下來當目擊者。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "You hit my car from behind!", "你從後面撞到我的車！"],
        ["B", "I'm sorry, but you braked suddenly.", "抱歉，但是你突然煞車。"],
        ["A", "Let's not argue. I'll call the police, and we can let them sort it out.", "我們別吵了，我來報警，讓警察處理。"],
        ["B", "Should we move our cars? We're blocking traffic.", "要把車移開嗎？我們擋到車流了。"],
        ["A", "Take photos first and mark the positions. Then we can move to the side.", "先拍照、標記位置，然後再移到路邊。"],
        ["B", "Okay. My dashcam recorded everything. Here's my insurance information.", "好。我的行車紀錄器都有錄到，這是我的保險資料。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "The other driver's insurer offered a settlement, but it barely covers my medical bills.", "對方的保險公司提出和解，但幾乎只夠付我的醫藥費。"],
        ["B", "Don't sign anything yet. Wait for the preliminary analysis report.", "先什麼都別簽，等初步分析研判表出來。"],
        ["A", "His own dashcam shows he ran the red light.", "他自己的行車紀錄器顯示他闖紅燈。"],
        ["B", "Then liability is clear. You can apply for mediation at the district office. It's free.", "那責任就很清楚了。你可以到區公所申請調解，是免費的。"],
        ["A", "And if mediation fails?", "如果調解不成呢？"],
        ["B", "Then file a civil claim. For negligent injury, a criminal complaint must be filed within six months.", "那就提民事求償。過失傷害的刑事告訴要在六個月內提出。"]
      ]
    }
  },
  {
    // Words are in vocab-24.js, phrases in sent-20.js.
    id: "fire", icon: "🧯", zh: "消防安全", en: "Fire Safety",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Do you smell smoke?", "你有聞到煙味嗎？"],
        ["B", "Yes! The pan is on fire!", "有！鍋子著火了！"],
        ["A", "Don't use water! Turn off the stove and put the lid on.", "不要用水！關掉爐火，蓋上鍋蓋。"],
        ["B", "Okay, the lid is on. The fire is out.", "好，蓋上了，火熄了。"],
        ["A", "Good. Leave the lid on until the pan cools down.", "很好。等鍋子冷卻前都不要掀開。"],
        ["B", "That was scary. We need a fire extinguisher in the kitchen.", "好可怕。我們廚房需要放一支滅火器。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "The fire alarm is ringing, and there's smoke in the hallway.", "火警警報在響，走廊有煙。"],
        ["B", "Feel the door first. Is it hot?", "先摸摸門，燙不燙？"],
        ["A", "Yes, it's hot, and the smoke is getting thicker.", "很燙，而且煙越來越濃了。"],
        ["B", "Then don't open it. Small fire, get out fast. Thick smoke, close the door.", "那就不要開。小火快逃，濃煙關門。"],
        ["A", "Okay. I'll put wet towels under the door and call 119.", "好，我用濕毛巾塞住門縫，然後打 119。"],
        ["B", "Tell them your address and floor, then wave something bright from the window.", "告訴他們地址和樓層，然後從窗戶揮動顏色鮮豔的東西。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "The inspection report says our building's fire doors are always propped open.", "檢查報告說我們大樓的防火門總是被撐開。"],
        ["B", "That's dangerous. In a fire, the stairwell would act like a chimney.", "那很危險。一旦失火，樓梯間就會變成煙囪。"],
        ["A", "The stairwell is also full of scooters and junk.", "樓梯間還堆滿了機車和雜物。"],
        ["B", "Remember the 2021 fire in Kaohsiung? Clutter and old wiring made it deadly.", "記得 2021 年高雄城中城大火嗎？雜物和老舊線路讓它變得致命。"],
        ["A", "We should raise it at the residents' meeting and ask the fire department to inspect.", "我們應該在住戶大會上提出，並請消防局來檢查。"],
        ["B", "And we should check that every unit has a working residential fire alarm.", "還要確認每一戶都有能正常運作的住宅用火災警報器。"]
      ]
    }
  },
  {
    // Words are in vocab-29.js, phrases in sent-25.js.
    id: "prepare", icon: "🎒", zh: "緊急防災", en: "Emergency Preparedness",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "The news says a typhoon is coming tomorrow.", "新聞說明天颱風要來。"],
        ["B", "Do we have enough water and food?", "我們的水和食物夠嗎？"],
        ["A", "We have some rice and instant noodles, but not much water.", "我們有一些米和泡麵，但水不多。"],
        ["B", "Let's buy bottled water and canned food today, and fill the bathtub tonight.", "我們今天去買瓶裝水和罐頭，今晚把浴缸裝滿水。"],
        ["A", "Good idea. I'll charge the power bank and find the flashlight.", "好主意。我來幫行動電源充電，再把手電筒找出來。"],
        ["B", "And don't forget food for the cat!", "還有別忘了貓的食物！"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "I'm putting together a go-bag for each of us. What should go in it?", "我在幫我們每個人準備緊急避難包。裡面應該放什麼？"],
        ["B", "Water, ready-to-eat food, a flashlight, a whistle, cash and a week of your medicine.", "水、即食食物、手電筒、哨子、現金，還有一週份的藥。"],
        ["A", "How much water should we store at home?", "我們在家應該存多少水？"],
        ["B", "At least three liters per person per day, for three days or more.", "每人每天至少三公升，準備三天以上。"],
        ["A", "And if the power goes out?", "那如果停電呢？"],
        ["B", "Eat the food in the fridge first, keep the door closed, and save the canned food for last.", "先吃冰箱裡的食物，冰箱門關好，罐頭留到最後。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "Should we really keep two weeks of supplies? It feels excessive.", "我們真的要準備兩週的物資嗎？感覺有點太多了。"],
        ["B", "After a major earthquake, roads and supply chains could be cut for days.", "大地震之後，道路和供應鏈可能好幾天都中斷。"],
        ["A", "But I don't want to look like I'm panic buying.", "可是我不想看起來像在恐慌性搶購。"],
        ["B", "That's the point. Build it slowly, a few items each week, and rotate them.", "重點就在這裡。慢慢累積，每週買幾樣，再輪流使用。"],
        ["A", "And our building's pumps need electricity, so the water could stop too.", "而且我們大樓的抽水馬達需要電，所以可能連水也會停。"],
        ["B", "Exactly. Store water in food-grade containers, and check on the elderly couple next door.", "沒錯。用食品級容器儲水，也要關心隔壁那對老夫婦。"]
      ]
    }
  },
  {
    // All words for this topic are in vocab-8.js.
    id: "airport", icon: "✈️", zh: "機場", en: "At the Airport",
    basic: {
      v: [],
      p: [
        ["Where is the check-in counter?", "報到櫃台在哪裡？"],
        ["Window or aisle?", "靠窗還是靠走道？"],
        ["Have a nice flight!", "祝你旅途愉快！"]
      ],
      d: [
        ["A", "Passport, please.", "請出示護照。"],
        ["B", "Here you are.", "在這裡。"],
        ["A", "Window or aisle?", "靠窗還是走道？"],
        ["B", "Window, please.", "靠窗，謝謝。"]
      ]
    },
    inter: {
      v: [],
      p: [
        ["I'd like to check in for my flight to Tokyo.", "我要辦理飛往東京班機的報到。"],
        ["How many bags can I check?", "我可以託運幾件行李？"],
        ["My luggage didn't arrive.", "我的行李沒有到。"]
      ],
      d: [
        ["A", "Do you have any bags to check?", "有行李要託運嗎？"],
        ["B", "Just this one. Is it overweight?", "只有這件，有超重嗎？"],
        ["A", "It's 24 kilos, so it's one kilo over the allowance.", "24 公斤，超過限額一公斤。"],
        ["B", "I'll move a few things to my carry-on.", "我把一些東西移到隨身行李。"]
      ]
    },
    adv: {
      v: [],
      p: [
        ["We've been rebooked on a later flight at no extra cost.", "我們被免費改到較晚的航班。"],
        ["Due to a ground stop, all departures are on hold.", "因地面停飛命令，所有離境航班暫停。"],
        ["I'd like to file a claim for my damaged suitcase.", "我想為損壞的行李箱提出索賠。"]
      ],
      d: [
        ["A", "Our flight is overbooked, and they're asking for volunteers.", "我們的班機超賣了，他們在徵求自願改票的人。"],
        ["B", "What's the compensation?", "賠償是什麼？"],
        ["A", "A 400-dollar voucher, a hotel night, and a seat on tomorrow's first flight.", "400 美元抵用券、一晚飯店，加上明天第一班的座位。"],
        ["B", "Tempting, but I have a connection in Singapore I can't miss.", "很誘人，但我在新加坡有一班不能錯過的轉機。"]
      ]
    }
  },
  {
    id: "education", icon: "📚", zh: "育・教育", en: "Education",
    basic: {
      v: [
        ["teacher", "老師", "My teacher is very kind."],
        ["homework", "作業", "I do my homework after dinner."],
        ["class", "課", "English class starts at eight."],
        ["learn", "學習", "I want to learn English."],
        ["test", "考試", "We have a math test tomorrow."],
        ["library", "圖書館", "Let's study in the library."]
      ],
      p: [
        ["Can you say that again, please?", "可以再說一次嗎？"],
        ["What does this word mean?", "這個字是什麼意思？"],
        ["How do you spell it?", "怎麼拼？"]
      ],
      d: [
        ["A", "What does \"delighted\" mean?", "「delighted」是什麼意思？"],
        ["B", "It means \"very happy.\"", "意思是「非常開心」。"],
        ["A", "How do you spell it?", "怎麼拼？"],
        ["B", "D-E-L-I-G-H-T-E-D.", "D-E-L-I-G-H-T-E-D。"]
      ]
    },
    inter: {
      v: [
        ["major", "主修", "My major is computer science."],
        ["scholarship", "獎學金", "She got a scholarship to study abroad."],
        ["deadline", "截止期限", "The deadline for the report is Friday."],
        ["semester", "學期", "This semester I'm taking five courses."],
        ["tuition", "學費", "Tuition is getting more expensive every year."],
        ["graduate", "畢業", "I will graduate next June."]
      ],
      p: [
        ["I'm cramming for my final exam.", "我在為期末考臨時抱佛腳。"],
        ["Could I get an extension on the assignment?", "作業可以延期嗎？"],
        ["What are you planning to do after you graduate?", "你畢業後打算做什麼？"]
      ],
      d: [
        ["A", "You look exhausted. Are you okay?", "你看起來好累，還好嗎？"],
        ["B", "I'm cramming for finals, and my paper deadline is tomorrow.", "我在準備期末考，報告明天就截止。"],
        ["A", "Why don't you ask the professor for an extension?", "何不跟教授申請延期？"],
        ["B", "Good idea. I'll email her right now.", "好主意，我現在就寄信給她。"]
      ]
    },
    adv: {
      v: [
        ["curriculum", "課程綱要", "The new curriculum emphasizes critical thinking."],
        ["rote learning", "死記硬背", "Rote learning alone does not build real understanding."],
        ["dissertation", "博士論文", "He is writing his dissertation on climate policy."],
        ["lifelong learning", "終身學習", "Lifelong learning is essential in a changing economy."],
        ["equity", "公平；平等", "Educational equity remains a major challenge."],
        ["pedagogy", "教學法", "Her pedagogy focuses on project-based learning."]
      ],
      p: [
        ["The system places too much emphasis on standardized testing.", "這個體制太過重視標準化考試。"],
        ["Students should be taught how to think, not what to think.", "應該教學生如何思考，而不是思考什麼。"],
        ["There's a growing gap between what schools teach and what employers need.", "學校所教與雇主所需之間的落差越來越大。"]
      ],
      d: [
        ["A", "Do you think the new curriculum is an improvement?", "你覺得新課綱有比較好嗎？"],
        ["B", "Partly. It moves away from rote learning, which is long overdue.", "部分是。它擺脫了死記硬背，這早該如此。"],
        ["A", "But teachers say they weren't given enough training to adapt.", "但老師們說他們沒有得到足夠的培訓來調整。"],
        ["B", "True. A reform is only as good as its implementation.", "沒錯，改革好不好，取決於執行。"]
      ]
    }
  },
  {
    id: "fun", icon: "🎬", zh: "樂・娛樂休閒", en: "Entertainment & Leisure",
    basic: {
      v: [
        ["movie", "電影", "Let's watch a movie tonight."],
        ["music", "音樂", "I listen to music every day."],
        ["game", "遊戲；比賽", "My brother plays video games."],
        ["weekend", "週末", "What do you do on the weekend?"],
        ["fun", "好玩的", "The party was really fun."],
        ["favorite", "最喜歡的", "My favorite food is dumplings."]
      ],
      p: [
        ["What do you like to do for fun?", "你平常喜歡做什麼休閒活動？"],
        ["Do you want to go to the movies?", "要不要去看電影？"],
        ["That sounds great!", "聽起來很棒！"]
      ],
      d: [
        ["A", "What are you doing this weekend?", "你這週末要做什麼？"],
        ["B", "Nothing much. Do you want to go to the movies?", "沒什麼事。要不要去看電影？"],
        ["A", "That sounds great! What do you want to see?", "聽起來很棒！你想看什麼？"],
        ["B", "How about the new animated movie?", "那部新的動畫片怎麼樣？"]
      ]
    },
    inter: {
      v: [
        ["concert", "演唱會", "We got tickets for the concert."],
        ["binge-watch", "追劇；一口氣看完", "I binge-watch dramas on weekends."],
        ["hobby", "嗜好", "Photography is my hobby."],
        ["spoiler", "劇透", "No spoilers, please! I haven't seen it yet."],
        ["streaming", "串流", "Streaming services have changed how we watch TV."],
        ["sold out", "售完", "The tickets were sold out in minutes."]
      ],
      p: [
        ["Have you seen the latest episode?", "你看了最新一集嗎？"],
        ["I'm not really into horror movies.", "我不太喜歡恐怖片。"],
        ["It was a total waste of time.", "完全浪費時間。"]
      ],
      d: [
        ["A", "Have you seen the latest episode?", "你看了最新一集嗎？"],
        ["B", "Not yet! No spoilers, please.", "還沒！拜託不要劇透。"],
        ["A", "Okay, okay. But you have to watch it tonight.", "好啦好啦，不過你今晚一定要看。"],
        ["B", "I'll probably binge-watch the rest of the season.", "我大概會把這季剩下的一口氣看完。"]
      ]
    },
    adv: {
      v: [
        ["plot twist", "劇情轉折", "The plot twist at the end caught everyone off guard."],
        ["critically acclaimed", "廣受好評的", "It's a critically acclaimed indie film."],
        ["immersive", "沉浸式的", "The museum offers an immersive art experience."],
        ["mainstream", "主流的", "Her music has finally gone mainstream."],
        ["nostalgic", "懷舊的", "The soundtrack makes me feel nostalgic."],
        ["escapism", "逃避現實", "Fantasy novels offer a form of escapism."]
      ],
      p: [
        ["It didn't live up to the hype.", "不如宣傳的那麼好。"],
        ["The cinematography was breathtaking, but the pacing dragged.", "攝影美得驚人，但節奏拖沓。"],
        ["It's the kind of film that stays with you long after the credits roll.", "那是片尾字幕跑完後仍讓你久久難忘的電影。"]
      ],
      d: [
        ["A", "So, was the film as good as the reviews said?", "所以那部電影有像評論說的那麼好嗎？"],
        ["B", "Honestly, it didn't quite live up to the hype.", "老實說，不太符合期待。"],
        ["A", "Really? It's so critically acclaimed.", "真的嗎？它可是廣受好評耶。"],
        ["B", "The visuals were immersive, but the plot twist felt forced.", "視覺很有沉浸感，但劇情轉折感覺很牽強。"]
      ]
    }
  },
  {
    // Words are in vocab-25.js, phrases in sent-21.js.
    id: "camping", icon: "🏕️", zh: "露營", en: "Camping",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "This spot looks good. The ground is flat.", "這個位置看起來不錯，地面很平。"],
        ["B", "Great. Let's put up the tent before it gets dark.", "太好了。天黑前先把帳篷搭好吧。"],
        ["A", "Can you hold this pole? I'll put in the pegs.", "你可以扶著這根營柱嗎？我來打營釘。"],
        ["B", "Sure. Did you bring the flashlight?", "好啊。你有帶手電筒嗎？"],
        ["A", "Yes, and bug spray too. The mosquitoes are terrible here.", "有，還有防蚊液。這裡蚊子超多。"],
        ["B", "After dinner, let's roast marshmallows and look at the stars.", "晚餐後我們來烤棉花糖、看星星吧。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "How about pitching the tent right by the river? The view is amazing.", "我們把帳篷搭在河邊好不好？風景超美。"],
        ["B", "Bad idea. Afternoon thunderstorms are common here, and a flash flood can come fast.", "不好。這裡常有午後雷陣雨，溪水暴漲可能來得很快。"],
        ["A", "Okay, let's take the site on higher ground, then.", "好吧，那我們選地勢高一點的營位。"],
        ["B", "And let's set up the tarp over the kitchen in case it rains.", "我們也在廚房區上面搭天幕，以防下雨。"],
        ["A", "Good call. By the way, never use the gas stove inside the tent.", "好主意。對了，絕對不要在帳篷裡用瓦斯爐。"],
        ["B", "I know. Carbon monoxide. I'll cook under the tarp.", "我知道，會一氧化碳中毒。我在天幕下煮。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "I found a cheap campground by a stream. It has great reviews.", "我找到一個溪邊的便宜露營區，評價很好。"],
        ["B", "Is it on the list of legal campgrounds? Many sites on slopeland have no permits.", "它在合法露營區名單上嗎？很多山坡地上的營地都沒有許可。"],
        ["A", "It's not on the list, and they don't mention insurance.", "不在名單上，也沒提到保險。"],
        ["B", "Then I'd skip it. If there's a heavy rain advisory, a riverside site is the last place you want to be.", "那我會跳過。一旦有豪雨特報，溪邊營地是你最不想待的地方。"],
        ["A", "Fair enough. Let's book a registered site and check the refund policy for typhoons.", "有道理。我們訂一個合法登記的營地，並看清楚颱風的退款規定。"],
        ["B", "And remember: leave no trace. Pack out everything, including food scraps.", "還有，記得無痕山林。所有東西都要帶走，包括廚餘。"]
      ]
    }
  },
  {
    // Words are in vocab-26.js, phrases in sent-22.js.
    id: "survival", icon: "🧭", zh: "野外求生", en: "Wilderness Survival",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "I can't see the trail anymore. I think we're lost.", "我看不到步道了，我覺得我們迷路了。"],
        ["B", "Don't panic. Let's stop and think.", "別慌，我們先停下來想一想。"],
        ["A", "Should we keep walking?", "我們要繼續走嗎？"],
        ["B", "No. It's getting dark. Let's stay here and call 119.", "不要，天快黑了。我們待在這裡，打 119。"],
        ["A", "I have one bar of signal. I'll send our location.", "我有一格訊號，我來傳我們的位置。"],
        ["B", "Good. Put on all your clothes and blow the whistle three times every few minutes.", "很好。把衣服都穿上，每隔幾分鐘吹三聲哨子。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "Let's follow this stream down. It should lead to a road.", "我們沿著這條溪往下走吧，應該會通到馬路。"],
        ["B", "That's a common mistake. In Taiwan, streams often end at waterfalls and cliffs.", "這是常見的錯誤。在台灣，溪谷常常通到瀑布和斷崖。"],
        ["A", "Then what should we do?", "那我們該怎麼辦？"],
        ["B", "Go back up to the ridge. It's easier to get a signal and for helicopters to see us.", "回到稜線上。那裡比較容易收到訊號，直升機也比較容易看到我們。"],
        ["A", "My clothes are soaked, and I'm starting to shiver.", "我的衣服濕透了，開始發抖了。"],
        ["B", "Change into dry layers now and eat something. Shivering is an early sign of hypothermia.", "現在就換上乾的衣物並吃點東西。發抖是失溫的早期徵兆。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "We're only an hour from the summit. Let's push on.", "我們離山頂只剩一個小時，繼續衝吧。"],
        ["B", "It's past our turnaround time, and thunderstorms are building.", "已經過了我們的折返時間，而且雷雨雲正在形成。"],
        ["A", "But we may never get another chance.", "可是我們可能再也沒機會了。"],
        ["B", "That's summit fever talking. The mountain will still be here next year.", "那是攻頂執念在作祟。山明年還會在這裡。"],
        ["A", "You're right. Being on an exposed ridge in lightning is not worth it.", "你說得對。打雷時待在裸露的稜線上不值得。"],
        ["B", "Let's head down and update our registration so rescuers know our new plan.", "我們下山吧，並更新登山計畫，讓搜救人員知道我們改了行程。"]
      ]
    }
  },
  {
    id: "family", icon: "👨‍👩‍👧", zh: "家庭生活", en: "Family & Daily Life",
    basic: {
      v: [
        ["family", "家人；家庭", "I have a big family."],
        ["parents", "父母", "My parents live in Tainan."],
        ["brother", "兄弟", "My brother is ten years old."],
        ["cook", "煮飯", "My dad cooks dinner on Sundays."],
        ["together", "一起", "We eat dinner together every night."],
        ["love", "愛", "I love my family."]
      ],
      p: [
        ["How many people are in your family?", "你家有幾個人？"],
        ["I'm the oldest child.", "我是家裡的老大。"],
        ["Good night, Mom.", "媽，晚安。"]
      ],
      d: [
        ["A", "How many people are in your family?", "你家有幾個人？"],
        ["B", "Five. My parents, my two brothers, and me.", "五個。我爸媽、兩個哥哥和我。"],
        ["A", "Are you the youngest?", "你是最小的嗎？"],
        ["B", "Yes, I am. What about you?", "是的。那你呢？"]
      ]
    },
    inter: {
      v: [
        ["chores", "家事", "We share the chores at home."],
        ["relatives", "親戚", "We visit our relatives during Chinese New Year."],
        ["raise", "撫養", "My grandparents helped raise me."],
        ["get along", "相處融洽", "I get along well with my sister."],
        ["argue", "爭吵", "My brothers often argue about small things."],
        ["reunion", "團聚", "We have a family reunion every summer."]
      ],
      p: [
        ["Whose turn is it to do the dishes?", "輪到誰洗碗？"],
        ["We're having a family reunion this weekend.", "我們這週末有家族聚會。"],
        ["My mom is always nagging me to clean my room.", "我媽老是唸我要整理房間。"]
      ],
      d: [
        ["A", "Whose turn is it to do the dishes?", "輪到誰洗碗了？"],
        ["B", "Yours! I did them last night.", "你啊！我昨晚洗過了。"],
        ["A", "Fine. Can you take out the trash, then?", "好吧。那你可以去倒垃圾嗎？"],
        ["B", "Deal. Let's finish the chores before Mom gets home.", "成交。媽回來前把家事做完吧。"]
      ]
    },
    adv: {
      v: [
        ["generation gap", "代溝", "There's a generation gap between my grandparents and me."],
        ["work-life balance", "工作與生活平衡", "Finding a healthy work-life balance is hard for new parents."],
        ["upbringing", "教養；成長背景", "Her strict upbringing shaped her work ethic."],
        ["elderly care", "長照", "Elderly care is a growing concern in an aging society."],
        ["filial piety", "孝道", "Filial piety is a core value in many Asian cultures."],
        ["dynamics", "互動關係", "Family dynamics change when a new baby arrives."]
      ],
      p: [
        ["We don't always see eye to eye, but we respect each other.", "我們意見不總是一致，但彼此尊重。"],
        ["Juggling a career and raising kids is exhausting.", "兼顧事業和養小孩讓人筋疲力盡。"],
        ["Blood is thicker than water.", "血濃於水。"]
      ],
      d: [
        ["A", "How are you managing now that your father needs full-time care?", "你父親需要全天照顧，你現在怎麼應付？"],
        ["B", "It's tough. Juggling work and elderly care is draining.", "很辛苦，同時兼顧工作和長照很耗人。"],
        ["A", "Have you looked into government long-term care services?", "你有研究過政府的長照服務嗎？"],
        ["B", "Yes, we're applying. My siblings and I don't always see eye to eye, but we're in this together.", "有，正在申請。我和兄弟姊妹意見不總是一致，但我們同舟共濟。"]
      ]
    }
  },
  {
    id: "friends", icon: "💬", zh: "朋友談話", en: "Talking with Friends",
    basic: {
      v: [
        ["friend", "朋友", "She is my best friend."],
        ["meet", "見面；認識", "Nice to meet you!"],
        ["name", "名字", "What's your name?"],
        ["free", "有空的", "Are you free tomorrow?"],
        ["call", "打電話", "I'll call you later."],
        ["happy", "開心的", "I'm happy to see you."]
      ],
      p: [
        ["How are you doing?", "你好嗎？"],
        ["Long time no see!", "好久不見！"],
        ["See you later!", "待會見！"]
      ],
      d: [
        ["A", "Hey, long time no see! How are you doing?", "嘿，好久不見！你好嗎？"],
        ["B", "I'm great, thanks! And you?", "我很好，謝謝！你呢？"],
        ["A", "Pretty good. Are you free tomorrow?", "還不錯。你明天有空嗎？"],
        ["B", "Yes! Let's have lunch together.", "有！我們一起吃午餐吧。"]
      ]
    },
    inter: {
      v: [
        ["catch up", "敘舊", "Let's grab coffee and catch up."],
        ["hang out", "出去玩；一起混", "We usually hang out at the park."],
        ["invite", "邀請", "I'd like to invite you to my party."],
        ["text", "傳訊息", "Text me when you get home."],
        ["plans", "計畫", "Do you have any plans this weekend?"],
        ["cancel", "取消", "Sorry, I have to cancel tonight."]
      ],
      p: [
        ["What have you been up to?", "你最近在忙什麼？"],
        ["I'll take a rain check.", "這次先不了，改天吧。"],
        ["Just kidding!", "開玩笑的啦！"]
      ],
      d: [
        ["A", "Hey! What have you been up to?", "嘿！你最近在忙什麼？"],
        ["B", "Work, mostly. We should hang out sometime.", "大多在忙工作。我們找時間出去玩吧。"],
        ["A", "Do you have any plans this Saturday?", "你這週六有什麼計畫嗎？"],
        ["B", "Nope. Let's grab dinner and catch up. I'll text you.", "沒有。一起吃晚餐敘敘舊吧，我再傳訊息給你。"]
      ]
    },
    adv: {
      v: [
        ["small talk", "閒聊", "I'm not great at small talk."],
        ["drift apart", "漸行漸遠", "Many friends drift apart after college."],
        ["confide in", "向…吐露心事", "I can always confide in her."],
        ["reconnect", "重新聯繫", "Social media helped me reconnect with old classmates."],
        ["tactful", "圓滑的；得體的", "Try to be tactful when you give feedback."],
        ["banter", "打趣；說笑", "Their friendly banter made everyone laugh."]
      ],
      p: [
        ["I didn't mean to step on your toes.", "我不是故意冒犯你的。"],
        ["Let's agree to disagree.", "我們就各自保留意見吧。"],
        ["You can count on me.", "你可以依靠我。"]
      ],
      d: [
        ["A", "I feel like we've drifted apart since you moved.", "感覺你搬家後我們漸行漸遠了。"],
        ["B", "I know, and I'm sorry. I've been overwhelmed with the new job.", "我知道，對不起。我被新工作壓得喘不過氣。"],
        ["A", "I get it. I just miss having someone to confide in.", "我懂，只是很懷念有人可以說心事。"],
        ["B", "Let's make it a point to call every Sunday. You can count on me.", "我們每週日固定通電話吧，你可以依靠我。"]
      ]
    }
  },
  {
    // Words are in vocab-28.js, phrases in sent-24.js.
    id: "respect", icon: "🙏", zh: "婉拒與文化尊重", en: "Saying No & Cultural Respect",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Would you like some beer?", "要喝點啤酒嗎？"],
        ["B", "No, thank you. I don't drink alcohol.", "不用了，謝謝，我不喝酒。"],
        ["A", "Oh, sorry. How about some juice?", "喔，抱歉。那果汁呢？"],
        ["B", "Juice is great, thank you.", "果汁很好，謝謝。"],
        ["A", "Try this soup, too. It has pork in it.", "也嚐嚐這個湯，裡面有豬肉。"],
        ["B", "It looks delicious, but I don't eat pork. Is there anything with just vegetables?", "看起來很好吃，但我不吃豬肉。有只放蔬菜的嗎？"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "We're having a barbecue on Saturday. Can you come?", "我們星期六要烤肉，你能來嗎？"],
        ["B", "Thanks for asking, but I'm afraid I can't make it. I have a family event.", "謝謝你問我，但恐怕我沒辦法去，我有家庭聚會。"],
        ["A", "No problem. Maybe next time?", "沒關係，下次吧？"],
        ["B", "Definitely. Can I take a rain check?", "一定。可以改天再約嗎？"],
        ["A", "Of course. Oh, and Ramadan starts next month, right? Should we hold the team dinner after sunset?", "當然。對了，下個月是齋戒月吧？我們要不要把團隊聚餐改在日落之後？"],
        ["B", "That's very considerate. Thank you for asking.", "你真體貼，謝謝你問我。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "I asked our partners if they could finish by Friday. They said, \"That may be difficult.\"", "我問合作夥伴能不能在週五前完成，他們說：「這可能有點困難。」"],
        ["B", "In a high-context culture, that's usually a polite no.", "在高語境文化中，那通常是客氣的拒絕。"],
        ["A", "Really? I thought they meant they'd try.", "真的嗎？我以為他們的意思是會盡量。"],
        ["B", "It's easy to miss. If we push them in the group meeting, they may lose face.", "這很容易誤解。如果我們在群組會議上逼他們，他們可能會沒面子。"],
        ["A", "So what should we do?", "那我們該怎麼做？"],
        ["B", "Ask privately what timeline would work for them, and offer an alternative. That way, everyone saves face.", "私下問他們什麼時程可行，並提出替代方案。這樣大家都有面子。"]
      ]
    }
  },
  {
    // All words and phrases for this topic are in vocab-21.js and sent-17.js.
    id: "movie", icon: "🎬", zh: "電影口語", en: "Movie & TV Talk",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Come on, let's go see a movie.", "走啦，我們去看電影。"],
        ["B", "Now? I'm beat.", "現在？我累壞了。"],
        ["A", "Seriously? It's the new superhero movie!", "真的假的？是那部新的超級英雄電影耶！"],
        ["B", "Fine, I'm in. But you're buying the popcorn.", "好啦，算我一份。但爆米花你請。"],
        ["A", "Deal!", "成交！"],
        ["B", "And no talking during the movie. I mean it.", "還有看電影時不准講話，我是認真的。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "I need a favor.", "我需要你幫個忙。"],
        ["B", "What's in it for me?", "我有什麼好處？"],
        ["A", "Just humor me. Help me move this Saturday, and dinner's on me.", "就順著我一次嘛。這週六幫我搬家，晚餐我請。"],
        ["B", "Let me guess. You live on the fifth floor with no elevator.", "我猜猜，你住五樓而且沒電梯。"],
        ["A", "Long story short... yes.", "長話短說……對。"],
        ["B", "You've got to be kidding me. Fine, but you owe me big time.", "你一定是在開玩笑。好啦，但你欠我一次大的。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "Let's address the elephant in the room. The project is three weeks behind.", "我們來談談大家都避而不談的問題吧，專案落後三週了。"],
        ["B", "Somebody dropped the ball, but let's not throw anyone under the bus.", "有人出了包，但我們別把任何人推出去當替死鬼。"],
        ["A", "Agreed. The bottom line is we need more time.", "同意。重點是我們需要更多時間。"],
        ["B", "Then I'll bite the bullet and tell the client today.", "那我就硬著頭皮今天告訴客戶。"],
        ["A", "Good call. Better to come clean now than get caught later.", "好決定，現在坦白總比之後被抓到好。"],
        ["B", "It's now or never. Wish me luck.", "機不可失，祝我好運吧。"]
      ]
    }
  },
  {
    // Words are in vocab-27.js, phrases in sent-23.js.
    id: "inspire", icon: "🌟", zh: "勵志激勵", en: "Inspiration & Motivation",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "I failed my English test again.", "我英文考試又不及格了。"],
        ["B", "Don't give up. You're getting better every week.", "不要放棄，你每個星期都在進步。"],
        ["A", "But I studied so hard.", "可是我那麼努力讀書。"],
        ["B", "Your hard work isn't wasted. Look how far you've come.", "你的努力沒有白費。看看你已經進步了多少。"],
        ["A", "Okay. I'll try again next time.", "好吧，下次我再試一次。"],
        ["B", "That's the spirit! I believe in you.", "這就對了！我相信你。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "There's a team leader job open, but I don't think I'm good enough.", "有一個組長的職缺，但我覺得自己不夠好。"],
        ["B", "Don't sell yourself short. You've trained half the new hires.", "別小看自己。新人有一半是你帶的。"],
        ["A", "I've never managed anyone officially, though.", "可是我從來沒有正式管過人。"],
        ["B", "Everyone starts somewhere. Step out of your comfort zone and give it a shot.", "每個人都是從某個地方開始的。走出舒適圈，試試看吧。"],
        ["A", "What if I don't get it?", "如果我沒上呢？"],
        ["B", "Then you'll learn something and try again. You've got what it takes.", "那你就學到一些東西，再試一次。你有這個本事。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "My startup failed. I keep wondering if I should have stayed at my old job.", "我的新創失敗了。我一直在想是不是應該待在原本的工作。"],
        ["B", "It took real courage to take that leap of faith. Most people never try.", "做那次冒險一搏需要真正的勇氣，大多數人從來不敢嘗試。"],
        ["A", "Courage doesn't pay the rent, though.", "可是勇氣不能拿來付房租。"],
        ["B", "True, but the skills you built are worth a lot. This could be a blessing in disguise.", "沒錯，但你培養的能力很有價值。這可能是因禍得福。"],
        ["A", "I suppose I learned more in two years than in the previous ten.", "我想我這兩年學到的比之前十年還多。"],
        ["B", "Exactly. Every setback is a setup for a comeback. Your story isn't over yet.", "沒錯。每次挫折都是在為東山再起鋪路，你的故事還沒結束。"]
      ]
    }
  },
  {
    id: "work", icon: "💼", zh: "工作職場", en: "Work & Career",
    basic: {
      v: [
        ["job", "工作", "I have a new job."],
        ["office", "辦公室", "My office is on the fifth floor."],
        ["boss", "老闆；上司", "My boss is very busy."],
        ["meeting", "會議", "We have a meeting at ten."],
        ["email", "電子郵件", "I'll send you an email."],
        ["work", "工作", "I work from nine to six."]
      ],
      p: [
        ["What do you do?", "你做什麼工作？"],
        ["I work in marketing.", "我從事行銷工作。"],
        ["Nice to work with you.", "很高興和你共事。"]
      ],
      d: [
        ["A", "Hi, I'm Amy. I'm new here.", "嗨，我是 Amy，我是新來的。"],
        ["B", "Welcome! I'm Ken. I work in marketing.", "歡迎！我是 Ken，我在行銷部。"],
        ["A", "Nice to work with you. Where is the meeting room?", "很高興和你共事。會議室在哪裡？"],
        ["B", "It's next to the boss's office. Follow me.", "在老闆辦公室旁邊，跟我來。"]
      ]
    },
    inter: {
      v: [
        ["colleague", "同事", "My colleague helped me with the report."],
        ["schedule", "安排時程", "Let's schedule a meeting for Monday."],
        ["interview", "面試", "I have a job interview tomorrow."],
        ["salary", "薪水", "The salary is better than at my last job."],
        ["overtime", "加班", "I had to work overtime last night."],
        ["promotion", "升遷", "She got a promotion last month."]
      ],
      p: [
        ["Let me get back to you on that.", "這件事我再回覆你。"],
        ["Could you walk me through the process?", "可以帶我了解一下流程嗎？"],
        ["I'm swamped with work this week.", "我這週工作忙翻了。"]
      ],
      d: [
        ["A", "Do you have time to review my report today?", "你今天有空看我的報告嗎？"],
        ["B", "Sorry, I'm swamped this week. Can we schedule it for Monday?", "抱歉，我這週忙翻了。可以排在週一嗎？"],
        ["A", "Sure. Could you also walk me through the new process?", "好。你也可以順便帶我了解新流程嗎？"],
        ["B", "Of course. Let me get back to you with a time.", "當然，我再回覆你時間。"]
      ]
    },
    adv: {
      v: [
        ["negotiate", "談判；協商", "We need to negotiate a better contract."],
        ["stakeholder", "利害關係人", "We must keep every stakeholder informed."],
        ["burnout", "職業倦怠", "Long hours can lead to burnout."],
        ["leverage", "善用；槓桿", "We can leverage our data to improve sales."],
        ["remote work", "遠距工作", "Remote work has become the norm in tech."],
        ["deliverable", "交付成果", "The key deliverable is a working prototype."]
      ],
      p: [
        ["Let's circle back to this after the meeting.", "會後再回頭討論這個。"],
        ["We need to align on priorities before moving forward.", "推進之前我們需要先對齊優先順序。"],
        ["I'd like to push back on that timeline.", "我想對那個時程提出異議。"]
      ],
      d: [
        ["A", "The client wants the deliverable two weeks earlier.", "客戶希望交付成果提早兩週。"],
        ["B", "I'd like to push back on that. The team is already close to burnout.", "我想提出異議，團隊已經快要過勞了。"],
        ["A", "Fair point. Could we negotiate a phased delivery instead?", "有道理。我們可以改談分階段交付嗎？"],
        ["B", "Good idea. Let's align with the stakeholders before we commit.", "好主意，承諾之前先跟利害關係人取得共識。"]
      ]
    }
  },
  {
    // All words are in vocab-14.js and all phrases in sent-10.js. Each dialogue is a full mock interview.
    id: "interview", icon: "🤝", zh: "面試", en: "Job Interviews",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Hi, are you here for the interview?", "嗨，你是來面試的嗎？"],
        ["B", "Yes, I'm Amy Chen. Nice to meet you.", "是的，我是陳艾美，很高興認識你。"],
        ["A", "Nice to meet you too. Please sit down. Are you a student?", "我也很高興認識你，請坐。你是學生嗎？"],
        ["B", "Yes, I'm in my second year of college.", "是的，我大學二年級。"],
        ["A", "Why do you want to work at our café?", "你為什麼想在我們咖啡店工作？"],
        ["B", "I love coffee, and I enjoy talking to people.", "我喜歡咖啡，也喜歡和人聊天。"],
        ["A", "Have you worked in a café before?", "你以前在咖啡店工作過嗎？"],
        ["B", "No, but I learn fast and I work hard.", "沒有，但我學得很快，工作也很認真。"],
        ["A", "Can you work on weekends?", "你週末可以上班嗎？"],
        ["B", "Yes, I'm free on Saturdays and Sundays.", "可以，我星期六、日都有空。"],
        ["A", "Great. Can you start next Monday?", "太好了，你下星期一可以開始上班嗎？"],
        ["B", "Yes! Thank you so much.", "可以！非常謝謝你。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "Thanks for coming in today. Could you tell me a little about yourself?", "謝謝你今天過來。可以簡單介紹一下你自己嗎？"],
        ["B", "Sure. I majored in business and did a six-month internship in marketing.", "好的。我主修企管，在行銷部門實習過六個月。"],
        ["A", "Why are you interested in this position?", "你為什麼對這個職位有興趣？"],
        ["B", "I like your brand, and the role matches my skills in social media.", "我喜歡貴公司的品牌，而且這個職位符合我在社群媒體方面的專長。"],
        ["A", "What would you say is your greatest strength?", "你覺得你最大的優點是什麼？"],
        ["B", "I'm very organized. During my internship, I managed the content calendar for three accounts.", "我很有條理。實習時我負責管理三個帳號的內容排程。"],
        ["A", "And a weakness?", "那缺點呢？"],
        ["B", "I used to find public speaking hard, so I joined a speaking club, and it's helped a lot.", "我以前不太擅長公開演講，所以參加了演講社，幫助很大。"],
        ["A", "Where do you see yourself in five years?", "你五年後的目標是什麼？"],
        ["B", "I'd like to be leading campaigns and mentoring new team members.", "我希望能主導行銷活動，並指導新進同事。"],
        ["A", "Do you have any questions for us?", "你有什麼問題想問我們嗎？"],
        ["B", "Yes. What does a typical day look like for this role?", "有的。這個職位一天的工作大概是什麼樣子？"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "Tell me about a time you had to lead a team through a difficult change.", "請談談你帶領團隊度過一次困難變革的經驗。"],
        ["B", "Last year our department merged with another team, and morale dropped sharply.", "去年我們部門和另一個團隊合併，士氣大幅下滑。"],
        ["B", "My task was to keep delivery on track while rebuilding trust.", "我的任務是在重建信任的同時，讓交付進度不落後。"],
        ["B", "I held one-on-ones with everyone, clarified roles, and set up weekly cross-team check-ins.", "我和每個人一對一談話、釐清角色，並建立每週的跨團隊例會。"],
        ["B", "Within three months, we hit every deadline and turnover fell by a third.", "三個月內我們達成了每個截止期限，人員流動率也下降了三分之一。"],
        ["A", "Impressive. How would you describe your leadership style?", "很令人印象深刻。你會怎麼形容你的領導風格？"],
        ["B", "Collaborative but decisive. I gather input, then I make the call and own the outcome.", "重視合作但果斷。我會先蒐集意見，再做決定並對結果負責。"],
        ["A", "What are your salary expectations?", "你的期望薪資是多少？"],
        ["B", "Based on the scope of the role and market rates, I'm looking at a range of 1.6 to 1.8 million a year.", "根據這個職位的職責範圍和市場行情，我期望年薪在 160 萬到 180 萬之間。"],
        ["A", "That's at the top of our budget. Would you consider a lower base with a performance bonus?", "這在我們預算的上限。你願意考慮較低的底薪加上績效獎金嗎？"],
        ["B", "I'm open to that, provided the bonus targets are clear and achievable.", "我可以考慮，前提是獎金目標要明確且可達成。"],
        ["A", "Fair enough. We'll put that in writing in the offer.", "合理。我們會在錄取通知中以書面寫明。"]
      ]
    }
  },
  {
    id: "overseas", icon: "✈️", zh: "海外工作", en: "Working Abroad",
    basic: {
      v: [
        ["visa", "簽證", "I need a visa to work in Japan."],
        ["passport", "護照", "Don't forget your passport."],
        ["abroad", "在國外", "I want to work abroad."],
        ["foreign", "外國的", "She works for a foreign company."],
        ["language", "語言", "Learning the language helps a lot."],
        ["homesick", "想家的", "I feel homesick sometimes."]
      ],
      p: [
        ["Where are you from?", "你從哪裡來？"],
        ["I'm here on a work visa.", "我持工作簽證在這裡。"],
        ["Could you speak more slowly, please?", "可以請你說慢一點嗎？"]
      ],
      d: [
        ["A", "Welcome to the team! Where are you from?", "歡迎加入團隊！你從哪裡來？"],
        ["B", "I'm from Taiwan. I just arrived last week.", "我來自台灣，上週剛到。"],
        ["A", "How are you settling in?", "適應得怎麼樣？"],
        ["B", "Pretty well, but I feel a little homesick.", "還不錯，不過有點想家。"]
      ]
    },
    inter: {
      v: [
        ["work permit", "工作許可", "My work permit is valid for two years."],
        ["relocate", "調派；搬遷", "The company will relocate me to Singapore."],
        ["culture shock", "文化衝擊", "I had culture shock during my first month."],
        ["adapt", "適應", "It took me a while to adapt to the weather."],
        ["cost of living", "生活開銷", "The cost of living in London is very high."],
        ["residence", "居留", "I applied for a residence card."]
      ],
      p: [
        ["How long does it take to process the visa?", "簽證要多久才能辦好？"],
        ["Do I need to open a local bank account?", "我需要開當地的銀行帳戶嗎？"],
        ["I'm still getting used to the work culture here.", "我還在適應這裡的職場文化。"]
      ],
      d: [
        ["A", "How's life in Germany so far?", "目前在德國生活如何？"],
        ["B", "Good, but I'm still getting used to the work culture.", "不錯，但還在適應這裡的職場文化。"],
        ["A", "What's the biggest difference?", "最大的差異是什麼？"],
        ["B", "People here are very direct, and nobody works overtime.", "這裡的人說話很直接，而且沒人加班。"]
      ]
    },
    adv: {
      v: [
        ["expatriate", "外派人員；旅居者", "The expatriate community here is very active."],
        ["cross-cultural", "跨文化的", "Cross-cultural communication takes practice."],
        ["assimilate", "同化；融入", "Some newcomers assimilate faster than others."],
        ["global mobility", "全球人才流動", "Our global mobility team handles relocations."],
        ["tax residency", "稅務居民身分", "Check your tax residency before you move."],
        ["repatriation", "返國；調回母國", "Repatriation can be harder than leaving."]
      ],
      p: [
        ["My credentials aren't recognized here, so I had to get recertified.", "我的資格在這裡不被承認，所以得重新認證。"],
        ["Working abroad has broadened my perspective.", "海外工作開闊了我的視野。"],
        ["Reverse culture shock hit me harder than I expected.", "逆向文化衝擊比我預期的還強烈。"]
      ],
      d: [
        ["A", "Are you planning to extend your assignment abroad?", "你打算延長外派嗎？"],
        ["B", "I'm torn. The career growth is great, but my parents are getting older.", "很掙扎。職涯發展很好，但父母年紀越來越大。"],
        ["A", "Have you talked to HR about repatriation options?", "你跟人資談過調回的選項嗎？"],
        ["B", "Yes. They'll try to find me a regional role based in Taipei.", "談過，他們會試著幫我找駐台北的區域職位。"]
      ]
    }
  },
  {
    // All words and phrases for this topic are in vocab-19.js and sent-15.js.
    id: "tax", icon: "🧾", zh: "報稅", en: "Taxes",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Did you do your taxes yet?", "你報稅了嗎？"],
        ["B", "Not yet. When is the deadline?", "還沒，截止日是什麼時候？"],
        ["A", "May 31. You can file on your phone.", "5 月 31 日，用手機就可以報。"],
        ["B", "Really? Is it hard?", "真的嗎？會很難嗎？"],
        ["A", "Not at all. Just check the numbers and confirm.", "一點也不難，核對數字然後確認就好。"],
        ["B", "Great. I hope I get a refund!", "太好了，希望我能退稅！"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "Should I take the standard deduction or itemize?", "我該用標準扣除額還是列舉扣除？"],
        ["B", "Add up your receipts first: insurance, medical bills and donations.", "先把收據加起來：保險費、醫藥費和捐款。"],
        ["A", "It's only about 90,000 dollars.", "大概只有九萬元。"],
        ["B", "Then the standard deduction is higher. Take that.", "那標準扣除額比較高，用標準的。"],
        ["A", "My mom lives with me. Can I claim her as a dependent?", "我媽跟我住，我可以把她列為受扶養親屬嗎？"],
        ["B", "If she's over sixty and you support her, yes.", "如果她滿六十歲而且由你扶養，可以。"],
        ["A", "And I rent my apartment. Is there anything for that?", "我是租屋族，這有什麼可以扣的嗎？"],
        ["B", "Yes, there's a rent deduction. Keep your lease and payment records.", "有，有房屋租金扣除額，把租約和付款紀錄留好。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "The government keeps running big surpluses. Shouldn't taxes be cut?", "政府一直有大筆超徵，不是該減稅嗎？"],
        ["B", "Some want cash handouts; others want to invest in energy and defense.", "有人想普發現金，也有人想投資能源和國防。"],
        ["A", "Handouts feel good, but they don't fix the structure.", "發錢讓人開心，但解決不了結構問題。"],
        ["B", "Right. The tax base is narrow. Stock gains, for example, aren't taxed.", "沒錯，稅基太窄，例如股票交易所得就不課稅。"],
        ["A", "When the government tried to tax them in 2012, the market reacted badly.", "2012 年政府想課徵證所稅時，市場反應很差。"],
        ["B", "That's the dilemma: tax fairness versus market confidence.", "這就是兩難：租稅公平和市場信心之間的取捨。"]
      ]
    }
  },
  {
    // All words and phrases for this topic are in vocab-20.js and sent-16.js.
    id: "stocks", icon: "📈", zh: "股市投資", en: "Stock Market",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "I want to start investing, but I don't know how.", "我想開始投資，但不知道怎麼做。"],
        ["B", "Start with an ETF, like 0050.", "從 ETF 開始，像 0050。"],
        ["A", "Is it safe?", "安全嗎？"],
        ["B", "No stock is totally safe, but an ETF spreads the risk.", "沒有股票是完全安全的，但 ETF 能分散風險。"],
        ["A", "How much money do I need?", "我需要多少錢？"],
        ["B", "Not much. You can buy odd lots with a few thousand dollars.", "不用很多，幾千元就可以買零股。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "TSMC hit a new high today!", "台積電今天創新高！"],
        ["B", "Are you going to buy more?", "你要加碼嗎？"],
        ["A", "I'm thinking about it, but the P/E ratio looks high.", "我在考慮，但本益比看起來偏高。"],
        ["B", "I just use dollar-cost averaging every month.", "我就是每個月定期定額。"],
        ["A", "Smart. Then you don't have to time the market.", "聰明，這樣就不用抓進出場時機。"],
        ["B", "And I never use margin. Good sleep is worth more than extra profit.", "而且我從不融資，睡得好比多賺一點重要。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "Foreign investors dumped chip stocks today.", "外資今天大賣半導體股。"],
        ["B", "Probably taking profits after the long AI rally.", "大概是 AI 行情漲了很久之後獲利了結。"],
        ["A", "The concentration risk worries me. TSMC is a huge part of the TAIEX.", "集中風險讓我擔心，台積電在加權指數裡占比太大了。"],
        ["B", "That's why I hold global index funds as well.", "所以我也持有全球指數基金。"],
        ["A", "Do you rebalance?", "你會做再平衡嗎？"],
        ["B", "Once a year. It forces me to sell high and buy low.", "一年一次，它逼我高賣低買。"]
      ]
    }
  },
  {
    // All words and phrases for this topic are in vocab-33.js and sent-29.js.
    id: "bank", icon: "🏦", zh: "銀行", en: "Banking",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Hi, I'd like to open a savings account.", "你好，我想開一個儲蓄帳戶。"],
        ["B", "Sure. Do you have your passport and ARC?", "好的，您有帶護照和居留證嗎？"],
        ["A", "Yes, here they are.", "有，在這裡。"],
        ["B", "Please fill out this form and sign at the bottom.", "請填這張表格，並在最下面簽名。"],
        ["A", "Do I need a seal?", "我需要印章嗎？"],
        ["B", "No, a signature is fine. How much would you like to deposit today?", "不用，簽名就可以。您今天要存多少？"],
        ["A", "Five thousand dollars.", "五千元。"],
        ["B", "All done. Here's your passbook and debit card. Please set your PIN at the ATM.", "辦好了，這是您的存摺和金融卡，請到提款機設定密碼。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "Hi, I'm calling about a charge on my credit card that I didn't make.", "你好，我打來是因為信用卡上有一筆不是我刷的消費。"],
        ["B", "I'm sorry to hear that. Can you tell me the amount and date?", "很抱歉，請告訴我金額和日期。"],
        ["A", "It's 12,800 dollars from an online store, yesterday at 2 a.m.", "一筆網路商店的一萬兩千八百元，昨天凌晨兩點。"],
        ["B", "Do you still have the card with you?", "卡片還在您身上嗎？"],
        ["A", "Yes, it's in my wallet.", "在，在我的錢包裡。"],
        ["B", "Then the card details were probably stolen online. I'll block the card now.", "那卡號可能是在網路上被盜了，我現在幫您停卡。"],
        ["A", "Will I have to pay for it?", "那筆錢要我付嗎？"],
        ["B", "No. We'll open a dispute, and a replacement card will arrive in seven business days.", "不用，我們會提出爭議款處理，補發的新卡會在七個營業日內寄到。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "With the latest rate hike, my mortgage payment went up again.", "這次升息後，我的房貸月付額又增加了。"],
        ["B", "Have you thought about refinancing?", "你有考慮轉貸嗎？"],
        ["A", "Another bank offered me a lower rate, but there's a prepayment penalty here.", "另一家銀行給我比較低的利率，但這邊有提前還款違約金。"],
        ["B", "Factor in the penalty and the appraisal fee. Does it still save you money?", "把違約金和鑑價費算進去，還是比較省嗎？"],
        ["A", "About 150,000 over the life of the loan.", "整個貸款期間大約省十五萬。"],
        ["B", "Then ask your current bank if they'll match the rate first.", "那先問問你現在的銀行願不願意比照利率。"],
        ["A", "Good idea. As a long-standing customer, they might.", "好主意，我是老客戶，他們也許會。"],
        ["B", "Just get any offer in writing and read the fine print.", "只是任何條件都要拿書面的，細則也要看清楚。"]
      ]
    }
  },
  {
    // All words for this topic are in vocab-8.js.
    id: "tech", icon: "💻", zh: "科技", en: "Technology",
    basic: {
      v: [],
      p: [
        ["What's the Wi-Fi password?", "Wi-Fi 密碼是什麼？"],
        ["My phone is dead.", "我的手機沒電了。"],
        ["Can you send me the link?", "可以把連結傳給我嗎？"]
      ],
      d: [
        ["A", "My computer is so slow.", "我的電腦好慢。"],
        ["B", "Did you try turning it off and on again?", "你試過重新開機嗎？"],
        ["A", "No. Let me try... Oh, it works now!", "沒有，我試試……喔，現在可以了！"],
        ["B", "Great!", "太好了！"]
      ]
    },
    inter: {
      v: [],
      p: [
        ["Have you tried restarting it?", "你試過重新啟動嗎？"],
        ["My phone keeps freezing.", "我的手機一直卡住。"],
        ["Can you send me a screenshot of the error?", "可以把錯誤畫面截圖給我嗎？"]
      ],
      d: [
        ["A", "I can't log in. It says my password is wrong.", "我登不進去，它說密碼錯誤。"],
        ["B", "Did you turn on two-factor authentication?", "你有開雙重驗證嗎？"],
        ["A", "Yes, but I didn't get a verification code.", "有，但我沒收到驗證碼。"],
        ["B", "Check your spam folder, or try the authenticator app.", "看看垃圾郵件匣，或試試驗證器 App。"]
      ]
    },
    adv: {
      v: [],
      p: [
        ["The update patched a critical security vulnerability.", "這次更新修補了一個嚴重的安全漏洞。"],
        ["We need to scale our infrastructure before the launch.", "上線前我們需要擴充基礎架構。"],
        ["AI should augment human judgment, not replace it.", "AI 應該輔助人類判斷，而不是取代它。"]
      ],
      d: [
        ["A", "Should we use a large language model for customer support?", "客服要用大型語言模型嗎？"],
        ["B", "It could cut costs, but we'd need safeguards against wrong answers.", "可以降低成本，但需要防止錯誤回答的機制。"],
        ["A", "And data privacy. Customers share sensitive information.", "還有資料隱私，客戶會分享敏感資訊。"],
        ["B", "Right. Let's run a small pilot and review every response first.", "對。先小規模試行，並先審查每一則回覆。"]
      ]
    }
  },
  {
    // Words are in vocab-30.js, phrases in sent-26.js.
    id: "stats", icon: "📊", zh: "統計與工程估算", en: "Statistics & Engineering",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "How many people came to the event?", "活動來了多少人？"],
        ["B", "I didn't count, but about 200.", "我沒數，不過大約兩百人。"],
        ["A", "Is that more than last year?", "比去年多嗎？"],
        ["B", "Yes, almost double. Look at this chart.", "對，差不多兩倍。你看這張圖表。"],
        ["A", "Wow, the blue bar is much higher.", "哇，藍色的長條高很多。"],
        ["B", "Right. Next year we need a bigger room!", "沒錯，明年我們需要更大的場地！"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "Can you give me a ballpark figure for the total cost?", "你能先給我一個總成本的粗估範圍嗎？"],
        ["B", "Off the top of my head, around 2 million, give or take 10%.", "我隨口估一下，大約兩百萬，上下差百分之十。"],
        ["A", "What's driving most of that?", "主要的成本是什麼？"],
        ["B", "Materials. Steel prices have fluctuated a lot this year.", "材料。今年鋼價波動很大。"],
        ["A", "Okay. When can you send me a detailed breakdown?", "好。你什麼時候可以給我詳細的成本細目？"],
        ["B", "Give me two days. I'll double-check the assumptions first.", "給我兩天，我先再確認一次假設。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "The new process cut defects by 40%. The p-value is 0.03.", "新製程讓缺陷減少了百分之四十，p 值是 0.03。"],
        ["B", "Nice. But what was the sample size, and was there a control group?", "很好。但樣本數是多少？有對照組嗎？"],
        ["A", "Only 50 units, and we compared them with last month's batch.", "只有五十個，我們是拿上個月那批來比較。"],
        ["B", "Then the material lot could be a confounding variable.", "那材料批號可能是一個干擾變數。"],
        ["A", "Fair point. Should we run a proper design of experiments?", "說得有道理。我們要做一個正式的實驗設計嗎？"],
        ["B", "Yes, and track it on a control chart before we change the spec.", "要，而且在改規格之前，先用管制圖追蹤。"]
      ]
    }
  },
  {
    // All words are in vocab-13.js and all phrases in sent-9.js.
    id: "health", icon: "🩺", zh: "身體・健康", en: "Body & Health",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "What's wrong? You don't look well.", "怎麼了？你看起來不太舒服。"],
        ["B", "I have a runny nose and a sore throat.", "我流鼻水，喉嚨也痛。"],
        ["A", "Do you have a fever?", "你有發燒嗎？"],
        ["B", "A little. I'll take some medicine and go to bed early.", "有一點。我會吃點藥，早點睡。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "Good morning. What seems to be the problem?", "早安，哪裡不舒服？"],
        ["B", "I've had a cough and a rash for about a week.", "我咳嗽、起疹子大概一個星期了。"],
        ["A", "Are you allergic to any medication?", "你對任何藥物過敏嗎？"],
        ["B", "Not that I know of. Will I need antibiotics?", "就我所知沒有。我需要吃抗生素嗎？"],
        ["A", "Not yet. If it isn't better in three days, come back for a follow-up visit.", "先不用。如果三天後沒有好轉，再回來複診。"],
        ["B", "Okay. Where do I pick up my medicine?", "好的。我要在哪裡領藥？"],
        ["A", "Pay at the cashier first, then take the slip to the pharmacy window.", "先去批價，再拿單子到藥局窗口領藥。"],
        ["B", "Thank you, doctor.", "謝謝醫生。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "My father was just diagnosed with hypertension.", "我爸爸剛被診斷出高血壓。"],
        ["B", "Is it chronic, or could lifestyle changes bring it down?", "是慢性的嗎？還是改變生活習慣就能降下來？"],
        ["A", "The doctor says diet and exercise matter as much as medication.", "醫生說飲食和運動跟藥物一樣重要。"],
        ["B", "That's encouraging. Preventive care makes such a difference.", "那很令人鼓舞。預防保健的影響真的很大。"]
      ]
    }
  },
  {
    id: "sports", icon: "⚽", zh: "運動", en: "Sports & Fitness",
    basic: {
      v: [
        ["soccer", "足球", "Do you play soccer?"],
        ["run", "跑步", "I run in the park every morning."],
        ["swim", "游泳", "I can swim very well."],
        ["team", "隊伍", "Our team won the game."],
        ["ball", "球", "Throw me the ball!"],
        ["exercise", "運動", "Exercise is good for your health."]
      ],
      p: [
        ["Let's play basketball after school.", "放學後去打籃球吧。"],
        ["Who won the game?", "誰贏了比賽？"],
        ["I'm tired. Let's take a break.", "我累了，休息一下吧。"]
      ],
      d: [
        ["A", "Do you want to play basketball after school?", "放學後要不要打籃球？"],
        ["B", "Sure! Can my brother join us?", "好啊！我弟可以一起嗎？"],
        ["A", "Of course. We need one more player for our team.", "當然，我們隊上正好缺一個人。"],
        ["B", "Great. See you at the court!", "太好了，球場見！"]
      ]
    },
    inter: {
      v: [
        ["work out", "健身", "I work out at the gym three times a week."],
        ["tournament", "錦標賽", "Our school won the baseball tournament."],
        ["coach", "教練", "Our coach is very strict."],
        ["injury", "受傷", "He missed the season because of an injury."],
        ["score", "比分；得分", "What's the score?"],
        ["stretch", "伸展", "Always stretch before you run."]
      ],
      p: [
        ["Who are you rooting for?", "你支持哪一隊？"],
        ["It was a close game.", "比賽很接近。"],
        ["I pulled a muscle.", "我拉傷肌肉了。"]
      ],
      d: [
        ["A", "Did you watch the game last night?", "你昨晚有看比賽嗎？"],
        ["B", "Yes! It was a close game. What was the final score?", "有！比賽好接近。最後比分是多少？"],
        ["A", "Five to four. Who were you rooting for?", "五比四。你支持哪一隊？"],
        ["B", "The home team, of course!", "當然是主隊啊！"]
      ]
    },
    adv: {
      v: [
        ["endurance", "耐力", "Marathons test your endurance."],
        ["underdog", "弱勢的一方；黑馬", "Everyone loves to cheer for the underdog."],
        ["doping", "使用禁藥", "The athlete was banned for doping."],
        ["comeback", "逆轉；東山再起", "The team made an incredible comeback in the ninth inning."],
        ["sportsmanship", "運動家精神", "Good sportsmanship matters more than winning."],
        ["dominate", "主宰；壓制", "They dominate the league every year."]
      ],
      p: [
        ["They pulled off a stunning upset.", "他們爆出驚人冷門。"],
        ["It's anyone's game at this point.", "現在鹿死誰手還不知道。"],
        ["She's at the top of her game.", "她正處於巔峰狀態。"]
      ],
      d: [
        ["A", "Can you believe that comeback in the final?", "你能相信決賽那場逆轉嗎？"],
        ["B", "Unreal. Nobody expected the underdog to pull off an upset.", "太扯了，沒人想到黑馬會爆冷。"],
        ["A", "Their endurance in the last quarter was remarkable.", "他們最後一節的耐力驚人。"],
        ["B", "And the way they shook hands afterward showed real sportsmanship.", "賽後握手的樣子也展現了真正的運動家精神。"]
      ]
    }
  },
  {
    // All words are in vocab-15.js and all phrases in sent-11.js.
    id: "running", icon: "🏃", zh: "跑步・馬拉松", en: "Running & Marathon",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Do you want to run with me in the park tomorrow?", "你明天要跟我去公園跑步嗎？"],
        ["B", "Sure! What time?", "好啊！幾點？"],
        ["A", "Six in the morning, before it gets hot.", "早上六點，趁天氣還沒變熱。"],
        ["B", "That's early! How far do you run?", "好早！你跑多遠？"],
        ["A", "About five kilometers. We can go slowly.", "大概五公里，我們可以慢慢跑。"],
        ["B", "Okay. I'll bring water and see you at the gate.", "好，我會帶水，大門口見。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "Are you ready for the Taipei Marathon next month?", "下個月的台北馬拉松準備好了嗎？"],
        ["B", "Almost. I did a 32-kilometer long run last Sunday.", "差不多了，上星期天我跑了 32 公里的長距離。"],
        ["A", "Nice! What pace are you aiming for?", "厲害！你打算跑什麼配速？"],
        ["B", "About six minutes per kilometer. I want to finish under four and a half hours.", "大約每公里六分鐘，我想在四個半小時內完賽。"],
        ["A", "Don't start too fast. Most people hit the wall around 30K.", "別一開始衝太快，很多人在 30 公里左右撞牆。"],
        ["B", "I know. I'll take an energy gel every 45 minutes and drink at every water station.", "我知道，我每 45 分鐘吃一包能量膠，每個水站都喝水。"],
        ["A", "Good plan. And start tapering this week.", "好計畫。這星期開始減量吧。"],
        ["B", "Will do. See you at the finish line!", "會的，終點線見！"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "Your splits were remarkably even. Was that deliberate?", "你的分段配速非常平均，是刻意的嗎？"],
        ["B", "Yes. I ran just below my lactate threshold and aimed for a slight negative split.", "是的。我跑在乳酸閾值稍下方，目標是後半程稍微加快。"],
        ["A", "How much of your training was easy running?", "你的訓練裡有多少是輕鬆跑？"],
        ["B", "About eighty percent. Zone 2 work built my aerobic base, and intervals did the rest.", "大約八成。二區訓練打下有氧基礎，其餘靠間歇訓練。"],
        ["A", "Did the carbon-plated shoes make a difference?", "碳板跑鞋有差嗎？"],
        ["B", "They improve running economy, but they're no substitute for consistent mileage.", "它們能提升跑步經濟性，但取代不了穩定的跑量。"],
        ["A", "What about fueling? Plenty of runners bonk in the heat.", "補給呢？很多跑者在高溫下會能量耗盡。"],
        ["B", "I practiced gut training for weeks, so I could take ninety grams of carbs an hour.", "我練了好幾週的腸胃耐受，所以每小時能吃下 90 克碳水。"]
      ]
    }
  },
  {
    // All words are in vocab-15.js and all phrases in sent-11.js.
    id: "basketball", icon: "🏀", zh: "籃球", en: "Basketball",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Do you want to play basketball after school?", "放學後要不要去打籃球？"],
        ["B", "Yes! Where?", "要！在哪裡？"],
        ["A", "At the court in the park. Bring your ball.", "公園的球場，帶你的球來。"],
        ["B", "Okay. Can my brother play too?", "好。我弟弟也可以一起打嗎？"],
        ["A", "Sure. Then we have three on each team.", "當然，這樣每隊就有三個人了。"],
        ["B", "Great! The first team to 21 points wins.", "太好了！先得 21 分的隊伍贏。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "Did you watch the game last night?", "你昨晚有看比賽嗎？"],
        ["B", "Yes! What a buzzer-beater at the end!", "有！最後那記壓哨球太猛了！"],
        ["A", "They were down by eight in the fourth quarter.", "他們第四節還落後八分。"],
        ["B", "Their point guard took over. He had 35 points and 10 assists.", "他們的控球後衛接管比賽，拿下 35 分 10 助攻。"],
        ["A", "And their defense finally stopped the fast breaks.", "而且他們的防守終於擋住了快攻。"],
        ["B", "I think they'll make the playoffs this year.", "我覺得他們今年會打進季後賽。"],
        ["A", "Want to shoot some hoops this weekend?", "這週末要不要去投幾球？"],
        ["B", "Sure. I need to work on my free throws.", "好啊，我需要練罰球。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "Why do they keep losing close games?", "他們為什麼一直輸掉膠著的比賽？"],
        ["B", "Their spacing collapses late. Everyone stands around for isolation plays.", "他們末段的空間拉不開，大家都站著看單打。"],
        ["A", "The analytics say they take too many mid-range jumpers.", "數據顯示他們投太多中距離跳投。"],
        ["B", "Exactly. They need more corner threes and shots at the rim.", "沒錯，他們需要更多底角三分和籃下出手。"],
        ["A", "Their defense isn't helping either. The drop coverage gets torched by pull-up shooters.", "防守也沒幫上忙，後撤防守被急停跳投的射手打爆。"],
        ["B", "If they don't make a trade before the deadline, they'll end up in the lottery.", "如果交易截止日前不做交易，他們會落入樂透區。"]
      ]
    }
  },
  {
    // Baseball and Badminton words are in vocab-16.js, phrases in sent-12.js.
    id: "baseball", icon: "⚾", zh: "棒球", en: "Baseball",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Do you want to play catch?", "要不要來玩傳接球？"],
        ["B", "Sure! Do you have a glove for me?", "好啊！你有手套可以借我嗎？"],
        ["A", "Yes, here you go. I'll throw it slowly.", "有，給你。我會丟慢一點。"],
        ["B", "I caught it! Now I'll throw it back.", "我接到了！換我丟回去。"],
        ["A", "Nice throw! Let's watch the game tonight too.", "丟得好！我們今晚也一起看比賽吧。"],
        ["B", "Great idea. Which team do you like?", "好主意。你支持哪一隊？"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "What inning is it?", "現在第幾局？"],
        ["B", "Bottom of the eighth. We're down by one.", "八局下，我們落後一分。"],
        ["A", "Runners on first and second, one out.", "一、二壘有人，一出局。"],
        ["B", "Their closer is warming up in the bullpen.", "他們的終結者在牛棚熱身了。"],
        ["A", "Here's the pitch... it's a line drive to left field!", "投出……左外野平飛球！"],
        ["B", "The runner scores! It's a tie game!", "跑者回來得分！比數追平了！"],
        ["A", "Let's go! One more hit and we take the lead.", "加油！再一支安打就超前了。"],
        ["B", "This is why I love baseball.", "這就是我愛棒球的原因。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "Why did the manager pull the starter after only five innings?", "總教練為什麼只投五局就把先發換下來？"],
        ["B", "The third time through the order, hitters get much better against him.", "第三輪面對打線時，打者對他的表現會好很多。"],
        ["A", "His spin rate also dropped, and his velocity was down two miles an hour.", "他的轉速也下降了，球速掉了兩英里。"],
        ["B", "Exactly. The analytics department has a strict pitch count for him.", "沒錯，數據部門給他嚴格的用球數限制。"],
        ["A", "Old-school fans hate it. They want complete games.", "老派球迷很討厭這樣，他們想看完投。"],
        ["B", "But protecting his arm matters more than one game in May.", "但保護他的手臂比五月的一場比賽更重要。"]
      ]
    }
  },
  {
    id: "badminton", icon: "🏸", zh: "羽球", en: "Badminton",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Do you want to play badminton after school?", "放學後要不要打羽球？"],
        ["B", "Sure! I have two rackets.", "好啊！我有兩支球拍。"],
        ["A", "Great. I'll bring the shuttlecocks.", "太好了，我帶羽毛球。"],
        ["B", "Let's play in the gym. It's too windy outside.", "去體育館打吧，外面風太大了。"],
        ["A", "Who serves first?", "誰先發球？"],
        ["B", "You can serve first. Ready? Go!", "你先發。準備好了嗎？開始！"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "Let's play doubles tonight. Can you book a court?", "今晚打雙打吧。你可以訂場地嗎？"],
        ["B", "Done. Court 3 from eight to ten.", "訂好了，三號場八點到十點。"],
        ["A", "Remember, when we attack, I'll stay at the net and you cover the back.", "記得，我們進攻時我守網前，你顧後場。"],
        ["B", "Got it. And when we defend, we go side by side.", "了解。防守時我們就左右站。"],
        ["A", "Their smashes are strong, so let's lift high and deep.", "他們殺球很重，我們挑高挑深一點。"],
        ["B", "And use drop shots to pull them forward.", "再用切球把他們引到前場。"],
        ["A", "Good plan. Did you restring your racket?", "好計畫。你球拍重新穿線了嗎？"],
        ["B", "Yes, 26 pounds. It feels great now.", "穿了，26 磅，現在手感很好。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "Taiwan's men's doubles pair won Olympic gold again.", "台灣男雙又拿下奧運金牌了。"],
        ["B", "Their rotation is seamless. They never leave a gap on the court.", "他們的輪轉天衣無縫，場上從不留空檔。"],
        ["A", "And their flat drives give opponents no time to react.", "他們的平抽擋也讓對手來不及反應。"],
        ["B", "The deception in their net play is world-class.", "他們網前的假動作是世界級的。"],
        ["A", "It's amazing how badminton went from a backyard game to a national passion.", "羽球從後院遊戲變成全民熱愛的運動，真了不起。"],
        ["B", "Success at the top inspires a whole generation of kids to pick up a racket.", "頂尖的成功能激勵一整個世代的孩子拿起球拍。"]
      ]
    }
  },
  {
    // Swimming and Cycling words are in vocab-17.js, phrases in sent-13.js.
    id: "swimming", icon: "🏊", zh: "游泳", en: "Swimming",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Can you swim?", "你會游泳嗎？"],
        ["B", "A little. I'm still learning.", "會一點，我還在學。"],
        ["A", "Let's go to the pool on Saturday.", "我們星期六去游泳池吧。"],
        ["B", "Okay. Don't forget your swimsuit and goggles.", "好，別忘了你的泳衣和蛙鏡。"],
        ["A", "And a swim cap. It's required at the pool.", "還有泳帽，游泳池規定要戴。"],
        ["B", "Got it. Let's stay in the shallow end at first.", "知道了。我們先在淺水區就好。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "How many laps did you swim today?", "你今天游了幾趟？"],
        ["B", "Forty laps, mostly freestyle, with some breaststroke to rest.", "四十趟，大多是自由式，中間用蛙式休息。"],
        ["A", "Nice. How's your breathing?", "不錯。你的換氣怎麼樣？"],
        ["B", "Much better. I can breathe on both sides now.", "好多了，我現在可以兩邊換氣。"],
        ["A", "Want to try open water swimming at Sun Moon Lake?", "要不要試試日月潭的公開水域游泳？"],
        ["B", "Maybe. I'm nervous about swimming without a wall to rest on.", "也許吧，沒有池壁可以休息讓我有點緊張。"],
        ["A", "There are lifeguards and buoys all along the route.", "整條路線都有救生員和浮標。"],
        ["B", "Okay, I'll sign up if you swim with me.", "好吧，你陪我游的話我就報名。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "Your stroke rate is high, but your distance per stroke is short.", "你的划頻很高，但每划的距離很短。"],
        ["B", "So I'm spinning my arms without catching enough water?", "所以我手臂一直轉，卻沒抓到足夠的水？"],
        ["A", "Exactly. Work on an early vertical forearm to improve your catch.", "沒錯，練習早期垂直前臂來改善抓水。"],
        ["B", "Should I also do more kick sets?", "我也應該多做踢腿組嗎？"],
        ["A", "Yes, a stronger kick will keep your hips high and reduce drag.", "對，更強的踢腿能讓臀部保持在高位，減少阻力。"],
        ["B", "Then I'll focus on technique before adding more volume.", "那我先專注技術，再增加訓練量。"]
      ]
    }
  },
  {
    id: "cycling", icon: "🚴", zh: "自行車", en: "Cycling",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Let's ride bikes along the river this weekend.", "這週末我們沿著河邊騎腳踏車吧。"],
        ["B", "Sounds fun! I'll rent a YouBike.", "聽起來好好玩！我會租 YouBike。"],
        ["A", "Don't forget your helmet.", "別忘了你的安全帽。"],
        ["B", "I won't. How far do you want to ride?", "不會的。你想騎多遠？"],
        ["A", "About twenty kilometers. We can stop for ice cream.", "大約二十公里，我們可以停下來吃冰淇淋。"],
        ["B", "Perfect. See you at the bike path at nine.", "完美，九點自行車道見。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "I'm planning to cycle around Taiwan next month.", "我計畫下個月單車環島。"],
        ["B", "Wow! How many days will it take?", "哇！要騎幾天？"],
        ["A", "About nine days, around 100 kilometers a day.", "大約九天，一天騎一百公里左右。"],
        ["B", "Which way are you going?", "你要往哪個方向騎？"],
        ["A", "Counterclockwise, so the wind is behind me on the west coast.", "逆時針，這樣在西部會是順風。"],
        ["B", "Bring spare tubes and a pump. Flats happen.", "帶備用內胎和打氣筒，一定會爆胎的。"],
        ["A", "I will. And I'll wear bright clothes and use lights in the tunnels.", "會的。我也會穿亮色衣服，進隧道時開燈。"],
        ["B", "Send me photos from the South Link Highway!", "到南迴公路要傳照片給我喔！"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "How did the climb up Wuling go?", "武嶺那段爬坡騎得怎麼樣？"],
        ["B", "Brutal. I paced by power and stayed just under my FTP.", "很硬。我用功率控制配速，維持在 FTP 稍下方。"],
        ["A", "Smart. Most people go into the red on the first steep section.", "聰明，大多數人在第一個陡坡就爆了。"],
        ["B", "I also fueled every twenty minutes so I wouldn't bonk.", "我還每二十分鐘補給一次，以免能量耗盡。"],
        ["A", "What gearing did you use?", "你用什麼齒比？"],
        ["B", "A compact crankset with a 34-tooth cog. My knees thanked me.", "用小盤搭 34 齒的飛輪，我的膝蓋很感謝我。"]
      ]
    }
  },
  {
    // Words are in vocab-32.js, phrases in sent-28.js.
    id: "hiking", icon: "🥾", zh: "爬山・登山", en: "Hiking & Mountaineering",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "Do you want to go hiking on Saturday?", "星期六要不要去爬山？"],
        ["B", "Sure! Is the trail hard?", "好啊！步道會很難嗎？"],
        ["A", "No, it's easy. It takes about two hours to the top.", "不會，很簡單，到山頂大概兩小時。"],
        ["B", "What should I bring?", "我該帶什麼？"],
        ["A", "Water, a snack, a hat and a light jacket.", "水、點心、帽子和一件薄外套。"],
        ["B", "Okay. What time do we meet?", "好。我們幾點見面？"],
        ["A", "Let's meet at the trailhead at seven. It gets hot later.", "我們七點在登山口見，晚一點會很熱。"],
        ["B", "Great. See you on Saturday!", "太好了，星期六見！"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "We're halfway up, but those clouds look dark.", "我們爬到一半了，但那些雲看起來很暗。"],
        ["B", "The forecast said thunderstorms after two. What time is it?", "預報說兩點後有雷雨。現在幾點？"],
        ["A", "Almost noon. The summit is still an hour and a half away.", "快中午了，到山頂還要一個半小時。"],
        ["B", "And the last part is an exposed ridge. I don't want to be up there in a storm.", "而且最後一段是沒有遮蔽的稜線，我不想在暴風雨時待在上面。"],
        ["A", "Agreed. Should we turn back now?", "同意。那我們現在折返嗎？"],
        ["B", "Let's go to the viewpoint, take a break, and then head down.", "我們走到觀景點，休息一下再下山。"],
        ["A", "Sounds good. The mountain will still be here next month.", "好主意。山下個月還會在這裡。"],
        ["B", "Exactly. Let's put on our rain gear just in case.", "沒錯。保險起見，我們先把雨具穿上。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "How are you feeling? We've gained almost 1,000 meters today.", "你覺得怎麼樣？我們今天爬升了快一千公尺。"],
        ["B", "I've got a pounding headache and I'm a bit nauseous.", "我頭痛得厲害，還有點想吐。"],
        ["A", "That sounds like altitude sickness. Let's check your oxygen saturation.", "聽起來像高山症，我們量一下你的血氧。"],
        ["B", "It says 82 percent. Is that bad?", "顯示百分之八十二，這樣很糟嗎？"],
        ["A", "It's low. We're not going any higher today; we'll rest at the hut and reassess.", "偏低。我們今天不再往上了，先在山屋休息，再重新評估。"],
        ["B", "But we only have one weather window for the summit push.", "可是我們攻頂只有這一個好天氣空檔。"],
        ["A", "If it gets worse overnight, we descend first thing in the morning. No summit is worth that risk.", "如果晚上變嚴重，明天一早就下撤。沒有哪座山頂值得冒那種險。"],
        ["B", "You're right. I'd rather come back next year than not come back at all.", "你說得對。我寧願明年再來，也不要回不來。"]
      ]
    }
  },
  {
    id: "politics", icon: "🏛️", zh: "政治", en: "Politics & Society",
    basic: {
      v: [
        ["vote", "投票", "I will vote on Saturday."],
        ["president", "總統", "The president gave a speech."],
        ["government", "政府", "The government built a new park."],
        ["law", "法律", "Everyone must follow the law."],
        ["country", "國家", "My country has many mountains."],
        ["election", "選舉", "The election is next month."]
      ],
      p: [
        ["Are you going to vote?", "你會去投票嗎？"],
        ["I think it's a good idea.", "我覺得這是個好主意。"],
        ["I don't agree.", "我不同意。"]
      ],
      d: [
        ["A", "The election is next Saturday.", "選舉是下週六。"],
        ["B", "Are you going to vote?", "你會去投票嗎？"],
        ["A", "Yes. It's my first time!", "會啊，這是我第一次投票！"],
        ["B", "That's great. Every vote counts.", "太棒了，每一票都很重要。"]
      ]
    },
    inter: {
      v: [
        ["candidate", "候選人", "Which candidate do you support?"],
        ["policy", "政策", "The new policy helps young families."],
        ["tax", "稅", "The government plans to raise taxes."],
        ["campaign", "競選活動", "The campaign starts in July."],
        ["debate", "辯論", "Did you watch the debate last night?"],
        ["protest", "抗議", "Thousands of people joined the protest."]
      ],
      p: [
        ["What's your stance on this issue?", "你對這個議題的立場是什麼？"],
        ["It's a controversial topic.", "這是有爭議的話題。"],
        ["I see your point, but...", "我懂你的意思，但是…"]
      ],
      d: [
        ["A", "Did you watch the debate last night?", "你昨晚有看辯論嗎？"],
        ["B", "I did. What's your stance on the new housing policy?", "有。你對新的住宅政策立場如何？"],
        ["A", "I support it. Young people need help with rent.", "我支持，年輕人需要租屋補助。"],
        ["B", "I see your point, but I worry about raising taxes.", "我懂你的意思，但我擔心會加稅。"]
      ]
    },
    adv: {
      v: [
        ["legislation", "立法；法規", "New legislation will protect online privacy."],
        ["bipartisan", "跨黨派的", "The climate bill received bipartisan support."],
        ["polarization", "兩極化", "Political polarization makes compromise difficult."],
        ["accountability", "問責；當責", "Voters demand accountability from their leaders."],
        ["grassroots", "草根的；基層的", "It started as a grassroots movement."],
        ["sovereignty", "主權", "The treaty respects each nation's sovereignty."]
      ],
      p: [
        ["The bill was watered down to win more votes.", "法案被稀釋以爭取更多票。"],
        ["Both sides need to find common ground.", "雙方需要找到共同點。"],
        ["That argument is a slippery slope.", "那個論點是滑坡謬誤。"]
      ],
      d: [
        ["A", "Polarization seems worse than ever. Can anything pass these days?", "兩極化似乎比以往更嚴重，現在還有法案過得了嗎？"],
        ["B", "Only bills that get watered down enough to win bipartisan support.", "只有被稀釋到能取得跨黨派支持的法案。"],
        ["A", "So grassroots pressure is the only real source of accountability?", "所以基層壓力是唯一真正的問責來源？"],
        ["B", "Largely, yes. Voters have to keep both sides honest.", "大致上是，選民得讓兩邊都誠實面對。"]
      ]
    }
  },
  {
    id: "military", icon: "🪖", zh: "軍事國防", en: "Military & Defense",
    basic: {
      v: [],
      p: [],
      d: [
        ["A", "My brother starts his military service next week.", "我哥下週要去當兵了。"],
        ["B", "Is he nervous?", "他會緊張嗎？"],
        ["A", "A little. He has to get up at six every day.", "有一點，他每天六點就得起床。"],
        ["B", "Can your family visit him?", "你們家人可以去看他嗎？"],
        ["A", "Yes, families can visit on Sundays.", "可以，星期天可以會客。"],
        ["B", "Tell him good luck from me. One year goes by fast.", "幫我跟他說加油，一年很快就過了。"]
      ]
    },
    inter: {
      v: [],
      p: [],
      d: [
        ["A", "I got a call-up notice for reserve training.", "我收到教育召集的通知了。"],
        ["B", "Oh no. How long is it?", "噢不，要多久？"],
        ["A", "Two weeks. We'll do live-fire training at the range, first aid and urban defense.", "兩個星期，要到靶場實彈射擊，還有急救和城鎮防禦訓練。"],
        ["B", "Will your boss let you go?", "你老闆會讓你去嗎？"],
        ["A", "He has to. By law, employers must give reservists leave for it.", "他一定得讓，依法雇主必須給後備軍人公假。"],
        ["B", "Is it during the Han Kuang exercise?", "是在漢光演習期間嗎？"],
        ["A", "Right after. There'll be an air raid drill in the city that week too.", "就在演習之後，那週市區也會有防空演習。"],
        ["B", "Good thing to know. I'll get indoors when the siren goes off.", "好險有先知道，警報響時我會待在室內。"]
      ]
    },
    adv: {
      v: [],
      p: [],
      d: [
        ["A", "Do you think asymmetric warfare really works for a small country?", "你覺得不對稱作戰對小國真的有用嗎？"],
        ["B", "The idea is to make an invasion too costly: mobile missiles, drones and sea mines.", "它的想法是讓入侵代價太高：機動飛彈、無人機和水雷。"],
        ["A", "But a blockade might be the bigger threat than a landing.", "但比起登陸，封鎖可能是更大的威脅。"],
        ["B", "True. That's why energy security and undersea cables matter as much as weapons.", "沒錯，所以能源安全和海底電纜跟武器一樣重要。"],
        ["A", "So resilience is part of deterrence.", "所以韌性也是嚇阻的一部分。"],
        ["B", "Exactly. Deterrence only works if the other side believes you can hold out.", "正是，只有對方相信你撐得住，嚇阻才會有效。"]
      ]
    }
  },
  {
    id: "news", icon: "📰", zh: "新聞時事", en: "News & Current Events",
    basic: {
      v: [
        ["news", "新聞", "I watch the news every night."],
        ["weather", "天氣", "The weather will be sunny tomorrow."],
        ["typhoon", "颱風", "A typhoon is coming this weekend."],
        ["happen", "發生", "What happened?"],
        ["fire", "火災", "There was a fire downtown last night."],
        ["earthquake", "地震", "Did you feel the earthquake?"]
      ],
      p: [
        ["Did you hear the news?", "你聽說那個新聞了嗎？"],
        ["What happened?", "發生什麼事了？"],
        ["Schools are closed because of the typhoon.", "學校因颱風停課。"]
      ],
      d: [
        ["A", "Did you hear the news? A typhoon is coming.", "你聽說了嗎？颱風要來了。"],
        ["B", "Really? When?", "真的嗎？什麼時候？"],
        ["A", "Tomorrow night. Schools will be closed.", "明天晚上，學校會停課。"],
        ["B", "I'd better buy some water and food today.", "我今天最好去買些水和食物。"]
      ]
    },
    inter: {
      v: [
        ["headline", "頭條", "The story made headlines around the world."],
        ["according to", "根據", "According to the police, no one was hurt."],
        ["reporter", "記者", "A reporter interviewed the mayor."],
        ["breaking news", "即時新聞", "This just in: breaking news from Hualien."],
        ["source", "消息來源", "Always check the source of a story."],
        ["update", "最新消息", "Here's the latest update on the storm."]
      ],
      p: [
        ["I read it online, but I'm not sure if it's true.", "我在網路上看到的，但不確定是否屬實。"],
        ["It's all over the news.", "新聞到處都在報。"],
        ["Let's fact-check that first.", "我們先查證一下吧。"]
      ],
      d: [
        ["A", "Did you see the headline about the power outage?", "你有看到停電的頭條嗎？"],
        ["B", "Yes, it's all over the news. What caused it?", "有，新聞到處都在報。原因是什麼？"],
        ["A", "According to one post, it was a cyberattack.", "根據某篇貼文，是網路攻擊。"],
        ["B", "Hmm, let's fact-check that. Is it from a reliable source?", "嗯，先查證一下，消息來源可靠嗎？"]
      ]
    },
    adv: {
      v: [
        ["misinformation", "錯誤資訊", "Misinformation spreads faster than the truth."],
        ["bias", "偏見；偏頗", "Every outlet has some degree of bias."],
        ["credible", "可信的", "Is this a credible source?"],
        ["clickbait", "標題黨；誘餌標題", "That headline is pure clickbait."],
        ["echo chamber", "同溫層", "Social media can trap us in an echo chamber."],
        ["unprecedented", "前所未有的", "The storm caused unprecedented damage."]
      ],
      p: [
        ["The quote was taken out of context.", "那句話被斷章取義了。"],
        ["Reports remain unconfirmed at this time.", "目前報導尚未證實。"],
        ["It's important to read news from a variety of sources.", "從多元管道閱讀新聞很重要。"]
      ],
      d: [
        ["A", "Have you noticed how every outlet frames the same story differently?", "你有注意到每家媒體對同一事件的框架都不同嗎？"],
        ["B", "Absolutely. Bias is unavoidable, but clickbait makes it worse.", "當然。偏頗難以避免，但標題黨讓情況更糟。"],
        ["A", "And algorithms keep feeding us what we already believe.", "而且演算法一直餵我們已經相信的東西。"],
        ["B", "Exactly. Breaking out of the echo chamber takes deliberate effort.", "沒錯，要走出同溫層得刻意努力。"]
      ]
    }
  }
];

// Extra vocabulary lives in vocab-*.js, one word per line: "word | 中文 | example sentence",
// optionally followed by "| emoji" to give the word a picture.
window.addVocab = function (id, more) {
  const tp = window.TOPICS.find((t) => t.id === id);
  if (!tp) return;
  const pics = (window.PICS = window.PICS || {});
  Object.keys(more).forEach((lv) => {
    const have = new Set(tp[lv].v.map((w) => w[0].toLowerCase()));
    more[lv].split("\n").map((l) => l.trim()).filter(Boolean).forEach((line) => {
      const w = line.split("|").map((s) => s.trim());
      if (w.length < 3 || have.has(w[0].toLowerCase())) return;
      tp[lv].v.push(w.slice(0, 3));
      have.add(w[0].toLowerCase());
      if (w[3]) pics[id] = (pics[id] ? pics[id] + "|" : "") + w[0] + ":" + w[3];
    });
  });
};

// Extra useful phrases live in sent-*.js, one per line: "English sentence | 中文".
window.addPhrases = function (id, more) {
  const tp = window.TOPICS.find((t) => t.id === id);
  if (!tp) return;
  Object.keys(more).forEach((lv) => {
    const have = new Set(tp[lv].p.map((p) => p[0].toLowerCase()));
    more[lv].split("\n").map((l) => l.trim()).filter(Boolean).forEach((line) => {
      const p = line.split("|").map((s) => s.trim());
      if (p.length < 2 || have.has(p[0].toLowerCase())) return;
      tp[lv].p.push(p.slice(0, 2));
      have.add(p[0].toLowerCase());
    });
  });
};

// Extra scenario dialogues live in dlg-*.js. Lines are "A | English | 中文" (speaker A or B).
window.addDialog = function (id, lv, title, text) {
  const tp = window.TOPICS.find((t) => t.id === id);
  if (!tp) return;
  const d = text.split("\n").map((l) => l.trim()).filter(Boolean)
    .map((l) => l.split("|").map((s) => s.trim())).filter((x) => x.length >= 3 && (x[0] === "A" || x[0] === "B"));
  (tp[lv].dx = tp[lv].dx || []).push({ zh: title.zh, en: title.en, d: d.map((x) => x.slice(0, 3)) });
};
