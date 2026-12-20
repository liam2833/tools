// 分组扩充：① 单词tab的「写作高频」「同义替换」  ② 熟词僻义标签页「补充新词 + 校对 + 考频排序」
// 考频 freq：1–5 档，综合考研/四六级真题出现频率。部分词依据公开「考研阅读真题词频统计」折算
// （process 33、account 21、individual 20、rate 19、decline 17、address 17、tend 15、spot 15、
//   concern 14、factor 14、intelligence 14、return 14 → 高频档）。精确总次数无统一权威库，故以档位呈现，可自行调整。
(function(){
  var A = {f:0, tested:false, uk:"", us:"", _new:false};
  function w(id,word,mean,src){return Object.assign({id:id,w:word,mean:mean,src:src},A);}
  var GROUPS = [];

  // ===== 分组1：写作高频词 =====
  var SRC1 = "写作高频";
  var e1 = [
    ["crucial","至关重要的；决定性的"],["vital","至关重要的；生命的"],["indispensable","不可或缺的；必需的"],
    ["significant","重要的；显著的"],["substantial","大量的；实质的；可观的"],["considerable","相当大的；可观的"],
    ["detrimental","有害的；不利的"],["advantageous","有利的；有益的"],["facilitate","促进；使便利"],
    ["enhance","提高；增强"],["bolster","支持；加强"],["undermine","削弱；破坏；暗中损害"],
    ["exacerbate","使恶化；加剧"],["alleviate","缓解；减轻（痛苦）"],["tackle","应付；处理（难题）"],
    ["foster","培养；促进"],["cultivate","培养；养成；耕作"],["accumulate","积累；积聚"],
    ["suffice","足够；足以"],["constitute","构成；组成"],["comprise","包含；由……组成"],
    ["demonstrate","证明；展示；演示"],["illustrate","举例说明；阐明"],["substantiate","证实；为…提供证据"],
    ["assert","断言；坚称"],["contend","主张；争论；竞争"],["maintain","坚持认为；维持"],
    ["acknowledge","承认；感谢；告知收到"],["advocate","提倡；拥护；鼓吹"],["prioritize","优先处理；按优先级排列"],
    ["implement","实施；执行；落实"],["initiate","发起；开始；创始"],["emerge","出现；显露；兴起"],
    ["flourish","繁荣；兴旺；茂盛"],["thrive","茁壮成长；兴旺"],["deteriorate","恶化；变坏；退化"],
    ["abundant","丰富的；充裕的"],["ample","充足的；充分的"],["scarce","稀缺的；不足的"],
    ["prevalent","流行的；普遍的；盛行的"],["ubiquitous","无处不在的；普遍存在的"],["inevitable","不可避免的"],
    ["arbitrary","武断的；任意的；专断的"],["ambiguous","含糊的；有歧义的"],["comprehensive","全面的；综合的"],
    ["thorough","彻底的；周密的；细致的"],["profound","深刻的；深远的；渊博的"],["phenomenon","现象"],
    ["perspective","视角；观点；远景"],["consequence","结果；后果；重要性"],["incentive","激励；诱因；动机"],
    ["dilemma","困境；进退两难"],["constraint","限制；约束；强制"],["hurdle","障碍；困难"],
    ["merit","优点；价值；功绩"],["notion","观念；概念；想法"],["premise","前提；假设"],
    ["rationale","基本原理；理由"],["framework","框架；体系；结构"],["paradigm","范式；典范"],
    ["mitigate","减轻；缓和；削弱"],["consolidate","巩固；合并；统一"],["scrutiny","仔细审查；监视"]
  ];
  e1.forEach(function(x,i){GROUPS.push(w("g_wz"+i,x[0],x[1],SRC1));});

  // ===== 分组2：同义替换（写作升级）=====
  var SRC2 = "同义替换";
  var e2 = [
    ["important","写作替换 → crucial / vital / significant / indispensable"],
    ["many","写作替换 → numerous / a multitude of / countless"],
    ["more and more","写作替换 → an increasing number of / a growing number of"],
    ["people","写作替换 → individuals / the public / citizens / folks"],
    ["think","写作替换 → believe / argue / contend / maintain / hold the view that"],
    ["good","写作替换 → beneficial / favorable / advantageous / positive"],
    ["bad","写作替换 → harmful / detrimental / adverse / negative"],
    ["cause","写作替换 → lead to / give rise to / result in / trigger / bring about"],
    ["solve","写作替换 → tackle / address / resolve / cope with / deal with"],
    ["get","写作替换 → obtain / acquire / gain / attain"],
    ["have","写作替换 → possess / harbor / feature / boast"],
    ["help","写作替换 → assist / aid / facilitate / benefit"],
    ["show","写作替换 → demonstrate / reveal / indicate / illustrate"],
    ["say","写作替换 → state / claim / assert / argue / remark"],
    ["make","写作替换 → create / generate / produce / give rise to"],
    ["big","写作替换 → substantial / considerable / enormous / vast"],
    ["small","写作替换 → minor / slight / trivial / negligible"],
    ["very","写作替换 → extremely / remarkably / particularly / exceedingly"],
    ["but","写作衔接 → however / nevertheless / nonetheless / yet"],
    ["so","写作衔接 → therefore / thus / consequently / hence"],
    ["because","写作衔接 → owing to / due to / on account of / in that"],
    ["also","写作衔接 → in addition / furthermore / moreover / besides"],
    ["for example","写作衔接 → for instance / such as / take ... as an example"],
    ["in my opinion","写作衔接 → from my perspective / as far as I am concerned / it seems to me"],
    ["children","写作替换 → youngsters / adolescents / minors / the young"],
    ["students","写作替换 → learners / pupils / undergraduates"],
    ["old people","写作替换 → the elderly / senior citizens / the aged"],
    ["rich","写作替换 → wealthy / affluent / well-off / privileged"],
    ["poor","写作替换 → impoverished / underprivileged / disadvantaged"],
    ["develop","写作替换 → cultivate / foster / advance / further"],
    ["improve","写作替换 → enhance / boost / upgrade / refine"],
    ["change","写作替换 → alter / transform / shift / modify"],
    ["use","写作替换 → utilize / employ / make use of / exploit"],
    ["affect","写作替换 → influence / impact on / bear on / have an effect on"],
    ["worry","写作替换 → concern / anxiety / apprehension / unease"],
    ["famous","写作替换 → renowned / well-known / distinguished / celebrated"],
    ["cheap","写作替换 → affordable / economical / inexpensive / cost-effective"],
    ["dangerous","写作替换 → hazardous / risky / perilous / threatening"],
    ["necessary","写作替换 → essential / imperative / requisite / needed"],
    ["increase","写作替换 → escalate / surge / multiply / rise"],
    ["believe","观点 → hold the view that / maintain / be convinced that"],
    ["opinion","观点 → viewpoint / perspective / stance / position"],
    ["suggest","论述 → indicate / imply / propose / hint at"],
    ["prove","论述 → demonstrate / confirm / substantiate / verify"],
    ["doubt","论述 → question / be skeptical of / call into question"],
    ["consider","观点 → regard / deem / take sth into account / contemplate"],
    ["agree","观点 → concur / endorse / share the view that"],
    ["reduce","动词 → diminish / cut down / curb / alleviate"],
    ["prevent","动词 → hinder / avert / forestall / keep ... from"],
    ["promote","动词 → boost / advance / spur / stimulate / further"],
    ["ignore","动词 → overlook / neglect / disregard / turn a blind eye to"],
    ["emphasize","动词 → highlight / stress / underscore / accentuate"],
    ["limit","动词 → restrict / constrain / curb / cap"],
    ["in contrast","衔接 → by contrast / conversely / on the contrary"],
    ["although","衔接 → despite / in spite of / while / notwithstanding"],
    ["as a result","衔接 → consequently / accordingly / hence / thus"],
    ["regarding","衔接 → concerning / with regard to / in terms of / as for"],
    ["in short","结尾 → in brief / to sum up / in conclusion / in a nutshell"],
    ["a lot of","程度 → a great deal of / a considerable amount of / plenty of"],
    ["almost","程度 → nearly / approximately / virtually / close to"],
    ["often","程度 → frequently / routinely / on a regular basis"],
    ["difficult","程度 → demanding / challenging / tough / arduous"],
    ["easy","程度 → straightforward / effortless / accessible"]
  ];
  e2.forEach(function(x,i){GROUPS.push(w("g_sy"+i,x[0],x[1],SRC2));});

  // ===== 分组3：写作·图表趋势（雅思小作文 / 考研英二图表）=====
  var SRC3 = "图表趋势";
  var e3 = [
    ["increase","【趋势】上升、增加"],["rise","【趋势】上升、增长"],["grow","【趋势】增长"],["climb","【趋势】攀升、逐步上升"],
    ["surge","【趋势】激增、猛涨"],["soar","【趋势】暴涨、腾跃"],["jump","【趋势】猛增、跳跃"],
    ["decrease","【趋势】下降、减少"],["decline","【趋势】下降、衰退"],["drop","【趋势】下降"],["dip","【趋势】小幅下跌、短暂下降"],
    ["plummet","【趋势】暴跌"],["plunge","【趋势】骤降、跳水"],["shrink","【趋势】收缩、缩小"],
    ["fluctuate","【趋势】波动"],["peak","【趋势】达到峰值"],["plateau","【趋势】进入平台期、趋于平稳"],["level off","【趋势】(升/降后)趋平"],
    ["dramatically","【程度】显著地、剧烈地"],["sharply","【程度】急剧地"],["considerably","【程度】相当地"],["substantially","【程度】大幅地"],
    ["steadily","【程度】稳定地"],["gradually","【程度】逐渐地"],["slightly","【程度】轻微地"],["marginally","【程度】略微"],
    ["rapidly","【程度】迅速地"],["drastically","【程度】剧烈地"],
    ["proportion","【数据】比例、占比"],["percentage","【数据】百分比"],["ratio","【数据】比率"],["figure","【数据】数字、数据"],
    ["account for","【数据】占（比例）；解释"],["make up","【数据】构成、占（比例）"],["represent","【数据】代表、占"],
    ["the vast majority of","【数据】绝大多数"],["an upward trend","【趋势】上升趋势"],["a downward trend","【趋势】下降趋势"],
    ["twice as high as","【比较】是……的两倍"],["three times that of","【比较】是……的三倍"],["compared with","【比较】与……相比"],
    ["over the given period","【时间】在给定期间内"],["in terms of","【描述】就……而言"],["as follows","【描述】如下"]
  ];
  e3.forEach(function(x,i){GROUPS.push(w("g_ch"+i,x[0],x[1],SRC3));});

  // ===== 分组4：写作·话题表达（社会/道德/学生/健康/经济/原因/评价）=====
  var SRC4 = "话题表达";
  var e4 = [
    ["nowadays","【现象】如今、现今"],["in contemporary society","【现象】在当今社会"],["a growing concern","【现象】日益受关注的问题"],
    ["the general public","【现象】公众、大众"],["social media","【现象】社交媒体"],["urbanization","【现象】城市化"],["globalization","【现象】全球化"],
    ["intense competition","【现象】激烈的竞争"],["materialism","【现象】物质主义"],["an ageing population","【现象】人口老龄化"],
    ["virtue","【道德】美德"],["integrity","【道德】正直、诚信"],["morality","【道德】道德、道德观"],["honesty","【道德】诚实"],
    ["a sense of responsibility","【道德】责任感"],["self-discipline","【道德】自律"],["perseverance","【道德】毅力、坚持不懈"],["cooperation","【道德】合作","" ],
    ["mutual respect","【道德】相互尊重"],["filial piety","【道德】孝道"],
    ["acquire knowledge","【学生】获取知识"],["broaden one's horizons","【学生】开阔视野"],["critical thinking","【学生】批判性思维"],
    ["academic performance","【学生】学业表现"],["extracurricular activities","【学生】课外活动"],["lifelong learning","【学生】终身学习"],
    ["nurture","【学生】培养、滋养"],["literacy","【学生】读写能力、素养"],["cultivate a habit of","【学生】养成……习惯"],
    ["physical and mental health","【健康】身心健康"],["well-being","【健康】幸福、安康"],["sedentary lifestyle","【健康】久坐不动的生活方式"],
    ["a balanced diet","【健康】均衡饮食"],["relieve stress","【健康】缓解压力"],["obesity","【健康】肥胖"],["life expectancy","【健康】预期寿命"],
    ["economy","【经济】经济"],["economic growth","【经济】经济增长"],["financial","【经济】财政的、金融的"],["income","【经济】收入"],
    ["the standard of living","【经济】生活水平"],["consumption","【经济】消费"],["employment","【经济】就业、雇佣"],["productivity","【经济】生产力"],
    ["cost-effective","【经济】性价比高的"],["burden","【经济】负担"],
    ["due to","【原因】由于、因为"],["stem from","【原因】源于、由…产生"],["give rise to","【原因】引起、导致"],
    ["result in","【结果】导致"],["attribute ... to","【原因】把…归因于…"],["the root cause","【原因】根本原因"],["in that","【原因】在于、因为"],
    ["outcome","【结果】结果、成果"],
    ["beneficial","【正面】有益的"],["favorable","【正面】有利的、良好的"],["worthwhile","【正面】值得做的"],["constructive","【正面】建设性的"],
    ["promising","【正面】有前景的"],["gratifying","【正面】令人满意的"],["enhance people's lives","【正面】改善人们生活"],
    ["harmful","【负面】有害的"],["adverse","【负面】不利的、有害的"],["undesirable","【负面】不理想的、不良的"],
    ["counterproductive","【负面】适得其反的"],["pose a threat to","【负面】对…构成威胁"],["take its toll","【负面】造成损害、付出代价"],
    ["alarming","【负面】令人担忧的"],["negative impact","【负面】负面影响"]
  ];
  e4.forEach(function(x,i){GROUPS.push(w("g_tp"+i,x[0],x[1],SRC4));});

  // ===== 分组5：书信应用（考研小作文 / 雅思G类 Task1 书信·通知）=====
  var SRC5 = "书信应用";
  var e5 = [
    ["I am writing to inquire about","【开头】写信咨询……"],["I am writing in response to","【开头】就……作出回复"],["With reference to","【开头】关于……"],
    ["I would like to draw your attention to","【建议】提请阁下注意……"],["I feel obliged to bring to your attention","【投诉】我有责任提醒您……"],["It is advisable that you","【建议】建议你最好……"],
    ["I am writing to express my dissatisfaction with","【投诉】对……表示不满"],["I am afraid that I must complain about","【投诉】恐怕我不得不投诉……"],
    ["I am writing to apologize for","【道歉】为……道歉"],["Please accept my sincere apology for","【道歉】请接受我诚挚歉意"],["I regret to inform you that","【通知】遗憾地通知……"],
    ["I would appreciate it if you could","【请求】若您能……我将不胜感激"],["Would it be possible to","【请求】能否……"],["Could you kindly provide me with","【请求】能否惠予提供……"],["I would be grateful if you could look into this","【请求】烦请核查此事"],
    ["I would like to express my gratitude for","【感谢】就……致以谢意"],["I am extremely grateful for your assistance","【感谢】非常感谢您的帮助"],["Thank you in advance for","【感谢】事先感谢您……"],
    ["You are cordially invited to attend","【邀请】诚邀您出席……"],["I would be honoured if you could join","【邀请】若能应邀我们将倍感荣幸"],["On behalf of","【套语】代表……"],
    ["All participants are required to","【通知】全体参加者须……"],["The event will take place on","【通知】活动将于……举行"],["... is scheduled to start at","【通知】定于……开始"],
    ["do sb a favour","【请求】帮某人一个忙"],["Please do not hesitate to contact me","【结尾】请随时与我联系"],["I look forward to your early reply","【结尾】期待您的早日回复"],
    ["Your prompt attention to this matter would be greatly appreciated","【结尾】如蒙尽快处理不胜感激"],["Yours sincerely / faithfully","【结尾】（书信落款）"]
  ];
  e5.forEach(function(x,i){GROUPS.push(w("g_lt"+i,x[0],x[1],SRC5));});

  // ===== 分组6：论证句式（议论文 观点/讨论/利弊/问题解决）=====
  var SRC6 = "论证句式";
  var e6 = [
    ["From my perspective","【观点】在我看来"],["I firmly believe that","【观点】我坚信"],["I am inclined to the view that","【观点】我倾向于认为"],["There is no denying that","【观点】不可否认"],["It is universally acknowledged that","【观点】普遍认为"],
    ["Admittedly","【让步】诚然"],["While it is true that ..., one should not overlook","【让步】虽然……，但也不应忽视"],["However, this argument fails to take into account","【反驳】然而此论点未考虑"],["This view is somewhat oversimplified","【反驳】此观点过于片面"],["The reverse is also true","【补充】反之亦然"],
    ["First and foremost","【列举】首要的是"],["Another compelling reason is","【列举】另一个有力的理由是"],["Equally important is","【列举】同样重要的是"],["A case in point is","【举例】典型一例是"],["Nothing illustrates this better than","【举例】没有什么比……更能说明"],
    ["play a pivotal role in","【论述】在……起关键作用"],["be of paramount significance","【论述】至关重要"],["exert a profound influence on","【论述】产生深远影响"],["contribute to","【论述】有助于；导致"],["outweigh","【利弊】超过（利大于弊 advantages outweigh disadvantages）"],
    ["Accordingly","【结论】因此"],["In the final analysis","【结论】归根结底"],["It stands to reason that","【结论】……理所当然"],["Only in this way can we","【结论】唯有如此我们才能"],
    ["It is imperative for us to","【建议】我们必须"],["It is high time that we","【建议】是时候……了"],["take effective measures to","【建议】采取有效措施以……"],["raise public awareness of","【建议】提高公众对……的意识"],["tackle / address the problem of","【建议】应对……问题"]
  ];
  e6.forEach(function(x,i){GROUPS.push(w("g_arg"+i,x[0],x[1],SRC6));});

  // ===== 分组7：环境能源 =====
  var SRC7 = "环境能源";
  var e7 = [
    ["pollution","【环境】污染"],["contaminate","【环境】污染(动词)"],["emissions","【环境】排放(物)"],["carbon footprint","【环境】碳足迹"],["global warming","【环境】全球变暖"],
    ["greenhouse effect","【环境】温室效应"],["climate change","【环境】气候变化"],["renewable energy","【环境】可再生能源"],["eco-friendly","【环境】环保的"],["environmental degradation","【环境】环境恶化"],
    ["conservation","【环境】(资源)保护"],["sustainable development","【环境】可持续发展"],["recycle","【环境】回收利用"],["deplete","【环境】耗尽(资源)"],["natural resources","【环境】自然资源"],
    ["endangered species","【环境】濒危物种"],["ecosystem","【环境】生态系统"],["biodiversity","【环境】生物多样性"],["deforestation","【环境】森林砍伐"],["waste disposal","【环境】废物处理"],
    ["environmental awareness","【环境】环保意识"],["cut down emissions","【环境】减少排放"]
  ];
  e7.forEach(function(x,i){GROUPS.push(w("g_en"+i,x[0],x[1],SRC7));});

  // ===== 分组8：科技媒体 =====
  var SRC8 = "科技媒体";
  var e8 = [
    ["artificial intelligence","【科技】人工智能"],["automation","【科技】自动化"],["cutting-edge","【科技】前沿的"],["state-of-the-art","【科技】最先进的"],["innovation","【科技】创新"],
    ["technological advance","【科技】技术进步"],["the digital era","【科技】数字时代"],["virtual reality","【科技】虚拟现实"],["screen addiction","【科技】屏幕成瘾"],["social networking","【科技】社交网络"],
    ["misinformation","【媒体】虚假信息"],["fake news","【媒体】假新闻"],["privacy breach","【媒体】隐私泄露"],["breakthrough","【科技】突破"],["obsolete","【科技】过时的"],
    ["revolutionize","【科技】使……发生革命性变化"],["information explosion","【媒体】信息爆炸"],["cyberbullying","【媒体】网络霸凌"],["remote work / telecommuting","【工作】远程办公"],["go viral","【媒体】疯传、走红"],
    ["algorithm","【科技】算法"],["e-commerce","【科技】电子商务"],["digital literacy","【科技】数字素养"]
  ];
  e8.forEach(function(x,i){GROUPS.push(w("g_tch"+i,x[0],x[1],SRC8));});

  // ===== 分组9：社会文化·法律·教育 =====
  var SRC9 = "社会文化";
  var e9 = [
    ["tradition","【文化】传统"],["cultural heritage","【文化】文化遗产"],["preserve","【文化】保护、保存"],["custom","【文化】习俗"],["cultural identity","【文化】文化认同"],
    ["diversity","【文化】多样性"],["tolerance","【文化】宽容、容忍"],["assimilate","【文化】同化"],["generation gap","【社会】代沟"],["senior citizens","【社会】老年人"],
    ["juvenile delinquency","【社会】青少年犯罪"],["gender equality","【社会】性别平等"],["discrimination","【社会】歧视"],["public welfare","【社会】公益"],["charity","【社会】慈善"],
    ["volunteer","【社会】志愿者"],["community","【社会】社区"],["crime rate","【法律】犯罪率"],["commit a crime","【法律】犯罪"],["law enforcement","【法律】执法"],
    ["penalty","【法律】处罚"],["rehabilitation","【法律】(罪犯)改造、(病人)康复"],["death penalty","【法律】死刑"],["campus bullying","【教育】校园霸凌"],["enrolment","【教育】招生、注册入学"],["tuition","【教育】学费"]
  ];
  e9.forEach(function(x,i){GROUPS.push(w("g_sc"+i,x[0],x[1],SRC9));});

  window.EXTRA_WORDS = (window.EXTRA_WORDS||[]).concat(GROUPS);

  // ===== 熟词僻义·补充新词（追加到「熟词僻义」标签页；与已有130条去重）=====
  // [word, 僻义, 示例, 考频1-5]
  var SHUCI_ADD = [
    ["account","叙述、描述；（v.）认为；（数量/比例）占","a bank account 账户；account for 占/解释",5],
    ["individual","单独的、个别的；个人","individual rights 个人权利",5],
    ["rate","（v.）评估；（比）率、速度；价格","rate the risk 评估风险；at any rate",5],
    ["decline","婉拒、谢绝；下降、衰退","declined an invitation 婉拒",4],
    ["tend","照顾、照料；（tend to）倾向","tend the garden 照料",4],
    ["concern","（n.）企业；关心、焦虑；涉及","a matter of concern；wide concern",4],
    ["factor","因素、要素；（v.）把…作为因素计入","a key factor",4],
    ["return","归还、回来；（v.）回馈；回答；收益","in return 作为回报；return a question",4],
    ["intelligence","情报；智力","signaled to intelligence 情报机构",4],
    ["afford","提供、给予；负担得起","afford a lesson 给一课；can't afford",5],
    ["commit","承诺、致力于；托付；犯（罪）","be committed to doing 致力于",4],
    ["exercise","行使、运用（权利）；练习","exercise one's right 行使权利",3],
    ["fuel","加剧、刺激；燃料","fuel anxiety 加剧焦虑",3],
    ["mean","吝啬的；平均的","mean value 平均值；be mean with money",4],
    ["late","已故的；最近的","the late scientist 已故科学家",4],
    ["room","空间、余地","no room for doubt 没有余地",3],
    ["edge","优势；边缘","competitive edge 竞争优势",3],
    ["ground","（v.）以…为基础；理由根据","grounded in data 基于数据",4],
    ["process","（v.）加工、处理；（n.）程序","processed food 加工食品（真题高频）",5],
    ["spot","认出、发现；地点、污点","spot sb. in a crowd 认出",5],
    ["bear","承担；生育；忍受","bear responsibility 承担责任",3],
    ["mine","地雷；矿藏；开采","landmine 地雷；a gold mine 金矿",4],
    ["sentence","判决、判刑；宣判","a life sentence 无期徒刑",4],
    ["air","播送；发表/倾诉；神态","air grievances 发牢骚",3],
    ["book","预订；记录在案；账簿","book a room 订房",3],
    ["chair","主持（会议）；主席","chair a meeting",3],
    ["hand","上交、递给；字体笔迹；员工","hand in 上交",3],
    ["project","投射；预测；使突出；项目","project an image；projections 预测",3],
    ["net","净的；净得","net profit 净利润；net weight",4],
    ["paper","论文；试卷；票据/证件","a research paper",4],
    ["plot","密谋；绘制；情节；小块地","plot a graph 绘图",3],
    ["post","职位；邮寄；张贴发布","take up a post 上任",4],
    ["condition","状况；条件；使适应","road conditions；conditioned to",4],
    ["conduct","进行、实施；指挥；举止","conduct a survey 开展调查",4],
    ["convey","传达、表达；运送","convey a message",4],
    ["count","重要、有价值；计算；指控","Every second counts.",5],
    ["court","法院；球场；追求、招致","court publicity 招致关注",4],
    ["current","当前的；水流、电流、潮流","current affairs 时事",4],
    ["cut","削减；剪辑；伤口","a pay cut 减薪；rate cut 降息",4],
    ["charge","收费；指控；充电；主管","in charge of 负责；charged with",5],
    ["check","核查；克制、制止；支票","check the growth 抑制",4],
    ["compound","化合物；复合的；加剧","compound interest 复利",3],
    ["campaign","运动；战役；竞选","an advertising campaign",3],
    ["credit","信用；赞扬；学分；贷款","credit card；give credit to",5],
    ["quarter","地区/住区；季度；一刻钟","the Latin quarter",2],
    ["battery","一系列、大批；电池","a battery of tests 一系列测试",3],
    ["coach","长途大巴；经济舱；辅导","travel by coach",2],
    ["draft","征兵；草稿；汇票","the draft 征兵制；draft a letter",3],
    ["stamp","特征/标志；邮票；跺脚","the stamp of genius",2],
    ["talent","（集合）人才；天赋","a wealth of talent 人才济济",2],
    ["bank","河岸；库、存积","river bank；blood bank",3],
    ["bar","条、块；酒吧；律师界；阻挡","a bar of soap；the bar 律师界",3],
    ["board","董事会；木板；登机","the board of directors；board a plane",3],
    ["branch","分公司；树枝；学科","a branch office",2],
    ["grave","严重的、严峻的；坟墓","a grave concern",2],
    ["harvest","收获季节、成果；收割","harvest data 收集数据",2],
    ["letter","字母；（pl.）文学；证书","Bachelor of Letters",2],
    ["mouth","河口、入海口","the mouth of the river",1],
    ["suit","(n.)诉讼；西装；(v.)适合","file a suit 提起诉讼；suits 西装",4],
    ["prospect","(n.)前景、可能性；潜在客户；(v.)勘探","job prospects 就业前景",4],
    ["secure","(v.)获得、取得；使安全；(adj.)安全的","secure a contract 拿到合同",4],
    ["appreciate","感激；欣赏；(价值)增值；理解","house prices appreciated 上涨",4],
    ["mature","成熟的；(方案)周密的；(票据)到期","a mature plan 周密方案",3],
    ["radical","根本的、基本的；激进的；(n.)词根、激进分子","radical change 根本变化",4],
    ["range","(n.)一系列、范围；(v.)在一定区间变动、归类","a range of；range from..to",4],
    ["refine","提炼、精炼；改进、使完善","refined methods 改进的方法",3],
    ["seed","(v.)引发、散布；(n.)种子、起因","seed rumors 散布谣言",2],
    ["storm","(n.)情绪/舆论大爆发；(v.)猛攻、强闯","a storm of protest 抗议浪潮",3],
    ["spike","(n./v.)激增、尖峰；尖状物","a sharp spike 猛增",3],
    ["trade","(n.)行业、职业；贸易；(v.)交易","the drug trade；trade-off 权衡",4],
    ["urge","(n.)强烈欲望、冲动；(v.)催促、力劝","feel an urge；urge sb to do",3],
    ["weapon","(n.)手段、工具；武器","words as weapons",3],
    ["touch","(n.)少许(a touch of)；联系、接触","lose touch 失联；a touch of humor",3],
    ["while","(n.)一段时间；(v.)消磨","for a while；while away the time",4],
    ["date","(n.)约会；日期；(水果)枣","up to date；blind date",3],
    ["deal","(n.)交易、协议；大量；(v.)处理、应对","strike a deal；deal with",4],
    ["consume","(v.)消耗、耗费；(被动)充满(情绪)","be consumed with guilt 内心充满愧疚",3],
    ["shift","(n./v.)转变、转移；轮班","a shift in attitude 态度转变",3],
    ["shell","(n.)炮弹、外壳；(v.)剥壳","shelling peanuts 剥花生",2],
    ["threat","(n.)威胁；可能带来危险的人/物","a threat to health",3],
    ["trend","(n.)趋势、倾向；(v.)呈趋势","a growing trend 日益增长的趋势",3],
    ["troop","(n.)部队、一大群(pl.)；(v.)成群结队","troops deployed 部队部署",2],
    ["command","(n./v.)命令；掌握、运用(语言)；俯瞰","a good command of English 精通英语",4]
  ];
  var ADD = SHUCI_ADD.map(function(x,i){return {id:"sh2_"+i, w:x[0], rare:x[1], demo:x[2], ex:"", freq:(typeof x[3]==="number"?x[3]:3)};});
  var existing = window.SHUCI || [];
  var have = {}; existing.forEach(function(x){have[x.w]=1;});
  var add2 = ADD.filter(function(x){if(have[x.w])return false; have[x.w]=1; return true;});
  window.SHUCI = existing.concat(add2);

  // 已有130条的考频档（未列出的默认按"已收录常考"处理，见 index 中的默认值）
  // 5=超高频年年考  4=高频  3=中频  2=偏低
  window.SHUCI_FREQ = {
    address:5,school:5,subject:5,cover:5,count:5,interest:5,want:5,state:5,figure:5,term:5,fine:5,observe:5,promise:5,yield:5,reason:5,novel:5,work:5,spot:5,
    mind:4,value:4,act:4,bill:4,note:4,practice:4,run:4,score:4,stand:4,field:4,train:4,capital:4,scale:4,weather:4,sound:4,stock:4,tip:4,credit:4,second:4,will:4,might:4,strike:4,strain:4,screen:4,serve:4,deliver:4,witness:4,word:4,long:4,read:4,company:4,develop:4,ground:4,discipline:4,treat:4,story:4,tell:4,tender:4,volume:4,voice:4,trace:4,tap:4,spell:4,shoulder:4,subscribe:4,sweep:4,tear:4,venture:4,spring:4,season:4,stretch:4,swallow:4,spoil:4,stomach:4,stroke:4,tie:4,vein:4,wield:4,
    issue:3,cover:3,content:3,press:3,smoke:3,wave:3,stick:3,watch:3,stable:3,crop:3,shot:3,spark:3,split:3,stake:3,warrant:3,solid:3,spare:3,swing:3,tide:3,token:3,tone:3,trail:3,vessel:3,coat:3,station:3,strip:3,slot:3,tune:3,vice:3,sphere:3,thread:3,tower:3,ward:3,temple:3,veil:3,water:3,plant:3,film:3,carry:3,sit:3,shore:3,spirit:3,surface:3,traffic:3,rest:3,trigger:3,wear:3,wage:3,province:3,save:3,track:3,score:3
  };
})();
