(() => {
  "use strict";

  // Each choice is a reply paired with a specific explanation of its effect.
  const q = (scene, line, zh, goal, answer, alt, other) =>
    ({ scene, line, zh, goal, answer, choices: [answer, alt, other] });

  // One scenario from each pool. The three cycles meet again after 504 days.
  const pools = [
    [
      q("接机现场", "I just happened to be at his gate.", "我刚好就在他的登机口啊。", "TA 花钱买了行程。拿「刚好」开个涮？",
        ["Funny how your coincidences come with receipts.", "Funny how … 用看似随意的口气点破巧合。后面补上 receipts，怎么你偶遇还开收据？"],
        ["Did you at least get a good picture?", "at least 在问有没有拍到照片，顺着对方聊下去了。"],
        ["I wish I'd run into him too.", "run into 是偶遇。这句听起来挺羡慕对方。"]),
      q("皮肤返场", "I paid extra for that skin. You shouldn't get it now.", "我当年花了大价钱，现在凭什么让你也买？", "把「买了皮肤」和「买断」分开。怎么怼？",
        ["You bought the skin. Did you buy the rights to it too?", "the rights to it 指对它的权利。重复 buy，把对方从玩家捧成了版权方。"],
        ["I would've waited for a sale.", "would've waited 是事后支招，重点变成当初买贵了。"],
        ["So how much extra are we talking?", "How much … are we talking? 是追问金额，还没碰到谁能买的问题。"]),
      q("综艺名场面", "She just got up and left. So rude.", "她直接起身走人了，真没礼貌。", "视频只截了最后十秒。用一句话追问前因。 ",
        ["What happened right before they hit record?", "right before 把时间卡在开拍前一刻。hit record 就是按下录制键。"],
        ["Wait, who picked up the check?", "pick up the check 指付账。这位网友只关心谁结的账。"],
        ["Walking out is a bit much.", "a bit much 是有点过分，听起来你也在指责她走人。"]),
      q("偶像恋爱", "Real fans would stay.", "真爱粉就该留下。", "不接真假粉这招，调侃一下「退粉还要审批」。",
        ["Do I need to hand in two weeks' notice?", "two weeks’ notice 是提前两周提离职。套在退粉上，潜台词是我在这儿上班吗？"],
        ["I was here before his first album.", "在晒粉龄，还是得自证真爱。"],
        ["I'm staying for the music.", "你说自己会为音乐留下，等于直接接了对方的话。"]),
      q("控评现场", "If you don't like the song, just scroll.", "不喜欢这首歌，划走不就好了？", "原话奉还，把这个建议送给对方。 ",
        ["Feel free to scroll past my comment too.", "Feel free to … 像在客气地邀请。把 scroll 接回来，再加上 too，招数就原路返回了。"],
        ["Keep scrolling? I'd rather skip the song.", "I'd rather … 说的是自己宁愿切歌。你反对这条建议，但没把它送回去。"],
        ["I scrolled back up to give it another shot.", "give it another shot 是再给一次机会。你划回去又听了一次。"]),
      q("演唱会内场", "I paid for this seat. I'll film the whole show.", "座位是我花钱买的，我就要录全场。", "手机挡住你了。用买票这件事回敬一句。 ",
        ["Did I pay to see the show through your phone?", "用 Did I pay …? 接住对方的 paid。through your phone 点破你只能隔着对方的手机看演出。"],
        ["Could you send me the encore?", "encore 是返场表演。这是在找人要录像。"],
        ["Those ticket fees were wild.", "wild 在吐槽手续费离谱，很容易聊成一起骂票务。"]),
      q("榜单大战", "Number one again. That settles it. Best vocals.", "又拿第一，唱功最强没悬念了。", "承认榜单成绩，再点出它衡量的是人气。 ",
        ["Top of the charts, sure. Since when is that a singing test?", "把 sure 放在第一句末尾，先认下排名。Since when …? 追问从什么时候起榜单能测唱功了。"],
        ["Let's see how long they can hold that spot.", "hold that spot 是守住名次，质疑的是能红多久。"],
        ["I've heard them live. They're incredible.", "heard them live 是听过现场，incredible 直接夸起了唱功。"])
    ],
    [
      q("下班群聊", "A quick reply at midnight won't kill you.", "半夜回条消息又不会怎样。", "用加班费反问，简单划个下班的界。 ",
        ["Quick question. Is this paid overtime?", "用 Quick question 接住 quick reply。paid overtime 一出，把轻飘飘的顺手回一下变成了工作。"],
        ["Just this once, okay?", "just this once 表示仅此一次，已经答应了这次。"],
        ["Sorry, I was out cold.", "out cold 在这里是睡得很沉，像在为没回消息道歉。"]),
      q("猫咪上桌", "Relax, she's family.", "放轻松，猫也是家人呀。", "同意猫是家人，顺便吐槽它踩进了你的面。 ",
        ["My sister's family too. She keeps her feet out of my noodles.", "同样是家人，把猫爪换成姐姐的脚就好笑了。keep … out of … 指别让某物进到某处。"],
        ["I'd get her a chair of her own.", "a chair of her own 指专属椅子，是在帮它安排座位。"],
        ["She's got you wrapped around her little paw.", "这是拿小爪子改写「把你拿捏得死死的」，吐槽的是猫主人。"]),
      q("临时放鸽子", "You know I'm always late.", "你又不是不知道我总迟到。", "点破对方把坏习惯当成了正当理由。 ",
        ["How does doing it every week make it okay?", "How does … make it okay? 是在质疑对方拿什么当借口。把重复迟到这件事放在中间，反问它怎么就有理了。"],
        ["That's why I brought a book.", "这句在调侃自己早有准备，没点出为什么借口站不住。"],
        ["Next time I'll come later too.", "直接改自己的到场时间，相当于配合对方。"]),
      q("合照修图", "I barely touched your face.", "你那张脸我几乎没修啊。", "用「手机都认不出我」来个夸张反击。 ",
        ["Tell that to Face ID. It won't let me in.", "Tell that to … 就是「这话你跟它说去」。手机的人脸识别在替你抗议。"],
        ["Could you send me the original?", "在要原图，语气很实用，但没有夸张的笑点。"],
        ["The lighting did most of the work.", "did most of the work 把功劳归给灯光，像是在帮对方解释。"]),
      q("拼单翻车", "Let's split it evenly.", "咱们平摊吧。", "全桌只有你喝白水。用一句反问吐槽这杯水的价格。 ",
        ["Since when is tap water thirty bucks?", "tap water 是自来水，bucks 是口语里的美元。故意把平摊金额当成水价来问。"],
        ["Mind if I get this one?", "get this one 是这顿我请。小心吐槽变买单。"],
        ["Can we get separate checks?", "separate checks 是分开结账，能解决问题，但没吐槽价格。"]),
      q("工位日常", "We're like a family here.", "咱公司像个大家庭。", "把老板的「家人」梗接下去，问问能不能分家产。 ",
        ["Great. Am I in the will?", "be in the will 是被写进遗嘱。Great 先配合一下，对方以为你要感动，结果你在问继承权。"],
        ["Do we get a family discount?", "family discount 是家庭优惠，能薅点折扣，分不到家产。"],
        ["So who's doing the dishes?", "在问谁洗碗，梗接住了，话题却拐到家务上。"]),
      q("旅行搭子", "I like to go with the flow.", "旅行嘛，我喜欢随性一点。", "订房、订票全是你干的。讽刺一句谁在操心。 ",
        ["Easy to go with the flow when I plan the whole trip.", "Easy to … when … 省掉了 It's，听起来像随口回怼。点出对方能随性的条件是你做了全部攻略。"],
        ["Let's see where we end up.", "随缘看看会走到哪儿去，听着你也想随性。"],
        ["I could use a change of scenery.", "could use 表示真想来点什么。这句只说自己想换个环境。"]),
      q("寝室外放", "It's only one more video.", "就再看一个视频。", "同一句话你已经听了八次，怎么吐槽？",
        ["We're on episode eight of ‘one more video’.", "be on episode eight 就是已经追到第八集了。把反复出现的借口当成连续剧片名。"],
        ["Can you put your headphones on?", "直接提要求很管用，但听不出对方说了多少次。"],
        ["What's the name of the series?", "这句真的在问剧名，对方可能会从第一集给你安利。"])
    ],
    [
      q("评论区吃瓜", "Did you even watch the video?", "你到底看视频了没？", "你看了三遍，把质疑原样抛回去。 ",
        ["Three times. Did you?", "前半句只报次数。Did you? 省掉重复的动词，让对方回答自己的问题。"],
        ["I got the gist of it.", "get the gist 是懂了大意，可能被当成只扫了两眼。"],
        ["I only caught the ending.", "only caught the ending 是只看到了结尾。"]),
      q("偷换话题", "Oh, so now nobody's allowed to disagree?", "哦，所以现在都不让人反对了？", "对方歪曲你的原话。把讨论拉回「我可没这么说」。",
        ["That's not what I said. Read it again.", "That's not what I said. 直接否认对方的转述。追加 Read it again. 会明显变冲。"],
        ["Let's agree to disagree.", "agree to disagree 是接受彼此意见不同，准备结束讨论。"],
        ["I'm glad we're on the same page.", "on the same page 是想法一致，用在这儿容易让人摸不着头脑。"]),
      q("道听途说", "Everyone knows she faked it.", "谁不知道她是装的？", "用「消息来源」这个词挤兑一下所谓的所有人。 ",
        ["Is ‘everyone’ your only source?", "source 是消息来源。把 everyone 原封不动拎出来，迫使对方给出依据。"],
        ["Everyone? That's news to me.", "That's news to me 是「我可头一回听说」。质疑了所有人，但没点明来源。"],
        ["Your source sounds pretty convincing.", "这句在说信源听着挺可信。光看文字，对方可能当你在捧场。"]),
      q("网络双标", "It's fine when my fave does it.", "我担做这事就没关系。", "拿「换个名字就换套标准」反击。 ",
        ["Same move, different name, different rules?", "三个短语排在一起，省掉整句问句也有反问感。Same …, different … 很适合点双标。"],
        ["Everyone gets a second chance.", "这句是在主张所有人都有第二次机会。"],
        ["I used to be a fan too.", "只交代自己以前也是粉丝，话题变成了粉籍。"]),
      q("转评吵架", "You're taking this way too seriously.", "你也太认真了吧。", "TA 连发了八条。用这个事实反呛一下。 ",
        ["Says the person who replied eight times.", "Says the person who … 等于「这话居然出自……的人」。把刚发生的事放在 who 后面，反讽就够了。"],
        ["I guess I got carried away.", "get carried away 是一时上头，这句在承认自己太投入。"],
        ["It's a serious issue.", "在为话题的严肃性辩护，还没指出对方比你更激动。"]),
      q("道歉现场", "Sorry you got offended.", "你觉得受冒犯了？那抱歉。", "点出 TA 在为你的反应道歉，没提自己的行为。 ",
        ["You apologized for my reaction. What about your comment?", "把 my reaction 和 your comment 分开摆。What about …? 追问对方刻意跳过的部分。"],
        ["No hard feelings.", "这句是「别往心里去」，听起来已经翻篇了。"],
        ["I didn't take it personally.", "take it personally 是觉得冲着自己来。这里是在淡化冲突。"]),
      q("断章取义", "Look, I have a screenshot.", "看，我有截图。", "TA 裁掉了自己的上一条。用一句话嘲讽裁图手艺。 ",
        ["Nice crop. Where'd your message go?", "crop 是裁剪。先夸裁得真好，再问对方那句去哪了。Where'd 在这里是 Where did。"],
        ["Can you send it in higher resolution?", "higher resolution 在要更清晰的图。画质再高，缺的那句话还是没了。"],
        ["I saved a copy too.", "只说自己也存了一份，没指出缺了什么。"]),
      q("杠精出没", "Name one example. Okay, now name five.", "你举一个例子。行，现在举五个。", "对方不断抬高要求，哪句直接说出了这招？",
        ["You keep moving the goalposts.", "move the goalposts 字面是挪球门，常用来指中途改变评判标准，让人永远达不到要求。"],
        ["You're preaching to the choir.", "preach to the choir 是在说服早就赞同你的人。"],
        ["You're beating around the bush.", "beat around the bush 是兜圈子、不直说。"]),
      q("围观现场", "Anybody else just here for the comments?", "还有谁跟我一样纯看评论的？", "加入吃瓜队伍，用「爆米花」这个梗接话。 ",
        ["Way ahead of you. I've got popcorn.", "Way ahead of you. 这里是「我早就准备好了」。把吵架当大片看，连爆米花都备齐了。"],
        ["I'm still on the fence.", "on the fence 表示还没选边站。"],
        ["I'll sit this one out.", "sit this one out 是这回我就不参加了，语气更像退出。"])
    ]
  ];

  const letters = ["A", "B", "C"];
  const icons = {
    back: '<path d="m15 4-8 8 8 8"/>',
    tick: '<path d="m4.5 12 5 5 10-10"/>',
    cross: '<path d="m6 6 12 12M6 18 18 6"/>',
    chat: '<path d="M21 11.5a9 9 0 0 1-9 9H3v-9a9 9 0 1 1 18 0Z"/><path d="M8 10h8M8 14h5"/>'
  };
  const icon = key => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`;

  window.startChallenge = function startChallenge({ root, day, done, onFinish, onClose }) {
    const date = Date.parse(day + "T00:00:00Z");
    const dayNum = Number.isFinite(date) ? Math.abs(date / 86400000) : 0;
    const today = pools.map(pool => pool[dayNum % pool.length]);
    const panel = document.createElement("div");
    panel.className = "say-quiz";
    root.replaceChildren(panel);
    let position = 0;
    let attempt = 0;
    let notified = false;
    let results = [];
    const score = () => results.filter(Boolean).length;
    const get = selector => panel.querySelector(selector);
    const header = () => `
      <header class="sq-head">
        <button type="button" data-sq="close" aria-label="退出每日挑战">${icon("back")}</button>
        <strong>每日挑战</strong>
        <span>${done || attempt ? "复练" : "今日"} · ${Math.min(position+1,3)}/3</span>
      </header>
      <div class="sq-progress" aria-hidden="true">${today.map((_, i) =>
        `<i class="${i < results.length ? "sq-full" : i === position ? "sq-now" : ""}"></i>`).join("")}</div>`;

    function renderQuestion() {
      const item = today[position];
      const offset = (Math.floor(dayNum / (3 ** position)) + attempt) % 3;
      const choices = item.choices.slice(offset).concat(item.choices.slice(0, offset));
      panel.innerHTML = header() + `
        <div class="sq-scroll">
          <div class="sq-context">
            <div class="sq-caption">${icon("chat")} ${item.scene}
              <button type="button" data-sq="translate" aria-expanded="false">看翻译</button>
            </div>
            <p lang="en">${item.line}</p><p class="sq-zh" hidden>${item.zh}</p>
          </div>
          <h2 tabindex="-1">${item.goal.trim()}</h2>
          <div class="sq-choices">${choices.map(([reply], i) => `
            <button type="button" data-choice="${i}"><b>${letters[i]}</b><span lang="en">${reply}</span></button>`).join("")}</div>
          <section class="sq-feedback" role="status" hidden></section>
        </div>
        <footer class="sq-footer" hidden>
          <button type="button" class="sq-primary" data-sq="next">${position === 2 ? "看战绩" : "下一题"}</button>
        </footer>`;
      get("h2").focus({ preventScroll: true });
      const translate = get('[data-sq="translate"]');
      translate.onclick = () => {
        const zh = get(".sq-zh");
        zh.hidden = !zh.hidden;
        translate.textContent = zh.hidden ? "看翻译" : "收起翻译";
        translate.setAttribute("aria-expanded", String(!zh.hidden));
      };
      const buttons = [...panel.querySelectorAll("[data-choice]")];
      buttons.forEach((button, i) => {
        button.onclick = () => {
          if (position !== results.length) return;
          const correct = choices[i] === item.answer;
          results.push(correct);
          buttons.forEach((btn, index) => {
            btn.disabled = true;
            const best = choices[index] === item.answer;
            if (best || index === i) {
              btn.classList.add(best ? "sq-right" : "sq-wrong");
              btn.querySelector("b").innerHTML = icon(best ? "tick" : "cross");
            }
          });
          get(".sq-now").className = "sq-full";
          const feedback = get(".sq-feedback");
          feedback.hidden = false;
          feedback.innerHTML = `
            <strong>${correct ? ["接得漂亮！","这句有点东西","漂亮，收工！"][position] :
              "这轮 " + letters[choices.indexOf(item.answer)] + " 更贴切"}</strong>
            ${correct ? "" : `<p>${choices[i][1]}</p>`}
            <p>${item.answer[1]}</p>`;
          get(".sq-footer").hidden = false;
          get('[data-sq="next"]').focus({ preventScroll: true });
          const scroller = get(".sq-scroll");
          scroller.scrollTop = scroller.scrollHeight;
          if (results.length === 3 && !notified) {
            notified = true;
            onFinish(score());
          }
        };
      });
      get('[data-sq="next"]').onclick = () => {
        if (results.length <= position) return;
        position++;
        if (position < today.length) renderQuestion();
        else renderResult();
      };
    }

    function renderResult() {
      const titles = ["先围观，再出招", "接住一句了！", "差一句就满分！", "三连击，嘴替本人！"];
      panel.innerHTML = header() + `
        <div class="sq-scroll">
          <div class="sq-result">
            <div><b>${score()}</b> / 3</div>
            <h2 tabindex="-1">${titles[score()]}</h2>
          </div>
          <h3>今天可以偷师的三句</h3>
          ${today.map((item, i) => `
            <details class="sq-review">
              <summary>
                <span class="${results[i] ? "sq-hit" : "sq-miss"}">${icon(results[i] ? "tick" : "cross")} ${item.scene}</span>
                <span lang="en">${item.answer[0]}</span>
              </summary>
              <p>${item.answer[1]}</p>
            </details>`).join("")}
        </div>
        <footer class="sq-footer">
          <button data-sq="again" type="button">再练一次</button>
          <button data-sq="close" class="sq-primary" type="button">完成</button>
        </footer>`;
      get("h2").focus({ preventScroll: true });
      get('[data-sq="again"]').onclick = () => {
        attempt++;
        position = 0;
        results = [];
        renderQuestion();
      };
    }
    panel.onclick = event => {
      if (event.target.closest('[data-sq="close"]')) onClose();
    };
    renderQuestion();
  };
})();
