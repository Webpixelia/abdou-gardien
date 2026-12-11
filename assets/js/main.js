(() => {
  const translations = {
    "Accueil": "الرئيسية",
    "Statistiques": "الإحصائيات",
    "La famille": "العائلة",
    "Tous les personnages": "الشخصيات كاملين",
    "Abdou": "عبدو",
    "Asmae": "أسماء",
    "La tata": "التاتا",
    "Jojo": "جوجو",
    "Rihab": "ريحاب",
    "Asmae ✨": "أسماء ✨",
    "Jojo :": "جوجو:",
    "Rihab :": "ريحاب:",
    "Abdou :": "عبدو:",
    "Asmae :": "أسماء:",
    "🧤 ABDOU": "🧤 عبدو",
    "👑 RIHAB": "👑 ريحاب",
    "👨 JOJO": "👨 جوجو",
    "👧 ASMAE": "👧 أسماء",
    "Une famille normale... enfin, presque ! 😂": "عائلة عادية... تقريباً! 😂",
    "🇲🇦 FAMILLE ABDOU": "🇲🇦 عائلة عبدو",
    "🇲🇦 DAR ABDOU": "🇲🇦 دار عبدو",
    "Le seul gardien qui transforme les cages en gruyère, en passoire ET en autoroute à péage gratuit !": "الحارس الوحيد اللي كيحوّل المرمى لجبن مثقوب، مصفاة وطريق سيّار بالمجّان!",
    "Le seul gardien qui transforme les cages en gruyère, en passoire ET en autoroute à péage gratuit ! 🐒⚽": "الحارس الوحيد اللي كيحوّل المرمى لجبن مثقوب، مصفاة وطريق سيّار بالمجّان! 🐒⚽",
    "Le seul entraîneur qui perd patience avant même le coup d'envoi !": "المدرّب الوحيد اللي كيسالي ليه الصبر قبل ما تبدا الماتش!",
    "À la maison comme au stade, c'est elle qui décide !": "فالدار ولا فالستاد، هي اللي كتقرّر!",
    "3 ans et demi. Le « et demi » est non négociable.": "عندها 3 سنين ونص. وداك «ونص» ما فيهش النقاش.",
    "Les statistiques": "الإحصائيات",
    "Les chiffres ne mentent jamais... malheureusement !": "الأرقام ما كتكذبش... ويا ريت تكذب!",
    "Jojo le papa": "جوجو با عبدو",
    "Rihab la patronne": "ريحاب مولات الدار",
    "Asmae la Cheffe": "أسماء هي الشيف",
    "⚽ Un gardien pas comme les autres": "⚽ حارس ماشي بحال الحراس",
    "⭐ TRANSFERT IMPOSSIBLE À RÉALISER ⭐": "⭐ صفقة مستحيلة ⭐",
    "👆 Clique sur Abdou. Il a l'habitude de recevoir des choses.": "👆 كليكي على عبدو. راه متعوّد توصله الكويرات.",
    "Le mur... enfin, presque !": "السور... يعني تقريباً!",
    "Abdou est un gardien exceptionnel. Exceptionnellement perméable, certes, mais exceptionnel quand même !": "عبدو حارس استثنائي. استثنائي فكونو كيخلّي الكورة تدوز، ولكن باقي استثنائي!",
    "Ce que disent les autres 🥲": "شنو كيقولو عليه الناس 🥲",
    "Ce qu'Abdou pense de lui 😎": "شنو كيشوف راسو عبدو 😎",
    "Ballon arrêté": "الكويرات اللي شدّ",
    "Buts encaissés": "الأهداف اللي دخلات",
    "Bonne humeur": "المزاج الزوين",
    "Abdou la Passoire est un gardien de but reconnu dans le monde entier pour sa technique unique : laisser le ballon entrer sans opposer la moindre résistance.": "عبدو المصفاة حارس معروف فالعالم كامل بالتقنية ديالو: كيخلّي الكورة تدخل بلا حتى مقاومة.",
    "Ses mains sont parfois considérées comme des accessoires décoratifs. Ses plongeons sont spectaculaires, surtout lorsqu'il plonge du mauvais côté.": "يديه مرات كيبانو غير زينة. والتّقفيزات ديالو كيشدّو العين، خصوصاً ملي كيتقّفز للجهة الغالطة.",
    "Mais attention ! Ne vous fiez pas aux apparences. Abdou possède un mental d'acier et une confiance en lui absolument inébranlable.": "ولكن ردّو البال! ما تحكموش غير بالمظاهر. عبدو عندو معنويات ديال الحديد وثقة فراسو ما كتزعزعش.",
    "📸 Ses exploits sur le terrain": "📸 الإنجازات ديالو فالملعب",
    "Équipement officiel d'entraînement : masque et tuba. Parce qu'un jour, le ballon finira forcément dans la piscine, et Abdou sera prêt.": "اللبسة الرسمية ديال التدريب: ماسك وتيو. حيت شي نهار الكورة غادي توصل للمسبح، وعبدو غادي يكون واجد.",
    "« J'avais vu le ballon arriver... mais je pensais qu'il allait sortir ! »": "«شفت الكورة جاية... ولكن قلت غادي تخرج بوحدها!»",
    "🎲 L'Excuse-o-matic 3000": "🎲 ماكينة الأعذار 3000",
    "Abdou vient d'encaisser 6 buts. Appuie, il a forcément une explication.": "عبدو دخلات عليه دابا 6 ديال الأهداف. كليكي، أكيد عندو شي حجة.",
    "Trouver une excuse 🙈": "لقا شي عذر 🙈",
    "« Un bon gardien arrête les ballons. Moi, je leur ouvre la porte ! »": "«الحارس الشاطر كيشدّ الكويرات. أنا كنحلّ ليهم الباب!»",
    "— Abdou, après son 7e but encaissé": "— عبدو، من بعد الهدف السابع",
    "🏆 Son palmarès légendaire": "🏆 الألقاب الأسطورية ديالو",
    "🥇 Champion du monde des buts encaissés": "🥇 بطل العالم فالأهداف اللي دخلات",
    "🥇 Record personnel : 5 buts en 10 minutes": "🥇 الرقم القياسي: 5 أهداف فعشر دقايق",
    "🥇 Prix du meilleur spectateur dans ses propres cages": "🥇 جائزة أحسن متفرّج فمرماه",
    "🥇 Meilleur passeur... pour les attaquants adverses": "🥇 أحسن ممرّر... للمهاجمين ديال الخصم",
    "🥇 Premier gardien battu au chamboule-tout par sa petite sœur de 3 ans et demi": "🥇 أول حارس غلباتو ختو الصغيرة فعمرها 3 سنين ونص",
    "🥇 Seul joueur à demander « c'était hors-jeu ? » quand le ballon est déjà dans le filet": "🥇 اللاعب الوحيد اللي كيسول «كان تسلّل؟» والكورة راه فالشبكة",
    "🆕 NOUVELLE RECRUE": "🆕 لاعبة جديدة",
    "Asmae, 3 ans et demi, rejoint le club !": "أسماء، عندها 3 سنين ونص، دخلات للفريق!",
    "Elle a déjà plus d'arrêts qu'Abdou. Elle n'a juste jamais rendu un seul ballon.": "شدّات كويرات كثر من عبدو. غير هي ما رجّعات حتى كورة لحد.",
    "Rencontrer Asmae →": "تلاقى بأسماء ←",
    "© 2026 Abdou la Passoire FC — Tous droits réservés aux attaquants adverses et à Asmae (c'est à elle).": "© 2026 عبدو المصفاة — الحقوق كاملة للمهاجمين ديال الخصم ولأسماء (راه ديالها).",
    "🥅 Ici, les filets ne sont jamais au chômage !": "🥅 الشبكة هنا ديما خدامة!",
    "📊 Le bilan de la saison": "📊 حصيلة الموسم",
    "Une saison exceptionnelle pour les attaquants adverses !": "موسم استثنائي للمهاجمين ديال الخصم!",
    "Arrêts décisifs": "تصدّيات حاسمة",
    "Clean sheets": "ماتشات بلا أهداف",
    "🎯 Compétences du gardien": "🎯 مهارات الحارس",
    "Arrêts réflexes": "تصدّيات بردّة الفعل",
    "Plongeons spectaculaires": "تقفيزات خيالية",
    "Ballons relâchés": "كويرات فلتو من يديه",
    "Confiance en soi": "الثقة فراسو",
    "Excuses après le match": "الأعذار من بعد الماتش",
    "🏆 Les records historiques": "🏆 الأرقام القياسية",
    "Le record du siècle": "رقم القرن",
    "7 buts encaissés en seulement 12 minutes.": "دخلات عليه 7 أهداف غير فـ12 دقيقة.",
    "Les gants magiques": "القفازات السحرية",
    "Un ballon sur deux arrive à traverser les mains.": "كل كورة من جوج كتدوز من بين يديه.",
    "Le mental d'acier": "معنويات ديال الحديد",
    "Après 5 buts encaissés, Abdou demande encore à jouer.": "من بعد 5 أهداف، عبدو باقي باغي يلعب.",
    "⚔️ Abdou VS Asmae (3 ans et demi)": "⚔️ عبدو ضد أسماء (3 سنين ونص)",
    "Arrêts": "التصدّيات",
    "Abdou : 3 sur 127 tirs. Asmae : 100 %, elle attrape et ne lâche plus.": "عبدو: 3 من أصل 127 تسديدة. أسماء: 100%، كتشدّ الكورة وما كتطلقهاش.",
    "Gestion de crise": "التعامل مع الأزمات",
    "Abdou : « c'était pas ma faute ». Asmae : « pourquoi ? » (x 47, sans pause).": "عبدو: «ماشي أنا السبب». أسماء: «علاش؟» (47 مرة بلا ما تحبس).",
    "Autorité à la maison": "السلطة فالدار",
    "Abdou : 4 %. Asmae : Jojo cède au troisième regard, Rihab au deuxième.": "عبدو: 4%. أسماء: جوجو كيسلّم من النظرة الثالثة، وريحاب من الثانية.",
    "🎮 Simulateur de match": "🎮 محاكي الماتش",
    "Tu veux connaître les prochaines performances d'Abdou ?": "باغي تعرف شنو غادي يدير عبدو فالماتش الجاي؟",
    "Lancer un nouveau match ⚽": "بدا ماتش جديد ⚽",
    "Effacer la honte 🧽": "مسح الحشومة 🧽",
    "En attente du coup d'envoi...": "كنسناو الصفّارة ديال البداية...",
    "© 2026 Abdou FC — Statistiques certifiées par personne !": "© 2026 عبدو FC — إحصائيات ما صادق عليها حتى واحد!",
    "UNE SÉRIE 100% MAROCAINE": "سلسلة مغربية 100%",
    "Bienvenue à Dar Abdou !": "مرحبا بكم فدار عبدو!",
    "Entre les exploits sportifs d'Abdou, les crises de Jojo les décisions de Rihab et les « pourquoi ? » d'Asmae (3 ans et demi), chaque journée est une nouvelle aventure.": "بين الإنجازات الرياضية ديال عبدو، عصبية جوجو، قرارات ريحاب و«علاش؟» ديال أسماء (3 سنين ونص)، كل نهار مغامرة جديدة.",
    "مرحبا بيكم فدار عبدو !": "مرحبا بيكم فدار عبدو !",
    "دخلتي للدار؟ صافي، وجد راسك للضحك ! 😂": "دخلتي للدار؟ صافي، وجد راسك للضحك ! 😂",
    "🎭 Les personnages principaux": "🎭 الشخصيات الرئيسية",
    "LE FILS": "الولد",
    "Gardien de but professionnel dans l'art de laisser passer les ballons.": "حارس محترف ففنّ تخلي الكويرات تدوز.",
    "« Maman, c'était pas ma faute ! »": "«ماما، ماشي أنا السبب!»",
    "Voir son profil →": "شوف الصفحة ديالو ←",
    "LE PAPA": "با العائلة",
    "Jojo le stratège": "جوجو المخطّط",
    "Expert football depuis son canapé. Il aurait pu être sélectionneur des Lions de l'Atlas.": "خبير كورة من فوق الصالون. كان يقدر يكون مدرّب المنتخب.",
    "« Moi, à son âge, j'arrêtais même les pénaltys ! »": "«فعمرو، حتى ضربات الجزاء كنت كنشدّهم!»",
    "Découvrir Jojo →": "تعرّف على جوجو ←",
    "LA MAMAN": "مّ العائلة",
    "Présidente, arbitre, VAR et directrice générale. Personne ne discute ses décisions.": "الرئيسة، الحكمة، الـVAR والمديرة العامة. حتى واحد ما كيناقش قراراتها.",
    "« Jojo ! Ssir t9ada ! »": "«جوجو! سير تقضّى!»",
    "Découvrir Rihab →": "تعرّف على ريحاب ←",
    "LA PETITE SŒUR (3 ANS ET DEMI)": "الخت الصغيرة (3 سنين ونص)",
    "Asmae la Cheffe Suprême": "أسماء الشيف الكبيرة",
    "Plus petite que tout le monde, plus puissante que tout le monde. Le « et demi » est très important.": "صغيرة على الجميع، ولكن هي اللي حاكمة. وداك «ونص» مهم بزاف.",
    "« C'est à moi ! Pourquoi ? Non ! »": "«ديالي! علاش؟ لا!»",
    "Découvrir Asmae →": "تعرّف على أسماء ←",
    "🎬 Les épisodes de la famille": "🎬 حلقات العائلة",
    "Des histoires inspirées de la vraie vie... ou presque !": "حكايات من الواقع... تقريباً!",
    "ÉPISODE 01": "الحلقة 01",
    "Abdou encaisse 5 buts !": "عبدو دخلات عليه 5 ديال الأهداف!",
    "Jojo devient fou, Rihab demande des explications et Abdou cherche déjà des excuses.": "جوجو غادي يحمق، ريحاب كتطلب التوضيحات وعبدو بدا كيقلب على الأعذار.",
    "⚽ Football / Famille": "⚽ كورة / عائلة",
    "ÉPISODE 02": "الحلقة 02",
    "Jojo devient entraîneur !": "جوجو ولا مدرّب!",
    "Après avoir regardé deux vidéos sur YouTube, Jojo décide de révolutionner le football mondial.": "من بعد ما تفرّج فجوج فيديوهات فـYouTube، جوجو قرّر يبدّل الكورة فالعالم كامل.",
    "😂 Comédie": "😂 كوميديا",
    "ÉPISODE 03": "الحلقة 03",
    "Rihab sort le carton rouge !": "ريحاب خرجات الكارطون لحمر!",
    "Après une nouvelle défaite, Rihab convoque une réunion extraordinaire.": "من بعد خسارة جديدة، ريحاب عيطات لاجتماع مستعجل.",
    "🚨 Drame familial": "🚨 دراما عائلية",
    "ÉPISODE 04": "الحلقة 04",
    "Le dîner après le match": "العشا من بعد الماتش",
    "Abdou a encaissé 7 buts. Jojo a faim. Rihab a décidé de ne pas cuisiner.": "دخلات على عبدو 7 ديال الأهداف. جوجو جاع. ريحاب قرّرات ما تطيبش.",
    "🍲 Situation critique": "🍲 وضعية حرجة",
    "ÉPISODE 05": "الحلقة 05",
    "Asmae confisque le ballon": "أسماء خدات الكورة وما بغاتش ترجعها",
    "Elle le serre dans ses bras et refuse de le rendre. Pour la première fois, la famille voit un vrai gardien.": "شدّاتها لحضنها ورفضات ترجعها. لأول مرة العائلة شافت حارس بصّح.",
    "👧 Tension maximale": "👧 التوتر وصل للماكس",
    "ÉPISODE 06": "الحلقة 06",
    "« Pourquoi ? » (x 100)": "«علاش؟» (100 مرة)",
    "Jojo explique la tactique. Asmae demande pourquoi. Jojo explique pourquoi. Asmae demande pourquoi. Jojo va prendre l'air.": "جوجو كيشرح الخطة. أسماء كتسول علاش. جوجو كيشرح علاش. أسماء كتعاود تسول علاش. جوجو خرج يشمّ الهوا.",
    "🌀 Boucle infinie": "🌀 دورة ما كتساليش",
    "SCÈNE CULTE": "مشهد أسطوري",
    "Une soirée ordinaire chez Dar Abdou": "سهرة عادية فدار عبدو",
    "Maman, aujourd'hui j'ai fait un très bon match !": "ماما، اليوم لعبت ماتش زوين بزاف!",
    "Ch7al ch7al ? Combien de buts ?": "شحال شحال؟ شحال من هدف؟",
    "Juste 5 maman... mais j'ai presque arrêté un ballon !": "غير 5 ماما... ولكن كنت غادي نشدّ كورة!",
    "WACH NTA GARDIEN OU PASSOIRE ?! 😭": "واش نتا حارس ولا مصفاة؟! 😭",
    "Jojo, nta skot ! Et Abdou, sir lwel 3endek les gants !": "جوجو، نتا سكت! وعبدو، سير لّول عندك القفازات!",
    "Chwiya 3lina... 😭": "شوية علينا... 😭",
    "Abdou, pourquoi t'as perdu ? Pourquoi ? Pourquoi ?": "عبدو، علاش خسرتي؟ علاش؟ علاش؟",
    "Rihab... la petite pose les questions que je n'ose plus poser. 😶": "ريحاب... الصغيرة كتسول الأسئلة اللي ما بقيتش كنقدر نسول. 😶",
    "❤️ La famille avant tout !": "❤️ العائلة قبل كلشي!",
    "Ils se disputent, ils rigolent, ils crient... mais ils restent une famille !": "كيتخاصمو، كيضحكو، كيغوتو... ولكن كيبقاو عائلة وحدة!",
    "الضحك والنشاط ديما فدار عبدو !": "الضحك والنشاط ديما فدار عبدو !",
    "Retour au profil d'Abdou →": "رجع لصفحة عبدو ←",
    "© 2026 Dar Abdou — Une production familiale.": "© 2026 دار عبدو — إنتاج عائلي.",
    "Tout droits réservés": "الحقوق كاملة محفوظة",
    "Voici Jojo !": "ها هو جوجو!",
    "LE PAPA OFFICIEL": "با العائلة الرسمي",
    "Jojo est un grand spécialiste du football. Il connaît toutes les tactiques, tous les entraîneurs et toutes les stratégies du monde.": "جوجو خبير كبير فالكورة. عارف الخطط والمدرّبين والاستراتيجيات ديال العالم كامل.",
    "Malheureusement, malgré ses nombreux conseils, son fils Abdou continue de transformer les cages en autoroute.": "للأسف، رغم النصائح ديالو كاملين، ولدو عبدو باقي كيحوّل المرمى لطريق سيّار.",
    "⚽ Ses spécialités": "⚽ التخصصات ديالو",
    "Entraîneur depuis le canapé": "مدرّب من فوق الصالون",
    "Il connaît mieux le football que tous les entraîneurs du monde réunis, selon lui.": "على حسابو، كيعرف الكورة حسن من مدرّبي العالم كاملين مجموعين.",
    "Les conseils tactiques": "النصائح التكتيكية",
    "« Abdou ! Mais pourquoi tu as plongé à gauche ? Le ballon était à droite ! »": "«عبدو! علاش تقفّزتي لليسار؟ الكورة كانت لليمين!»",
    "Le regard du papa": "نظرة با",
    "Un simple regard après un but encaissé suffit à arrêter le match.": "غير نظرة من بعد هدف كافية باش توقف الماتش.",
    "« Moi à son âge, même les attaquants avaient peur de tirer ! »": "«فداك العمر ديالي، حتى المهاجمين كانو كيخافو يضربو!»",
    "— Jojo, ancien gardien autoproclamé": "— جوجو، حارس سابق على حسابو",
    "🎬 Dialogue familial": "🎬 حوار عائلي",
    "Abdou ! Tu dois sortir sur le ballon !": "عبدو! خاصك تخرج للكورة!",
    "Mais papa, j'avais peur !": "ولكن با، كنت خايف!",
    "Peur de quoi ? Du ballon ou du gardien ?": "خايف من شنو؟ من الكورة ولا من الحارس؟",
    "Papa, je crois que je vais devenir attaquant...": "با، كنظن غادي نولي مهاجم...",
    "ASTAGHFIRULLAH ! 😭": "أستغفر الله! 😭",
    "Baba, pourquoi tu cries sur Abdou ? 🍼": "با، علاش كتغوت على عبدو؟ 🍼",
    "... Pour rien, habibti. Viens, on va manger un gâteau. 🤫": "... والو حبيبتي. يالاه نمشيو ناكلو حلوة. 🤫",
    "📋 Le tableau tactique de Jojo": "📋 الخطة التكتيكية ديال جوجو",
    "Un conseil de grand expert (autoproclamé), livré gratuitement.": "نصيحة من خبير كبير (على حسابو)، بالمجّان.",
    "Demander conseil à Jojo 🧠": "طلب النصيحة من جوجو 🧠",
    "⚠️ Attention !": "⚠️ ردّ البال!",
    "Jojo est actuellement à la recherche d'un nouveau gardien. Son propre fils ne figure plus dans ses plans tactiques. Nouveau candidat sérieux : Asmae, 3 ans et demi. Elle attrape tout. Elle ne rend rien, mais Jojo dit que c'est un détail.": "جوجو كيقلب دابا على حارس جديد. ولدو ما بقاش داخل فالخطة. المرشحة الجديدة: أسماء، عندها 3 سنين ونص. كتشدّ كلشي وما كترجع والو، ولكن جوجو كيقول هادي غير تفصيلة.",
    "© 2026 Famille Abdou — Jojo Football Academy.": "© 2026 عائلة عبدو — أكاديمية جوجو للكورة.",
    "PRÉSIDENTE DU CLUB": "رئيسة النادي",
    "Voici Rihab !": "ها هي ريحاب!",
    "Rihab est la maman d'Abdou et la véritable patronne de cette famille.": "ريحاب هي مّ عبدو والمولّاة بصّح ديال هاد العائلة.",
    "Elle ne comprend pas pourquoi son fils encaisse autant de buts, mais elle sait exactement qui doit ranger sa chambre après chaque match.": "ما فاهمةش علاش ولدها كتدخل عليه هاد الأهداف كاملين، ولكن عارفة مزيان شكون خاصو يرتّب بيتو من بعد كل ماتش.",
    "👑 Ses pouvoirs officiels": "👑 الصلاحيات الرسمية ديالها",
    "Le regard de Rihab": "نظرة ريحاب",
    "Plus puissant qu'un carton rouge. Aucun joueur ne résiste.": "أقوى من الكارطون لحمر. حتى لاعب ما كيصمد ليها.",
    "La VAR familiale": "الـVAR ديال العائلة",
    "Elle revoit chaque erreur d'Abdou, même celles de l'année dernière.": "كتعاود تشوف كل غلطة ديال عبدو، حتى ديال العام اللي فات.",
    "La prime de match": "منحة الماتش",
    "Un bon dîner uniquement si Abdou arrête au moins un ballon.": "عشا زوين غير إلا شدّ عبدو شي كورة وحدة على الأقل.",
    "« Jojo, ton fils a encaissé 5 buts. Et toi, tu me demandes ce qu'on mange ce soir ? »": "«جوجو، ولدك دخلات عليه 5 أهداف، ونتا كتسولني شنو غادي نتعشاو؟»",
    "— Rihab, présidente et directrice générale": "— ريحاب، الرئيسة والمديرة العامة",
    "🎬 Le conseil de famille": "🎬 اجتماع العائلة",
    "Abdou, combien de buts aujourd'hui ?": "عبدو، شحال من هدف اليوم؟",
    "Maman... seulement 4 !": "ماما... غير 4!",
    "Seulement ?! Wach nta gardien ou passoire ?": "غير؟! واش نتا حارس ولا مصفاة؟",
    "Moi je lui avais expliqué la tactique !": "أنا كنت شارح ليه الخطة!",
    "Jojo, nta skot ! Tu n'as rien arrêté non plus ! 😂": "جوجو، نتا سكت! حتى نتا ما شدّيتي والو! 😂",
    "Je peux quand même manger ?": "واش نقدر ناكل على الأقل؟",
    "Ssir lwel, jib les gants ! 😭": "سير لّول، جيب القفازات! 😭",
    "Mama, c'est quoi un but ? 🤔": "ماما، شنو هو الهدف؟ 🤔",
    "Un truc qu'Abdou laisse entrer chez nous, habibti. Mange ta soupe. 🥣": "شي حاجة عبدو كيخلّيها تدخل لدارنا، حبيبتي. كولي الشوربة ديالك. 🥣",
    "🌡️ Le Rihab-mètre": "🌡️ مقياس ريحاب",
    "Annonce le score à Rihab et observe le niveau d'alerte.": "قول لريحاب شحال سالا الماتش وشوف درجة الإنذار.",
    "Annoncer le score 😬": "قول النتيجة 😬",
    "🚨 Décision officielle": "🚨 القرار الرسمي",
    "Rihab annonce une réunion extraordinaire de famille. L'avenir sportif d'Abdou sera étudié après la vaisselle.": "ريحاب عيطات لاجتماع عائلي مستعجل. مستقبل عبدو الرياضي غادي يتناقش من بعد الماعن.",
    "© 2026 Famille Abdou — Rihab décide, les autres exécutent !": "© 2026 عائلة عبدو — ريحاب كتقرّر والباقي كينفّذ!",
    "LA PETITE SŒUR OFFICIELLE": "الخت الصغيرة الرسمية",
    "Voici Asmae !": "ها هي أسماء!",
    "Asmae est la petite sœur d'Abdou. Elle est la plus petite de la famille, mais personne n'a encore réussi à lui faire changer d'avis. Même pas Rihab.": "أسماء هي خت عبدو الصغيرة. هي أصغر وحدة فالعائلة، ولكن حتى واحد ما قدر يبدّل ليها رأيها. حتى ريحاب.",
    "Elle sait tout, elle commente tout, et elle demande « pourquoi ? » à chaque réponse. Les experts parlent d'un système de défense impénétrable.": "عارفة كلشي وكتعلّق على كلشي، وكتسول «علاش؟» مع كل جواب. الخبراء كيقولو عندها دفاع ما كيتخرقش.",
    "👆 Clique sur Asmae. À tes risques.": "👆 كليكي على أسماء، ولكن على مسؤوليتك.",
    "Le ballon confisqué": "الكورة المحجوزة",
    "Le seul gardien de la famille qui ne laisse rien passer : elle prend le ballon et ne le rend jamais. 100 % d'arrêts, 0 % de restitutions.": "الحارسة الوحيدة فالعائلة اللي ما كتخلّي والو يدوز: كتشدّ الكورة وما كترجعهاش. 100% تصدّيات، 0% ترجيع.",
    "Le « pourquoi ? » infini": "«علاش؟» اللي ما كتساليش",
    "Chaque réponse engendre un nouveau « pourquoi ? ». Jojo a tenu 4 minutes. Un record.": "كل جواب كيتبعو «علاش؟» جديدة. جوجو صبر 4 دقايق. رقم قياسي.",
    "La bouille qui désarme": "الوجه اللي كيربح كلشي",
    "Un regard, un petit sourire, et le troisième gâteau arrive tout seul.": "غير نظرة وابتسامة صغيرة، والحلوة الثالثة كتجي بوحدها.",
    "L'invisibilité": "الاختفاء",
    "Elle met un coussin sur sa tête : elle est officiellement introuvable pendant le dîner.": "كتحط مخدّة فوق راسها: رسمياً ما كايناش وقت العشا.",
    "« C'est à moi le ballon. Et celui d'Abdou. Et celui du voisin. »": "«الكورة ديالي. وكورة عبدو. وحتى كورة الجار.»",
    "— Asmae, 3 ans et demi, négociatrice en chef": "— أسماء، 3 سنين ونص، كبيرة المفاوضين",
    "🗣️ Le traducteur d'Asmae": "🗣️ ترجمان أسماء",
    "Écoute ce que dit la cheffe (traduction non garantie).": "سمع شنو كتقول الشيف (الترجمة ماشي مضمونة).",
    "Écouter Asmae 👧🏽": "سمع أسماء 👧🏽",
    "🎬 Un match qui tourne mal": "🎬 ماتش خرج على السيطرة",
    "Asmae, rends-moi le ballon, s'il te plaît.": "أسماء، عافاك رجّعي ليا الكورة.",
    "Non.": "لا.",
    "Pourquoi non ?": "علاش لا؟",
    "Pourquoi pourquoi ?": "علاش علاش؟",
    "Euh... parce que c'est mon ballon ?": "آه... حيت هادي كوري؟",
    "Pourquoi ? 😇": "علاش؟ 😇",
    "Abdou, tu viens de perdre 1-0 contre une fille de 3 ans et demi. Et tu n'as pas encore le ballon. 😭": "عبدو، خسرتي دابا 1-0 قدّام طفلة عندها 3 سنين ونص. وحتى الكورة مازال ما عندكش. 😭",
    "🚨 Alerte maison": "🚨 إنذار فالدار",
    "Tous les ballons de la maison ont été saisis par Asmae et cachés « à un endroit secret » (sous son lit). Négociations en cours. Prix demandé : un gâteau, deux câlins et le silence de Jojo.": "أسماء شدّات كويرات الدار كاملين وخبّاتهم «فبلاصة سرّية» (تحت الناموسية ديالها). المفاوضات باقيين. الثمن: حلوة، جوج حضينات وجوجو يسكت.",
    "© 2026 Famille Abdou — Asmae a validé ce site. Elle ne sait pas lire, mais elle a dit oui.": "© 2026 عائلة عبدو — أسماء وافقات على هاد الموقع. ما كتعرفش تقرا، ولكن قالت واخا.",
    "Abdou la Passoire | Gardien de légende": "عبدو المصفاة | حارس أسطوري",
    "Statistiques officielles | Abdou FC": "الإحصائيات الرسمية | عبدو FC",
    "دار عبدو | La famille Abdou": "دار عبدو | عائلة عبدو",
    "Jojo | Le papa d'Abdou": "جوجو | با عبدو",
    "Rihab | La maman d'Abdou": "ريحاب | مّ عبدو",
    "Asmae | La petite sœur d'Abdou": "أسماء | خت عبدو الصغيرة",
    "Découvrez Abdou la Passoire, le gardien qui laisse passer les ballons mais jamais une occasion de rigoler !": "تعرّف على عبدو المصفاة، الحارس اللي كيخلّي الكويرات تدوز ولكن عمرّو كيضيّع فرصة باش يضحّككم!",
    "Abdou la Passoire": "عبدو المصفاة",
    "Abdou, le gardien de but": "عبدو، حارس المرمى",
    "Jojo, le papa d'Abdou": "جوجو، با عبدو",
    "Rihab, la maman d'Abdou": "ريحاب، مّ عبدو",
    "Asmae, la petite sœur d'Abdou": "أسماء، خت عبدو الصغيرة",
    "Clique pour marquer (contre lui)": "كليكي باش تسجّل (عليه)",
    "Le soleil était dans mes yeux. Même la nuit.": "الشمس كانت فعينيّا. حتى فالليل.",
    "Le ballon a changé de direction en route. C'est illégal.": "الكورة بدّلات الطريق وهي جاية. هادشي ممنوع.",
    "J'ai laissé passer le ballon par politesse.": "خلّيت الكورة تدوز غير من باب الأدب.",
    "Ce n'était pas un but, c'était une surprise.": "ما كانش هدف، كانت غير مفاجأة.",
    "Mes gants étaient en grève.": "القفازات ديالي كانو مضربين.",
    "Le ballon m'a regardé de travers.": "الكورة شافت فيا بنظرة خايبة.",
    "J'économisais mon énergie pour les tirs au but.": "كنت كنوفّر الطاقة لضربات الجزاء.",
    "Les cages ont bougé. Je jure.": "المرمى هو اللي تحرّك. كنحلف.",
    "C'est à moi !": "ديالي!",
    "Pourquoi ?": "علاش؟",
    "Abdou, t'as perdu ? Pourquoi ?": "عبدو، خسرتي؟ علاش؟",
    "Je veux le ballon. Et l'autre ballon aussi.": "بغيت الكورة. وحتى الكورة لخرا.",
    "Mama dit non. Baba dit oui, en cachette.": "ماما كتقول لا. وبابا كيقول واخا فالخفاء.",
    "Je suis pas petite, je suis grande !": "أنا ماشي صغيرة، أنا كبيرة!",
    "Plonge à gauche. Sauf si le ballon va à gauche. Là, plonge à droite.": "تقفّز لليسار. إلا مشات الكورة لليسار، عاد تقفّز لليمين.",
    "Regarde le ballon, pas les nuages. Les nuages ne marquent pas.": "شوف للكورة ماشي للسحاب. السحاب ما كيسجّلش.",
    "Pour arrêter un tir : sois grand. Voire très grand.": "باش توقف التسديدة: كون طويل. ولا طويل بزاف.",
    "Respire. Recule de trois mètres. Puis reviens dans le but, quand même.": "تنفّس. رجع اللور بثلاثة متر. ومن بعد رجع للمرمى على أي حال.",
    "À mon époque, le ballon avait peur de nous. Là, il est très à l'aise.": "فوقتنا الكورة كانت كتخاف منّا. دابا مرتاحة بزاف.",
    "Si tu ne peux pas l'arrêter, fais semblant de l'avoir laissé passer exprès.": "إلا ما قدرتيش تشدّها، دير راسك خليتيها تدوز بالقصد.",
    "🚨 FLASH INFO : Abdou encaisse un but pendant l'échauffement": "🚨 خبر عاجل: عبدو دخلات عليه كورة فالإحماء",
    "Jojo annonce qu'il va « tout changer » (encore)": "جوجو كيعلن أنه غادي «يبدّل كلشي» (مرة أخرى)",
    "Rihab a vu le score. La région est en alerte": "ريحاب شافت النتيجة. المنطقة كاملة فحالة استنفار",
    "Asmae a confisqué le ballon : 0 but possible, 0 négociation": "أسماء شدّات الكورة: مستحيل يتسجّل هدف، ومستحيل التفاوض",
    "Le ballon d'Abdou a retrouvé sa liberté (dans le filet)": "كورة عبدو رجعات للحرية (فالشبكة)",
    "Alerte météo : averses de « pourquoi ? » sur toute la maison": "نشرة الطقس: زخّات ديال «علاش؟» فالدار كاملة",
    "Jojo hurle. Rihab prépare la babouche.": "جوجو كيغوت. ريحاب كتوجد الشّبّاطة.",
    "Asmae : « Abdou, pourquoi ? »": "أسماء: «عبدو، علاش؟»",
    "Rihab ouvre la VAR familiale.": "ريحاب حلّات الـVAR ديال العائلة.",
    "Jojo soupire très fort.": "جوجو تنهّد بصوت عالي.",
    "Rihab : « Mouais. Mange quand même. »": "ريحاب: «إيوا... كول على أي حال.»",
    "😌 Zen total. Une brise légère.": "😌 هانية بزاف. غير نسمة خفيفة.",
    "🙂 Un sourcil se lève...": "🙂 حاجب واحد طلع...",
    "😐 Le regard. Celui-là.": "😐 النظرة... هاديك.",
    "😠 Elle utilise ton prénom complet.": "😠 ناداتك باسمك كامل.",
    "🔥 « Ssir t9ada ! » retentit": "🔥 «سير تقضّى!» كتسمع فالدّار",
    "🩴 ALERTE BABOUCHE ! Évacuation !": "🩴 إنذار الشّبّاطة! إخلاء المكان!",
    "NON ! Le ballon est à MOI !": "لا! الكورة ديالي أنا!",
    "Compteurs remis à zéro. Rihab, elle, n'a rien oublié. 👀": "العدادات رجعو للصفر. أما ريحاب ما نسات والو. 👀",
    "😭 BUUUT !": "😭 جوووول!",
    "Épisodes": "الحلقات",
    "Lire l'épisode →": "قرا الحلقة ←",
    "← Retour aux épisodes": "← رجع للحلقات",
    "← Épisode précédent": "← الحلقة اللي فاتت",
    "Tous les épisodes": "الحلقات كاملين",
    "Épisode suivant →": "الحلقة الجاية ←",
    "Retour à la maison →": "رجع للدار ←",
    "Navigation des épisodes": "التنقّل بين الحلقات",
    "Ch7al ch7al ?": "شحال شحال؟",
    "Oui.": "إيه.",
    "Abdou encaisse 5 buts !": "عبدو دخلات عليه 5 ديال الأهداف!",
    "Jojo devient entraîneur !": "جوجو ولا مدرّب!",
    "Rihab sort le carton rouge !": "ريحاب خرجات الكارطون لحمر!",
    "Le dîner après le match": "العشا من بعد الماتش",
    "Asmae confisque le ballon": "أسماء خدات الكورة وما بغاتش ترجعها",
    "« Pourquoi ? » x 100": "«علاش؟» 100 مرة",
    "Épisode 01 — La saison commence fort... surtout pour les attaquants.": "الحلقة 01 — الموسم بدا بقوة... خصوصاً عند المهاجمين.",
    "Épisode 02 — Deux vidéos, un tableau tactique et beaucoup trop de confiance.": "الحلقة 02 — جوج فيديوهات، خطة تكتيكية وثقة زايدة بزاف.",
    "Épisode 03 — À la maison, l'arbitre ne négocie pas.": "الحلقة 03 — فالدار، الحكمة ما كتفاوضش.",
    "Épisode 04 — Ce soir, le menu dépend du score.": "الحلقة 04 — عشا اليوم على حساب النتيجة.",
    "Épisode 05 — Une parade parfaite. Une restitution impossible.": "الحلقة 05 — تصدّية كاملة. وترجيع مستحيل.",
    "Épisode 06 — Une question simple. Cent relances.": "الحلقة 06 — سؤال بسيط. ومية سؤال من بعدو.",
    "Un match, cinq buts, et une explication différente à chaque tir.": "ماتش، خمسة ديال الأهداف، وعذر جديد مع كل تسديدة.",
    "Jojo a regardé deux vidéos de tactique. Le football mondial ne sera plus jamais pareil.": "جوجو تفرّج فجوج فيديوهات على الخطط. الكورة فالعالم كامل ما غاديش تبقى كيف كانت.",
    "Après une nouvelle défaite, Rihab convoque toute la famille pour une réunion extraordinaire.": "من بعد خسارة جديدة، ريحاب عيطات للعائلة كاملة لاجتماع مستعجل.",
    "Abdou a encaissé sept buts. Jojo a faim. Rihab a déjà pris sa décision.": "دخلات على عبدو سبعة ديال الأهداف. جوجو جاع. وريحاب قرّرات شنو غادي يوقع.",
    "La famille découvre qu'Asmae est la seule à vraiment arrêter les tirs d'Abdou.": "العائلة كتكتاشف أن أسماء هي الوحيدة اللي كتشدّ تسديدات عبدو بصّح.",
    "Jojo explique sa tactique. Asmae veut comprendre chaque détail. Vraiment chaque détail.": "جوجو كيشرح الخطة ديالو. أسماء باغية تفهم كل تفصيلة. كل تفصيلة بصّح.",
    "Épisode 01 : Abdou encaisse 5 buts ! | Dar Abdou": "الحلقة 01: عبدو دخلات عليه 5 ديال الأهداف! | دار عبدو",
    "Épisode 02 : Jojo devient entraîneur ! | Dar Abdou": "الحلقة 02: جوجو ولا مدرّب! | دار عبدو",
    "Épisode 03 : Rihab sort le carton rouge ! | Dar Abdou": "الحلقة 03: ريحاب خرجات الكارطون لحمر! | دار عبدو",
    "Épisode 04 : Le dîner après le match | Dar Abdou": "الحلقة 04: العشا من بعد الماتش | دار عبدو",
    "Épisode 05 : Asmae confisque le ballon | Dar Abdou": "الحلقة 05: أسماء شدّات الكورة | دار عبدو",
    "Épisode 06 : « Pourquoi ? » x 100 | Dar Abdou": "الحلقة 06: «علاش؟» 100 مرة | دار عبدو",
    "Abdou encaisse cinq buts et trouve une excuse pour chacun dans ce premier épisode de Dar Abdou.": "عبدو دخلات عليه خمسة ديال الأهداف ولقى عذر لكل واحد فهاد الحلقة اللولة من دار عبدو.",
    "Jojo devient entraîneur après deux vidéos de tactique et transforme le salon en centre d'entraînement.": "جوجو ولا مدرّب من بعد جوج فيديوهات ديال الخطط وحوّل الصالون لمركز تدريب.",
    "Après une nouvelle défaite, Rihab réunit la famille et sort le carton rouge.": "من بعد خسارة جديدة، ريحاب جمّعات العائلة وخرجات الكارطون لحمر.",
    "Après sept buts encaissés, Abdou et Jojo découvrent le menu spécial de Rihab.": "من بعد ما دخلات على عبدو سبعة ديال الأهداف، هو وجوجو غادي يكتاشفو المينيو الخاص بريحاب.",
    "Asmae arrête le ballon d'Abdou et refuse de le rendre : la famille a trouvé son vrai gardien.": "أسماء شدّات كورة عبدو ورفضات ترجعها: العائلة لقات الحارس الحقيقي.",
    "Asmae pose cent fois la même question pendant que Jojo tente d'expliquer sa tactique.": "أسماء كتسول نفس السؤال مية مرة وجوجو كيحاول يشرح الخطة ديالو.",
    "Scène 1 — Avant le match": "المشهد 1 — قبل الماتش",
    "Abdou ajuste ses gants avec beaucoup de sérieux.": "عبدو كيسوّي القفازات ديالو بجدّية كبيرة.",
    "Aujourd'hui, tu sors sur le ballon. Tu ne le regardes pas passer !": "اليوم خاصك تخرج للكورة. ما تبقاش غير كتفرّج فيها وهي كتدوز!",
    "Bien sûr, papa. J'ai étudié les grands gardiens.": "طبعاً با. قريت على الحراس الكبار.",
    "Tu as surtout étudié le menu du goûter.": "اللي قريتي مزيان هو المينيو ديال الكولاسيون.",
    "Scène 2 — Le match commence": "المشهد 2 — الماتش بدا",
    "Un tir arrive. Abdou plonge... de l'autre côté. But. Puis un deuxième. Puis un troisième.": "جات تسديدة. عبدو تقفّز... للجهة الخرى. هدف. ومن بعد الثاني. ومن بعد الثالث.",
    "À gauche, Abdou !": "لليسار، عبدو!",
    "J'y suis allé ! Le ballon a changé d'avis !": "مشيت لليسار! الكورة هي اللي بدّلات رأيها!",
    "Le ballon n'a pas d'avis, il a marqué !": "الكورة ما عندهاش رأي، راه سجّلات!",
    "Scène 3 — Le bilan": "المشهد 3 — الحصيلة",
    "Après le coup de sifflet, le score affiche 5–0.": "من بعد الصفّارة، النتيجة ولات 5–0.",
    "Cinq... mais j'en ai presque arrêté un !": "خمسة... ولكن كنت غادي نشدّ وحدة!",
    "Pourquoi « presque » ?": "علاش «كنت غادي»؟",
    "Parce qu'il est passé juste à côté de mes gants.": "حيت دازت غير حدّ القفازات ديالي.",
    "Donc tu l'as presque regardé ?": "يعني غير كنتي غادي تشوف فيها؟",
    "La dernière parade": "آخر تصدّية",
    "Asmae attrape le ballon et le garde contre elle.": "أسماء شدّات الكورة وضمّاتها عندها.",
    "C'est bon, le match est fini. Le ballon est en sécurité avec moi.": "صافي، الماتش سالا. الكورة دابا فالأمان معايا.",
    "Scène 1 — Le nouveau coach": "المشهد 1 — المدرّب الجديد",
    "Au salon, Jojo sort un tableau, un feutre et un sifflet.": "فالصالون، جوجو خرج السبّورة والفلوماستر والصفّارة.",
    "À partir d'aujourd'hui, je suis votre entraîneur.": "من اليوم أنا المدرّب ديالكم.",
    "Tu vas venir sur le terrain ?": "واش غادي تجي للملعب؟",
    "Non, je dirige mieux depuis le canapé.": "لا، كنخطّط حسن من فوق الصالون.",
    "Scène 2 — La tactique révolutionnaire": "المشهد 2 — الخطة الثورية",
    "Jojo dessine trois flèches, quatre cercles et une croix qui ressemble à une pizza.": "جوجو رسم ثلاثة ديال السهام، ربعة ديال الدواير وصليب كيشبه للبيتزا.",
    "Abdou, si le ballon part à gauche, tu plonges à droite. Il ne s'y attendra jamais !": "عبدو، إلا مشات الكورة لليسار، تقفّز لليمين. عمرها ما غادي تتوقّعها!",
    "Et s'il part à droite ?": "وإلا مشات لليمين؟",
    "Tu plonges à gauche. C'est le même principe.": "تقفّز لليسار. نفس المبدأ.",
    "Scène 3 — L'entraînement": "المشهد 3 — التدريب",
    "Jojo siffle. Abdou plonge à droite pendant que le ballon roule tranquillement à gauche.": "جوجو صفّر. عبدو تقفّز لليمين والكورة مشات بشوية لليسار.",
    "Pourquoi tu as plongé du mauvais côté ?": "علاش تقفّزتي للجهة الغالطة؟",
    "J'ai suivi la tactique !": "تبعت الخطة!",
    "La tactique, c'était de l'arrêter !": "الخطة كانت هي تشدّها!",
    "Moi, je l'ai arrêté.": "أنا شدّيتها.",
    "Très bien. Demain, c'est toi l'entraîneuse.": "مزيان. غدا نتي اللي غادي تكوني المدرّبة.",
    "Pourquoi demain ? Je commence maintenant.": "علاش غدا؟ أنا غادي نبدا دابا.",
    "Scène 1 — La réunion commence": "المشهد 1 — الاجتماع بدا",
    "Dans le salon, Rihab pose un carton rouge sur la table. Tout le monde s'assoit très droit. Même Jojo range son sifflet.": "فالصالون، ريحاب حطّات كارطون لحمر فوق الطابلة. كلشي جلس مزيان. حتى جوجو خبّى الصفّارة.",
    "Réunion extraordinaire. Abdou a encore encaissé cinq buts.": "اجتماع مستعجل. دخلات على عبدو خمسة ديال الأهداف مرة أخرى.",
    "Mais maman, il y avait du vent !": "ولكن ماما، كان الريح!",
    "On était dans la salle de sport.": "كنا فالقاعة الرياضية.",
    "Un vent intérieur, alors.": "إيوا كان ريح داخلية.",
    "Scène 2 — La réclamation de Jojo": "المشهد 2 — الاعتراض ديال جوجو",
    "Jojo se lève et demande la parole comme s'il était devant un tribunal sportif.": "جوجو وقف وطلب الكلمة بحال إلا راه فمحكمة رياضية.",
    "Je voudrais déposer une réclamation. La tactique était excellente.": "بغيت ندير اعتراض. الخطة كانت ممتازة.",
    "Jojo, toi aussi tu as crié « plonge à gauche » quand le ballon était à droite.": "جوجو، حتى نتا غوتّي «تقفّز لليسار» والكورة كانت لليمين.",
    "C'était pour le déstabiliser.": "كان هادشي باش نخلّعو.",
    "Qui ? Abdou ou le ballon ?": "شكون؟ عبدو ولا الكورة؟",
    "La décision officielle": "القرار الرسمي",
    "Abdou, carton rouge... pour les excuses.": "عبدو، كارطون لحمر... على الأعذار.",
    "Je peux faire appel ?": "نقدر ندير استئناف؟",
    "Oui. Après avoir rangé ta chambre.": "إيوا. من بعد ما ترتّب بيتك.",
    "Et toi, carton rouge pour trop parler.": "ونتا، كارطون لحمر حيت كتهضر بزاف.",
    "Même l'arbitre est contre moi...": "حتى الحكمة ضدي...",
    "Scène 1 — Retour à la maison": "المشهد 1 — الرجوع للدار",
    "Abdou rentre du match. Jojo ouvre le frigo. Rihab pose calmement une pile d'assiettes sur la table.": "عبدو رجع من الماتش. جوجو حلّ الثلاجة. ريحاب حطّات بهدوء كومة ديال الطباسل فوق الطابلة.",
    "Alors, qu'est-ce qu'on mange ?": "إيوا، شنو غادي ناكلو؟",
    "Abdou a encaissé sept buts. Ce soir, le menu, c'est la vaisselle.": "دخلات على عبدو سبعة ديال الأهداف. مينيو الليلة هو غسل الماعن.",
    "Mais j'ai couru pendant tout le match !": "ولكن بقيت كنجري الماتش كامل!",
    "Tu as surtout couru après le ballon. Il était déjà dans le filet.": "جريتي غير مور الكورة. راه كانت دخلات للشبكة.",
    "Scène 2 — Les négociations": "المشهد 2 — المفاوضات",
    "Jojo tente de sauver le dîner avec ses talents de cuisinier autoproclamé.": "جوجو كيحاول ينقذ العشا بمهاراتو ديال الطياب على حسابو.",
    "Et si je cuisine ?": "وإلا طيّبت أنا؟",
    "Tu sais faire quoi ?": "كتعرف دير شنو؟",
    "Des commentaires sportifs.": "التعليق الرياضي.",
    "Ça ne se mange pas.": "هادشي ما كيتاكلش.",
    "Le partage selon Asmae": "القسمة على حساب أسماء",
    "Asmae apparaît avec un morceau de pain dans chaque main.": "أسماء بانت وفكل يد عندها طرف ديال الخبز.",
    "Asmae, tu peux partager ?": "أسماء، تقدري تقسمي معانا؟",
    "Parce qu'on est une famille.": "حيت حنا عائلة وحدة.",
    "D'accord. Je partage... avec moi.": "واخا. غادي نقسم... مع راسي.",
    "Finalement, Abdou commence à laver les assiettes. Jojo l'aide sous l'œil de Rihab.": "فالأخير، عبدو بدا كيغسل الماعن. جوجو كيساعدو وريحاب كتراقبهم.",
    "Voilà. Une bonne défense, ça commence dans la cuisine.": "هاكا. الدفاع المزيان كيبدا فالكوزينة.",
    "Je peux entraîner la vaisselle ?": "نقدر ندرّب الماعن؟",
    "Non. Elle, au moins, elle est déjà propre.": "لا. على الأقل الماعن راه نقي.",
    "Scène 1 — L'arrêt décisif": "المشهد 1 — التصدّية الحاسمة",
    "Dans le salon, Abdou fait une passe à Asmae. Elle attrape le ballon du premier coup et le serre contre elle.": "فالصالون، عبدو مرّر الكورة لأسماء. هي شدّاتها من اللولة وضمّاتها عندها.",
    "Bien joué ! Maintenant, rends-le-moi.": "برافو! دابا رجّعيها ليا.",
    "Mais c'est mon ballon !": "ولكن هادي كوري!",
    "Parce que je l'ai acheté.": "حيت أنا اللي شريتها.",
    "Moi, je l'ai arrêté. Il est à moi.": "أنا شدّيتها. راه ديالي.",
    "Scène 2 — La tactique de Jojo": "المشهد 2 — الخطة ديال جوجو",
    "Jojo essaie d'appliquer son plan. Abdou regarde à gauche. Asmae serre le ballon encore plus fort.": "جوجو كيحاول يطبّق الخطة. عبدو كيشوف لليسار. أسماء شدّات الكورة كثر.",
    "Abdou, détourne son attention vers la gauche !": "عبدو، شتّت انتباهها لليسار!",
    "J'ai tout vu.": "شفت كلشي.",
    "Elle a lu le jeu !": "قْرات اللعب!",
    "Elle a surtout lu mes intentions.": "قْرات غير النية ديالي.",
    "Une négociation serrée": "مفاوضات صعيبة",
    "Asmae, tu rends le ballon et tu auras un gâteau.": "أسماء، رجّعي الكورة وغادي نعطيك حلوة.",
    "Un gâteau maintenant ?": "حلوة دابا؟",
    "Alors je rends le ballon... après le gâteau.": "إيوا نرجّع الكورة... من بعد الحلوة.",
    "Première vraie parade de la saison !": "أول تصدّية بصّح فالموسم!",
    "Et première négociation que j'ai perdue sans même jouer.": "وأول مفاوضات خسرتها بلا ما نلعب حتى.",
    "Scène 1 — Le tableau tactique": "المشهد 1 — الخطة التكتيكية",
    "Au salon, Jojo dessine une tactique sur une feuille. Asmae s'assoit juste à côté de lui.": "فالصالون، جوجو كيرسم خطة فوق ورقة. أسماء جلسات حدا منو.",
    "Ici, Abdou garde le but. Là, les défenseurs protègent la cage.": "هنا عبدو كايحرس المرمى. وتما المدافعين كيحميو الشبكة.",
    "Pour empêcher le ballon d'entrer.": "باش يمنعو الكورة تدخل.",
    "Pourquoi il veut entrer ?": "علاش باغية تدخل؟",
    "Parce que les attaquants tirent.": "حيت المهاجمين كيشوطو.",
    "Pourquoi ils tirent ?": "علاش كيشوطو؟",
    "Pour marquer.": "باش يسجّلو.",
    "Pourquoi ils veulent marquer ?": "علاش باغين يسجّلو؟",
    "Jojo, pourquoi j'ai encaissé cinq buts ?": "جوجو، علاش دخلات عليا خمسة ديال الأهداف؟",
    "Scène 2 — Le coach bloque": "المشهد 2 — المدرّب تحبس",
    "Jojo regarde la feuille. Puis Asmae. Puis la porte.": "جوجو شاف فالورقة. من بعد فأسماء. ومن بعد فالباب.",
    "Parce que... c'est comme ça au football.": "حيت... هكا هي الكورة.",
    "Pas toi aussi !": "حتى نتا؟!",
    "La question continue": "السؤال باقي",
    "Jojo sort « prendre l'air ». Asmae le suit en continuant ses questions.": "جوجو خرج «يشمّ الهوا». أسماء تبعاتو وباقية كتسول.",
    "Pourquoi tu sors ? Pourquoi tu prends l'air ? Pourquoi l'air est dehors ?": "علاش خارج؟ علاش غادي تشمّ الهوا؟ وعلاش الهوا برا؟",
    "Au moins, pendant qu'ils discutent, personne ne demande le score.": "على الأقل وهما كيهضرو، حتى واحد ما كيسول على النتيجة.",
    "Moi, je le connais.": "أنا عارف النتيجة.",
    "Alors ne le dis pas.": "إيوا ما تقولهاش.",
    "La tata française": "التاتا الفرنسية",
    "Nouvelle supportrice officielle d'Abdou !": "مشجّعة عبدو الرسمية الجديدة!",
    "LA TATA SUPPORTRICE": "التاتا المشجّعة",
    "La tata française est officiellement passée du côté marocain !": "التاتا الفرنسية ولات رسمياً فصفّ المغاربة!",
    "Elle ne connaît peut-être pas les règles du foot, mais pour soutenir Abdou, elle connaît déjà tous les chants des supporters !": "يمكن ما عارفاش قوانين الكورة، ولكن باش تشجّع عبدو، راه حافظا أغاني المشجّعين كاملين!",
    "📣 Son soutien au bord du terrain": "📣 التشجيع ديالها حدا الملعب",
    "Les chants de supporters": "أغاني المشجّعين",
    "Elle crie « Ch7al ch7al ? » après chaque action, puis reprend le chant avant d'avoir entendu la réponse.": "كتغوت «شحال شحال؟» من بعد كل لقطة، وكتعاود الأغنية قبل ما تسمع الجواب.",
    "Les règles du foot": "قوانين الكورة",
    "Le hors-jeu reste mystérieux. Mais dès qu'un attaquant approche d'Abdou, elle crie « Chwiya 3lina ! »": "التسلّل باقي غامض عليها. ولكن ملي كيقرب شي مهاجم لعبدو، كتغوت «شوية علينا!»",
    "La fidélité au club": "الوفاء للفريق",
    "Drapeau marocain sur les épaules et thermos d'atay à la main, elle reste jusqu'au coup de sifflet final.": "رافعا العلم المغربي وحاملة ترموس أتاي، كتبقى حتى للصفّارة اللّخرة.",
    "« Allez Abdou ! Même si tu encaisses, je suis avec toi ! » ❤️": "«يلا عبدو! حتى إلا دخلات عليك الكورة، أنا معاك!» ❤️",
    "— La tata française, supportrice sans condition": "— التاتا الفرنسية، مشجّعة بلا شروط",
    "🎬 Le premier match en famille": "🎬 أول ماتش مع العائلة",
    "La tata :": "التاتا:",
    "Abdou, je ne connais pas les règles, mais je connais le refrain : allez Abdou !": "عبدو، ما عارفاش القوانين، ولكن عارفة اللازمة: يلا عبدو!",
    "Tata, s'il te plaît, n'encourage pas le gardien adverse.": "تاتا، عافاك ما تشجّعيش حارس الخصم.",
    "Je soutiens tout le monde, c'est plus simple !": "كنشجّع الجميع، هكا أسهل!",
    "Pourquoi tu chantes quand le ballon sort ?": "علاش كتغنّي ملي كتخرج الكورة؟",
    "Parce que le chant est plus facile que le hors-jeu !": "حيت الأغنية أسهل من التسلّل!",
    "Ch7al ch7al ? C'est bon signe, non ?": "شحال شحال؟ هادي علامة مزيانة، ماشي؟",
    "Non, tata. Ce sont des buts pour l'équipe adverse.": "لا تاتا، هادو أهداف ديال الفريق الخصم.",
    "Ah bon ? Chwiya 3lina... Je continue le chant !": "بصح؟ شوية علينا... نكمل الأغنية!",
    "Bienvenue dans l'équipe !": "مرحبا بيك فالفريق!",
    "Abdou a peut-être encaissé un but, mais il vient de gagner une supportrice pour la vie.": "يمكن دخلات على عبدو شي كورة، ولكن ربح مشجّعة معاه ديما.",
    "← Retour à la famille": "← رجع للعائلة",
    "Clique pour lancer un chant": "كليكي باش تبدا شي أغنية",
    "Le cousin gamer": "ولد التاتا الگيمر",
    "Le fils de la tata — titulaire devant l'écran !": "ولد التاتا — لاعب أساسي قدّام الشاشة!",
    "LE COUSIN GAMER": "ولد التاتا الگيمر",
    "Le cousin a choisi son camp !": "ولد التاتا اختار الفريق ديالو!",
    "🎮 Pendant qu'Abdou essaie d'arrêter les ballons, lui essaie de battre tous les records !": "🎮 عبدو كيحاول يصدّ الكويرات، وهو كيحاول يحطّم الأرقام القياسية!",
    "Son poste préféré : devant l'écran. Son sport préféré : le gaming !": "المركز المفضّل ديالو: قدّام الشاشة. الرياضة المفضّلة: الگيمينگ!",
    "🎮 Ses spécialités": "🎮 التخصّصات ديالو",
    "Le gardien de la manette": "حارس المانيت",
    "Ses réflexes sont excellents. Surtout quand il faut appuyer sur « rejouer » avant qu'Abdou ne voie le ralenti.": "ردّة الفعل ديالو ممتازة. خصوصاً ملي كيضغط على «عاود اللعب» قبل ما يشوف عبدو الإعادة بالبطيء.",
    "La tactique en replay": "الخطة فالإعادة",
    "Il analyse les buts d'Abdou à l'écran et propose une solution très simple : choisir un autre gardien... ou mettre le jeu en pause pour l'atay.": "كيحلّل أهداف عبدو فالشاشة وكيقترح حلّ ساهل بزاف: يختارو حارس آخر... ولا يوقف اللعب باش يشرب أتاي.",
    "Le record du canapé": "الرقم القياسي ديال الصالون",
    "Temps passé assis : record familial. Pas un seul carton jaune pour fatigue.": "أطول وقت جالس: رقم قياسي عائلي. وما خذا حتى كارطون صفر على العيا.",
    "« Je peux t'aider à t'entraîner. On lance un match ? »": "«نقدر نعاونك تتمرّن. نطلقو ماتش؟»",
    "— Le cousin gamer, coach depuis son écran": "— ولد التاتا الگيمر، مدرّب من قدّام الشاشة",
    "🎬 Le match d'entraînement": "🎬 ماتش التدريب",
    "Le cousin :": "ولد التاتا:",
    "Tu viens m'aider à m'entraîner ?": "واش جاي تعاونّي نتمرّن؟",
    "Bien sûr. On lance un match.": "طبعاً. نطلقو ماتش.",
    "Sur le terrain ?": "فالملعب؟",
    "Non, sur la console. Là, au moins, le gardien arrête les tirs.": "لا، فالكونسول. تما على الأقل الحارس كيشدّ التسديدات.",
    "Tu peux choisir un gardien qui me ressemble ?": "تقدر تختار حارس كيشبه ليا؟",
    "Je vais prendre le plus facile à jouer.": "غادي نختار أسهل واحد فاللعب.",
    "La tata : Allez les garçons ! Même si vous perdez, je connais un chant !": "التاتا: يلا الدراري! حتى إلا خسرتو، عارفة شي أغنية!",
    "Allez les garçons ! Même si vous perdez, je connais un chant !": "يلا الدراري! حتى إلا خسرتو، عارفة شي أغنية!",
    "Pause les garçons, l'atay est prêt !": "حبسو اللعب الدراري، أتاي واجد!",
    "Daba ? On vient juste de lancer le match !": "دابا؟ غير عاد بدينا الماتش!",
    "Deux terrains, une même passion": "جوج ديال الملاعب، ونفس الحب",
    "Le cousin a peut-être battu son record... mais il n'a toujours pas quitté le canapé.": "يمكن ولد التاتا حطّم الرقم القياسي ديالو... ولكن باقي ما تحرّكش من الصالون.",
    "Clique pour lancer un match": "كليكي باش تبدا الماتش",
    "La tata française d'Abdou": "التاتا الفرنسية ديال عبدو",
    "Le cousin gamer d'Abdou": "ولد التاتا الگيمر ديال عبدو",
    "La tata française | Dar Abdou": "التاتا الفرنسية | دار عبدو",
    "Le cousin gamer | Dar Abdou": "ولد التاتا الگيمر | دار عبدو",
    "Dar Abdou : découvrez la tata française d'Abdou, supportrice fidèle qui a déjà appris tous les chants du stade.": "دار عبدو: تعرّف على التاتا الفرنسية ديال عبدو، المشجّعة الوفية اللي حفظات أغاني الستاد كاملين.",
    "Dar Abdou : découvrez le cousin gamer, fils de la tata, qui vise les records depuis son écran pendant qu'Abdou garde le but.": "دار عبدو: تعرّف على ولد التاتا الگيمر، اللي كيقلب على الأرقام القياسية من قدّام الشاشة وعبدو كايحرس المرمى.",
    "Découvrir la tata →": "تعرّف على التاتا ←",
    "Découvrir le cousin →": "تعرّف على ولد التاتا ←",
    "LA TATA": "التاتا",
    "Le fils de la tata a choisi son camp : les records, oui, mais surtout ceux qu'on bat devant un écran.": "ولد التاتا اختار الفريق ديالو: الأرقام القياسية، إيوا، ولكن خصوصاً اللي كيتحطّمو قدّام الشاشة.",
    "« Son poste préféré : devant l'écran. Son sport préféré : le gaming ! » 🕹️": "«المركز المفضّل ديالو: قدّام الشاشة. الرياضة المفضّلة: الگيمينگ!» 🕹️"
  };

  const language = localStorage.getItem('abdouLanguage') === 'ary' ? 'ary' : 'fr';
  let currentLanguage = 'fr';
  const originalTextNodes = new WeakMap();
  const originalAttributes = new WeakMap();
  const originalTitle = document.title;
  const descriptionMeta = document.querySelector('meta[name="description"]');
  const originalDescription = descriptionMeta && descriptionMeta.content;
  const textFor = value => currentLanguage === 'ary' ? translations[value] || value : value;

  const languageSwitch = document.createElement('div');
  languageSwitch.className = 'language-switch';
  languageSwitch.setAttribute('aria-label', 'Choisir la langue / اختار اللغة');
  languageSwitch.innerHTML = '<button type="button" data-language="fr">FR</button><button type="button" data-language="ary">الدارجة</button>';
  document.querySelector('header').prepend(languageSwitch);
  languageSwitch.querySelector('[data-language="fr"]').setAttribute('aria-pressed', 'true');
  languageSwitch.querySelector('[data-language="ary"]').setAttribute('aria-pressed', 'false');

  const translatePage = nextLanguage => {
    if (nextLanguage === currentLanguage) return;
    currentLanguage = nextLanguage;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('script, style')) continue;
      if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
      const content = originalTextNodes.get(node);
      const trimmed = content.trim();
      const normalized = trimmed.replace(/\s+/g, ' ');
      const translated = translations[normalized];
      node.nodeValue = nextLanguage === 'ary' && translated
        ? content.replace(trimmed, translated)
        : content;
    }
    const ticker = document.querySelector('.ticker span');
    if (ticker) ticker.textContent = news.map(textFor).join(' ⚽ ');
    document.querySelectorAll('.gen-out[data-phrase]').forEach(output => {
      output.textContent = '« ' + textFor(output.dataset.phrase) + ' »';
    });
    document.querySelectorAll('.runner b[data-phrase]').forEach(label => {
      label.textContent = textFor(label.dataset.phrase);
    });

    document.querySelectorAll('[alt], [title], [aria-label]').forEach(element => {
      ['alt', 'title', 'aria-label'].forEach(attribute => {
        if (element.hasAttribute(attribute)) {
          if (!originalAttributes.has(element)) originalAttributes.set(element, {});
          const originals = originalAttributes.get(element);
          if (originals[attribute] === undefined) originals[attribute] = element.getAttribute(attribute);
          const original = originals[attribute];
          element.setAttribute(attribute, nextLanguage === 'ary' ? translations[original] || original : original);
        }
      });
    });

    if (descriptionMeta) descriptionMeta.content = nextLanguage === 'ary'
      ? translations[originalDescription] || originalDescription
      : originalDescription;
    document.title = nextLanguage === 'ary' ? translations[originalTitle] || originalTitle : originalTitle;
    document.documentElement.lang = nextLanguage === 'ary' ? 'ary-MA' : 'fr';
    document.documentElement.dir = nextLanguage === 'ary' ? 'rtl' : 'ltr';
    if (window.refreshMatchResult) window.refreshMatchResult();
    languageSwitch.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === nextLanguage));
    });
  };

  languageSwitch.addEventListener('click', event => {
    const button = event.target.closest('button[data-language]');
    if (!button) return;
    translatePage(button.dataset.language);
    localStorage.setItem('abdouLanguage', button.dataset.language);
  });

  window.t = textFor;
  document.querySelectorAll('[data-gen]').forEach(box => {
    box.querySelector('button').onclick = () => {
      const phrase = pick(L[box.dataset.gen]);
      const output = box.querySelector('.gen-out');
      output.dataset.phrase = phrase;
      output.textContent = '« ' + textFor(phrase) + ' »';
    };
  });

  const L = {
    excuse: ["Le soleil était dans mes yeux. Même la nuit.","Le ballon a changé de direction en route. C'est illégal.","J'ai laissé passer le ballon par politesse.","Ce n'était pas un but, c'était une surprise.","Mes gants étaient en grève.","Le ballon m'a regardé de travers.","J'économisais mon énergie pour les tirs au but.","Les cages ont bougé. Je jure."],
    asmae: ["C'est à moi !","Pourquoi ?","Non.","Abdou, t'as perdu ? Pourquoi ?","Je veux le ballon. Et l'autre ballon aussi.","Hadi dyali ! (هادي ديالي)","Mama dit non. Baba dit oui, en cachette.","Je suis pas petite, je suis grande !"],
    tactic: ["Plonge à gauche. Sauf si le ballon va à gauche. Là, plonge à droite.","Regarde le ballon, pas les nuages. Les nuages ne marquent pas.","Pour arrêter un tir : sois grand. Voire très grand.","Respire. Recule de trois mètres. Puis reviens dans le but, quand même.","À mon époque, le ballon avait peur de nous. Là, il est très à l'aise.","Si tu ne peux pas l'arrêter, fais semblant de l'avoir laissé passer exprès."]
  };
  const pick = items => items[Math.floor(Math.random() * items.length)];
  const news = [
    "🚨 FLASH INFO : Abdou encaisse un but pendant l'échauffement",
    "Jojo annonce qu'il va « tout changer » (encore)",
    "Rihab a vu le score. La région est en alerte",
    "Asmae a confisqué le ballon : 0 but possible, 0 négociation",
    "Le ballon d'Abdou a retrouvé sa liberté (dans le filet)",
    "Alerte météo : averses de « pourquoi ? » sur toute la maison"
  ];
  const bar = document.createElement('div');
  bar.className = 'ticker';
  bar.innerHTML = '<span>' + news.map(textFor).join(' ⚽ ') + '</span>';
  document.body.prepend(bar);

  window.reaction = n => n >= 5
    ? pick(["Jojo hurle. Rihab prépare la babouche.","Asmae : « Abdou, pourquoi ? »","Rihab ouvre la VAR familiale."].map(textFor))
    : n >= 3 ? textFor("Jojo soupire très fort.") : textFor("Rihab : « Mouais. Mange quand même. »");

  document.querySelectorAll('[data-meter]').forEach(box => {
    const levels = ["😌 Zen total. Une brise légère.","🙂 Un sourcil se lève...","😐 Le regard. Celui-là.","😠 Elle utilise ton prénom complet.","🔥 « Ssir t9ada ! » retentit","🩴 ALERTE BABOUCHE ! Évacuation !"];
    let i = 0;
    box.querySelector('button').onclick = () => {
      i = (i + 1) % levels.length;
      box.querySelector('.meter span').style.width = (i / (levels.length - 1) * 100) + '%';
      box.querySelector('.meter-label').textContent = textFor(levels[i]);
    };
  });

  const boom = event => {
    for (let k = 0; k < 12; k++) {
      const ball = document.createElement('span');
      ball.className = 'fx';
      ball.textContent = k ? '⚽' : textFor('😭 BUUUT !');
      ball.style.cssText = `left:${event.clientX}px;top:${event.clientY}px;--x:${Math.random()*300-150}px;--y:${Math.random()*-250-30}px`;
      document.body.appendChild(ball);
      setTimeout(() => ball.remove(), 900);
    }
  };
  document.querySelectorAll('[data-goal]').forEach(element => element.addEventListener('click', boom));

  const phrases = ["C'est à moi !","Non !","Pourquoi ?","Hadi dyali ! (هادي ديالي)"];
  const run = () => {
    const runner = document.createElement('div');
    runner.className = 'runner';
    const label = document.createElement('b');
    label.dataset.phrase = pick(phrases);
    label.textContent = textFor(label.dataset.phrase);
    runner.append(label, document.createTextNode('👧🏽⚽'));
    runner.onclick = () => {
      label.dataset.phrase = 'NON ! Le ballon est à MOI !';
      label.textContent = textFor(label.dataset.phrase);
    };
    runner.onanimationend = () => { runner.remove(); setTimeout(run, 20000 + Math.random() * 20000); };
    document.body.appendChild(runner);
  };
  setTimeout(run, 6000);

  translatePage(language);
})();
