// 词汇数据库 - 包含六级、雅思高频词汇
const vocabularyDB = {
    // 单词数据
    words: [
        // ========== A ==========
        {
            word: "abandon",
            phonetic: "/əˈbændən/",
            meanings: [
                { pos: "v.", definition: "放弃，抛弃；遗弃" },
                { pos: "n.", definition: "放任，放纵" }
            ],
            homophone: {
                sound: "阿(a)班(ban)登(don)",
                tip: "想象一个人「阿」了一声，「班」也不上了，「登」山也不去了，完全放弃了"
            },
            rootAnalysis: {
                parts: [
                    { part: "a-", meaning: "加强语气" },
                    { part: "band", meaning: "绑带" },
                    { part: "-on", meaning: "名词后缀" }
                ],
                explanation: "band表示「绑」，a-加强语气，-on名词后缀。原意为「解除束缚」，后引申为「放弃、抛弃」。想象把绑着的东西解开扔掉，就是放弃它。"
            },
            examples: [
                { en: "He decided to <span class='highlight'>abandon</span> the project due to lack of funding.", cn: "由于资金不足，他决定放弃这个项目。" },
                { en: "The mother refused to <span class='highlight'>abandon</span> her children.", cn: "这位母亲拒绝抛弃她的孩子们。" }
            ],
            relatedWords: ["desert", "forsake", "quit", "surrender"],
            tags: ["放弃", "抛弃", "动词", "六级", "雅思"]
        },
        {
            word: "abbreviate",
            phonetic: "/əˈbriːvieɪt/",
            meanings: [
                { pos: "v.", definition: "缩写，缩短" }
            ],
            homophone: {
                sound: "阿(a)不(b)瑞(re)为(vi)姨(e)特(te)",
                tip: "「阿」姨「不」想「瑞」雪天「为」了「特」别的事出门，把行程缩写了"
            },
            rootAnalysis: {
                parts: [
                    { part: "ab-", meaning: "向" },
                    { part: "brev", meaning: "短" },
                    { part: "-iate", meaning: "动词后缀" }
                ],
                explanation: "ab-表示「向」，brev表示「短」（源自拉丁语brevis「短」），-iate动词后缀。使变短，就是缩写。"
            },
            examples: [
                { en: "We usually <span class='highlight'>abbreviate</span> September to Sept.", cn: "我们通常把September缩写为Sept。" },
                { en: "The author decided to <span class='highlight'>abbreviate</span> the long novel.", cn: "作者决定缩短这本长篇小说。" }
            ],
            relatedWords: ["shorten", "condense", "contract", "abridge"],
            tags: ["缩写", "动词", "六级"]
        },
        {
            word: "abide",
            phonetic: "/əˈbaɪd/",
            meanings: [
                { pos: "v.", definition: "遵守，忍受" }
            ],
            homophone: {
                sound: "阿(a)拜(bai)德(de)",
                tip: "「阿」姨去「拜」佛要有「德」行，要遵守规矩"
            },
            rootAnalysis: {
                parts: [
                    { part: "a-", meaning: "加强语气" },
                    { part: "bide", meaning: "等待、停留" }
                ],
                explanation: "a-加强语气，bide表示「等待、停留」。停留在某处等待，引申为遵守、忍受。"
            },
            examples: [
                { en: "You must <span class='highlight'>abide</span> by the rules of the club.", cn: "你必须遵守俱乐部的规则。" },
                { en: "I cannot <span class='highlight'>abide</span> his rude behavior.", cn: "我无法忍受他的粗鲁行为。" }
            ],
            relatedWords: ["obey", "follow", "endure", "tolerate"],
            tags: ["遵守", "忍受", "动词", "六级", "雅思"]
        },
        {
            word: "abolish",
            phonetic: "/əˈbɒlɪʃ/",
            meanings: [
                { pos: "v.", definition: "废除，废止" }
            ],
            homophone: {
                sound: "阿(a)波(bo)里(li)石(shi)",
                tip: "「阿」姨在「波」浪「里」推倒「石」碑，废除旧制度"
            },
            rootAnalysis: {
                parts: [
                    { part: "ab-", meaning: "离开" },
                    { part: "ol", meaning: "生长" },
                    { part: "-ish", meaning: "动词后缀" }
                ],
                explanation: "ab-表示「离开」，ol表示「生长」（源自拉丁语abolere「毁灭」），-ish动词后缀。停止生长，彻底废除。"
            },
            examples: [
                { en: "Slavery was <span class='highlight'>abolished</span> in the 19th century.", cn: "奴隶制在19世纪被废除。" },
                { en: "The government decided to <span class='highlight'>abolish</span> the tax.", cn: "政府决定废除这项税收。" }
            ],
            relatedWords: ["eliminate", "annul", "repeal", "cancel"],
            tags: ["废除", "动词", "六级", "雅思"]
        },
        {
            word: "abundant",
            phonetic: "/əˈbʌndənt/",
            meanings: [
                { pos: "adj.", definition: "丰富的，充裕的" }
            ],
            homophone: {
                sound: "阿(a)帮(bun)等(dent)",
                tip: "「阿」姨有一「帮」人在「等」着，食物很丰富"
            },
            rootAnalysis: {
                parts: [
                    { part: "ab-", meaning: "加强语气" },
                    { part: "und", meaning: "波浪、溢出" },
                    { part: "-ant", meaning: "形容词后缀" }
                ],
                explanation: "ab-加强语气，und表示「波浪、溢出」（源自拉丁语unda「波浪」），-ant形容词后缀。像波浪一样溢出来的，就是丰富的。"
            },
            examples: [
                { en: "The region has <span class='highlight'>abundant</span> natural resources.", cn: "该地区有丰富的自然资源。" },
                { en: "There was <span class='highlight'>abundant</span> evidence to prove his guilt.", cn: "有充分的证据证明他有罪。" }
            ],
            relatedWords: ["plentiful", "rich", "ample", "copious"],
            tags: ["丰富", "形容词", "六级", "雅思"]
        },
        {
            word: "academic",
            phonetic: "/ˌækəˈdemɪk/",
            meanings: [
                { pos: "adj.", definition: "学术的，学业的" },
                { pos: "n.", definition: "学者" }
            ],
            homophone: {
                sound: "爱(a)看(ca)德(de)米(mi)克(c)",
                tip: "「爱」「看」书「德」国人「米」勒克「克」是位学者"
            },
            rootAnalysis: {
                parts: [
                    { part: "academ", meaning: "学院" },
                    { part: "-ic", meaning: "形容词后缀" }
                ],
                explanation: "academ源自希腊语Akademeia（柏拉图学园所在地），-ic形容词后缀。与学院、学术相关的。"
            },
            examples: [
                { en: "She has an excellent <span class='highlight'>academic</span> record.", cn: "她有优异的学业成绩。" },
                { en: "The <span class='highlight'>academic</span> year begins in September.", cn: "学年从九月开始。" }
            ],
            relatedWords: ["scholarly", "educational", "intellectual"],
            tags: ["学术", "形容词", "四级", "雅思"]
        },
        {
            word: "accelerate",
            phonetic: "/əkˈseləreɪt/",
            meanings: [
                { pos: "v.", definition: "加速，促进" }
            ],
            homophone: {
                sound: "爱(a)可(ce)色(se)勒(le)瑞(rei)特(te)",
                tip: "「爱」上「可」乐的「色」彩，「勒」马加速跑得特别快"
            },
            rootAnalysis: {
                parts: [
                    { part: "ac-", meaning: "加强语气" },
                    { part: "celer", meaning: "快速" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "ac-加强语气，celer表示「快速」（源自拉丁语celer「快的」），-ate动词后缀。使变得更快，就是加速。"
            },
            examples: [
                { en: "The car began to <span class='highlight'>accelerate</span>.", cn: "汽车开始加速。" },
                { en: "We need to <span class='highlight'>accelerate</span> the pace of reform.", cn: "我们需要加快改革的步伐。" }
            ],
            relatedWords: ["speed up", "quicken", "hasten", "promote"],
            tags: ["加速", "动词", "六级", "雅思"]
        },
        {
            word: "acceptable",
            phonetic: "/əkˈseptəbl/",
            meanings: [
                { pos: "adj.", definition: "可接受的，合意的" }
            ],
            homophone: {
                sound: "阿(a)可(cep)他(ta)伯(ble)",
                tip: "「阿」姨「可」以接受「他」「伯」伯的建议"
            },
            rootAnalysis: {
                parts: [
                    { part: "accept", meaning: "接受" },
                    { part: "-able", meaning: "可...的" }
                ],
                explanation: "accept表示「接受」，-able表示「可...的」。可以被接受的。"
            },
            examples: [
                { en: "Your proposal is <span class='highlight'>acceptable</span>.", cn: "你的提议是可以接受的。" },
                { en: "This behavior is not socially <span class='highlight'>acceptable</span>.", cn: "这种行为在社会上是不可接受的。" }
            ],
            relatedWords: ["satisfactory", "agreeable", "allowable"],
            tags: ["可接受", "形容词", "四级", "雅思"]
        },
        {
            word: "access",
            phonetic: "/ˈækses/",
            meanings: [
                { pos: "n.", definition: "通道，入口；机会" },
                { pos: "v.", definition: "存取，访问" }
            ],
            homophone: {
                sound: "爱(a)可(ce)色(se)斯(s)",
                tip: "「爱」上「可」乐的「色」彩，找到入口「斯」通大道"
            },
            rootAnalysis: {
                parts: [
                    { part: "ac-", meaning: "向" },
                    { part: "cess", meaning: "走" }
                ],
                explanation: "ac-表示「向」，cess表示「走」（源自拉丁语cedere「走」）。走向某处的通道，就是入口。"
            },
            examples: [
                { en: "The only <span class='highlight'>access</span> to the building is through the front door.", cn: "进入这栋建筑的唯一通道是前门。" },
                { en: "Students have <span class='highlight'>access</span> to the library.", cn: "学生可以使用图书馆。" }
            ],
            relatedWords: ["entrance", "approach", "admittance"],
            tags: ["通道", "入口", "名词", "四级", "雅思"]
        },
        {
            word: "accessible",
            phonetic: "/əkˈsesəbl/",
            meanings: [
                { pos: "adj.", definition: "可接近的，易使用的" }
            ],
            homophone: {
                sound: "阿(a)可(ce)色(se)搜(so)伯(ble)",
                tip: "「阿」姨「可」以「搜」到「伯」伯，因为容易接近"
            },
            rootAnalysis: {
                parts: [
                    { part: "access", meaning: "接近" },
                    { part: "-ible", meaning: "可...的" }
                ],
                explanation: "access表示「接近」，-ible表示「可...的」。可以被接近的，容易到达的。"
            },
            examples: [
                { en: "The museum is easily <span class='highlight'>accessible</span> by public transport.", cn: "乘坐公共交通可以轻松到达博物馆。" },
                { en: "The information should be <span class='highlight'>accessible</span> to everyone.", cn: "这些信息应该对所有人都开放。" }
            ],
            relatedWords: ["approachable", "available", "obtainable"],
            tags: ["可接近", "形容词", "六级", "雅思"]
        },
        {
            word: "accommodate",
            phonetic: "/əˈkɒmədeɪt/",
            meanings: [
                { pos: "v.", definition: "容纳，提供住宿；适应" }
            ],
            homophone: {
                sound: "阿(a)考(com)莫(mo)得(de)姨(e)特(te)",
                tip: "「阿」姨「考」虑「莫」要「得」罪「特」别客人，提供好的住宿"
            },
            rootAnalysis: {
                parts: [
                    { part: "ac-", meaning: "向" },
                    { part: "com-", meaning: "共同" },
                    { part: "mod", meaning: "方式、测量" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "ac-向，com-共同，mod表示「方式、测量」，-ate动词后缀。使适应某种方式，引申为容纳、提供住宿。"
            },
            examples: [
                { en: "The hotel can <span class='highlight'>accommodate</span> 500 guests.", cn: "这家酒店可以容纳500位客人。" },
                { en: "We will try to <span class='highlight'>accommodate</span> your request.", cn: "我们会尽量满足你的要求。" }
            ],
            relatedWords: ["house", "lodge", "adapt", "adjust"],
            tags: ["容纳", "住宿", "动词", "六级", "雅思"]
        },
        {
            word: "accompany",
            phonetic: "/əˈkʌmpəni/",
            meanings: [
                { pos: "v.", definition: "陪伴，伴随；伴奏" }
            ],
            homophone: {
                sound: "阿(a)看(com)怕(pa)你(ni)",
                tip: "「阿」姨「看」到「怕」你一个人，所以来陪伴你"
            },
            rootAnalysis: {
                parts: [
                    { part: "ac-", meaning: "加强语气" },
                    { part: "company", meaning: "陪伴" }
                ],
                explanation: "ac-加强语气，company表示「陪伴、公司」。陪伴某人，伴随发生。"
            },
            examples: [
                { en: "He <span class='highlight'>accompanied</span> her to the door.", cn: "他陪她走到门口。" },
                { en: "Rain <span class='highlight'>accompanied</span> by strong winds.", cn: "风雨交加。" }
            ],
            relatedWords: ["escort", "go with", "attend"],
            tags: ["陪伴", "动词", "四级", "雅思"]
        },
        {
            word: "accomplish",
            phonetic: "/əˈkʌmplɪʃ/",
            meanings: [
                { pos: "v.", definition: "完成，实现" }
            ],
            homophone: {
                sound: "阿(a)看(com)普(pu)里(li)石(shi)",
                tip: "「阿」姨「看」到「普」通「里」程碑变成「石」碑，完成了任务"
            },
            rootAnalysis: {
                parts: [
                    { part: "ac-", meaning: "加强语气" },
                    { part: "compl", meaning: "填满" },
                    { part: "-ish", meaning: "动词后缀" }
                ],
                explanation: "ac-加强语气，compl表示「填满」（源自拉丁语complere「完成」），-ish动词后缀。完全填满，就是完成。"
            },
            examples: [
                { en: "She <span class='highlight'>accomplished</span> her goal.", cn: "她实现了她的目标。" },
                { en: "We have <span class='highlight'>accomplished</span> a lot this year.", cn: "我们今年完成了很多工作。" }
            ],
            relatedWords: ["achieve", "complete", "fulfill", "realize"],
            tags: ["完成", "实现", "动词", "六级", "雅思"]
        },
        {
            word: "accurate",
            phonetic: "/ˈækjərət/",
            meanings: [
                { pos: "adj.", definition: "准确的，精确的" }
            ],
            homophone: {
                sound: "爱(a)可( cu)若(r a)特(te)",
                tip: "「爱」「可」以「若」无其事地「特」别准确"
            },
            rootAnalysis: {
                parts: [
                    { part: "ac-", meaning: "向" },
                    { part: "cur", meaning: "关心、注意" },
                    { part: "-ate", meaning: "形容词后缀" }
                ],
                explanation: "ac-向，cur表示「关心、注意」（源自拉丁语cura「关心」），-ate形容词后缀。非常小心注意的，就是准确的。"
            },
            examples: [
                { en: "The report is <span class='highlight'>accurate</span> and reliable.", cn: "这份报告准确可靠。" },
                { en: "You need to be more <span class='highlight'>accurate</span> in your work.", cn: "你的工作需要更加精确。" }
            ],
            relatedWords: ["precise", "exact", "correct", "perfect"],
            tags: ["准确", "精确", "形容词", "四级", "雅思"]
        },
        {
            word: "accuse",
            phonetic: "/əˈkjuːz/",
            meanings: [
                { pos: "v.", definition: "指控，谴责" }
            ],
            homophone: {
                sound: "阿(a)Q(qiu)死(si)",
                tip: "「阿」Q被「Q」到「死」，被人指控"
            },
            rootAnalysis: {
                parts: [
                    { part: "ac-", meaning: "向" },
                    { part: "cuse", meaning: "原因、理由" }
                ],
                explanation: "ac-向，cuse表示「原因」（源自拉丁语causa「原因」）。给出原因控告某人，就是指控。"
            },
            examples: [
                { en: "He was <span class='highlight'>accused</span> of theft.", cn: "他被指控偷窃。" },
                { en: "They <span class='highlight'>accused</span> him of lying.", cn: "他们指责他说谎。" }
            ],
            relatedWords: ["charge", "blame", "indict", "allege"],
            tags: ["指控", "谴责", "动词", "六级", "雅思"]
        },
        {
            word: "achieve",
            phonetic: "/əˈtʃiːv/",
            meanings: [
                { pos: "v.", definition: "实现，达到；完成" }
            ],
            homophone: {
                sound: "阿(a)妻(chi)五(v)",
                tip: "「阿」的「妻」子练了「五」年功，终于实现了梦想"
            },
            rootAnalysis: {
                parts: [
                    { part: "a-", meaning: "到达" },
                    { part: "chieve", meaning: "头、顶端" }
                ],
                explanation: "a-表示「到达」，chieve源自法语chef「头」（和chief同源）。到达顶端，就是实现目标。"
            },
            examples: [
                { en: "He <span class='highlight'>achieved</span> his goal.", cn: "他实现了他的目标。" },
                { en: "She has <span class='highlight'>achieved</span> great success.", cn: "她取得了巨大成功。" }
            ],
            relatedWords: ["accomplish", "attain", "reach", "fulfill"],
            tags: ["实现", "动词", "四级", "雅思"]
        },
        {
            word: "acknowledge",
            phonetic: "/əkˈnɒlɪdʒ/",
            meanings: [
                { pos: "v.", definition: "承认，确认；感谢" }
            ],
            homophone: {
                sound: "阿(a)可(ck)挪(no)里(li)知(zhi)",
                tip: "「阿」姨「可」以「挪」到「里」面「知」道真相，承认事实"
            },
            rootAnalysis: {
                parts: [
                    { part: "ac-", meaning: "向" },
                    { part: "know", meaning: "知道" },
                    { part: "-ledge", meaning: "名词后缀" }
                ],
                explanation: "ac-向，know表示「知道」，-ledge名词后缀。使知道，确认承认。"
            },
            examples: [
                { en: "He <span class='highlight'>acknowledged</span> his mistake.", cn: "他承认了自己的错误。" },
                { en: "We <span class='highlight'>acknowledge</span> your contribution.", cn: "我们感谢你的贡献。" }
            ],
            relatedWords: ["admit", "recognize", "confess", "grant"],
            tags: ["承认", "感谢", "动词", "六级", "雅思"]
        },
        {
            word: "acquire",
            phonetic: "/əˈkwaɪər/",
            meanings: [
                { pos: "v.", definition: "获得，学到" }
            ],
            homophone: {
                sound: "阿(a)快(kuai)尔(er)",
                tip: "「阿」姨「快」到「尔」等面前，获得了胜利"
            },
            rootAnalysis: {
                parts: [
                    { part: "ac-", meaning: "向" },
                    { part: "quire", meaning: "寻求" }
                ],
                explanation: "ac-向，quire表示「寻求」（源自拉丁语quaerere「寻求」）。努力寻求后得到，就是获得。"
            },
            examples: [
                { en: "She <span class='highlight'>acquired</span> a good knowledge of English.", cn: "她学到了很好的英语知识。" },
                { en: "The company <span class='highlight'>acquired</span> a new branch.", cn: "公司收购了一家新分公司。" }
            ],
            relatedWords: ["obtain", "gain", "get", "secure"],
            tags: ["获得", "学到", "动词", "六级", "雅思"]
        },
        {
            word: "adapt",
            phonetic: "/əˈdæpt/",
            meanings: [
                { pos: "v.", definition: "适应，改编" }
            ],
            homophone: {
                sound: "阿(a)大(da)普(pu)特(te)",
                tip: "「阿」姨「大」「普」遍「特」别能适应环境"
            },
            rootAnalysis: {
                parts: [
                    { part: "ad-", meaning: "向" },
                    { part: "apt", meaning: "适合" }
                ],
                explanation: "ad-向，apt表示「适合」。使适合，就是适应。"
            },
            examples: [
                { en: "He quickly <span class='highlight'>adapted</span> to the new environment.", cn: "他很快适应了新环境。" },
                { en: "The novel was <span class='highlight'>adapted</span> into a movie.", cn: "这部小说被改编成了电影。" }
            ],
            relatedWords: ["adjust", "modify", "accommodate"],
            tags: ["适应", "改编", "动词", "四级", "雅思"]
        },
        {
            word: "adequate",
            phonetic: "/ˈædɪkwət/",
            meanings: [
                { pos: "adj.", definition: "足够的，适当的" }
            ],
            homophone: {
                sound: "爱(a)地(di)阔(kuo)特(te)",
                tip: "「爱」上这「地」方「阔」气「特」别，空间足够"
            },
            rootAnalysis: {
                parts: [
                    { part: "ad-", meaning: "向" },
                    { part: "equ", meaning: "相等" },
                    { part: "-ate", meaning: "形容词后缀" }
                ],
                explanation: "ad-向，equ表示「相等」（源自拉丁语aequus「相等」），-ate形容词后缀。与需求相等的，就是足够的。"
            },
            examples: [
                { en: "We have <span class='highlight'>adequate</span> resources.", cn: "我们有足够的资源。" },
                { en: "His performance was barely <span class='highlight'>adequate</span>.", cn: "他的表现勉强合格。" }
            ],
            relatedWords: ["sufficient", "enough", "ample", "suitable"],
            tags: ["足够", "适当", "形容词", "六级", "雅思"]
        },
        // ========== B ==========
        {
            word: "barrier",
            phonetic: "/ˈbæriər/",
            meanings: [
                { pos: "n.", definition: "障碍，壁垒；屏障" }
            ],
            homophone: {
                sound: "巴(ba)瑞(r i)尔(er)",
                tip: "「巴」黎的「瑞」士人「儿」子遇到了障碍"
            },
            rootAnalysis: {
                parts: [
                    { part: "barr", meaning: "棒、横木" },
                    { part: "-ier", meaning: "名词后缀" }
                ],
                explanation: "barr表示「棒、横木」（源自古法语barre「横木」），-ier名词后缀。用横木阻挡，形成障碍。"
            },
            examples: [
                { en: "Language is a major <span class='highlight'>barrier</span> to communication.", cn: "语言是沟通的主要障碍。" },
                { en: "They broke down the trade <span class='highlight'>barriers</span>.", cn: "他们打破了贸易壁垒。" }
            ],
            relatedWords: ["obstacle", "hindrance", "block", "fence"],
            tags: ["障碍", "名词", "六级", "雅思"]
        },
        {
            word: "beneficial",
            phonetic: "/ˌbenɪˈfɪʃl/",
            meanings: [
                { pos: "adj.", definition: "有益的，有利的" }
            ],
            homophone: {
                sound: "本(be)尼(ni)非(fi)收(shou)",
                tip: "「本」来「尼」姑「非」要「收」下礼物，因为有益处"
            },
            rootAnalysis: {
                parts: [
                    { part: "bene", meaning: "好" },
                    { part: "fic", meaning: "做" },
                    { part: "-ial", meaning: "形容词后缀" }
                ],
                explanation: "bene表示「好」，fic表示「做」（源自拉丁语facere「做」），-ial形容词后缀。做出好处的，就是有益的。"
            },
            examples: [
                { en: "Regular exercise is <span class='highlight'>beneficial</span> to health.", cn: "定期运动对健康有益。" },
                { en: "This agreement is mutually <span class='highlight'>beneficial</span>.", cn: "这个协议对双方都有利。" }
            ],
            relatedWords: ["advantageous", "helpful", "profitable"],
            tags: ["有益", "有利", "形容词", "六级", "雅思"]
        },
        {
            word: "budget",
            phonetic: "/ˈbʌdʒɪt/",
            meanings: [
                { pos: "n.", definition: "预算" },
                { pos: "v.", definition: "做预算，安排" }
            ],
            homophone: {
                sound: "巴(bu)结(ji)特(te)",
                tip: "「巴」结「特」别需要预算，花钱要精打细算"
            },
            rootAnalysis: {
                parts: [
                    { part: "budge", meaning: "皮包" },
                    { part: "-et", meaning: "小" }
                ],
                explanation: "budge源自法语bouge「皮包」，-et表示「小」。小皮包里装的钱，就是预算。"
            },
            examples: [
                { en: "We need to balance the <span class='highlight'>budget</span>.", cn: "我们需要平衡预算。" },
                { en: "The project is over <span class='highlight'>budget</span>.", cn: "项目超出了预算。" }
            ],
            relatedWords: ["allowance", "allocation", "fund"],
            tags: ["预算", "名词", "四级", "雅思"]
        },
        // ========== C ==========
        {
            word: "capacity",
            phonetic: "/kəˈpæsəti/",
            meanings: [
                { pos: "n.", definition: "能力，容量；资格" }
            ],
            homophone: {
                sound: "可(ca)怕(pa)色(se)体(ti)",
                tip: "「可」「怕」的「色」彩「体」现了能力"
            },
            rootAnalysis: {
                parts: [
                    { part: "cap", meaning: "拿、取" },
                    { part: "-acity", meaning: "名词后缀" }
                ],
                explanation: "cap表示「拿、取」（源自拉丁语capere「拿」），-acity名词后缀。能拿多少，就是容量、能力。"
            },
            examples: [
                { en: "The stadium has a <span class='highlight'>capacity</span> of 50,000.", cn: "体育场可容纳5万人。" },
                { en: "He has the <span class='highlight'>capacity</span> to solve this problem.", cn: "他有能力解决这个问题。" }
            ],
            relatedWords: ["ability", "capability", "volume", "potential"],
            tags: ["能力", "容量", "名词", "六级", "雅思"]
        },
        {
            word: "challenge",
            phonetic: "/ˈtʃælɪndʒ/",
            meanings: [
                { pos: "n.", definition: "挑战；质疑" },
                { pos: "v.", definition: "向...挑战" }
            ],
            homophone: {
                sound: "茶(ch a)林(l)姐(j)",
                tip: "在「茶」园「林」里遇到「姐」姐的挑战，比谁采茶快"
            },
            rootAnalysis: {
                parts: [
                    { part: "chall-", meaning: "叫喊" },
                    { part: "-enge", meaning: "名词/动词后缀" }
                ],
                explanation: "chall-源自拉丁语calumnia「欺骗、指控」，原指法律上的指控。后演变为「挑战」的意思，指公开叫板要求对决。"
            },
            examples: [
                { en: "This is a big <span class='highlight'>challenge</span> for us.", cn: "这对我们来说是个巨大的挑战。" },
                { en: "I <span class='highlight'>challenge</span> you to a game.", cn: "我向你挑战一局游戏。" }
            ],
            relatedWords: ["dare", "provocation", "test", "trial"],
            tags: ["挑战", "名词", "动词", "四级", "雅思"]
        },
        {
            word: "circumstance",
            phonetic: "/ˈsɜːkəmstəns/",
            meanings: [
                { pos: "n.", definition: "环境，情况；境遇" }
            ],
            homophone: {
                sound: "色(se)肯(ken)死(si)疼(teng)死(si)",
                tip: "在「色」彩环「境」中，「肯」定「死」「疼」「死」了，境遇不好"
            },
            rootAnalysis: {
                parts: [
                    { part: "circum-", meaning: "周围" },
                    { part: "st", meaning: "站立" },
                    { part: "-ance", meaning: "名词后缀" }
                ],
                explanation: "circum-表示「周围」，st表示「站立」（源自拉丁语stare「站立」），-ance名词后缀。站在周围的事物，就是环境、情况。"
            },
            examples: [
                { en: "Under the <span class='highlight'>circumstances</span>, we had no choice.", cn: "在这种情况下，我们没有选择。" },
                { en: "Never give up regardless of <span class='highlight'>circumstances</span>.", cn: "无论境遇如何，永不放弃。" }
            ],
            relatedWords: ["condition", "situation", "environment", "case"],
            tags: ["环境", "情况", "名词", "六级", "雅思"]
        },
        {
            word: "collaborate",
            phonetic: "/kəˈlæbəreɪt/",
            meanings: [
                { pos: "v.", definition: "合作，协作" }
            ],
            homophone: {
                sound: "可(co)拉(la)伯(bo)瑞(rei)特(te)",
                tip: "「可」以「拉」着阿「伯」一起「瑞」雪兆丰年「特」别合作"
            },
            rootAnalysis: {
                parts: [
                    { part: "col-", meaning: "共同" },
                    { part: "labor", meaning: "劳动" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "col-表示「共同」，labor表示「劳动」（源自拉丁语laborare「工作」），-ate动词后缀。共同劳动，就是合作。"
            },
            examples: [
                { en: "We <span class='highlight'>collaborate</span> with many universities.", cn: "我们与许多大学合作。" },
                { en: "They <span class='highlight'>collaborated</span> on a research project.", cn: "他们合作进行了一个研究项目。" }
            ],
            relatedWords: ["cooperate", "work together", "partner"],
            tags: ["合作", "动词", "六级", "雅思"]
        },
        {
            word: "comprehensive",
            phonetic: "/ˌkɒmprɪˈhensɪv/",
            meanings: [
                { pos: "adj.", definition: "综合的，全面的" }
            ],
            homophone: {
                sound: "看(com)普(pu)瑞(r i)汉(han)色(se)五(wu)",
                tip: "「看」到「普」通「瑞」士「汉」子的「色」彩「五」彩缤纷，很全面"
            },
            rootAnalysis: {
                parts: [
                    { part: "com-", meaning: "完全" },
                    { part: "prehend", meaning: "抓住" },
                    { part: "-sive", meaning: "形容词后缀" }
                ],
                explanation: "com-完全，prehend表示「抓住」（源自拉丁语prehendere「抓住」），-sive形容词后缀。全部抓住的，就是全面的。"
            },
            examples: [
                { en: "We need a <span class='highlight'>comprehensive</span> solution.", cn: "我们需要一个全面的解决方案。" },
                { en: "This is a <span class='highlight'>comprehensive</span> guide to English grammar.", cn: "这是一本全面的英语语法指南。" }
            ],
            relatedWords: ["complete", "thorough", "extensive", "all-inclusive"],
            tags: ["综合", "全面", "形容词", "六级", "雅思"]
        },
        {
            word: "concentrate",
            phonetic: "/ˈkɒnsntreɪt/",
            meanings: [
                { pos: "v.", definition: "集中，专注" }
            ],
            homophone: {
                sound: "看(con)森(sen)吹(chui)特(te)",
                tip: "「看」着「森」林被「吹」「特」别专注"
            },
            rootAnalysis: {
                parts: [
                    { part: "con-", meaning: "共同" },
                    { part: "centr", meaning: "中心" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "con-共同，centr表示「中心」（源自拉丁语centrum「中心」），-ate动词后缀。集中到中心，就是专注。"
            },
            examples: [
                { en: "I can't <span class='highlight'>concentrate</span> with all this noise.", cn: "这么吵我无法集中注意力。" },
                { en: "Please <span class='highlight'>concentrate</span> on your study.", cn: "请专心学习。" }
            ],
            relatedWords: ["focus", "center", "gather", "direct"],
            tags: ["集中", "专注", "动词", "四级", "雅思"]
        },
        {
            word: "confident",
            phonetic: "/ˈkɒnfɪdənt/",
            meanings: [
                { pos: "adj.", definition: "自信的，有信心的" }
            ],
            homophone: {
                sound: "看(con)非(fi)等(dent)",
                tip: "「看」着「非」常「等」待的样子，很自信"
            },
            rootAnalysis: {
                parts: [
                    { part: "con-", meaning: "完全" },
                    { part: "fid", meaning: "相信" },
                    { part: "-ent", meaning: "形容词后缀" }
                ],
                explanation: "con-完全，fid表示「相信」（源自拉丁语fidere「相信」），-ent形容词后缀。完全相信自己的，就是自信的。"
            },
            examples: [
                { en: "I feel <span class='highlight'>confident</span> about the exam.", cn: "我对考试有信心。" },
                { en: "She gave a <span class='highlight'>confident</span> smile.", cn: "她自信地微笑了。" }
            ],
            relatedWords: ["self-assured", "certain", "positive"],
            tags: ["自信", "形容词", "四级", "雅思"]
        },
        {
            word: "consequence",
            phonetic: "/ˈkɒnsɪkwəns/",
            meanings: [
                { pos: "n.", definition: "结果，后果；重要性" }
            ],
            homophone: {
                sound: "看(con)色(se)困(kun)死(si)",
                tip: "「看」着「色」狼被「困」「死」的后果"
            },
            rootAnalysis: {
                parts: [
                    { part: "con-", meaning: "共同" },
                    { part: "sequ", meaning: "跟随" },
                    { part: "-ence", meaning: "名词后缀" }
                ],
                explanation: "con-共同，sequ表示「跟随」（源自拉丁语sequi「跟随」），-ence名词后缀。跟随而来的，就是结果。"
            },
            examples: [
                { en: "You must accept the <span class='highlight'>consequences</span> of your actions.", cn: "你必须承担你行为的后果。" },
                { en: "The <span class='highlight'>consequence</span> of his decision was serious.", cn: "他决定的结果很严重。" }
            ],
            relatedWords: ["result", "outcome", "effect", "aftermath"],
            tags: ["结果", "后果", "名词", "六级", "雅思"]
        },
        {
            word: "conserve",
            phonetic: "/kənˈsɜːv/",
            meanings: [
                { pos: "v.", definition: "保存，保护；节约" }
            ],
            homophone: {
                sound: "肯(ken)色(se)五(wu)",
                tip: "「肯」定「色」彩「五」颜六色要保存好"
            },
            rootAnalysis: {
                parts: [
                    { part: "con-", meaning: "完全" },
                    { part: "serv", meaning: "保持" },
                    { part: "-e", meaning: "动词后缀" }
                ],
                explanation: "con-完全，serv表示「保持」（源自拉丁语servare「保持」）。完全保持，就是保存、保护。"
            },
            examples: [
                { en: "We must <span class='highlight'>conserve</span> our natural resources.", cn: "我们必须保护自然资源。" },
                { en: "Please <span class='highlight'>conserve</span> energy.", cn: "请节约能源。" }
            ],
            relatedWords: ["preserve", "protect", "save", "maintain"],
            tags: ["保存", "保护", "动词", "六级", "雅思"]
        },
        {
            word: "considerable",
            phonetic: "/kənˈsɪdərəbl/",
            meanings: [
                { pos: "adj.", definition: "相当大的，重要的" }
            ],
            homophone: {
                sound: "肯(ken)西(xi)得(de)若(ruo)伯(bo)",
                tip: "「肯」定「西」边「得」到「若」干「伯」伯的支持，相当重要"
            },
            rootAnalysis: {
                parts: [
                    { part: "consider", meaning: "考虑" },
                    { part: "-able", meaning: "可...的" }
                ],
                explanation: "consider表示「考虑」，-able表示「可...的」。值得考虑的，就是相当大的、重要的。"
            },
            examples: [
                { en: "He has <span class='highlight'>considerable</span> experience.", cn: "他有相当丰富的经验。" },
                { en: "This is a <span class='highlight'>considerable</span> achievement.", cn: "这是一个重大的成就。" }
            ],
            relatedWords: ["significant", "substantial", "notable", "noteworthy"],
            tags: ["相当大", "重要", "形容词", "六级", "雅思"]
        },
        {
            word: "contribute",
            phonetic: "/kənˈtrɪbjuːt/",
            meanings: [
                { pos: "v.", definition: "贡献，捐献；促成" }
            ],
            homophone: {
                sound: "肯(ken)吹(chui)必(bi)有(you)特(te)",
                tip: "「肯」定「吹」牛的「必」然「有」「特」别的贡献"
            },
            rootAnalysis: {
                parts: [
                    { part: "con-", meaning: "共同" },
                    { part: "tribut", meaning: "给予" },
                    { part: "-e", meaning: "动词后缀" }
                ],
                explanation: "con-共同，tribut表示「给予」（源自拉丁语tribuere「分配」）。共同给予，就是贡献。"
            },
            examples: [
                { en: "Everyone should <span class='highlight'>contribute</span> to society.", cn: "每个人都应该为社会做贡献。" },
                { en: "Many factors <span class='highlight'>contributed</span> to his success.", cn: "许多因素促成了他的成功。" }
            ],
            relatedWords: ["donate", "give", "provide", "supply"],
            tags: ["贡献", "捐献", "动词", "四级", "雅思"]
        },
        {
            word: "controversial",
            phonetic: "/ˌkɒntrəˈvɜːʃl/",
            meanings: [
                { pos: "adj.", definition: "有争议的，引起争论的" }
            ],
            homophone: {
                sound: "看(con)戳(chuo)我(wo)神(shen)搜(sou)",
                tip: "「看」着被人「戳」「我」「神」经「搜」查，真是有争议"
            },
            rootAnalysis: {
                parts: [
                    { part: "contro-", meaning: "相反" },
                    { part: "vers", meaning: "转" },
                    { part: "-ial", meaning: "形容词后缀" }
                ],
                explanation: "contro-相反，vers表示「转」（源自拉丁语vertere「转」），-ial形容词后缀。转向相反方向的，就是有争议的。"
            },
            examples: [
                { en: "This is a <span class='highlight'>controversial</span> topic.", cn: "这是一个有争议的话题。" },
                { en: "The decision was highly <span class='highlight'>controversial</span>.", cn: "这个决定引起了很大争议。" }
            ],
            relatedWords: ["debatable", "disputed", "contentious"],
            tags: ["有争议", "形容词", "六级", "雅思"]
        },
        {
            word: "convenient",
            phonetic: "/kənˈviːniənt/",
            meanings: [
                { pos: "adj.", definition: "方便的，便利的" }
            ],
            homophone: {
                sound: "肯(ken)为(wei)你(ni)等(deng)",
                tip: "「肯」定「为」「你」「等」待，非常方便"
            },
            rootAnalysis: {
                parts: [
                    { part: "con-", meaning: "共同" },
                    { part: "veni", meaning: "来" },
                    { part: "-ent", meaning: "形容词后缀" }
                ],
                explanation: "con-共同，veni表示「来」（源自拉丁语venire「来」），-ent形容词后缀。一起来很容易的，就是方便的。"
            },
            examples: [
                { en: "This location is very <span class='highlight'>convenient</span>.", cn: "这个位置非常方便。" },
                { en: "Is it <span class='highlight'>convenient</span> for you to meet tomorrow?", cn: "你明天方便见面吗？" }
            ],
            relatedWords: ["handy", "suitable", "accessible", "available"],
            tags: ["方便", "便利", "形容词", "四级", "雅思"]
        },
        // ========== D ==========
        {
            word: "decline",
            phonetic: "/dɪˈklaɪn/",
            meanings: [
                { pos: "v.", definition: "下降，衰退；婉拒" },
                { pos: "n.", definition: "下降，衰退" }
            ],
            homophone: {
                sound: "地(di)可(ke)来(lai)恩(en)",
                tip: "「地」上「可」以「来」的「恩」赐在下降"
            },
            rootAnalysis: {
                parts: [
                    { part: "de-", meaning: "向下" },
                    { part: "clin", meaning: "倾斜" },
                    { part: "-e", meaning: "动词后缀" }
                ],
                explanation: "de-向下，clin表示「倾斜」（源自拉丁语clinare「倾斜」），-e动词后缀。向下倾斜，就是下降、婉拒。"
            },
            examples: [
                { en: "The economy is in <span class='highlight'>decline</span>.", cn: "经济正在衰退。" },
                { en: "He <span class='highlight'>declined</span> the invitation.", cn: "他婉拒了邀请。" }
            ],
            relatedWords: ["decrease", "drop", "refuse", "reject"],
            tags: ["下降", "衰退", "婉拒", "动词", "六级", "雅思"]
        },
        {
            word: "demonstrate",
            phonetic: "/ˈdemənstreɪt/",
            meanings: [
                { pos: "v.", definition: "证明，示范；示威" }
            ],
            homophone: {
                sound: "得(de)门(men)死(si)吹(chui)特(te)",
                tip: "「得」到「门」外「死」「吹」「特」别厉害，要示威"
            },
            rootAnalysis: {
                parts: [
                    { part: "de-", meaning: "加强语气" },
                    { part: "monstr", meaning: "展示" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "de-加强语气，monstr表示「展示」（源自拉丁语monstrare「展示」），-ate动词后缀。完全展示出来，就是证明、示范。"
            },
            examples: [
                { en: "He <span class='highlight'>demonstrated</span> how to use the machine.", cn: "他示范了如何使用这台机器。" },
                { en: "The study <span class='highlight'>demonstrates</span> the benefits of exercise.", cn: "这项研究证明了运动的好处。" }
            ],
            relatedWords: ["show", "prove", "illustrate", "exhibit"],
            tags: ["证明", "示范", "动词", "六级", "雅思"]
        },
        {
            word: "depress",
            phonetic: "/dɪˈpres/",
            meanings: [
                { pos: "v.", definition: "使沮丧，压抑；使萧条" }
            ],
            homophone: {
                sound: "地(di)普(pu)瑞(rui)斯(si)",
                tip: "「地」上「普」通「瑞」士人心情很沮丧"
            },
            rootAnalysis: {
                parts: [
                    { part: "de-", meaning: "向下" },
                    { part: "press", meaning: "按压" }
                ],
                explanation: "de-向下，press表示「按压」。向下按压，使情绪低落，就是使沮丧。"
            },
            examples: [
                { en: "The news <span class='highlight'>depressed</span> him.", cn: "这个消息使他沮丧。" },
                { en: "The economy was <span class='highlight'>depressed</span>.", cn: "经济萧条。" }
            ],
            relatedWords: ["sadden", "discourage", "lower", "weaken"],
            tags: ["沮丧", "压抑", "动词", "六级", "雅思"]
        },
        {
            word: "determine",
            phonetic: "/dɪˈtɜːmɪn/",
            meanings: [
                { pos: "v.", definition: "决定，确定；下决心" }
            ],
            homophone: {
                sound: "地(de)特(te)没(me)人(rin)",
                tip: "在「地」上「特」别「没」人「的地方，下定决心做决定"
            },
            rootAnalysis: {
                parts: [
                    { part: "de-", meaning: "加强语气" },
                    { part: "term", meaning: "界限、终点" },
                    { part: "-ine", meaning: "动词后缀" }
                ],
                explanation: "de-加强语气，term表示「界限」（源自拉丁语terminus），-ine动词后缀。划定界限，做出决定，就是determine。"
            },
            examples: [
                { en: "We need to <span class='highlight'>determine</span> the cause of the problem.", cn: "我们需要确定问题的原因。" },
                { en: "She <span class='highlight'>determined</span> to study abroad.", cn: "她下定决心出国留学。" }
            ],
            relatedWords: ["decide", "resolve", "establish", "conclude"],
            tags: ["决定", "动词", "四级", "雅思"]
        },
        {
            word: "deteriorate",
            phonetic: "/dɪˈtɪəriəreɪt/",
            meanings: [
                { pos: "v.", definition: "恶化，变坏" }
            ],
            homophone: {
                sound: "地(di)踢(ti)人(ren)挨(ai)瑞(rui)特(te)",
                tip: "「地」上「踢」到「人」「挨」了打「瑞」雪变「特」别差，情况恶化"
            },
            rootAnalysis: {
                parts: [
                    { part: "de-", meaning: "向下" },
                    { part: "terior", meaning: "更坏" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "de-向下，terior表示「更坏」（源自拉丁语pejor「更坏」的变体），-ate动词后缀。变得更坏，就是恶化。"
            },
            examples: [
                { en: "His health began to <span class='highlight'>deteriorate</span>.", cn: "他的健康开始恶化。" },
                { en: "The situation is <span class='highlight'>deteriorating</span> rapidly.", cn: "局势正在迅速恶化。" }
            ],
            relatedWords: ["worsen", "decline", "degenerate", "decay"],
            tags: ["恶化", "动词", "雅思"]
        },
        {
            word: "diligent",
            phonetic: "/ˈdɪlɪdʒənt/",
            meanings: [
                { pos: "adj.", definition: "勤奋的，用功的" }
            ],
            homophone: {
                sound: "地(di)里(li)跟(gen)特(te)",
                tip: "在「地」「里」「跟」着「特」别勤奋的农民学习"
            },
            rootAnalysis: {
                parts: [
                    { part: "di-", meaning: "分开" },
                    { part: "lig", meaning: "选择" },
                    { part: "-ent", meaning: "形容词后缀" }
                ],
                explanation: "di-分开，lig表示「选择」（源自拉丁语legere「选择」），-ent形容词后缀。仔细选择的，就是勤奋的。"
            },
            examples: [
                { en: "She is a <span class='highlight'>diligent</span> student.", cn: "她是一个勤奋的学生。" },
                { en: "His <span class='highlight'>diligent</span> efforts paid off.", cn: "他的勤奋努力得到了回报。" }
            ],
            relatedWords: ["hardworking", "industrious", "assiduous", "studious"],
            tags: ["勤奋", "形容词", "六级", "雅思"]
        },
        {
            word: "diminish",
            phonetic: "/dɪˈmɪnɪʃ/",
            meanings: [
                { pos: "v.", definition: "减少，减弱" }
            ],
            homophone: {
                sound: "地(di)迷(mi)你(ni)石(shi)",
                tip: "「地」上「迷」路的「你」变成「石」头，力量减少了"
            },
            rootAnalysis: {
                parts: [
                    { part: "di-", meaning: "加强语气" },
                    { part: "min", meaning: "小" },
                    { part: "-ish", meaning: "动词后缀" }
                ],
                explanation: "di-加强语气，min表示「小」（源自拉丁语minuere「减少」），-ish动词后缀。使变小，就是减少。"
            },
            examples: [
                { en: "His influence has <span class='highlight'>diminished</span>.", cn: "他的影响力已经减弱。" },
                { en: "The value of the car will <span class='highlight'>diminish</span> over time.", cn: "汽车的价值会随时间减少。" }
            ],
            relatedWords: ["decrease", "reduce", "lessen", "lower"],
            tags: ["减少", "减弱", "动词", "六级", "雅思"]
        },
        {
            word: "discriminate",
            phonetic: "/dɪˈskrɪmɪneɪt/",
            meanings: [
                { pos: "v.", definition: "歧视；区分" }
            ],
            homophone: {
                sound: "地(di)死(si)可(ke)瑞(rui)民(min)姨(e)特(te)",
                tip: "「地」上「死」了「可」「瑞」士「民」工「姨」「特」别被歧视"
            },
            rootAnalysis: {
                parts: [
                    { part: "dis-", meaning: "分开" },
                    { part: "crimin", meaning: "区分" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "dis-分开，crimin表示「区分」（源自拉丁语crimen「判决」），-ate动词后缀。区分对待，就是歧视。"
            },
            examples: [
                { en: "It is illegal to <span class='highlight'>discriminate</span> against anyone.", cn: "歧视任何人都是违法的。" },
                { en: "You should not <span class='highlight'>discriminate</span> on the basis of race.", cn: "你不应该因种族而歧视。" }
            ],
            relatedWords: ["distinguish", "differentiate", "prejudice"],
            tags: ["歧视", "区分", "动词", "六级", "雅思"]
        },
        {
            word: "distinguish",
            phonetic: "/dɪˈstɪŋɡwɪʃ/",
            meanings: [
                { pos: "v.", definition: "区分，辨别；使杰出" }
            ],
            homophone: {
                sound: "地(di)死(si)听(ting)归(gui)石(shi)",
                tip: "「地」上「死」「听」「归」来的「石」头，很难区分"
            },
            rootAnalysis: {
                parts: [
                    { part: "di-", meaning: "分开" },
                    { part: "stingu", meaning: "刺" },
                    { part: "-ish", meaning: "动词后缀" }
                ],
                explanation: "di-分开，stingu表示「刺」（源自拉丁语stinguere「刺、熄灭」），-ish动词后缀。通过刺来分开，就是区分。"
            },
            examples: [
                { en: "It's hard to <span class='highlight'>distinguish</span> between them.", cn: "很难区分它们。" },
                { en: "He <span class='highlight'>distinguished</span> himself in the war.", cn: "他在战争中表现出色。" }
            ],
            relatedWords: ["differentiate", "discern", "recognize", "identify"],
            tags: ["区分", "辨别", "动词", "六级", "雅思"]
        },
        {
            word: "diverse",
            phonetic: "/daɪˈvɜːs/",
            meanings: [
                { pos: "adj.", definition: "不同的，多样的" }
            ],
            homophone: {
                sound: "代(dai)沃(wo)斯(si)",
                tip: "「代」理「沃」尔玛的「斯」密斯，看到商品很多样"
            },
            rootAnalysis: {
                parts: [
                    { part: "di-", meaning: "分开" },
                    { part: "vers", meaning: "转" },
                    { part: "-e", meaning: "形容词后缀" }
                ],
                explanation: "di-分开，vers表示「转」（源自拉丁语vertere「转」），-e形容词后缀。转向不同方向的，就是多样的。"
            },
            examples: [
                { en: "The culture here is very <span class='highlight'>diverse</span>.", cn: "这里的文化非常多样。" },
                { en: "We have a <span class='highlight'>diverse</span> range of products.", cn: "我们有各种各样的产品。" }
            ],
            relatedWords: ["various", "different", "varied", "distinct"],
            tags: ["不同", "多样", "形容词", "六级", "雅思"]
        },
        // ========== E ==========
        {
            word: "elaborate",
            phonetic: "/ɪˈlæbərət/",
            meanings: [
                { pos: "adj.", definition: "精心制作的；详尽的" },
                { pos: "v.", definition: "详细阐述" }
            ],
            homophone: {
                sound: "一(e)拉(la)伯(bo)瑞(rui)特(te)",
                tip: "「一」「拉」「伯」伯「瑞」雪「特」别精心制作雪人"
            },
            rootAnalysis: {
                parts: [
                    { part: "e-", meaning: "向外" },
                    { part: "labor", meaning: "劳动" },
                    { part: "-ate", meaning: "形容词/动词后缀" }
                ],
                explanation: "e-向外，labor表示「劳动」（源自拉丁语laborare「工作」），-ate后缀。努力劳动做出来的，就是精心制作的。"
            },
            examples: [
                { en: "She made an <span class='highlight'>elaborate</span> plan.", cn: "她制定了一个详尽的计划。" },
                { en: "Could you <span class='highlight'>elaborate</span> on your point?", cn: "你能详细阐述一下你的观点吗？" }
            ],
            relatedWords: ["detailed", "intricate", "complex", "thorough"],
            tags: ["精心制作", "详尽", "形容词", "六级", "雅思"]
        },
        {
            word: "eliminate",
            phonetic: "/ɪˈlɪmɪneɪt/",
            meanings: [
                { pos: "v.", definition: "消除，排除；淘汰" }
            ],
            homophone: {
                sound: "一(e)里(li)米(mi)内(nei)特(te)",
                tip: "「一」「里」「米」在「内」「特」别被排除"
            },
            rootAnalysis: {
                parts: [
                    { part: "e-", meaning: "向外" },
                    { part: "limin", meaning: "门槛" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "e-向外，limin表示「门槛」（源自拉丁语limen「门槛」），-ate动词后缀。扔出门槛外，就是排除。"
            },
            examples: [
                { en: "We need to <span class='highlight'>eliminate</span> errors.", cn: "我们需要消除错误。" },
                { en: "The team was <span class='highlight'>eliminated</span> from the competition.", cn: "这支队伍被淘汰出局。" }
            ],
            relatedWords: ["remove", "exclude", "get rid of", "eradicate"],
            tags: ["消除", "排除", "动词", "六级", "雅思"]
        },
        {
            word: "embarrass",
            phonetic: "/ɪmˈbærəs/",
            meanings: [
                { pos: "v.", definition: "使尴尬，使窘迫" }
            ],
            homophone: {
                sound: "爱(ai)不(bu)若(ruo)死(si)",
                tip: "「爱」「不」是「若」可以「死」，真让人尴尬"
            },
            rootAnalysis: {
                parts: [
                    { part: "em-", meaning: "进入" },
                    { part: "barr", meaning: "障碍" },
                    { part: "-ass", meaning: "动词后缀" }
                ],
                explanation: "em-进入，barr表示「障碍」（源自法语barre「横木」），-ass动词后缀。陷入障碍中，进退两难，就是尴尬。"
            },
            examples: [
                { en: "The question <span class='highlight'>embarrassed</span> him.", cn: "这个问题让他很尴尬。" },
                { en: "Don't <span class='highlight'>embarrass</span> yourself.", cn: "别让自己难堪。" }
            ],
            relatedWords: ["ashamed", "uncomfortable", "awkward"],
            tags: ["尴尬", "窘迫", "动词", "四级", "雅思"]
        },
        {
            word: "emerge",
            phonetic: "/ɪˈmɜːdʒ/",
            meanings: [
                { pos: "v.", definition: "出现，浮现；暴露" }
            ],
            homophone: {
                sound: "一(e)摸(mo)之(zhi)",
                tip: "「一」「摸」就「之」乎者也地出现了"
            },
            rootAnalysis: {
                parts: [
                    { part: "e-", meaning: "向外" },
                    { part: "merg", meaning: "浸没" },
                    { part: "-e", meaning: "动词后缀" }
                ],
                explanation: "e-向外，merg表示「浸没」（源自拉丁语mergere「浸没」），-e动词后缀。从浸没中出来，就是出现。"
            },
            examples: [
                { en: "The truth finally <span class='highlight'>emerged</span>.", cn: "真相终于大白。" },
                { en: "A new leader <span class='highlight'>emerged</span>.", cn: "一位新领袖出现了。" }
            ],
            relatedWords: ["appear", "arise", "surface", "come out"],
            tags: ["出现", "浮现", "动词", "六级", "雅思"]
        },
        {
            word: "emphasize",
            phonetic: "/ˈemfəsaɪz/",
            meanings: [
                { pos: "v.", definition: "强调，着重" }
            ],
            homophone: {
                sound: "爱(ai)放(fang)色(se)爱(ai)子(zi)",
                tip: "「爱」「放」「色」彩的「爱」子被特别强调"
            },
            rootAnalysis: {
                parts: [
                    { part: "em-", meaning: "进入" },
                    { part: "phas", meaning: "显示" },
                    { part: "-ize", meaning: "动词后缀" }
                ],
                explanation: "em-进入，phas表示「显示」（源自希腊语phasis「显示」），-ize动词后缀。使显示出来，就是强调。"
            },
            examples: [
                { en: "I want to <span class='highlight'>emphasize</span> the importance of education.", cn: "我想强调教育的重要性。" },
                { en: "He <span class='highlight'>emphasized</span> that we must work hard.", cn: "他强调我们必须努力工作。" }
            ],
            relatedWords: ["stress", "highlight", "underline", "accentuate"],
            tags: ["强调", "动词", "四级", "雅思"]
        },
        {
            word: "encounter",
            phonetic: "/ɪnˈkaʊntər/",
            meanings: [
                { pos: "v.", definition: "遭遇，遇到" },
                { pos: "n.", definition: "遭遇，相遇" }
            ],
            homophone: {
                sound: "因(in)看(kan)特(te)",
                tip: "「因」为「看」到「特」别的人，是意外相遇"
            },
            rootAnalysis: {
                parts: [
                    { part: "en-", meaning: "进入" },
                    { part: "counter", meaning: "反对、相对" }
                ],
                explanation: "en-进入，counter表示「反对、相对」（源自拉丁语contra「反对」）。进入相对的状态，就是遭遇。"
            },
            examples: [
                { en: "We <span class='highlight'>encountered</span> some difficulties.", cn: "我们遇到了一些困难。" },
                { en: "It was a chance <span class='highlight'>encounter</span>.", cn: "那是一次偶然的相遇。" }
            ],
            relatedWords: ["meet", "face", "confront", "experience"],
            tags: ["遭遇", "遇到", "动词", "六级", "雅思"]
        },
        {
            word: "enhance",
            phonetic: "/ɪnˈhɑːns/",
            meanings: [
                { pos: "v.", definition: "增强，提高" }
            ],
            homophone: {
                sound: "因(in)汉(han)斯(si)",
                tip: "「因」为「汉」「斯」的能力提高了"
            },
            rootAnalysis: {
                parts: [
                    { part: "en-", meaning: "使" },
                    { part: "hance", meaning: "提高" }
                ],
                explanation: "en-使，hance源自古法语enhaucier「提高」。使提高，就是增强。"
            },
            examples: [
                { en: "This will <span class='highlight'>enhance</span> our competitiveness.", cn: "这将增强我们的竞争力。" },
                { en: "The image has been <span class='highlight'>enhanced</span>.", cn: "图像已被增强。" }
            ],
            relatedWords: ["improve", "boost", "strengthen", "increase"],
            tags: ["增强", "提高", "动词", "六级", "雅思"]
        },
        {
            word: "enormous",
            phonetic: "/ɪˈnɔːməs/",
            meanings: [
                { pos: "adj.", definition: "巨大的，庞大的" }
            ],
            homophone: {
                sound: "一(e)诺(nuo)么(me)斯(si)",
                tip: "「一」个「诺」言有「么」多「斯」大的影响，非常巨大"
            },
            rootAnalysis: {
                parts: [
                    { part: "e-", meaning: "向外" },
                    { part: "norm", meaning: "规范" },
                    { part: "-ous", meaning: "形容词后缀" }
                ],
                explanation: "e-超出，norm表示「规范」（源自拉丁语norma「规则」），-ous形容词后缀。超出规范的，就是巨大的。"
            },
            examples: [
                { en: "They spent an <span class='highlight'>enormous</span> amount of money.", cn: "他们花费了巨额资金。" },
                { en: "The building is <span class='highlight'>enormous</span>.", cn: "这座建筑非常庞大。" }
            ],
            relatedWords: ["huge", "immense", "vast", "gigantic"],
            tags: ["巨大", "庞大", "形容词", "六级", "雅思"]
        },
        {
            word: "enterprise",
            phonetic: "/ˈentəpraɪz/",
            meanings: [
                { pos: "n.", definition: "企业，事业；进取心" }
            ],
            homophone: {
                sound: "爱(ai)特(te)普(pu)瑞(rui)子(zi)",
                tip: "「爱」「特」「普」通「瑞」士人的企「子」有进取心"
            },
            rootAnalysis: {
                parts: [
                    { part: "enter-", meaning: "进入" },
                    { part: "prise", meaning: "抓住" }
                ],
                explanation: "enter-进入，prise表示「抓住」（源自法语prendre「拿」）。进入并抓住机会，就是企业、进取心。"
            },
            examples: [
                { en: "He works in a private <span class='highlight'>enterprise</span>.", cn: "他在一家私营企业工作。" },
                { en: "She showed great <span class='highlight'>enterprise</span>.", cn: "她表现出很强的进取心。" }
            ],
            relatedWords: ["business", "company", "venture", "initiative"],
            tags: ["企业", "进取心", "名词", "六级", "雅思"]
        },
        {
            word: "enthusiasm",
            phonetic: "/ɪnˈθjuːziæzəm/",
            meanings: [
                { pos: "n.", definition: "热情，热忱" }
            ],
            homophone: {
                sound: "因(in)秀(xiu)子(zi)爱(ai)怎(zen)么(me)",
                tip: "「因」为「秀」才「子」「爱」怎「么」热情就怎么热情"
            },
            rootAnalysis: {
                parts: [
                    { part: "en-", meaning: "在...里面" },
                    { part: "thus", meaning: "神" },
                    { part: "-iasm", meaning: "名词后缀" }
                ],
                explanation: "en-在...里面，thus表示「神」（源自希腊语theos「神」），-iasm名词后缀。神在心中，充满热情。"
            },
            examples: [
                { en: "She shows great <span class='highlight'>enthusiasm</span> for learning.", cn: "她对学习表现出极大的热情。" },
                { en: "His <span class='highlight'>enthusiasm</span> is infectious.", cn: "他的热情具有感染力。" }
            ],
            relatedWords: ["passion", "eagerness", "zeal", "fervor"],
            tags: ["热情", "热忱", "名词", "六级", "雅思"]
        },
        {
            word: "environment",
            phonetic: "/ɪnˈvaɪrənmənt/",
            meanings: [
                { pos: "n.", definition: "环境，周围状况" }
            ],
            homophone: {
                sound: "因(en)外(vi)润(run)门(ment)",
                tip: "「因」为「外」面「润」湿，进门要小心，注意周围环境"
            },
            rootAnalysis: {
                parts: [
                    { part: "en-", meaning: "在...里面" },
                    { part: "viron", meaning: "周围" },
                    { part: "-ment", meaning: "名词后缀" }
                ],
                explanation: "en-表示「在...里面」，viron表示「周围」（源自法语virer「转弯」），-ment名词后缀。环绕在我们周围的一切就是环境。"
            },
            examples: [
                { en: "We should protect the <span class='highlight'>environment</span>.", cn: "我们应该保护环境。" },
                { en: "A good learning <span class='highlight'>environment</span> is important.", cn: "良好的学习环境很重要。" }
            ],
            relatedWords: ["surroundings", "atmosphere", "setting", "ecology"],
            tags: ["环境", "名词", "四级", "雅思"]
        },
        {
            word: "essential",
            phonetic: "/ɪˈsenʃl/",
            meanings: [
                { pos: "adj.", definition: "必要的，本质的" },
                { pos: "n.", definition: "要素，必需品" }
            ],
            homophone: {
                sound: "一(e)森(sen)秀(xiu)",
                tip: "「一」个「森」林「秀」丽的本质是必要的"
            },
            rootAnalysis: {
                parts: [
                    { part: "ess", meaning: "存在" },
                    { part: "-ent", meaning: "形容词后缀" },
                    { part: "-ial", meaning: "形容词后缀" }
                ],
                explanation: "ess表示「存在」（源自拉丁语esse「存在」），-ent和-ial形容词后缀。存在本身的，就是本质的、必要的。"
            },
            examples: [
                { en: "Water is <span class='highlight'>essential</span> for life.", cn: "水是生命必需的。" },
                { en: "What are the <span class='highlight'>essential</span> differences?", cn: "本质的区别是什么？" }
            ],
            relatedWords: ["necessary", "vital", "fundamental", "crucial"],
            tags: ["必要", "本质", "形容词", "四级", "雅思"]
        },
        {
            word: "establish",
            phonetic: "/ɪˈstæblɪʃ/",
            meanings: [
                { pos: "v.", definition: "建立，确立；证实" }
            ],
            homophone: {
                sound: "一(e)死(si)踏(ta)不(bu)离(li)石(shi)",
                tip: "「一」「死」「踏」「不」「离」「石」头地建立基业"
            },
            rootAnalysis: {
                parts: [
                    { part: "e-", meaning: "加强语气" },
                    { part: "stabl", meaning: "稳定" },
                    { part: "-ish", meaning: "动词后缀" }
                ],
                explanation: "e-加强语气，stabl表示「稳定」（源自拉丁语stabilis「稳定的」），-ish动词后缀。使稳定，就是建立。"
            },
            examples: [
                { en: "The company was <span class='highlight'>established</span> in 1990.", cn: "这家公司成立于1990年。" },
                { en: "We need to <span class='highlight'>establish</span> a good relationship.", cn: "我们需要建立良好的关系。" }
            ],
            relatedWords: ["set up", "found", "create", "build"],
            tags: ["建立", "确立", "动词", "四级", "雅思"]
        },
        {
            word: "evaluate",
            phonetic: "/ɪˈvæljueɪt/",
            meanings: [
                { pos: "v.", definition: "评估，评价" }
            ],
            homophone: {
                sound: "一(e)歪(wai)留(liu)姨(e)特(te)",
                tip: "「一」「歪」头「留」下「姨」「特」别的评价"
            },
            rootAnalysis: {
                parts: [
                    { part: "e-", meaning: "向外" },
                    { part: "valu", meaning: "价值" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "e-向外，valu表示「价值」（源自拉丁语valere「有价值」），-ate动词后缀。确定价值，就是评估。"
            },
            examples: [
                { en: "We need to <span class='highlight'>evaluate</span> the situation.", cn: "我们需要评估形势。" },
                { en: "The teacher will <span class='highlight'>evaluate</span> your performance.", cn: "老师会评价你的表现。" }
            ],
            relatedWords: ["assess", "judge", "appraise", "estimate"],
            tags: ["评估", "评价", "动词", "六级", "雅思"]
        },
        {
            word: "evident",
            phonetic: "/ˈevɪdənt/",
            meanings: [
                { pos: "adj.", definition: "明显的，显然的" }
            ],
            homophone: {
                sound: "爱(ai)为(wei)等(deng)特(te)",
                tip: "「爱」「为」「等」「特」别久是明显的事"
            },
            rootAnalysis: {
                parts: [
                    { part: "e-", meaning: "向外" },
                    { part: "vid", meaning: "看" },
                    { part: "-ent", meaning: "形容词后缀" }
                ],
                explanation: "e-向外，vid表示「看」（源自拉丁语videre「看」），-ent形容词后缀。看得出来的，就是明显的。"
            },
            examples: [
                { en: "It is <span class='highlight'>evident</span> that he is lying.", cn: "很明显他在撒谎。" },
                { en: "The <span class='highlight'>evident</span> truth cannot be denied.", cn: "明显的事实无法否认。" }
            ],
            relatedWords: ["obvious", "clear", "apparent", "plain"],
            tags: ["明显", "显然", "形容词", "六级", "雅思"]
        },
        {
            word: "evolve",
            phonetic: "/ɪˈvɒlv/",
            meanings: [
                { pos: "v.", definition: "进化，发展" }
            ],
            homophone: {
                sound: "一(e)我(wo)五(wu)",
                tip: "「一」个「我」经过「五」年进化"
            },
            rootAnalysis: {
                parts: [
                    { part: "e-", meaning: "向外" },
                    { part: "volv", meaning: "转动" },
                    { part: "-e", meaning: "动词后缀" }
                ],
                explanation: "e-向外，volv表示「转动」（源自拉丁语volvere「转动」），-e动词后缀。向外展开，就是进化、发展。"
            },
            examples: [
                { en: "The company has <span class='highlight'>evolved</span> over the years.", cn: "公司多年来不断发展。" },
                { en: "Humans <span class='highlight'>evolved</span> from apes.", cn: "人类从猿类进化而来。" }
            ],
            relatedWords: ["develop", "progress", "advance", "unfold"],
            tags: ["进化", "发展", "动词", "六级", "雅思"]
        },
        {
            word: "exaggerate",
            phonetic: "/ɪɡˈzædʒəreɪt/",
            meanings: [
                { pos: "v.", definition: "夸张，夸大" }
            ],
            homophone: {
                sound: "一(e)个(ge)在(zai)这(zhe)瑞(rui)特(te)",
                tip: "「一」个「在」「这」里的「瑞」士「特」别夸张"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "agger", meaning: "堆积" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "ex-超出，agger表示「堆积」（源自拉丁语aggerare「堆积」），-ate动词后缀。堆积过多，就是夸张。"
            },
            examples: [
                { en: "Don't <span class='highlight'>exaggerate</span> the problem.", cn: "不要夸大问题。" },
                { en: "He tends to <span class='highlight'>exaggerate</span> his achievements.", cn: "他倾向于夸大自己的成就。" }
            ],
            relatedWords: ["overstate", "magnify", "embellish"],
            tags: ["夸张", "夸大", "动词", "六级", "雅思"]
        },
        {
            word: "exceed",
            phonetic: "/ɪkˈsiːd/",
            meanings: [
                { pos: "v.", definition: "超过，超出" }
            ],
            homophone: {
                sound: "一(e)可(ke)西(xi)得(de)",
                tip: "「一」「可」以「西」边「得」到超过预期的结果"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "ceed", meaning: "走" }
                ],
                explanation: "ex-向外，ceed表示「走」（源自拉丁语cedere「走」）。走到外面去，就是超过。"
            },
            examples: [
                { en: "The cost <span class='highlight'>exceeded</span> our budget.", cn: "成本超出了我们的预算。" },
                { en: "His performance <span class='highlight'>exceeded</span> expectations.", cn: "他的表现超出了预期。" }
            ],
            relatedWords: ["surpass", "go beyond", "outstrip", "overtake"],
            tags: ["超过", "超出", "动词", "六级", "雅思"]
        },
        {
            word: "excellent",
            phonetic: "/ˈeksələnt/",
            meanings: [
                { pos: "adj.", definition: "优秀的，杰出的" }
            ],
            homophone: {
                sound: "爱(ex)色(se)冷(lent)",
                tip: "「爱」上这「色」彩虽然「冷」酷，但确实优秀"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "cel", meaning: "上升" },
                    { part: "-lent", meaning: "形容词后缀" }
                ],
                explanation: "ex-表示「向外」，cel表示「上升」（源自拉丁语celsus「高」），-lent形容词后缀。高出一般的，就是优秀的。"
            },
            examples: [
                { en: "Your work is <span class='highlight'>excellent</span>.", cn: "你的工作非常出色。" },
                { en: "She is an <span class='highlight'>excellent</span> teacher.", cn: "她是一位优秀的老师。" }
            ],
            relatedWords: ["outstanding", "superb", "magnificent", "splendid"],
            tags: ["优秀", "杰出", "形容词", "四级", "雅思"]
        },
        {
            word: "exceptional",
            phonetic: "/ɪkˈsepʃənl/",
            meanings: [
                { pos: "adj.", definition: "例外的，异常的；杰出的" }
            ],
            homophone: {
                sound: "一(e)可(ke)色(se)破(po)神(shen)搜(sou)",
                tip: "「一」「可」以「色」「破」「神」「搜」到的是例外的"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "cept", meaning: "拿" },
                    { part: "-ion", meaning: "名词后缀" },
                    { part: "-al", meaning: "形容词后缀" }
                ],
                explanation: "ex-向外，cept表示「拿」（源自拉丁语capere「拿」），-ion和-al后缀。被拿出去的，就是例外的。"
            },
            examples: [
                { en: "She has <span class='highlight'>exceptional</span> talent.", cn: "她有非凡的才华。" },
                { en: "This is an <span class='highlight'>exceptional</span> case.", cn: "这是一个例外情况。" }
            ],
            relatedWords: ["extraordinary", "remarkable", "outstanding", "unusual"],
            tags: ["例外", "杰出", "形容词", "六级", "雅思"]
        },
        {
            word: "exhaust",
            phonetic: "/ɪɡˈzɔːst/",
            meanings: [
                { pos: "v.", definition: "使筋疲力尽；耗尽" },
                { pos: "n.", definition: "废气" }
            ],
            homophone: {
                sound: "一(e)个(ge)早(zao)死(si)特(te)",
                tip: "「一」个「早」「死」「特」别快的人，筋疲力尽"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "haust", meaning: "抽取" }
                ],
                explanation: "ex-向外，haust表示「抽取」（源自拉丁语haurire「抽取」）。抽干，就是耗尽、使筋疲力尽。"
            },
            examples: [
                { en: "The journey <span class='highlight'>exhausted</span> him.", cn: "旅途使他筋疲力尽。" },
                { en: "We have <span class='highlight'>exhausted</span> all possibilities.", cn: "我们已经穷尽了所有可能性。" }
            ],
            relatedWords: ["tire", "drain", "wear out", "deplete"],
            tags: ["筋疲力尽", "耗尽", "动词", "六级", "雅思"]
        },
        {
            word: "expand",
            phonetic: "/ɪkˈspænd/",
            meanings: [
                { pos: "v.", definition: "扩大，扩张" }
            ],
            homophone: {
                sound: "一(e)可(ke)斯(si)盼(pan)的(de)",
                tip: "「一」「可」以「斯」「盼」「的」扩大希望"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "pand", meaning: "展开" }
                ],
                explanation: "ex-向外，pand表示「展开」（源自拉丁语pandere「展开」）。向外展开，就是扩大。"
            },
            examples: [
                { en: "The company plans to <span class='highlight'>expand</span> its business.", cn: "公司计划扩大业务。" },
                { en: "Metals <span class='highlight'>expand</span> when heated.", cn: "金属受热膨胀。" }
            ],
            relatedWords: ["enlarge", "extend", "grow", "spread"],
            tags: ["扩大", "扩张", "动词", "四级", "雅思"]
        },
        {
            word: "expectation",
            phonetic: "/ˌekspekˈteɪʃn/",
            meanings: [
                { pos: "n.", definition: "期望，预期" }
            ],
            homophone: {
                sound: "一(e)可(ke)斯(si)拍(pai)可(ke)神(shen)",
                tip: "「一」「可」以「斯」「拍」「可」「神」的期望"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "pect", meaning: "看" },
                    { part: "-ation", meaning: "名词后缀" }
                ],
                explanation: "ex-向外，pect表示「看」（源自拉丁语spectare「看」），-ation名词后缀。向外看，期待未来，就是期望。"
            },
            examples: [
                { en: "The result exceeded our <span class='highlight'>expectations</span>.", cn: "结果超出了我们的预期。" },
                { en: "He has high <span class='highlight'>expectations</span> for his children.", cn: "他对孩子们期望很高。" }
            ],
            relatedWords: ["hope", "anticipation", "prospect", " outlook"],
            tags: ["期望", "预期", "名词", "四级", "雅思"]
        },
        {
            word: "expertise",
            phonetic: "/ˌekspɜːˈtiːz/",
            meanings: [
                { pos: "n.", definition: "专业知识，专长" }
            ],
            homophone: {
                sound: "爱(ai)可(ke)斯(si)拍(pai)替(ti)子(zi)",
                tip: "「爱」「可」「斯」「拍」「替」「子」是专业知识"
            },
            rootAnalysis: {
                parts: [
                    { part: "expert", meaning: "专家" },
                    { part: "-ise", meaning: "名词后缀" }
                ],
                explanation: "expert表示「专家」（源自拉丁语expertus「有经验的」），-ise名词后缀。专家所具有的，就是专业知识。"
            },
            examples: [
                { en: "She has considerable <span class='highlight'>expertise</span> in this field.", cn: "她在这一领域有丰富的专业知识。" },
                { en: "We need your <span class='highlight'>expertise</span>.", cn: "我们需要你的专业知识。" }
            ],
            relatedWords: ["skill", "knowledge", "know-how", "proficiency"],
            tags: ["专业知识", "专长", "名词", "六级", "雅思"]
        },
        {
            word: "explicit",
            phonetic: "/ɪkˈsplɪsɪt/",
            meanings: [
                { pos: "adj.", definition: "明确的，清楚的" }
            ],
            homophone: {
                sound: "一(e)可(ke)斯(si)普(pu)里(li)西(xi)特(te)",
                tip: "「一」「可」「斯」「普」「里」「西」「特」别明确"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "plic", meaning: "折叠" },
                    { part: "-it", meaning: "形容词后缀" }
                ],
                explanation: "ex-向外，plic表示「折叠」（源自拉丁语plicare「折叠」），-it形容词后缀。展开的，就是明确的。"
            },
            examples: [
                { en: "He gave <span class='highlight'>explicit</span> instructions.", cn: "他给出了明确的指示。" },
                { en: "The contract was <span class='highlight'>explicit</span> about the terms.", cn: "合同对条款有明确规定。" }
            ],
            relatedWords: ["clear", "definite", "precise", "direct"],
            tags: ["明确", "清楚", "形容词", "六级", "雅思"]
        },
        {
            word: "exploit",
            phonetic: "/ɪkˈsplɔɪt/",
            meanings: [
                { pos: "v.", definition: "利用，剥削；开发" },
                { pos: "n.", definition: "英勇的事迹" }
            ],
            homophone: {
                sound: "一(e)可(ke)斯(si)普(pu)罗(luo)特(te)",
                tip: "「一」「可」「斯」「普」「罗」伯特英勇的事迹被利用"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "ploit", meaning: "折叠" }
                ],
                explanation: "ex-向外，ploit源自拉丁语plicare「折叠」。展开利用，就是开发、利用。"
            },
            examples: [
                { en: "We should <span class='highlight'>exploit</span> our advantages.", cn: "我们应该利用我们的优势。" },
                { en: "The workers were <span class='highlight'>exploited</span> by the factory owner.", cn: "工人们被工厂主剥削。" }
            ],
            relatedWords: ["utilize", "use", "take advantage of"],
            tags: ["利用", "剥削", "动词", "六级", "雅思"]
        },
        {
            word: "explore",
            phonetic: "/ɪkˈsplɔːr/",
            meanings: [
                { pos: "v.", definition: "探索，探究" }
            ],
            homophone: {
                sound: "一(e)可(ke)斯(si)普(pu)罗(luo)",
                tip: "「一」「可」以「斯」「普」「罗」斯探索新大陆"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "plor", meaning: "哭泣、叫喊" }
                ],
                explanation: "ex-向外，plor表示「哭泣、叫喊」（源自拉丁语plorare「叫喊」）。向外搜寻，就是探索。"
            },
            examples: [
                { en: "We need to <span class='highlight'>explore</span> new possibilities.", cn: "我们需要探索新的可能性。" },
                { en: "Scientists are <span class='highlight'>exploring</span> the ocean depths.", cn: "科学家们正在探索海洋深处。" }
            ],
            relatedWords: ["investigate", "examine", "search", "discover"],
            tags: ["探索", "探究", "动词", "四级", "雅思"]
        },
        {
            word: "expose",
            phonetic: "/ɪkˈspəʊz/",
            meanings: [
                { pos: "v.", definition: "暴露，揭露；使曝光" }
            ],
            homophone: {
                sound: "一(e)可(ke)斯(si)剖(pou)子(zi)",
                tip: "「一」「可」以「斯」「剖」「子」宫暴露真相"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "pos", meaning: "放置" }
                ],
                explanation: "ex-向外，pos表示「放置」（源自拉丁语ponere「放置」）。放到外面，就是暴露。"
            },
            examples: [
                { en: "The investigation <span class='highlight'>exposed</span> the truth.", cn: "调查揭露了真相。" },
                { en: "Don't <span class='highlight'>expose</span> your skin to the sun.", cn: "不要让皮肤暴露在阳光下。" }
            ],
            relatedWords: ["reveal", "uncover", "disclose", "show"],
            tags: ["暴露", "揭露", "动词", "六级", "雅思"]
        },
        {
            word: "extend",
            phonetic: "/ɪkˈstend/",
            meanings: [
                { pos: "v.", definition: "延伸，扩大；给予" }
            ],
            homophone: {
                sound: "一(e)可(ke)斯(si)疼(teng)的(de)",
                tip: "「一」「可」「斯」「疼」「的」伤口延伸很长"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "tend", meaning: "伸展" }
                ],
                explanation: "ex-向外，tend表示「伸展」（源自拉丁语tendere「伸展」）。向外伸展，就是延伸。"
            },
            examples: [
                { en: "The road <span class='highlight'>extends</span> for miles.", cn: "这条路延伸了数英里。" },
                { en: "We would like to <span class='highlight'>extend</span> our welcome.", cn: "我们要表达我们的欢迎。" }
            ],
            relatedWords: ["expand", "lengthen", "stretch", "prolong"],
            tags: ["延伸", "扩大", "动词", "四级", "雅思"]
        },
        {
            word: "extensive",
            phonetic: "/ɪkˈstensɪv/",
            meanings: [
                { pos: "adj.", definition: "广泛的，大量的" }
            ],
            homophone: {
                sound: "一(e)可(ke)斯(si)天(tian)西(xi)五(wu)",
                tip: "「一」「可」「斯」「天」「西」「五」行广泛的范围"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "tens", meaning: "伸展" },
                    { part: "-ive", meaning: "形容词后缀" }
                ],
                explanation: "ex-向外，tens表示「伸展」（源自拉丁语tendere「伸展」），-ive形容词后缀。伸展很广的，就是广泛的。"
            },
            examples: [
                { en: "He has <span class='highlight'>extensive</span> knowledge.", cn: "他有广博的知识。" },
                { en: "The damage was <span class='highlight'>extensive</span>.", cn: "损失很严重。" }
            ],
            relatedWords: ["widespread", "broad", "comprehensive", "vast"],
            tags: ["广泛", "大量", "形容词", "六级", "雅思"]
        },
        {
            word: "external",
            phonetic: "/ɪkˈstɜːnl/",
            meanings: [
                { pos: "adj.", definition: "外部的，外面的" }
            ],
            homophone: {
                sound: "一(e)可(ke)斯(si)特(te)诺(nuo)",
                tip: "「一」「可」「斯」「特」「诺」贝尔奖来自外部"
            },
            rootAnalysis: {
                parts: [
                    { part: "exter", meaning: "外面" },
                    { part: "-al", meaning: "形容词后缀" }
                ],
                explanation: "exter表示「外面」（源自拉丁语exter「外面的」），-al形容词后缀。在外面的，就是外部的。"
            },
            examples: [
                { en: "The <span class='highlight'>external</span> environment is changing.", cn: "外部环境正在变化。" },
                { en: "External factors influenced the decision.", cn: "外部因素影响了这个决定。" }
            ],
            relatedWords: ["outside", "outer", "exterior", "foreign"],
            tags: ["外部", "外面", "形容词", "六级", "雅思"]
        },
        {
            word: "extinct",
            phonetic: "/ɪkˈstɪŋkt/",
            meanings: [
                { pos: "adj.", definition: "灭绝的，消失的" }
            ],
            homophone: {
                sound: "一(e)可(ke)斯(si)听(ting)可(ke)特(te)",
                tip: "「一」「可」「斯」「听」「可」「特」别的物种灭绝了"
            },
            rootAnalysis: {
                parts: [
                    { part: "ex-", meaning: "向外" },
                    { part: "tinct", meaning: "刺、熄灭" }
                ],
                explanation: "ex-向外，tinct表示「刺、熄灭」（源自拉丁语stinguere「熄灭」）。完全熄灭的，就是灭绝的。"
            },
            examples: [
                { en: "Dinosaurs are <span class='highlight'>extinct</span>.", cn: "恐龙已经灭绝了。" },
                { en: "This species is in danger of becoming <span class='highlight'>extinct</span>.", cn: "这个物种有灭绝的危险。" }
            ],
            relatedWords: ["vanished", "gone", "dead", "nonexistent"],
            tags: ["灭绝", "消失", "形容词", "六级", "雅思"]
        },
        // ========== F ==========
        {
            word: "facilitate",
            phonetic: "/fəˈsɪlɪteɪt/",
            meanings: [
                { pos: "v.", definition: "促进，使便利" }
            ],
            homophone: {
                sound: "发(fa)西(xi)里(li)特(te)",
                tip: "「发」现「西」边「里」面「特」别便利"
            },
            rootAnalysis: {
                parts: [
                    { part: "facil", meaning: "容易" },
                    { part: "-itate", meaning: "动词后缀" }
                ],
                explanation: "facil表示「容易」（源自拉丁语facilis「容易」），-itate动词后缀。使变得容易，就是促进、使便利。"
            },
            examples: [
                { en: "The new system will <span class='highlight'>facilitate</span> our work.", cn: "新系统将便利我们的工作。" },
                { en: "Technology <span class='highlight'>facilitates</span> communication.", cn: "技术促进了沟通。" }
            ],
            relatedWords: ["help", "assist", "ease", "promote"],
            tags: ["促进", "便利", "动词", "雅思"]
        },
        {
            word: "factor",
            phonetic: "/ˈfæktər/",
            meanings: [
                { pos: "n.", definition: "因素，要素" }
            ],
            homophone: {
                sound: "发(fa)可(ke)特(te)",
                tip: "「发」现「可」以「特」别成为因素"
            },
            rootAnalysis: {
                parts: [
                    { part: "fact", meaning: "做" },
                    { part: "-or", meaning: "名词后缀" }
                ],
                explanation: "fact表示「做」（源自拉丁语facere「做」），-or名词后缀。做出的事情，就是因素。"
            },
            examples: [
                { en: "There are many <span class='highlight'>factors</span> to consider.", cn: "有很多因素需要考虑。" },
                { en: "Price is a key <span class='highlight'>factor</span>.", cn: "价格是一个关键因素。" }
            ],
            relatedWords: ["element", "component", "aspect", "cause"],
            tags: ["因素", "要素", "名词", "四级", "雅思"]
        },
        {
            word: "feasible",
            phonetic: "/ˈfiːzəbl/",
            meanings: [
                { pos: "adj.", definition: "可行的，可能的" }
            ],
            homophone: {
                sound: "非(fei)子(zi)伯(bo)",
                tip: "「非」洲「子」爵「伯」伯的计划是可行的"
            },
            rootAnalysis: {
                parts: [
                    { part: "feas", meaning: "做" },
                    { part: "-ible", meaning: "可...的" }
                ],
                explanation: "feas表示「做」（源自拉丁语facere「做」），-ible表示「可...的」。可以做到的，就是可行的。"
            },
            examples: [
                { en: "The plan is technically <span class='highlight'>feasible</span>.", cn: "这个计划在技术上是可行的。" },
                { en: "It is not <span class='highlight'>feasible</span> to continue.", cn: "继续下去是不可行的。" }
            ],
            relatedWords: ["possible", "practical", "viable", "workable"],
            tags: ["可行", "可能", "形容词", "六级", "雅思"]
        },
        {
            word: "flexible",
            phonetic: "/ˈfleksəbl/",
            meanings: [
                { pos: "adj.", definition: "灵活的，可弯曲的" }
            ],
            homophone: {
                sound: "弗(fu)来(lai)可(ke)色(se)伯(bo)",
                tip: "「弗」莱「可」以「色」「伯」伯那样灵活"
            },
            rootAnalysis: {
                parts: [
                    { part: "flex", meaning: "弯曲" },
                    { part: "-ible", meaning: "可...的" }
                ],
                explanation: "flex表示「弯曲」（源自拉丁语flectere「弯曲」），-ible表示「可...的」。可以弯曲的，就是灵活的。"
            },
            examples: [
                { en: "We need a <span class='highlight'>flexible</span> approach.", cn: "我们需要灵活的方法。" },
                { en: "The schedule is quite <span class='highlight'>flexible</span>.", cn: "时间表相当灵活。" }
            ],
            relatedWords: ["adaptable", "adjustable", "elastic", "versatile"],
            tags: ["灵活", "可弯曲", "形容词", "四级", "雅思"]
        },
        {
            word: "fluctuate",
            phonetic: "/ˈflʌktʃueɪt/",
            meanings: [
                { pos: "v.", definition: "波动，起伏" }
            ],
            homophone: {
                sound: "弗(fu)拉(la)可(ke)吹(chui)姨(e)特(te)",
                tip: "「弗」拉明戈「可」以「吹」「姨」「特」别波动"
            },
            rootAnalysis: {
                parts: [
                    { part: "fluctu", meaning: "波浪" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "fluctu表示「波浪」（源自拉丁语fluctus「波浪」），-ate动词后缀。像波浪一样起伏，就是波动。"
            },
            examples: [
                { en: "Prices <span class='highlight'>fluctuate</span> according to demand.", cn: "价格随需求波动。" },
                { en: "The temperature <span class='highlight'>fluctuates</span> greatly.", cn: "温度波动很大。" }
            ],
            relatedWords: ["vary", "swing", "oscillate", "change"],
            tags: ["波动", "起伏", "动词", "六级", "雅思"]
        },
        {
            word: "fluent",
            phonetic: "/ˈfluːənt/",
            meanings: [
                { pos: "adj.", definition: "流利的，流畅的" }
            ],
            homophone: {
                sound: "弗(fu)路(lu)恩(en)特(te)",
                tip: "「弗」莱走在「路」上「恩」「特」别流利地说英语"
            },
            rootAnalysis: {
                parts: [
                    { part: "flu", meaning: "流动" },
                    { part: "-ent", meaning: "形容词后缀" }
                ],
                explanation: "flu表示「流动」（源自拉丁语fluere「流动」），-ent形容词后缀。像水一样流动的，就是流利的。"
            },
            examples: [
                { en: "She is <span class='highlight'>fluent</span> in English.", cn: "她英语流利。" },
                { en: "He speaks <span class='highlight'>fluent</span> French.", cn: "他法语说得很流利。" }
            ],
            relatedWords: ["smooth", "effortless", "articulate"],
            tags: ["流利", "流畅", "形容词", "四级", "雅思"]
        },
        {
            word: "focus",
            phonetic: "/ˈfəʊkəs/",
            meanings: [
                { pos: "n.", definition: "焦点，重点" },
                { pos: "v.", definition: "集中，聚焦" }
            ],
            homophone: {
                sound: "佛(fo)可(ke)死(si)",
                tip: "「佛」祖「可」以「死」盯着焦点"
            },
            rootAnalysis: {
                parts: [
                    { part: "foc", meaning: "炉灶" },
                    { part: "-us", meaning: "名词后缀" }
                ],
                explanation: "foc表示「炉灶」（源自拉丁语focus「炉灶」），-us名词后缀。炉灶是家的中心，引申为焦点。"
            },
            examples: [
                { en: "The <span class='highlight'>focus</span> is on quality.", cn: "重点是质量。" },
                { en: "Please <span class='highlight'>focus</span> on your work.", cn: "请专注于你的工作。" }
            ],
            relatedWords: ["center", "concentrate", "highlight"],
            tags: ["焦点", "集中", "名词", "动词", "四级", "雅思"]
        },
        {
            word: "formulate",
            phonetic: "/ˈfɔːmjuleɪt/",
            meanings: [
                { pos: "v.", definition: "制定，规划；系统阐述" }
            ],
            homophone: {
                sound: "佛(fo)谬(miu)类(lei)特(te)",
                tip: "「佛」教「谬」论的「类」「特」别需要制定规则"
            },
            rootAnalysis: {
                parts: [
                    { part: "formul", meaning: "形式、公式" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "formul表示「形式、公式」（源自拉丁语formula「公式」），-ate动词后缀。形成公式，就是制定。"
            },
            examples: [
                { en: "We need to <span class='highlight'>formulate</span> a plan.", cn: "我们需要制定一个计划。" },
                { en: "He <span class='highlight'>formulated</span> a new theory.", cn: "他提出了一个新理论。" }
            ],
            relatedWords: ["develop", "devise", "create", "draft"],
            tags: ["制定", "规划", "动词", "六级", "雅思"]
        },
        {
            word: "foundation",
            phonetic: "/faʊnˈdeɪʃn/",
            meanings: [
                { pos: "n.", definition: "基础，根基；基金会" }
            ],
            homophone: {
                sound: "方(fang)得(de)神(shen)",
                tip: "「方」向「得」到「神」的帮助，打好基础"
            },
            rootAnalysis: {
                parts: [
                    { part: "found", meaning: "建立" },
                    { part: "-ation", meaning: "名词后缀" }
                ],
                explanation: "found表示「建立」（源自拉丁语fundare「建立」），-ation名词后缀。建立的基础，就是根基。"
            },
            examples: [
                { en: "Education is the <span class='highlight'>foundation</span> of success.", cn: "教育是成功的基础。" },
                { en: "The <span class='highlight'>foundation</span> was established in 1990.", cn: "这个基金会成立于1990年。" }
            ],
            relatedWords: ["basis", "base", "groundwork", "cornerstone"],
            tags: ["基础", "根基", "名词", "四级", "雅思"]
        },
        {
            word: "fragment",
            phonetic: "/ˈfræɡmənt/",
            meanings: [
                { pos: "n.", definition: "碎片，片段" },
                { pos: "v.", definition: "使成碎片" }
            ],
            homophone: {
                sound: "弗(fu)瑞(rui)个(ge)门(men)特(te)",
                tip: "「弗」「瑞」有「个」「门」「特」别容易变成碎片"
            },
            rootAnalysis: {
                parts: [
                    { part: "frag", meaning: "打破" },
                    { part: "-ment", meaning: "名词后缀" }
                ],
                explanation: "frag表示「打破」（源自拉丁语frangere「打破」），-ment名词后缀。打破后的东西，就是碎片。"
            },
            examples: [
                { en: "I found a <span class='highlight'>fragment</span> of the vase.", cn: "我发现了花瓶的碎片。" },
                { en: "This is only a <span class='highlight'>fragment</span> of the story.", cn: "这只是故事的一个片段。" }
            ],
            relatedWords: ["piece", "part", "shard", "portion"],
            tags: ["碎片", "片段", "名词", "六级", "雅思"]
        },
        {
            word: "frequent",
            phonetic: "/ˈfriːkwənt/",
            meanings: [
                { pos: "adj.", definition: "频繁的，经常的" },
                { pos: "v.", definition: "常去" }
            ],
            homophone: {
                sound: "弗(fu)瑞(rui)困(kun)特(te)",
                tip: "「弗」「瑞」经「困」「特」别频繁地睡觉"
            },
            rootAnalysis: {
                parts: [
                    { part: "frequ", meaning: "拥挤" },
                    { part: "-ent", meaning: "形容词后缀" }
                ],
                explanation: "frequ表示「拥挤」（源自拉丁语frequens「拥挤的」），-ent形容词后缀。人多的地方，就是经常去的。"
            },
            examples: [
                { en: "He is a <span class='highlight'>frequent</span> visitor.", cn: "他是常客。" },
                { en: "Earthquakes are <span class='highlight'>frequent</span> in this area.", cn: "这个地区地震频繁。" }
            ],
            relatedWords: ["common", "regular", "often", "repeated"],
            tags: ["频繁", "经常", "形容词", "四级", "雅思"]
        },
        {
            word: "fulfill",
            phonetic: "/fʊlˈfɪl/",
            meanings: [
                { pos: "v.", definition: "履行，实现；满足" }
            ],
            homophone: {
                sound: "富(fu)尔(er)非(fei)欧(ou)",
                tip: "「富」「尔」「非」「欧」洲人实现了梦想"
            },
            rootAnalysis: {
                parts: [
                    { part: "ful", meaning: "满" },
                    { part: "fill", meaning: "填满" }
                ],
                explanation: "ful表示「满」（源自full「满的」），fill表示「填满」。填满了，就是实现、满足。"
            },
            examples: [
                { en: "He <span class='highlight'>fulfilled</span> his promise.", cn: "他履行了诺言。" },
                { en: "This job <span class='highlight'>fulfills</span> my expectations.", cn: "这份工作满足了我的期望。" }
            ],
            relatedWords: ["complete", "accomplish", "achieve", "satisfy"],
            tags: ["履行", "实现", "动词", "四级", "雅思"]
        },
        {
            word: "fundamental",
            phonetic: "/ˌfʌndəˈmentl/",
            meanings: [
                { pos: "adj.", definition: "根本的，基本的" },
                { pos: "n.", definition: "基本原则" }
            ],
            homophone: {
                sound: "放(fang)得(de)门(men)透(tou)",
                tip: "「放」「得」「门」「透」光是最基本的要求"
            },
            rootAnalysis: {
                parts: [
                    { part: "fund", meaning: "基础" },
                    { part: "-ment", meaning: "名词后缀" },
                    { part: "-al", meaning: "形容词后缀" }
                ],
                explanation: "fund表示「基础」（源自拉丁语fundamentum「地基」），-ment和-al后缀。在基础上的，就是根本的。"
            },
            examples: [
                { en: "Freedom is a <span class='highlight'>fundamental</span> right.", cn: "自由是一项基本权利。" },
                { en: "We need to understand the <span class='highlight'>fundamentals</span>.", cn: "我们需要理解基本原则。" }
            ],
            relatedWords: ["basic", "essential", "primary", "foundational"],
            tags: ["根本", "基本", "形容词", "六级", "雅思"]
        },
        // ========== G ==========
        {
            word: "generate",
            phonetic: "/ˈdʒenəreɪt/",
            meanings: [
                { pos: "v.", definition: "产生，生成" }
            ],
            homophone: {
                sound: "这(zhe)呢(ne)瑞(rui)特(te)",
                tip: "「这」「呢」「瑞」「特」别能产生能量"
            },
            rootAnalysis: {
                parts: [
                    { part: "gener", meaning: "生产、种类" },
                    { part: "-ate", meaning: "动词后缀" }
                ],
                explanation: "gener表示「生产、种类」（源自拉丁语generare「生产」），-ate动词后缀。生产出来，就是产生。"
            },
            examples: [
                { en: "The plant <span class='highlight'>generates</span> electricity.", cn: "这家工厂发电。" },
                { en: "This <span class='highlight'>generates</span> a lot of interest.", cn: "这引起了很大兴趣。" }
            ],
            relatedWords: ["produce", "create", "make", "cause"],
            tags: ["产生", "生成", "动词", "四级", "雅思"]
        },
        {
            word: "genuine",
            phonetic: "/ˈdʒenjuɪn/",
            meanings: [
                { pos: "adj.", definition: "真正的，真诚的" }
            ],
            homophone: {
                sound: "这(zhe)牛(niu)一(yi)恩(en)",
                tip: "「这」「牛」「一」「恩」情是真诚的"
            },
            rootAnalysis: {
                parts: [
                    { part: "genu", meaning: "膝盖、出生" },
                    { part: "-ine", meaning: "形容词后缀" }
                ],
                explanation: "genu表示「膝盖、出生」（源自拉丁语genu「膝盖」，古人认孩子时把其放在膝盖上），-ine形容词后缀。出生时就是真的，真正的。"
            },
            examples: [
                { en: "Is this a <span class='highlight'>genuine</span> diamond?", cn: "这是真钻石吗？" },
                { en: "He showed <span class='highlight'>genuine</span> concern.", cn: "他表现出真诚的关心。" }
            ],
            relatedWords: ["real", "authentic", "true", "sincere"],
            tags: ["真正", "真诚", "形容词", "六级", "雅思"]
        },
        {
            word: "global",
            phonetic: "/ˈɡləʊbl/",
            meanings: [
                { pos: "adj.", definition: "全球的，全面的" }
            ],
            homophone: {
                sound: "格(ge)罗(luo)伯(bo)",
                tip: "「格」「罗」「伯」伯看问题很全面"
            },
            rootAnalysis: {
                parts: [
                    { part: "glob", meaning: "球" },
                    { part: "-al", meaning: "形容词后缀" }
                ],
                explanation: "glob表示「球」（源自拉丁语globus「球」），-al形容词后缀。整个球的，就是全球的。"
            },
            examples: [
                { en: "This is a <span class='highlight'>global</span> problem.", cn: "这是一个全球性问题。" },
                { en: "We need a <span class='highlight'>global</span> perspective.", cn: "我们需要全球视野。" }
            ],
            relatedWords: ["worldwide", "international", "universal", "comprehensive"],
            tags: ["全球", "全面", "形容词", "四级", "雅思"]
        },
        {
            word: "gradual",
            phonetic: "/ˈɡrædʒuəl/",
            meanings: [
                { pos: "adj.", definition: "逐渐的，逐步的" }
            ],
            homophone: {
                sound: "格(ge)瑞(rui)久(jiu)欧(ou)",
                tip: "「格」「瑞」过了很「久」「欧」才逐渐完成"
            },
            rootAnalysis: {
                parts: [
                    { part: "grad", meaning: "步" },
                    { part: "-ual", meaning: "形容词后缀" }
                ],
                explanation: "grad表示「步」（源自拉丁语gradus「步」），-ual形容词后缀。一步一步的，就是逐渐的。"
            },
            examples: [
                { en: "There has been a <span class='highlight'>gradual</span> improvement.", cn: "有了逐渐的改善。" },
                { en: "The change was <span class='highlight'>gradual</span>.", cn: "变化是逐步的。" }
            ],
            relatedWords: ["progressive", "steady", "slow", "incremental"],
            tags: ["逐渐", "逐步", "形容词", "六级", "雅思"]
        },
        {
            word: "guarantee",
            phonetic: "/ˌɡærənˈtiː/",
            meanings: [
                { pos: "v.", definition: "保证，担保" },
                { pos: "n.", definition: "保证，担保书" }
            ],
            homophone: {
                sound: "该(gai)人(ren)提(ti)",
                tip: "「该」「人」「提」出保证"
            },
            rootAnalysis: {
                parts: [
                    { part: "guarant", meaning: "保证" },
                    { part: "-ee", meaning: "名词后缀" }
                ],
                explanation: "guarant源自古法语garant「保证」，-ee名词后缀。做出保证，就是保证。"
            },
            examples: [
                { en: "I can <span class='highlight'>guarantee</span> that it will work.", cn: "我可以保证它会有效。" },
                { en: "The product comes with a <span class='highlight'>guarantee</span>.", cn: "这个产品有保修。" }
            ],
            relatedWords: ["promise", "assure", "warrant", "pledge"],
            tags: ["保证", "担保", "动词", "四级", "雅思"]
        }
    ]
};

// 词根词缀数据库
const rootsDatabase = {
    prefixes: [
        { prefix: "un-", meaning: "不，相反", examples: ["unhappy", "unlock", "unfair"] },
        { prefix: "re-", meaning: "再，又", examples: ["return", "repeat", "rewrite"] },
        { prefix: "pre-", meaning: "在...之前", examples: ["predict", "prevent", "prepare"] },
        { prefix: "dis-", meaning: "不，分离", examples: ["disagree", "disappear", "discover"] },
        { prefix: "mis-", meaning: "错误地", examples: ["misunderstand", "mistake", "misuse"] },
        { prefix: "im-/in-", meaning: "不，无", examples: ["impossible", "incorrect", "invisible"] },
        { prefix: "over-", meaning: "过度", examples: ["overwork", "overeat", "oversleep"] },
        { prefix: "inter-", meaning: "在...之间", examples: ["international", "internet", "interview"] },
        { prefix: "trans-", meaning: "跨越，转移", examples: ["transport", "translate", "transform"] },
        { prefix: "ex-", meaning: "向外", examples: ["export", "exit", "explain"] }
    ],
    suffixes: [
        { suffix: "-tion/-sion", meaning: "名词后缀，表示行为或状态", examples: ["action", "decision", "education"] },
        { suffix: "-ment", meaning: "名词后缀，表示结果或状态", examples: ["development", "movement", "agreement"] },
        { suffix: "-ness", meaning: "名词后缀，表示性质或状态", examples: ["happiness", "darkness", "kindness"] },
        { suffix: "-able/-ible", meaning: "形容词后缀，可...的", examples: ["possible", "comfortable", "available"] },
        { suffix: "-ful", meaning: "形容词后缀，充满...的", examples: ["beautiful", "helpful", "careful"] },
        { suffix: "-less", meaning: "形容词后缀，无...的", examples: ["homeless", "careless", "endless"] },
        { suffix: "-ly", meaning: "副词后缀", examples: ["quickly", "carefully", "happily"] },
        { suffix: "-er/-or", meaning: "名词后缀，表示人", examples: ["teacher", "doctor", "writer"] },
        { suffix: "-ive", meaning: "形容词后缀，有...性质的", examples: ["active", "creative", "positive"] },
        { suffix: "-ous", meaning: "形容词后缀，有...的", examples: ["famous", "dangerous", "curious"] }
    ],
    roots: [
        { root: "port", meaning: "携带，运送", examples: ["import", "export", "transport", "report"] },
        { root: "dict", meaning: "说，断言", examples: ["dictionary", "predict", "dictate"] },
        { root: "spect", meaning: "看", examples: ["inspect", "respect", "prospect"] },
        { root: "form", meaning: "形状，形式", examples: ["reform", "inform", "transform"] },
        { root: "tract", meaning: "拉，拖", examples: ["attract", "contract", "extract"] },
        { root: "ject", meaning: "投，掷", examples: ["project", "reject", "inject"] },
        { root: "duc/duct", meaning: "引导", examples: ["educate", "conduct", "produce"] },
        { root: "scrib/script", meaning: "写", examples: ["describe", "prescribe", "script"] },
        { root: "cred", meaning: "相信", examples: ["credit", "incredible", "credibility"] },
        { root: "struct", meaning: "建造", examples: ["structure", "construct", "instruct"] }
    ]
};

// 常见意思对应的单词映射
const meaningToWords = {
    "放弃": ["abandon", "give up", "quit", "surrender"],
    "美丽": ["beautiful", "pretty", "gorgeous", "attractive"],
    "成功": ["success", "achieve", "accomplish", "victory"],
    "重要": ["important", "significant", "crucial", "essential"],
    "知识": ["knowledge", "wisdom", "learning", "information"],
    "机会": ["opportunity", "chance", "possibility", "prospect"],
    "环境": ["environment", "surroundings", "atmosphere", "setting"],
    "经验": ["experience", "practice", "skill", "expertise"],
    "沟通": ["communication", "interaction", "contact", "exchange"],
    "决定": ["determine", "decide", "resolve", "conclude"],
    "教育": ["education", "teaching", "learning", "training"],
    "政府": ["government", "administration", "authority", "state"],
    "技术": ["technology", "technique", "skill", "engineering"],
    "发展": ["development", "growth", "progress", "advancement"],
    "国际": ["international", "global", "worldwide", "universal"],
    "信息": ["information", "data", "news", "message"],
    "理解": ["understand", "comprehend", "grasp", "realize"],
    "不同": ["different", "various", "diverse", "distinct"],
    "挑战": ["challenge", "test", "trial", "dare"],
    "信心": ["confidence", "faith", "trust", "belief"],
    "推荐": ["recommend", "suggest", "advise", "propose"],
    "优秀": ["excellent", "outstanding", "superb", "brilliant"],
    "独立": ["independent", "autonomous", "free", "self-sufficient"],
    "创造": ["creative", "innovative", "original", "inventive"],
    "记忆": ["remember", "recall", "memorize", "remind"],
    "能力": ["ability", "capacity", "capability", "competence"],
    "扩大": ["expand", "extend", "enlarge", "broaden"],
    "消除": ["eliminate", "remove", "erase", "delete"],
    "强调": ["emphasize", "stress", "highlight", "underline"],
    "促进": ["facilitate", "promote", "advance", "boost"],
    "基础": ["foundation", "basis", "base", "groundwork"],
    "灵活": ["flexible", "adaptable", "versatile", "elastic"],
    "波动": ["fluctuate", "vary", "swing", "oscillate"],
    "流利": ["fluent", "smooth", "articulate", "effortless"],
    "焦点": ["focus", "center", "highlight", "spotlight"],
    "频繁": ["frequent", "regular", "common", "often"],
    "实现": ["fulfill", "achieve", "accomplish", "realize"],
    "根本": ["fundamental", "basic", "essential", "primary"],
    "产生": ["generate", "produce", "create", "make"],
    "真正": ["genuine", "real", "authentic", "true"],
    "全球": ["global", "worldwide", "international", "universal"],
    "逐渐": ["gradual", "progressive", "steady", "slow"],
    "保证": ["guarantee", "promise", "assure", "warrant"],
    "障碍": ["barrier", "obstacle", "hindrance", "block"],
    "有益": ["beneficial", "helpful", "advantageous", "profitable"],
    "预算": ["budget", "allowance", "allocation", "fund"],
    "能力": ["capacity", "ability", "capability", "potential"],
    "情况": ["circumstance", "condition", "situation", "case"],
    "合作": ["collaborate", "cooperate", "work together", "partner"],
    "综合": ["comprehensive", "complete", "thorough", "extensive"],
    "集中": ["concentrate", "focus", "center", "gather"],
    "后果": ["consequence", "result", "outcome", "effect"],
    "保存": ["conserve", "preserve", "protect", "save"],
    "贡献": ["contribute", "donate", "give", "provide"],
    "争议": ["controversial", "debatable", "disputed", "contentious"],
    "方便": ["convenient", "handy", "suitable", "accessible"],
    "下降": ["decline", "decrease", "drop", "fall"],
    "证明": ["demonstrate", "prove", "show", "illustrate"],
    "沮丧": ["depress", "sadden", "discourage", "dishearten"],
    "恶化": ["deteriorate", "worsen", "decline", "decay"],
    "勤奋": ["diligent", "hardworking", "industrious", "studious"],
    "减少": ["diminish", "decrease", "reduce", "lessen"],
    "歧视": ["discriminate", "prejudice", "bias", "distinguish"],
    "区分": ["distinguish", "differentiate", "discern", "recognize"],
    "多样": ["diverse", "various", "different", "varied"],
    "精心": ["elaborate", "detailed", "intricate", "thorough"],
    "尴尬": ["embarrass", "ashamed", "uncomfortable", "awkward"],
    "出现": ["emerge", "appear", "arise", "surface"],
    "遭遇": ["encounter", "meet", "face", "confront"],
    "增强": ["enhance", "improve", "boost", "strengthen"],
    "巨大": ["enormous", "huge", "immense", "vast"],
    "企业": ["enterprise", "business", "company", "venture"],
    "热情": ["enthusiasm", "passion", "eagerness", "zeal"],
    "必要": ["essential", "necessary", "vital", "crucial"],
    "建立": ["establish", "set up", "found", "create"],
    "评估": ["evaluate", "assess", "judge", "appraise"],
    "明显": ["evident", "obvious", "clear", "apparent"],
    "进化": ["evolve", "develop", "progress", "advance"],
    "夸张": ["exaggerate", "overstate", "magnify", "embellish"],
    "超过": ["exceed", "surpass", "go beyond", "outstrip"],
    "例外": ["exceptional", "extraordinary", "remarkable", "unusual"],
    "筋疲力尽": ["exhaust", "tire", "drain", "wear out"],
    "期望": ["expectation", "hope", "anticipation", "prospect"],
    "明确": ["explicit", "clear", "definite", "precise"],
    "利用": ["exploit", "utilize", "use", "take advantage of"],
    "探索": ["explore", "investigate", "examine", "search"],
    "暴露": ["expose", "reveal", "uncover", "disclose"],
    "延伸": ["extend", "expand", "lengthen", "stretch"],
    "广泛": ["extensive", "widespread", "broad", "comprehensive"],
    "外部": ["external", "outside", "outer", "exterior"],
    "灭绝": ["extinct", "vanished", "gone", "dead"],
    "可行": ["feasible", "possible", "practical", "viable"],
    "因素": ["factor", "element", "component", "aspect"]
};