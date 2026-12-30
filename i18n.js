(() => {
  "use strict";

  const arabic = {
    "World affairs · Arabic · December 2026": "شؤون دولية · بالعربية · ديسمبر 2026",
    "What Experts Expect in 2027": "توقعات الخبراء لعام 2027",
    "What could change in 2027? A look at forecasts for jobs, food prices and the climate, alongside the risks of widening conflicts.": "ماذا ينتظر العالم في 2027؟ قراءة في توقعات الخبراء لمستقبل الوظائف وأسعار الغذاء والمناخ، واحتمالات اتساع الصراعات.",
    "Watch What Experts Expect in 2027": "شاهد توقعات الخبراء لعام 2027",
    "US foreign policy · Arabic · December 2026": "السياسة الأمريكية · بالعربية · ديسمبر 2026",
    "After Venezuela and Iran, Is Cuba Next?": "بعد فنزويلا وإيران.. هل حان دور كوبا؟",
    "A closer look at US military movements near Cuba, Havana’s response and the debate in Washington over war powers.": "يتتبّع التقرير التحركات العسكرية الأمريكية قرب كوبا وردّ هافانا عليها، والجدل في واشنطن حول صلاحيات الرئيس في خوض الحرب.",
    "Watch After Venezuela and Iran, Is Cuba Next?": "شاهد بعد فنزويلا وإيران.. هل حان دور كوبا؟",
    "Personal finance · Arabic · December 2026": "المال والتكنولوجيا · بالعربية · ديسمبر 2026",
    "Why Keep Cash in the Age of AI?": "لماذا نحتفظ بالكاش في عصر الذكاء الاصطناعي؟",
    "What happens when banking apps go offline and cards stop working? This report examines the case for keeping cash on hand.": "كيف ندفع ثمن احتياجاتنا إذا تعطلت التطبيقات المصرفية وبطاقات الدفع؟ يبحث التقرير أسباب الدعوات إلى الاحتفاظ ببعض النقود.",
    "Watch Why Keep Cash in the Age of AI?": "شاهد لماذا نحتفظ بالكاش في عصر الذكاء الاصطناعي؟",
    "Health · Arabic · December 2026": "الصحة · بالعربية · ديسمبر 2026",
    "A Mysterious Virus in China?": "فيروس غامض في الصين؟",
    "What prompted comparisons with COVID-19? A look at the research behind the headlines and the questions it raises about animal viruses.": "ما الذي أعاد إلى الأذهان تجربة كورونا؟ يقرأ التقرير ما وراء العناوين المتداولة عن أبحاث الفيروسات الحيوانية في الصين.",
    "Watch A Mysterious Virus in China?": "شاهد فيروس غامض في الصين؟",
    "Technology and conflict · Arabic · December 2026": "التكنولوجيا والنزاعات · بالعربية · ديسمبر 2026",
    "NVIDIA Chips in Iranian Drones?": "كيف وصلت رقائق إنفيديا إلى مسيّرات إيران؟",
    "A look at reports of American chips in Iranian drones and the challenges of tracing where these components end up.": "يتتبع التقرير ما كُشف عن وجود رقائق أمريكية في مسيّرات إيرانية، وصعوبة تتبّع مسار هذه المكوّنات حتى وجهتها النهائية.",
    "Watch NVIDIA Chips in Iranian Drones?": "شاهد كيف وصلت رقائق إنفيديا إلى مسيّرات إيران؟",
    "Football · Arabic · December 2026": "كرة القدم · بالعربية · ديسمبر 2026",
    "Messi at Tévez’s Farewell": "ميسي في وداع تيفيز",
    "A moment at Carlos Tévez’s farewell brings back memories of Lionel Messi on the pitch 17 years earlier.": "لقطة من حفل وداع كارلوس تيفيز تعيد جمهور كرة القدم 17 عامًا إلى الوراء مع ليونيل ميسي.",
    "Watch Messi at Tévez’s Farewell": "شاهد ميسي في وداع تيفيز",
    "AI and society · Arabic · December 2026": "الذكاء الاصطناعي والمجتمع · بالعربية · ديسمبر 2026",
    "An AI Wedding": "زفاف الذكاء الاصطناعي",
    "A group wedding in a virtual world raises a question about what happens when AI agents imitate human relationships.": "حفل زفاف جماعي في عالم افتراضي يفتح باب التساؤل حول قدرة وكلاء الذكاء الاصطناعي على محاكاة العلاقات الإنسانية.",
    "Watch An AI Wedding": "شاهد زفاف الذكاء الاصطناعي",
    "US politics · Arabic · December 2026": "السياسة الأمريكية · بالعربية · ديسمبر 2026",
    "The Epstein Files: A New Chapter": "أسرار إبستين.. فصل جديد من القضية",
    "A look at the dispute in Washington over the release of the Jeffrey Epstein files and the role of Congress.": "يتناول التقرير الخلاف في واشنطن حول نشر ملفات جيفري إبستين ودور الكونغرس في مساعي الكشف عنها.",
    "Watch The Epstein Files: A New Chapter": "شاهد أسرار إبستين.. فصل جديد من القضية",
    "2027: Will Robots Become Part of the Family?": "2027.. هل يصبح الروبوت فردًا من العائلة؟",
    "Home robots · Arabic · December 2026": "الروبوتات المنزلية · بالعربية · ديسمبر 2026",
    "From folding laundry to preparing breakfast, this report explores what home robots can do and what remote human assistance means for family privacy.": "من طيّ الملابس إلى إعداد الإفطار، يستعرض التقرير قدرات الروبوتات المنزلية وأثر التدخّل البشري عن بُعد على خصوصية العائلة.",
    "Watch the report on home robots": "شاهد تقرير الروبوتات المنزلية",
    "Illustration of a household robot serving breakfast to a family": "رسم توضيحي لروبوت منزلي يقدّم الإفطار لعائلة",
    "Could AI Have a Chernobyl Moment?": "هل يواجه الذكاء الاصطناعي لحظة تشيرنوبيل؟",
    "Editorial Quote Card Generator": "مولّد بطاقات الاقتباسات الصحفية",
    "Watch the report on AI and Chernobyl": "شاهد تقرير الذكاء الاصطناعي وتشيرنوبيل",
    "A cinematic depiction of a nuclear reactor accident": "مشهد سينمائي يحاكي حادثًا في مفاعل نووي",
    "AI safety \u00b7 Arabic \u00b7 December 2026": "سلامة الذكاء الاصطناعي · العربية · ديسمبر ٢٠٢٦",
    "Why compare the risks of AI to Chernobyl? This report explores what could happen if researchers lose the ability to monitor how advanced models reason.": "لماذا تُقارَن مخاطر الذكاء الاصطناعي بكارثة تشيرنوبيل؟ يستكشف التقرير ما قد يحدث إذا فقد الباحثون القدرة على تتبّع طريقة استدلال النماذج المتقدمة.",
    "Watch the quote card demo": "شاهد عرض مولّد بطاقات الاقتباسات",
    "Two quote cards with a portrait and initials": "بطاقتا اقتباس، إحداهما بصورة والأخرى بالأحرف الأولى",
    "Newsroom tools \u00b7 CS50P final project": "أدوات غرف الأخبار · المشروع النهائي لدورة CS50P",
    "A Python tool that turns quotes into square cards for social media. It fits the text automatically and uses the speaker\u2019s initials when no photo is available.": "أداة طوّرتها بلغة بايثون لتحويل الاقتباسات إلى بطاقات مربعة للنشر على منصات التواصل. تضبط حجم النص تلقائيًا وتستخدم الأحرف الأولى من اسم المتحدث عند غياب صورته.",
    "SHADO Studio — AI, Journalism & Film": "شادو ستوديو — الصحافة والذكاء الاصطناعي والإنتاج المرئي",
    "SHADO Studio — AI products, newsroom tools, and visual journalism.": "شادو ستوديو — صحافة مرئية وتطبيقات ذكاء اصطناعي وأدوات لغرف الأخبار.",
    "Skip to content": "انتقل إلى المحتوى",
    "Shadia": "شادية",
    "Sarhan": "سرحان",
    "Work": "أعمالي",
    "About": "نبذة عني",
    "Contact": "تواصل معي",
    "Main navigation": "القائمة الرئيسية",
    "Language": "اللغة",
    "Journalist · AI Developer · Video Producer": "صحافية · مطوّرة ذكاء اصطناعي · منتجة فيديو",
    "Ideas become": "من الأفكار إلى",
    "digital worlds.": "عوالم رقمية.",
    "Drawing on my experience in journalism and news editing, I produce visual stories, from news reports and explainers to short films. I also turn my passion for technology and artificial intelligence into creative digital solutions and products.": "بخبرة في الصحافة وتحرير الأخبار، أنتج قصصًا مرئية، من التقارير الإخبارية والشروحات المبسّطة إلى الأفلام القصيرة. وأترجم شغفي بالتكنولوجيا والذكاء الاصطناعي إلى تطوير حلول ومنتجات رقمية إبداعية.",
    "Explore my work": "اكتشف أعمالي",
    "About me": "نبذة عني",
    "UAE Flag Day · Short film": "يوم العلم الإماراتي · فيلم قصير",
    "The Shot We Continue": "راية وطن… وحكاية أجيال",
    "The Shot We Continue · UAE Flag Day": "يوم العلم الإماراتي | راية وطن… وحكاية أجيال",
    "11+ Years": "أكثر من 11 عامًا",
    "Journalism experience spanning reporting, interviews with analysts and specialists, news editing, and digital publishing.": "خبرة في العمل الصحافي، من إعداد التقارير وإجراء المقابلات مع المحللين والمختصين إلى تحرير الأخبار والنشر الرقمي.",
    "End-to-End Video": "إنتاج مرئي متكامل",
    "Research, scripting, production, and final edit.": "من البحث وكتابة النص إلى الإنتاج والمونتاج النهائي.",
    "Full-Stack AI": "تطوير تطبيقات الذكاء الاصطناعي",
    "AI-powered web applications, from interface design to deployment.": "تطبيقات ويب بالذكاء الاصطناعي، من تصميم الواجهة إلى الإطلاق.",
    "Projects &": "أعمال",
    "stories.": "وحكايات.",
    "Selected work": "أعمال مختارة",
    "Video reports, published journalism and AI tools for newsrooms.": "تقارير مرئية، وأعمال صحافية منشورة، وأدوات ذكاء اصطناعي لغرف الأخبار.",
    "Selected Journalism": "تقارير صحافية مختارة",
    "Reporting for 24.ae with insights from analysts and specialists": "من أرشيفي في موقع 24 مع تصريحات خاصة من محللين ومختصين",
    "Read in Arabic on 24.ae": "قراءة التقرير على موقع 24",
    "15 August 2023": "15 أغسطس 2023",
    "Lebanon": "لبنان",
    "Who answers for Lebanon’s banking crisis?": "بعد تجميد حسابات رياض سلامة، من يتحمّل المسؤولية؟",
    "I asked political analyst Ali Hamade and lawyer Amin Bashir whether accountability would extend beyond Lebanon’s former central bank governor.": "سألتُ الباحث السياسي علي حمادة والمحامي أمين بشير عمّا إذا كانت المحاسبة في لبنان ستتجاوز حاكم المصرف المركزي السابق.",
    "22 July 2023": "22 يوليو 2023",
    "Ukraine": "أوكرانيا",
    "Why Ukraine kept targeting the Crimean Bridge": "لماذا كرّرت أوكرانيا استهداف جسر القرم؟",
    "Imad Abu al-Rub, head of the Ukrainian Center for Communication and Dialogue, explained how disrupting the crossing could affect Russian military supplies.": "شرح لي عماد أبو الرب، رئيس المركز الأوكراني للتواصل والحوار، كيف يؤثر تعطيل الجسر في وصول الإمدادات العسكرية الروسية.",
    "8 August 2023": "8 أغسطس 2023",
    "Middle East": "الشرق الأوسط",
    "What drove the US military buildup in the Middle East?": "ما وراء التعزيزات العسكرية الأميركية في الشرق الأوسط؟",
    "Political researcher Firas Radwan Oglu discussed how US rivalry with Russia shaped Washington’s moves in Syria.": "تحدّث إليّ الباحث السياسي فراس رضوان أوغلو عن انعكاس التنافس الأميركي الروسي على تحرّكات واشنطن في سوريا.",
    "4 September 2023": "4 سبتمبر 2023",
    "G20": "مجموعة العشرين",
    "What Xi Jinping’s absence meant for India’s G20 summit": "ماذا عنى غياب شي جين بينغ عن قمة العشرين في الهند؟",
    "Dr. Ayman Salama of the Egyptian Council for Foreign Affairs examined the consequences for host India and the message Beijing sent to Washington.": "تناولتُ مع الدكتور أيمن سلامة، عضو المجلس المصري للشؤون الخارجية، تداعيات الغياب على الهند المضيفة ودلالاته بالنسبة إلى واشنطن.",
    "Visual Work": "الأعمال المرئية",
    "Video reports and explainers": "تقارير فيديو وشروحات مبسّطة",
    "Watch": "شاهد",
    "Watch report": "شاهد التقرير",
    "Watch film": "شاهد الفيلم",
    "Watch demo": "شاهد العرض",
    "Tour the newsroom system and platform": "شاهد جولة في نظام غرفة الأخبار والمنصة",
    "Watch ↗": "شاهد ↗",
    "AI and global affairs · Arabic · December 2026": "الذكاء الاصطناعي والشؤون الدولية · بالعربية · ديسمبر ٢٠٢٦",
    "G20 Summit: A Warning on AI Risks": "قمة العشرين: تحذير من مخاطر الذكاء الاصطناعي",
    "An Arabic video report examining Finnish President Alexander Stubb’s warning at the 2026 G20 summit, the risks of autonomous AI agents and advanced models, and the debate over human oversight.": "تقرير مرئي يتناول تحذير الرئيس الفنلندي ألكسندر ستوب خلال قمة العشرين ٢٠٢٦، ومخاطر وكلاء الذكاء الاصطناعي المستقلين والنماذج المتقدمة، والجدل حول الرقابة البشرية.",
    "Watch G20 Summit: A Warning on AI Risks": "شاهد تقرير قمة العشرين: تحذير من مخاطر الذكاء الاصطناعي",
    "Arabic report cover featuring Finland’s President Alexander Stubb and an AI processor": "غلاف التقرير يظهر الرئيس الفنلندي ألكسندر ستوب ومعالجًا للذكاء الاصطناعي",
    "Year in review · Arabic · December 2026": "حصاد العام · بالعربية · ديسمبر ٢٠٢٦",
    "What Arabs Searched for in 2026": "ماذا بحث العرب في ٢٠٢٦؟",
    "An Arabic report exploring Google’s trending searches across seven Arab countries, connecting football, education, AI, and everyday concerns while distinguishing search trends from overall search volume.": "تقرير يستكشف اهتمامات البحث الرائجة على غوغل في سبع دول عربية، بين كرة القدم والتعليم والذكاء الاصطناعي وهموم الحياة اليومية، مع التمييز بين ما قفز الاهتمام به وإجمالي عمليات البحث.",
    "Human-interest report · Arabic · December 2026": "تقرير إنساني · بالعربية · ديسمبر ٢٠٢٦",
    "Matt Damon: A Mission Beyond Cinema": "مات ديمون: مهمة خارج السينما",
    "Matt Damon in Abu Dhabi: A Mission Beyond Cinema": "مات ديمون في أبوظبي: مهمة خارج السينما",
    "An Arabic report on Matt Damon’s participation in the UN Water Conference in Abu Dhabi and Water.org’s work to expand access to safe water and sanitation through financing.": "تقرير عن مشاركة مات ديمون في مؤتمر الأمم المتحدة للمياه بأبوظبي، ودور منظمة «ووتر دوت أورغ» في توسيع الوصول إلى المياه الآمنة والصرف الصحي عبر حلول تمويلية.",
    "Economic report · Arabic · December 2026": "تقرير اقتصادي · بالعربية · ديسمبر ٢٠٢٦",
    "Gold: Sell or Buy?": "الذهب: تبيع أم تشتري؟",
    "An Arabic economic report examining gold forecasts, the forces behind price movements, and the questions investors should ask before buying or selling.": "تقرير اقتصادي يقرأ توقعات الذهب ومحركات أسعاره، والأسئلة التي ينبغي للمستثمر طرحها قبل الشراء أو البيع.",
    "Short film · Arabic · December 2026": "فيلم قصير · بالعربية · ديسمبر ٢٠٢٦",
    "UAE Union Day: 55 Years of Glory": "عيد الاتحاد الإماراتي: ٥٥ عامًا من المجد",
    "A short film celebrating the UAE’s 55th Union Day, connecting the memories of an Emirati grandfather with the country’s journey from the past to the present.": "فيلم قصير يحتفي بعيد الاتحاد الإماراتي الخامس والخمسين، ويربط ذكريات جدّ إماراتي برحلة الوطن من الماضي إلى الحاضر.",
    "Technology report · Arabic · November 2026": "تقرير تقني · بالعربية · نوفمبر ٢٠٢٦",
    "Jensen Huang’s Return to NVIDIA": "عودة جنسن هوانغ إلى إنفيديا",
    "A short Arabic news report tracing Jensen Huang’s resignation and return to NVIDIA through on-screen text, official photographs, and an instrumental news score.": "تقرير إخباري قصير يتتبع استقالة جنسن هوانغ وعودته إلى إنفيديا، عبر نصوص على الشاشة وصور رسمية وموسيقى إخبارية.",
    "Future technology · Arabic · November 2026": "تكنولوجيا المستقبل · بالعربية · نوفمبر ٢٠٢٦",
    "The Future Is Getting Closer": "المستقبل يقترب",
    "An Arabic visual explainer exploring holographic presence, immersive communication, and the possibilities of connecting across distance.": "شرح مرئي يستكشف الحضور بتقنية الهولوغرام والتواصل الغامر، وإمكانات الاتصال عبر المسافات.",
    "Business and AI · Arabic · November 2026": "أعمال وذكاء اصطناعي · بالعربية · نوفمبر ٢٠٢٦",
    "Anthropic and the AI Wealth Boom": "أنثروبيك وطفرة ثروات الذكاء الاصطناعي",
    "An Arabic business report examining Anthropic, employee equity, and the wealth associated with the AI industry’s rapid growth.": "تقرير اقتصادي يتناول أنثروبيك وحصص ملكية الموظفين والثروات المرتبطة بالنمو المتسارع لصناعة الذكاء الاصطناعي.",
    "Geopolitical report · Arabic · November 2026": "تقرير سياسي · بالعربية · نوفمبر ٢٠٢٦",
    "Trump, Xi and Putin: A Summit for Peace": "ترامب وشي وبوتين: قمة من أجل السلام",
    "An Arabic geopolitical report examining a leaders’ meeting, peace diplomacy, and the changing balance of global power.": "تقرير سياسي يتناول اجتماع القادة وجهود دبلوماسية السلام وتحولات موازين القوى العالمية.",
    "News analysis · Arabic · November 2026": "تحليل إخباري · بالعربية · نوفمبر ٢٠٢٦",
    "U.S. Outages and Conspiracy Theories": "أعطال أميركا ونظريات المؤامرة",
    "An Arabic analysis of disruptions in aviation and finance, and the conspiracy narratives that emerge around moments of uncertainty.": "تحليل لأعطال قطاعَي الطيران والمال، ونظريات المؤامرة التي تظهر في لحظات الغموض.",
    "Humanitarian report · Arabic · November 2026": "تقرير إنساني · بالعربية · نوفمبر ٢٠٢٦",
    "Gaza’s Winter of Cold and Fire": "شتاء غزة بين البرد والنار",
    "An Arabic video report on displaced families searching for safe shelter as winter rains flood tents in Gaza and Israeli strikes continue.": "تقرير مرئي عن عائلات نازحة تبحث عن مأوى آمن، مع غرق الخيام بأمطار الشتاء في غزة واستمرار الغارات الإسرائيلية.",
    "Climate explainer · Arabic": "شرح مناخي · بالعربية",
    "El Niño and the UAE Winter": "النينيو وشتاء الإمارات",
    "An explainer on what El Niño could mean for the UAE’s winter and what seasonal forecasts can tell us.": "شرح لتأثيرات ظاهرة النينيو المحتملة على شتاء الإمارات، وما يمكن أن تخبرنا به التوقعات الموسمية.",
    "News analysis · Arabic": "تحليل إخباري · بالعربية",
    "Trump and the War with Iran": "ترامب والحرب مع إيران",
    "A video report that puts Tucker Carlson’s claims about possible U.S. escalation in context.": "تقرير مرئي يضع تصريحات تاكر كارلسون بشأن تصعيد أميركي محتمل في سياقها.",
    "Election report · Arabic": "تقرير انتخابي · بالعربية",
    "U.S. Midterms Report": "الانتخابات النصفية الأميركية",
    "An Arabic video report that uses narration, footage, and graphics to examine the U.S. midterm results.": "تقرير مرئي يقرأ نتائج الانتخابات النصفية الأميركية، عبر التعليق الصوتي واللقطات والرسوم التوضيحية.",
    "Project details": "تفاصيل العمل",
    "Digital culture · Arabic": "ثقافة رقمية · بالعربية",
    "Selling the Illusion": "بيع الوهم",
    "A short report on how promises of fame and wealth are sold online, and how AI can make them more convincing.": "تقرير قصير عن تسويق وعود الشهرة والثراء عبر الإنترنت، وكيف يجعلها الذكاء الاصطناعي أكثر إقناعًا.",
    "Energy explainer · Arabic": "شرح اقتصادي للطاقة · بالعربية",
    "Why Petrol Prices Don’t Always Follow Oil": "لماذا لا تتبع أسعار الوقود حركة النفط دائمًا؟",
    "An Arabic report on why falling crude oil prices may take time to translate into cheaper petrol at the pump.": "تقرير يشرح لماذا قد يستغرق انخفاض أسعار النفط الخام وقتًا لينعكس على أسعار الوقود في المحطات.",
    "Projects": "المشاريع",
    "AI applications and newsroom tools": "تطبيقات ذكاء اصطناعي وأدوات لغرف الأخبار",
    "Applied AI · Product development": "ذكاء اصطناعي تطبيقي · تطوير منتجات",
    "A bilingual tool for examining text, images, and video. It turns submitted content into a structured report with a confidence score, evidence, and verification notes.": "أداة ثنائية اللغة لتحليل النصوص والصور والفيديو، وتحويل المحتوى المُدخل إلى تقرير منظّم يتضمن درجة الثقة والأدلة وملاحظات التحقق.",
    "Try the app": "جرّب التطبيق",
    "Newsroom automation": "أتمتة غرف الأخبار",
    "Future Pressroom AI": "فيوتشر برس رووم",
    "A newsroom system using five AI agents and a supervising AI agent to collect and classify news, support verification, and write drafts for human editorial review, with a publishing platform and mobile app.": "نظام لغرفة الأخبار يجمع الأخبار ويصنّفها، ويدعم التحقق وكتابة المسودات للمراجعة التحريرية البشرية، باستخدام خمسة وكلاء ذكاء اصطناعي ووكيل مشرف، مع منصة للنشر وتطبيق للهاتف.",
    "AI skill · Arabic content strategy": "مهارة ذكاء اصطناعي · استراتيجية محتوى عربي",
    "An AI skill I designed to turn one idea into an Arabic social media campaign, with platform-specific copy, short video scripts, and visual direction.": "مهارة ذكاء اصطناعي صمّمتها لتحويل فكرة واحدة إلى حملة عربية للمنصات الاجتماعية، تشمل منشورات مناسبة لكل منصة ونصوص فيديو قصيرة وتوجيهًا بصريًا.",
    "Applied AI · Creative tools": "ذكاء اصطناعي تطبيقي · أدوات إبداعية",
    "AI-powered prompt engineering application that transforms simple ideas into structured professional prompts for creative and editorial projects.": "تطبيق لهندسة الأوامر بالذكاء الاصطناعي، يحوّل الأفكار البسيطة إلى أوامر احترافية منظّمة للمشاريع الإبداعية والتحريرية.",
    "Journalist | Media Producer  &": "صحافية | منتجة محتوى مرئي |",
    "AI Developer": "مطوّرة ذكاء اصطناعي",
    "I’m a journalist and senior news editor with more than 11 years of experience in political and economic news, multimedia production, and digital publishing. My work spans breaking news and in-depth reporting, from research and verification to editing and publication across digital platforms.": "أنا صحافية ومحررة أخبار أولى، أمتلك خبرة تتجاوز ١١ عامًا في الأخبار السياسية والاقتصادية، وإنتاج الوسائط المتعددة، والنشر الرقمي. يمتد عملي من تغطية الأخبار العاجلة والتقارير المعمّقة إلى البحث والتحقق والتحرير والنشر عبر المنصات الرقمية.",
    "I also produce short video explainers, combining research, scripting, narration, and editing to make complex stories clear, engaging, and accessible.": "أنتج أيضًا تقارير فيديو تفسيرية قصيرة، أجمع فيها بين البحث وكتابة النص والتعليق الصوتي والمونتاج، لتقديم الموضوعات المعقّدة بأسلوب واضح وجذّاب وسهل الفهم.",
    "Alongside my editorial work, I develop AI-powered tools that support journalism and content production. My projects include a bilingual fact-checking app, an AI prompt generator, and Future Pressroom AI—a newsroom workflow that brings together news collection, classification, verification, and drafting, with human editorial review.": "وإلى جانب عملي التحريري، أطوّر أدوات بالذكاء الاصطناعي تدعم الصحافة وإنتاج المحتوى. تشمل مشاريعي تطبيقًا ثنائي اللغة للتحقق من المعلومات، ومولّدًا لأوامر الذكاء الاصطناعي، ومشروع «فيوتشر برس رووم» الذي يجمع مراحل جمع الأخبار وتصنيفها والتحقق منها وإعداد المسودات، مع مراجعة تحريرية بشرية.",
    "I welcome conversations about career opportunities": "يسعدني تواصلكم لبحث فرص العمل",
    "and collaboration on media and digital projects.": "وآفاق التعاون في المشاريع الإعلامية والرقمية.",
    "LinkedIn ↗": "لينكدإن ↗",
    "GitHub ↗": "غيت هب ↗",
    "YouTube ↗": "يوتيوب ↗",
    "Back to top ↑": "العودة إلى الأعلى ↑",
    "© 2026 Shadia Sarhan": "© ٢٠٢٦ شادية سرحان",
    "Close project viewer": "إغلاق نافذة العرض",
    "Watch on YouTube": "شاهد على يوتيوب",
    "View on GitHub": "استعرض المشروع على غيت هب",
    "Future Pressroom AI Mobile App": "تطبيق فيوتشر برس رووم للهاتف",
    "The problem": "التحدّي",
    "My role": "دوري في المشروع",
    "video": "فيديو",
    "Try VeriFact AI": "جرّب تطبيق التحقق",
    "Visit Future Pressroom": "زر منصة فيوتشر برس رووم",
    "Try Prompt Director": "جرّب مولّد الأوامر",
    "Text, images, and videos can circulate without enough context to assess them.": "قد تنتشر النصوص والصور ومقاطع الفيديو دون سياق كافٍ لتقييمها.",
    "I built a bilingual interface and a Node.js and Express backend that uses Gemini to return structured assessments, confidence scores, evidence summaries, and verification notes.": "طوّرت واجهة ثنائية اللغة وخادمًا باستخدام Node.js وExpress، يعتمد على Gemini لإنتاج تقييمات منظّمة ودرجات ثقة وملخصات للأدلة وملاحظات التحقق.",
    "Manually searching multiple sources for news, events, and reports was time-consuming and made it difficult to keep up with developments and gather editorial material.": "كان البحث اليدوي عن الأخبار والأحداث والتقارير عبر مصادر متعددة يستغرق وقتًا وجهدًا، ويصعّب متابعة المستجدات وتجميع المواد التحريرية.",
    "I developed a newsroom system that collects and classifies news, supports verification, and writes drafts for human editorial review. It uses five AI agents alongside a supervising AI agent that monitors the workflow. The project also includes a platform for publishing news and reports, and a mobile app.": "طوّرت نظامًا لغرفة الأخبار يجمع الأخبار ويصنّفها، ويدعم التحقق منها، ويصوغ المسودات قبل إحالتها إلى المراجعة التحريرية البشرية. يعتمد النظام على خمسة وكلاء ذكاء اصطناعي، إلى جانب وكيل ذكاء اصطناعي مشرف يراقب سير العمل. ويشمل المشروع أيضًا منصة لنشر الأخبار والتقارير وتطبيقًا للهاتف.",
    "A single campaign idea needs different formats, scripts, and messages for different platforms.": "تحتاج فكرة الحملة الواحدة إلى صيغ ونصوص ورسائل متنوعة تناسب المنصات المختلفة.",
    "I designed an Arabic-first AI skill that gathers the goal and audience, develops a campaign angle, and drafts platform-specific content. It can produce a quick set of posts or a fuller campaign with scripts, visual briefs, and a publishing plan.": "صمّمت مهارة ذكاء اصطناعي تعطي الأولوية للعربية، وتجمع هدف الحملة وجمهورها، وتطوّر زاويتها وتصوغ محتوى مناسبًا لكل منصة. تنتج مجموعة سريعة من المنشورات أو حملة متكاملة تشمل النصوص والتصورات البصرية وخطة النشر.",
    "See how Prompt Director transforms simple ideas into structured, production-ready AI prompts through a clean and intuitive workflow.": "اكتشف كيف يحوّل التطبيق الأفكار البسيطة إلى أوامر ذكاء اصطناعي منظّمة وجاهزة للإنتاج، بخطوات واضحة وسهلة.",
    "One creative brief often needs several prompts for different production tools.": "غالبًا ما يحتاج التصوّر الإبداعي الواحد إلى أوامر متعددة لأدوات الإنتاج المختلفة.",
    "I built a web app that takes an idea, a project type, and an output language, then uses Gemini to generate prompts for scripts, images, video, and voice. Each prompt can be copied directly from the app.": "طوّرت تطبيق ويب يستقبل الفكرة ونوع المشروع ولغة المخرجات، ثم يستخدم Gemini لتوليد أوامر للنصوص والصور والفيديو والصوت، مع إمكانية نسخ كل أمر مباشرة من التطبيق.",
    "The U.S. midterm results need context about which offices were contested and what the vote means.": "تحتاج نتائج الانتخابات النصفية الأميركية إلى توضيح المناصب المتنافس عليها ودلالات التصويت.",
    "I developed an Arabic script, produced the narration, and edited footage and graphics into a vertical report.": "أعددت النص العربي والتعليق الصوتي، ودمجت اللقطات والرسوم في تقرير فيديو عمودي.",
    "Music: The Long Dark by Scott Buckley (scottbuckley.com.au), CC BY 4.0.": "الموسيقى: The Long Dark، للمؤلف Scott Buckley ‏(scottbuckley.com.au)، بترخيص CC BY 4.0.",
    "Watch The Shot We Continue, a UAE Flag Day short film": "شاهد فيلم «راية وطن… وحكاية أجيال» بمناسبة يوم العلم الإماراتي",
    "An Emirati grandmother handing a camera to her granddaughter beneath the UAE flag": "جدّة إماراتية تسلّم كاميرا لحفيدتها تحت علم الإمارات",
    "Watch What Arabs Searched for in 2026": "شاهد تقرير ماذا بحث العرب في ٢٠٢٦؟",
    "Arabic cover asking what captivated Arabs in 2026, with a Google search screen and an Arab city skyline": "غلاف تقرير اهتمامات العرب في ٢٠٢٦، مع شاشة بحث غوغل وأفق مدينة عربية",
    "Watch Matt Damon in Abu Dhabi: A Mission Beyond Cinema": "شاهد تقرير مات ديمون في أبوظبي: مهمة خارج السينما",
    "Arabic report cover showing Matt Damon as an astronaut, introducing his mission beyond cinema in Abu Dhabi": "غلاف التقرير يظهر مات ديمون بزي رائد فضاء، ويقدّم مهمته خارج السينما في أبوظبي",
    "Watch Gold: Sell or Buy?": "شاهد تقرير الذهب: تبيع أم تشتري؟",
    "Arabic cover asking whether to sell or buy gold, with a gold bar balanced against coins and dollars": "غلاف تقرير الذهب بين البيع والشراء، مع سبيكة ذهب وعملات ودولارات",
    "Watch UAE Union Day: 55 Years of Glory": "شاهد فيلم عيد الاتحاد الإماراتي: ٥٥ عامًا من المجد",
    "The UAE flag beside Abu Dhabi’s waterfront skyline, with the Arabic headline 55 years and the story of glory continues": "علم الإمارات بجوار واجهة أبوظبي البحرية، مع عنوان «٥٥ عامًا.. وحكاية المجد مستمرة»",
    "Watch Jensen Huang’s Return to NVIDIA": "شاهد تقرير عودة جنسن هوانغ إلى إنفيديا",
    "Arabic cover featuring Jensen Huang and the headline He left, then returned": "غلاف يظهر جنسن هوانغ مع عنوان «رحل ثم عاد»",
    "Watch The Future Is Getting Closer": "شاهد تقرير المستقبل يقترب",
    "A scene from the Arabic report on holographic presence and future communication": "لقطة من تقرير الحضور بتقنية الهولوغرام ومستقبل التواصل",
    "Watch Anthropic and the AI Wealth Boom": "شاهد تقرير أنثروبيك وطفرة ثروات الذكاء الاصطناعي",
    "A scene featuring Anthropic branding from the Arabic business report": "لقطة تحمل هوية أنثروبيك من التقرير الاقتصادي",
    "Watch Trump, Xi and Putin: A Summit for Peace": "شاهد تقرير ترامب وشي وبوتين: قمة من أجل السلام",
    "A scene from the report on Trump, Xi and Putin and international diplomacy": "لقطة من تقرير ترامب وشي وبوتين والدبلوماسية الدولية",
    "Watch U.S. Outages and Conspiracy Theories": "شاهد تقرير أعطال أميركا ونظريات المؤامرة",
    "Airport footage from the Arabic report on U.S. outages and conspiracy theories": "لقطة من مطار في تقرير أعطال أميركا ونظريات المؤامرة",
    "Watch Gaza’s Winter of Cold and Fire": "شاهد تقرير شتاء غزة بين البرد والنار",
    "Arabic cover for the Gaza winter report": "غلاف تقرير شتاء غزة",
    "Watch El Niño and the UAE winter": "شاهد تقرير النينيو وشتاء الإمارات",
    "Frame from the El Niño explainer": "لقطة من شرح ظاهرة النينيو",
    "Watch Trump and the war with Iran": "شاهد تقرير ترامب والحرب مع إيران",
    "Frame from the report on Trump and the war with Iran": "لقطة من تقرير ترامب والحرب مع إيران",
    "Watch the U.S. midterms report": "شاهد تقرير الانتخابات النصفية الأميركية",
    "Frame from the U.S. midterms video explainer": "لقطة من التقرير التفسيري للانتخابات النصفية الأميركية",
    "Watch Selling the Illusion": "شاهد تقرير بيع الوهم",
    "Frame from the Selling the Illusion report": "لقطة من تقرير بيع الوهم",
    "Watch Why Petrol Prices Don’t Always Follow Oil": "شاهد تقرير لماذا لا تتبع أسعار الوقود حركة النفط دائمًا؟",
    "Arabic report thumbnail showing an oil barrel and a petrol pump": "غلاف التقرير يظهر برميل نفط ومضخة وقود",
    "Watch the VeriFact AI demo": "شاهد عرض تطبيق التحقق VeriFact AI",
    "VeriFact AI content analysis in the product demo": "تحليل المحتوى في العرض التوضيحي لتطبيق VeriFact AI",
    "Watch a tour of the Future Pressroom AI newsroom system and publishing platform": "شاهد جولة في نظام غرفة الأخبار ومنصة النشر بفيوتشر برس رووم",
    "Future Pressroom AI newsroom system and publishing platform tour thumbnail": "غلاف جولة في نظام غرفة الأخبار ومنصة النشر بفيوتشر برس رووم",
    "Watch the FIKRA demo": "شاهد عرض مهارة فكرة",
    "Frame from the FIKRA campaign workflow demo": "لقطة من عرض إعداد الحملات بمهارة فكرة",
    "Watch the Prompt Director demo": "شاهد عرض تطبيق مولّد الأوامر",
    "Prompt Director interface showing the idea form and prompt categories": "واجهة مولّد الأوامر تعرض نموذج الفكرة وفئات الأوامر",
    "Shadia Sarhan’s studio avatar": "الصورة التعريفية لشادية سرحان"
  };

  let language = document.documentElement.lang === "ar" ? "ar" : "en";
  const originalTitle = document.title;
  const description = document.querySelector('meta[name="description"]');
  const originalDescription = description?.content;
  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement.closest("script, style, noscript, [data-language]")
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const key = node.data.trim();
    if (Object.hasOwn(arabic, key)) textNodes.push({ node, original: node.data, key });
  }
  const attributes = [];
  document.querySelectorAll("[alt], [aria-label], [data-cursor]").forEach(element => {
    for (const name of ["alt", "aria-label", "data-cursor"]) {
      const original = element.getAttribute(name);
      if (original && Object.hasOwn(arabic, original)) attributes.push({ element, name, original });
    }
  });

  function t(text) {
    return language === "ar" && Object.hasOwn(arabic, text) ? arabic[text] : text;
  }

  function setLanguage(next, { persist = true, updateUrl = true } = {}) {
    if (next !== "ar" && next !== "en") return;
    language = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    for (const { node, original, key } of textNodes) node.data = original.replace(key, t(key));
    for (const { element, name, original } of attributes) element.setAttribute(name, t(original));
    document.title = t(originalTitle);
    if (description) description.content = t(originalDescription);
    document.querySelectorAll("[data-language]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.language === next));
    });
    if (persist) {
      try { localStorage.setItem("shado-portfolio-language", next); } catch {}
    }
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set("lang", next);
      try { history.replaceState(history.state, "", url); } catch {}
    }
    window.dispatchEvent(new CustomEvent("portfolio:languagechange", { detail: { language: next } }));
  }

  window.PortfolioI18n = { t, setLanguage, getLanguage: () => language };
  document.querySelectorAll("[data-language]").forEach(button => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });
  document.querySelectorAll(".project-info h3, #dialog-title").forEach(heading => heading.dir = "auto");
  document.querySelectorAll("a[href^='mailto:'], .tags").forEach(element => element.dir = "ltr");
  setLanguage(language, { persist: false, updateUrl: false });
})();






