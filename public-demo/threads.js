// Reply targets are zero-based indices in the same post, in conversation order.
window.THREADS = [
  {
    id: "airport",
    zh: "买了行程，没上去打扰也算私生吗？",
    en: "I paid for his flight info. Does that make me a stalker?",
    bodyZh: "第一次接机。行程是群里拼的，一人出了18块。我全程站在柱子后面，连手机都没举。回来朋友把我骂了一顿……我俩现在还没说话。",
    bodyEn: "First time seeing him at the airport. Our group chipped in 18 yuan each for his flight details. I stood behind a pillar the whole time. Didn't even take my phone out. My friend went off on me and we haven't spoken since.",
    tags: ["接机", "追星日常", "私生的边界"],
    comments: [
      { p: 8, zh: "偶遇还得付费啊？", en: "Since when does a coincidence come with a receipt?", likes: 4826,
        lesson: {
          key: "Since when does a coincidence come with a receipt?",
          why: "把“偶遇”和“收据”摆在一起，矛盾自己就冒出来了。连 stalker 这个重词都没用。",
          tip: "Since when does …? 带着“什么时候开始还得这样了？”的质疑。does 后面的 come 用原形。",
          copy: "Since when does being a fan come with a tracking number?",
          counter: "Who said it was a coincidence? I went there on purpose."
        } },
      { p: 0, to: 0, zh: "可我没说是偶遇啊，我就是去接机的", en: "I never said I ran into him by accident. I went to see him.", likes: 281 },
      { p: 8, to: 1, zh: "那他有请你去接吗", en: "Did he ask you to pick him up though", likes: 1913 },
      { p: 9, to: 2, zh: "笑死 我妈来接我都要先问一句", en: "even my mom texts first 😭", likes: 990 },
      { p: 10, to: 0, zh: "十八块钱买的沉默震耳欲聋", en: "18 yuan and now the group chat's dead silent", likes: 116, meme: 0 },
      { p: 11, zh: "哎我之前也去过。后来有一次他走了另外一个出口，群里居然说要找卖行程的退款。我那天就退群了。", en: "I used to go too. Once he took a different exit and people in the chat wanted their money back. That's when I left the group.", likes: 1405, voice: true },
      { p: 12, to: 5, zh: "啊？？还有售后？？", en: "wait there's a REFUND POLICY??", likes: 705, meme: 2 },
      { p: 13, to: 6, zh: "感觉他像个没送到的快递……", en: "they make him sound like a missing package…", likes: 269 },
      { p: 0, to: 5, zh: "你们后来还会一起去线下吗", en: "Do you still go to events together?", likes: 23 },
      { p: 14, zh: "没举手机这事我信。你给卖行程的人送钱这事也没变。", en: "I believe you kept your phone down. You still paid the guy selling his whereabouts.", likes: 2601,
        lesson: {
          key: "You still paid the guy",
          why: "先接住她最在意的“我没拍照”，再用 still 把焦点拉回付钱这件事。对方很难继续拿手机说事。",
          tip: "still 放在 paid 前面，念的时候重读 still。前面可以用 I believe you. 单独成句。",
          copy: "I believe you meant well. You still funded the leak.",
          counter: "Fair. So where do you draw the line with public schedules?"
        } },
      { p: 15, to: 9, zh: "对 就是这个意思", en: "THIS.", likes: 604 },
      { p: 16, zh: "我只想知道你朋友还缺朋友吗", en: "Is your friend taking applications for new friends", likes: 933 },
      { p: 17, zh: "本来想看接机图的，爬完楼忘记他是谁了", en: "came for pics, read the whole thread, forgot who we're talking about", likes: 187 }
    ],
    reactions: [
      { zh: "那如果是工作室自己发的呢？", en: "What if his team posts the schedule themselves?" },
      { zh: "我又倒回去看了一遍那18块", en: "I had to scroll back up to the 18 yuan bit." },
      { zh: "先别走 朋友那边有后续吗👀", en: "Wait, any updates on the friend? 👀" }
    ]
  },
  {
    id: "skin",
    zh: "求求了别再投这套皮肤返场了😭",
    en: "Please stop voting to bring this skin back 😭",
    bodyZh: "首发那天蹲到零点买的，三年了排位里撞衫不超过五次。现在返场票数第一……你们真的喜欢这个特效，还是因为它买不到才想要啊？",
    bodyEn: "I stayed up till midnight for this drop. In three years I've seen maybe five other people wear it in ranked. Now it's winning the rerun vote. Do you actually like the effects or do you just want it because you can't get it?",
    tags: ["限定皮肤", "返场投票", "游戏搭子"],
    comments: [
      { p: 18, zh: "你买的是皮肤，怎么还买了个一票否决权？", en: "You bought a skin. When did you get veto power?", likes: 3822,
        lesson: {
          key: "When did you get veto power?",
          why: "把投票返场说成有人要行使“否决权”，用一本正经的政治词汇吐槽游戏里的小心思。",
          tip: "veto power 就是“一票否决权”。想更口语一点，可以说 Who made you the boss?",
          copy: "You got early access. When did you get veto power?",
          counter: "I'm casting my vote, just like you."
        } },
      { p: 1, to: 0, zh: "我也就发个帖拉票 这就不让说话啦", en: "I'm campaigning too. Am I not allowed to post now?", likes: 418 },
      { p: 19, to: 1, zh: "能啊 你提醒我今天票没投 谢谢", en: "Of course! Thanks for reminding me to vote today 🫶", likes: 2870 },
      { p: 20, to: 2, zh: "投了，特意切小号又投了", en: "voted. switched accounts. voted again.", likes: 1306, meme: 3 },
      { p: 21, to: 0, zh: "优越感单独卖吗我也想买", en: "Can I get the superiority complex separately?", likes: 547 },
      { p: 22, zh: "我当年就差六块钱，我姐说等她下班给我充。她忘了。我现在每次跟她双排都要提一次。", en: "I was six yuan short. My sister said she'd top me up after work and forgot. I bring it up every single time we duo.", likes: 1528, voice: true },
      { p: 23, to: 5, zh: "姐背了三年债哈哈哈哈", en: "three years of debt over six yuan 💀", likes: 990 },
      { p: 22, to: 6, zh: "利息都一套传说了😌", en: "the interest alone could buy a legendary by now 😌", likes: 811 },
      { p: 24, to: 5, zh: "这票给你姐了", en: "I'm voting for your sister's sake.", likes: 217 },
      { p: 25, zh: "说好绝版的东西又上架，那我多花的钱到底图啥？", en: "If it's back in the shop, what exactly did I pay extra for?", likes: 1354,
        lesson: {
          key: "what exactly did I pay extra for?",
          why: "把“我不想撞衫”换成了“当初加的钱买了什么”，从心情切到交易条件，反对返场也能讲得有理。",
          tip: "pay extra for 是“为某样东西多付钱”。what 提到句首后，句尾的 for 要留着。重读 exactly 更有追问感。",
          copy: "If everyone gets the bonus, what exactly did I pre-order for?",
          counter: "Three years of wearing it before the rest of us. That's what."
        } },
      { p: 26, to: 9, zh: "姐 当年首周打折 你少花了", en: "Girl it was on sale that first week. You paid LESS.", likes: 1739 },
      { p: 27, zh: "路过 有没有人管管那个三年没出皮肤的辅助", en: "meanwhile my support's been wearing the same outfit for 3 years", likes: 637 },
      { p: 28, zh: "票投了 游戏没下回来", en: "voted. still haven't reinstalled the game.", likes: 88 }
    ],
    reactions: [
      { zh: "那换个配色返场你们能接受不", en: "Would a recolor settle this?" },
      { zh: "救命 我又去看票数了", en: "brb checking the vote count again" },
      { zh: "三年了还在吵这套 我真的服", en: "Three years and we're still fighting over this skin 😭" }
    ]
  },
  {
    id: "show",
    zh: "后会友期那顿饭，先走的人到底错哪了",
    en: "Why is everyone mad at the friend who left dinner?",
    bodyZh: "刚补到《后会友期》吃火锅那段。朋友当着全桌人的面念她的聊天记录，她把筷子一放走了。热搜截出来就剩她摔筷子，前面那两分钟是被锅底煮没了吗？",
    bodyEn: "Just got to the hot pot dinner on Friends, Reunited. Her friend reads their private texts out loud to the whole table. She puts her chopsticks down and leaves. The clip going viral starts with her slamming them down. Did the first two minutes fall into the soup?",
    tags: ["后会友期", "综艺名场面", "朋友的边界感"],
    comments: [
      { p: 29, zh: "把导火索剪了，问大家她怎么炸了。", en: "They cut the fuse out of the clip and asked why she blew up.", likes: 8034,
        lesson: {
          key: "why she blew up",
          why: "fuse 是导火索，blow up 既是爆炸也是发火。同一句话里让两个意思都成立，比直接说剪辑带节奏更有画面。",
          tip: "问句是 Why did she blow up? 放进 asked 后变成 why she blew up，语序调回来。",
          copy: "They cut out the insult and asked why she blew up.",
          counter: "I watched the whole thing. She was snapping at people before dinner."
        } },
      { p: 30, to: 0, zh: "看了正片的表示筷子确实摔得很响啊", en: "Saw the full episode. Those chopsticks were LOUD.", likes: 439 },
      { p: 31, to: 1, zh: "收音老师年终奖稳了", en: "give the sound guy a raise", likes: 3114 },
      { p: 32, to: 2, zh: "回放三遍还有混响 我以为锅裂了", en: "3 replays and an echo, I thought the pot cracked", likes: 1327, meme: 3 },
      { p: 2, to: 0, zh: "能不能把你的嘴借给我五分钟", en: "can you argue on my behalf for like five minutes", likes: 806 },
      { p: 33, zh: "我跟室友看到这里一起按了暂停。她说换成她早走了，我说我会先把我那盘虾滑捞出来。", en: "My roommate and I paused it here. She said she'd have left sooner. I said I'd fish my shrimp balls out first.", likes: 2156, voice: true },
      { p: 34, to: 5, zh: "虾滑没惹任何人", en: "the shrimp did nothing wrong", likes: 1505 },
      { p: 35, to: 6, zh: "本楼唯一共识", en: "the one thing this thread agrees on", likes: 449 },
      { p: 36, to: 5, zh: "我等了十分钟想看谁结账 没播", en: "I waited ten minutes to see who paid. They cut that too.", likes: 208 },
      { p: 37, zh: "拿我开玩笑也行，至少让我也觉得好笑吧。", en: "If I'm the punchline, I better be laughing too.", likes: 3119,
        lesson: {
          key: "If I'm the punchline",
          why: "punchline 原本是笑话的包袱。说 I'm the punchline，就把“大家在笑什么”点破了。后半句还留了台阶。",
          tip: "I better 是口语里省掉 'd 的说法。写完整是 I'd better be laughing too，better 后接动词原形。",
          copy: "If I'm the punchline, at least tell a better joke.",
          counter: "She was laughing too, right up until they read the last text."
        } },
      { p: 8, to: 9, zh: "她还说你怎么这么开不起玩笑 我血压上来了", en: "the 'can't you take a joke?' took me OUT", likes: 653 },
      { p: 9, zh: "只有我看到旁边那位默默把火调小了吗", en: "Did anyone else see the guy quietly turn the heat down", likes: 802, meme: 0 },
      { p: 10, zh: "求个时间点 我倒回去三次都进广告", en: "timestamp pls I keep landing on ads", likes: 104 }
    ],
    reactions: [
      { zh: "等下，你看的是加长版还是正片？", en: "Wait, did you watch the extended cut or the regular one?" },
      { zh: "谁把前两分钟给我补上啊啊啊", en: "someone catch me up on those first two minutes PLEASE" },
      { zh: "看看下期谁先道歉吧", en: "Let's see who apologizes first next week." }
    ]
  },
  {
    id: "date",
    zh: "他官宣了，我连夜把小卡挂了二手",
    en: "He went public with his girlfriend. I put my photocards up for sale.",
    bodyZh: "没骂他也没骂女生。就是刷到合照那一秒突然觉得，嗯，追到这里可以了。结果群里有人说我四年的喜欢都是假的。怎么脱粉还得答辩啊？",
    bodyEn: "I didn't say a word against either of them. I saw the photo and thought, yeah, I think I'm done. Now someone in the fan chat says I was faking it for four years. Do I need to defend a thesis just to leave a fandom?",
    tags: ["偶像恋爱", "脱粉", "小卡出物"],
    comments: [
      { p: 11, zh: "他有恋爱自由，你有退订自由。", en: "He's free to date. You're free to unsubscribe.", likes: 6310,
        lesson: {
          key: "You're free to unsubscribe.",
          why: "前后两句节奏一样，最后突然冒出一个软件里的“退订”。粉丝能选择离开，这个道理一下就说清了。",
          tip: "be free to 加动词原形，强调有权自己选。把两句并排说，重音分别落在两个动作上。",
          copy: "He's free to post it. I'm free to mute him.",
          counter: "Sure, but four years of memories don't disappear with one click."
        } },
      { p: 12, to: 0, zh: "谁懂 我连自动续费都忘关了", en: "just remembered my fan club membership auto-renews 💀", likes: 1221 },
      { p: 13, to: 1, zh: "赶紧去 我昨天刚被扣", en: "GO NOW they charged me yesterday", likes: 862 },
      { p: 12, to: 2, zh: "已关 你是我互联网恩人", en: "cancelled. I owe you my life.", likes: 525 },
      { p: 14, to: 0, zh: "蹲一个退订教程（情感上的）", en: "need a tutorial on how to unsubscribe emotionally", likes: 1872, meme: 1 },
      { p: 15, zh: "我脱粉那天也说要全出掉。结果每张背面都有当时一起排队的朋友给我写的字，最后一张都没舍得卖。", en: "I was gonna sell mine too. Then I saw all the little notes my friends wrote on the backs while we were in line. I kept every single one.", likes: 1981, voice: true },
      { p: 3, to: 5, zh: "你这一说我把毕业那张下架了🥲", en: "you just made me take down the one I got at graduation 🥲", likes: 832 },
      { p: 16, to: 6, zh: "留给那时候的自己吧", en: "keep it for the person you were back then", likes: 614 },
      { p: 17, to: 5, zh: "来吃瓜的怎么眼睛酸了", en: "came for drama why am I crying", likes: 709 },
      { p: 18, zh: "不喜欢可以走，别把走人搞成威胁。", en: "You can walk away without turning it into an ultimatum.", likes: 995,
        lesson: {
          key: "without turning it into an ultimatum",
          why: "先认可“可以走”，再指出自己介意的是把它当筹码。ultimatum 指“你不照做，我就怎样”的最后通牒。",
          tip: "without 后面用 turning。把末尾换成 a whole production，语气就变成了“犯得着搞这么大阵仗吗”。",
          copy: "You can be disappointed without turning it into a public trial.",
          counter: "An ultimatum? I listed a photocard, not a set of demands."
        } },
      { p: 19, to: 9, zh: "她威胁谁了 威胁二手平台吗", en: "who's she threatening, the resale app?", likes: 2365 },
      { p: 20, zh: "姐妹 黑发那张还有吗 真心收", en: "girl is the black hair one still available? serious buyer", likes: 1288, meme: 0 },
      { p: 3, to: 11, zh: "黑发有三张 你说哪一张", en: "I have three with black hair, which one?", likes: 352 }
    ],
    reactions: [
      { zh: "感觉大家脱粉的点还真不一样", en: "Everyone seems to have a different last straw." },
      { zh: "楼上已经开始交易了哈哈哈哈", en: "not the people buying cards upthread 😭" },
      { zh: "这楼看得我去翻以前的相册了", en: "This thread has me digging through old photos." }
    ]
  },
  {
    id: "cat",
    zh: "猫能睡我的枕头，但不能上餐桌，很难懂吗",
    en: "My cat sleeps on my pillow. The dinner table is off limits.",
    bodyZh: "朋友来吃饭，猫刚跳上桌我就给抱下去了。她说你晚上都抱着它睡，吃饭装什么洁癖。不是，它刚从猫砂盆里出来啊？？",
    bodyEn: "My friend came over for dinner. The second my cat jumped on the table, I put him back on the floor. She went, ‘You cuddle him at night, why get all precious about hygiene now?’ He'd JUST stepped out of the litter box??",
    tags: ["养猫日常", "猫咪上床", "人类迷惑行为"],
    comments: [
      { p: 21, zh: "我也穿拖鞋上床边坐啊，我拿拖鞋搅汤吗？", en: "I sit on my bed in slippers. Do I stir my soup with them?", likes: 7562,
        lesson: {
          key: "Do I stir my soup with them?",
          why: "反驳“能碰床就能碰饭”时，换成一双拖鞋，听的人立刻就能想象那碗汤。反问比解释卫生标准好笑多了。",
          tip: "stir 是搅拌，工具放在 with 后面。这里 them 接前一句复数的 slippers，换成一只勺子就用 it。",
          copy: "I let my dog on the couch. Do I let him lick the serving spoon?",
          counter: "Okay, but now I need to know why you're wearing slippers in bed."
        } },
      { p: 22, to: 0, zh: "等下 你穿拖鞋上床？？", en: "hold on. slippers IN bed??", likes: 3712 },
      { p: 21, to: 1, zh: "坐床边！脚还在地上！我的脚还在地上！", en: "SITTING ON THE EDGE. My feet are on the floor!!", likes: 2605 },
      { p: 23, to: 2, zh: "好险 楼差点歪到拖鞋区了", en: "that was so close to becoming a slipper debate", likes: 1554, meme: 3 },
      { p: 24, to: 0, zh: "谢谢，刚端起汤", en: "thanks I just sat down with my soup", likes: 681 },
      { p: 25, zh: "我家猫知道不能上桌。它每天等我出门再上。我怎么知道的呢，昨天忘带钥匙折回去了。", en: "My cat knows the rule. He waits till I leave to get on the table. How do I know? Went back for my keys yesterday.", likes: 3338, voice: true },
      { p: 26, to: 5, zh: "猫也没想到你会杀个回马枪", en: "he didn't budget for a surprise inspection", likes: 1722 },
      { p: 27, to: 6, zh: "猫：这人今天怎么早退", en: "cat: why are you home from work already", likes: 863 },
      { p: 25, to: 7, zh: "他嘴里还有我半个馒头🙂", en: "he had half my steamed bun in his mouth 🙂", likes: 538 },
      { p: 28, zh: "你当然可以定规矩。猫有没有签字就是另一回事了。", en: "You can set the rules. Whether the cat signed off on them is another story.", likes: 2126,
        lesson: {
          key: "is another story",
          why: "一本正经地把猫写成需要签字的甲方。后半句听起来像留有悬念，其实已经暗示了猫的态度。",
          tip: "Whether … is another story 意思是“至于会不会……就另说了”。sign off on 表示正式批准。",
          copy: "I can shut the door. Whether I get to sleep is another story.",
          counter: "He signed with a muddy paw print. Legally binding."
        } },
      { p: 29, to: 9, zh: "甲方已读不回", en: "client left you on read", likes: 744 },
      { p: 30, zh: "猫呢？滑了这么久就给我看一张？？", en: "excuse me where are the rest of the cat pics", likes: 899, meme: 0 },
      { p: 4, to: 11, zh: "在桌上 等我先给他抱下去", en: "he's on the table hang on", likes: 1401 }
    ],
    reactions: [
      { zh: "问下 你们家猫真的听人话吗", en: "Genuine question, do your cats actually listen to you?" },
      { zh: "笑死，猫还在桌上", en: "meanwhile the cat is still on the table" },
      { zh: "拖鞋那层我真的出不去😭", en: "I'm still stuck on the slippers 😭" }
    ]
  },
  {
    id: "concert",
    zh: "花1280去现场，前排姐姐给我看了两小时手机",
    en: "Paid 1,280 yuan to watch a concert on someone else's phone",
    bodyZh: "前两首我忍了，第三首拍了拍前排肩膀，问能不能把手机放低一点。她回头说“你拍你的呀”。姐，我想看人啊🥲",
    bodyEn: "I let it go for two songs. On the third I tapped her shoulder and asked if she could lower her phone a bit. She turned around and said, ‘You can film too!’ I came to see the actual show 🥲",
    tags: ["演唱会现场", "内场视角", "观演礼仪"],
    comments: [
      { p: 31, zh: "我买的是内场票，怎么坐到你直播间了？", en: "I paid for a floor seat. How did I end up in your livestream?", likes: 9163,
        lesson: {
          key: "How did I end up in your livestream?",
          why: "“花钱进内场”和“最后在看直播”的落差就是笑点。end up 把那种莫名其妙的委屈也带出来了。",
          tip: "end up in 后接地点，end up doing 后接动作。比如 end up watching your screen，结果只能看你的屏幕。",
          copy: "I paid to see the band. How did I end up watching your camera roll?",
          counter: "Fair, but half the floor was standing on chairs. My phone was the least of it."
        } },
      { p: 32, to: 0, zh: "直播间起码能放大", en: "at least you can zoom in at home", likes: 3425 },
      { p: 33, to: 1, zh: "我上次真用手指在别人手机上放大了 条件反射", en: "I actually reached over and pinched to zoom on someone's phone once. muscle memory.", likes: 2781 },
      { p: 34, to: 2, zh: "哈哈哈哈陌生人协同拍摄", en: "multiplayer camera mode 😭", likes: 1320, meme: 3 },
      { p: 5, to: 0, zh: "主要她还一直开美颜 舞台都磨皮了", en: "she had the beauty filter on too. the STAGE had smooth skin.", likes: 1836 },
      { p: 35, zh: "我也爱拍，举到自己眼睛那个高度就行啊。你从自己手机里看，后面的人想怎么看就怎么看。", en: "I film too. I keep the phone at my own eye level. I can watch through my screen and the people behind me get a choice.", likes: 2630, voice: true },
      { p: 36, to: 5, zh: "对 能不能谁举的谁看屏幕", en: "yes! your phone, your view to block", likes: 1702 },
      { p: 37, to: 6, zh: "建议印在票背面", en: "put this on the back of the ticket", likes: 860 },
      { p: 8, to: 5, zh: "身高一米五的我举到眼睛只能拍到后脑勺", en: "I'm five feet tall. At eye level I get a lovely shot of a haircut.", likes: 443 },
      { p: 9, zh: "拍副歌我能理解。连赞助商广告都录，图啥啊？", en: "I get filming the chorus. But the sponsor ads? Be so for real.", likes: 3061,
        lesson: {
          key: "Be so for real.",
          why: "前面还在认真商量，最后半句突然切到“你认真的吗”。把最离谱的例子留在转折后面，语气一下就上来了。",
          tip: "Be so for real 是网友常用的吐槽，带点“别太离谱”。当面对陌生人说会很冲，温和版可以用 Seriously?",
          copy: "I get recording the encore. But the exit signs? Be so for real.",
          counter: "The ad was his new campaign. That's literally why I went."
        } },
      { p: 10, to: 9, zh: "别说了 我连散场地铁都拍了", en: "don't look at me I filmed the subway ride home too", likes: 981 },
      { p: 11, zh: "想听一下前排姐姐拍到的原声 应该全是你的叹气", en: "I need her audio. Bet it's just you sighing for two hours.", likes: 751, meme: 1 },
      { p: 5, to: 11, zh: "还有我破音的高音🙏", en: "plus me absolutely butchering the high notes 🙏", likes: 313 }
    ],
    reactions: [
      { zh: "所以到底举多高合适？", en: "So how high is too high?" },
      { zh: "要不下次搞个专门拍摄区呢", en: "What about a separate filming section next time?" },
      { zh: "看完这楼我默默把手放低了", en: "quietly lowering my phone after reading this thread" }
    ]
  },
  {
    id: "chart",
    zh: "新歌空降第一，还要怎么证明实力啊？",
    en: "The song debuted at number one. What else does he have to prove?",
    bodyZh: "昨晚熬到三点守榜，早上起来一看第一，评论区又在说粉丝会做数据。合着我们把歌循环到能倒着唱也不算喜欢呗？",
    bodyEn: "Stayed up till 3 watching the charts. Woke up to a number one and a bunch of comments saying the fans gamed it. I've played this song so much I can sing it backwards. Does that not count as liking it?",
    tags: ["新歌首发", "打榜", "粉圈日常"],
    comments: [
      { p: 12, zh: "我问的是好不好听，你给我看了张考勤表。", en: "I asked how it sounds. You showed me an attendance sheet.", likes: 5249,
        lesson: {
          key: "You showed me an attendance sheet.",
          why: "把打榜排名叫作考勤表，既承认粉丝够勤快，又点出这没有回答歌曲质量的问题。两句越平静越损。",
          tip: "用 I asked … You showed me … 并列两个不搭的东西。how it sounds 是间接问句，不用 does。",
          copy: "I asked about the vocals. You showed me a sales report.",
          counter: "I liked it enough to play it fifty times. There's your review."
        } },
      { p: 6, to: 0, zh: "我可没说全靠我们 路人也在听好吗", en: "Never said it was all us. Casual listeners exist too.", likes: 588 },
      { p: 13, to: 1, zh: "路人到 请问在哪签到", en: "casual listener reporting for duty. where do I sign in", likes: 2642 },
      { p: 14, to: 2, zh: "迟到两分钟 扣全勤", en: "two minutes late. there goes your attendance bonus.", likes: 1381, meme: 3 },
      { p: 15, to: 0, zh: "我笑了 我真有一张打卡表", en: "I'm crying I literally have a spreadsheet", likes: 950 },
      { p: 16, zh: "我没追过他，就在便利店听了一次，回家找歌名找了半小时。你们倒是把歌名放标题里啊。", en: "I don't follow him. I heard it in a corner shop and spent half an hour trying to find it. Can someone please put the song title in the post?", likes: 2227, voice: true },
      { p: 17, to: 5, zh: "翻了五十条评论终于看到个活人问歌名", en: "50 comments in and finally somebody asks about the song", likes: 1327 },
      { p: 18, to: 6, zh: "但是依旧没人说歌名", en: "and we STILL don't have a title", likes: 819 },
      { p: 6, to: 7, zh: "《倒带三分钟》！！！对不起我以为大家都知道", en: "‘Three Minutes Back’!!! sorry I thought everyone knew", likes: 743 },
      { p: 19, zh: "你可以不喜欢他的歌，别替我决定我为什么听。", en: "You can hate the song. You don't get to tell me why I like it.", likes: 2478,
        lesson: {
          key: "You don't get to tell me",
          why: "先把对方的审美自由还给他，再守住自己的发言权。这里的 don't get to 带着“还轮不到你”的锋芒。",
          tip: "You don't get to 后面直接接动词原形。用 decide 或 tell me 都行，后面说清楚对方越了哪条线。",
          copy: "You don't get to decide which fans count as real listeners.",
          counter: "I'm questioning the ranking, not your taste."
        } },
      { p: 20, to: 9, zh: "这句借我用一下 我要回群里", en: "borrowing this for the group chat brb", likes: 513 },
      { p: 21, zh: "副歌挺好听的 可惜我现在一听就想起床打卡", en: "catchy chorus. sadly it now makes me want to clock in", likes: 941, meme: 1 },
      { p: 22, zh: "上班打卡 下班打榜 什么时候放假", en: "day shift at work, night shift on the charts. when do we get PTO", likes: 615 }
    ],
    reactions: [
      { zh: "有没有只听歌不看榜的来聊聊", en: "Can we hear from someone who never checks the charts?" },
      { zh: "到现在副歌还在我脑子里转", en: "that chorus is still stuck in my head" },
      { zh: "这楼比打榜还费时间", en: "spent more time here than I did streaming the song" }
    ]
  },
  {
    id: "office",
    zh: "下班两小时不看群，第二天被说没责任心",
    en: "Two hours off my phone after work and suddenly I'm irresponsible",
    bodyZh: "晚上九点群里@我改一下文件名。十点半我洗完澡才看到，正准备开电脑，组长回了句“不用了，已改”。今天早会专门讲了十分钟责任心。一个文件名，至于吗？",
    bodyEn: "At 9 pm I got tagged to rename a file. I saw it at 10:30 after my shower. I was about to open my laptop when my lead replied, ‘Never mind, done.’ We got a ten-minute lecture on accountability this morning. Over a file name.",
    tags: ["下班以后", "职场吐槽", "打工人日常"],
    comments: [
      { p: 23, zh: "工资朝九晚六，责任心倒是24小时营业。", en: "My paycheck works nine to six. Apparently my conscience works around the clock.", likes: 6908,
        lesson: {
          key: "around the clock",
          why: "让工资和良心各上一种班，荒谬感就出来了。apparently 在这里有种“原来还有这条规定呢”的冷笑感。",
          tip: "around the clock 表示全天不停。放在名词前作定语要连起来写，比如 around-the-clock support。",
          copy: "Apparently my job comes with around-the-clock availability and part-time pay.",
          counter: "One urgent message hardly counts as working around the clock."
        } },
      { p: 24, to: 0, zh: "你们居然六点能下班", en: "you guys get to leave at six?", likes: 1720 },
      { p: 23, to: 1, zh: "我说的是工资下班了", en: "I said my PAYCHECK gets to leave.", likes: 4830 },
      { p: 25, to: 2, zh: "救命又被扎了一刀", en: "oh that hurt twice", likes: 921, meme: 1 },
      { p: 26, to: 0, zh: "这句能不能做成自动回复", en: "how do I set this as my out-of-office", likes: 859 },
      { p: 27, zh: "有一次老板半夜问我睡了吗。我第二天早上特意回了他一句，睡了。他给我发了个大拇指。", en: "My boss texted ‘You asleep?’ at midnight. The next morning I made a point of replying ‘I was.’ He sent a thumbs-up.", likes: 3490, voice: true },
      { p: 28, to: 5, zh: "礼貌且严谨，时态都对", en: "polite AND grammatically correct", likes: 1894 },
      { p: 29, to: 6, zh: "第一次觉得一般过去时有攻击性", en: "never knew the simple past could be this aggressive", likes: 1023 },
      { p: 30, to: 5, zh: "👍", en: "👍", likes: 684 },
      { p: 31, zh: "要是随时待命也算工作内容，能指给我看看哪一栏是待命费吗？", en: "If I'm on call, could you point me to the on-call pay?", likes: 2902,
        lesson: {
          key: "could you point me to the on-call pay?",
          why: "表面很客气地请人指个位置，实际在追问“钱呢”。把 on call 重复一遍，待遇和义务就对上了。",
          tip: "be on call 是随时待命。放到 pay 前当定语写 on-call。point me to 很适合要求对方拿出依据。",
          copy: "Could you point me to the part of my contract that covers midnight edits?",
          counter: "I just needed a heads-up, not a full shift."
        } },
      { p: 32, to: 9, zh: "明天开会你坐我旁边", en: "you're sitting next to me at tomorrow's meeting", likes: 1538 },
      { p: 33, zh: "我现在只关心他改成了最终版几", en: "I just wanna know which version of FINAL he named it", likes: 1308, meme: 0 },
      { p: 7, to: 11, zh: "最终版2（新）真的别问了", en: "FINAL_v2_NEW. please don't ask.", likes: 1174 }
    ],
    reactions: [
      { zh: "要是群里直接@所有人呢", en: "What if they tag the whole team?" },
      { zh: "看到“已改”两个字我又紧张了", en: "the ‘done’ text alone stressed me out" },
      { zh: "这条我要等下班再看一遍", en: "saving this thread for after work" }
    ]
  }
];
