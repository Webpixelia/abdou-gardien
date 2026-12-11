(() => {
  const translations = {
    "Accueil": "الرئيسية",
    "Statistiques": "الإحصائيات",
    "La famille": "العائلة",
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
    "Bienvenue chez les Dhermand !": "مرحبا بيكم عند عائلة دهرمان!",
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
    "Allah yster... 😭": "الله يستر... 😭",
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
    "😭 BUUUT !": "😭 جوووول!"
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

    document.querySelectorAll('[alt], [title]').forEach(element => {
      ['alt', 'title'].forEach(attribute => {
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
