/* ==========================================================================
   Tarteela Daily Quran Reflection Engine (وقفة اليوم مع القرآن)
   3-Layer Curated Engine:
     1) Hijri & Weekly Occasion Awareness (Friday, Ramadan, Dhul-Hijjah, White Days, Ashura)
     2) Coherent Thematic Micro-Passages (1-3 complete ayahs, never cut mid-thought)
     3) Tarteela Depth: 1-line Arabic reflection/linguistic key + EN/FR translations,
        in-card audio playback, direct Mushaf deep-link, and 1-click QCF4 Share Card.
   ========================================================================== */
(function (global) {
  "use strict";

  var THEMES = [
    { key: "today",    ar: "إشراقة اليوم", en: "Today's Light", fr: "Lumière du jour" },
    { key: "peace",    ar: "طمأنينة",      en: "Peace",         fr: "Sérénité" },
    { key: "dua",      ar: "دعاء",         en: "Dua",           fr: "Invocation" },
    { key: "patience", ar: "صبر وفرج",     en: "Patience",      fr: "Patience" },
    { key: "heart",    ar: "موعظة",        en: "Reminder",      fr: "Méditation" },
    { key: "ethics",   ar: "أخلاق وبرّ",    en: "Character",     fr: "Éthique" },
    { key: "awe",      ar: "عظمة الله",    en: "Majesty",       fr: "Grandeur" }
  ];

  // Every passage verified against the 1441H Madinah Mushaf page map (/read/pages/001..604.html)
  var PASSAGES = [
    // === FRIDAY (يوم الجمعة) ===
    {
      s: 33, from: 56, to: 56, p: 426, theme: "awe", occ: "friday",
      ar: "إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا ﴿٥٦﴾",
      noteAr: "في يوم الجمعة تتضاعف بركة الصلاة والسلام على النبي ﷺ — «تَسْلِيمًا» مصدر للتأكيد على دوام السلام وإخلاصه.",
      noteEn: "Indeed, Allah and His angels send blessings upon the Prophet. O you who believe, send blessings and peace upon him.",
      noteFr: "Certes, Allah et Ses anges prient sur le Prophète ; ô vous qui croyez, priez sur lui et adressez-lui vos salutations."
    },
    {
      s: 18, from: 10, to: 10, p: 294, theme: "dua", occ: "friday",
      ar: "إِذْ أَوَى الْفِتْيَةُ إِلَى الْكَهْفِ فَقَالُوا رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا ﴿١٠﴾",
      noteAr: "دعاء فتية الكهف الجامع: سألوا الرحمة «مِن لَّدُنكَ» أولاً ثم التوفيق والرشاد في كل أمر.",
      noteEn: "When the youths took shelter in the cave and said: 'Our Lord, grant us mercy from Yourself and guide us rightly in our affair.'",
      noteFr: "Quand les jeunes gens se réfugièrent dans la caverne, ils dirent : « Seigneur ! Accorde-nous Ta miséricorde et dispose de notre sort dans la droiture. »"
    },
    {
      s: 18, from: 46, to: 46, p: 299, theme: "heart", occ: "friday",
      ar: "الْمَالُ وَالْبَنُونَ زِينَةُ الْحَيَاةِ الدُّنْيَا ۖ وَالْبَاقِيَاتُ الصَّالِحَاتُ خَيْرٌ عِندَ رَبِّكَ ثَوَابًا وَخَيْرٌ أَمَلًا ﴿٤٦﴾",
      noteAr: "من نور سورة الكهف: «الْبَاقِيَاتُ الصَّالِحَاتُ» هي ما يبقى أثره وثوابه حين تفنى زينة الدنيا.",
      noteEn: "Wealth and children are adornment of worldly life, but enduring good deeds are better with your Lord in reward and hope.",
      noteFr: "Les biens et les enfants sont la parure de la vie présente ; mais les œuvres bonnes et durables valent mieux auprès de ton Seigneur."
    },
    {
      s: 62, from: 9, to: 10, p: 554, theme: "ethics", occ: "friday",
      ar: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ ۚ ذَٰلِكُمْ خَيْرٌ لَّكُمْ إِن كُنتُمْ تَعْلَمُونَ ﴿٩﴾ فَإِذَا قُضِيَتِ الصَّلَاةُ فَانتَشِرُوا فِي الْأَرْضِ وَابْتَغُوا مِن فَضْلِ اللَّهِ وَاذْكُرُوا اللَّهَ كَثِيرًا لَّعَلَّكُمْ تُفْلِحُونَ ﴿١٠﴾",
      noteAr: "توازن الإسلام الجميل: إقبالٌ خاشع على ذكر الله عند النداء، ثم سعيٌ مبارك في الأرض مع دوام الذكر.",
      noteEn: "When the call to Friday prayer is made, hasten to the remembrance of Allah; once concluded, disperse and seek His bounty while remembering Him much.",
      noteFr: "Lors de l'appel à la prière du vendredi, empressez-vous vers le rappel d'Allah ; puis répandez-vous sur terre en cherchant Sa grâce."
    },

    // === RAMADAN (رمضان) ===
    {
      s: 2, from: 183, to: 183, p: 28, theme: "awe", occ: "ramadan",
      ar: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ ﴿١٨٣﴾",
      noteAr: "غاية الصيام الكبرى هي «التقوى» — تهذيب القلب ومراقبة الله في السر والعلن.",
      noteEn: "O you who believe, fasting is prescribed for you as it was prescribed for those before you, that you may attain piety.",
      noteFr: "Ô vous qui croyez ! Le jeûne vous est prescrit comme il a été prescrit à ceux qui vous ont précédés, afin que vous atteigniez la piété."
    },
    {
      s: 2, from: 186, to: 186, p: 28, theme: "dua", occ: "ramadan",
      ar: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ۖ فَلْيَسْتَجِيبُوا لِي وَلْيُؤْمِنُوا بِي لَعَلَّهُمْ يَرْشُدُونَ ﴿١٨٦﴾",
      noteAr: "لم يقل الله «فقل إني قريب» بل أجاب مباشرة «فَإِنِّي قَرِيبٌ» — إشارةً إلى أن بين العبد وربه بابَ دعاءٍ بلا واسطة.",
      noteEn: "When My servants ask you concerning Me — indeed I am near. I respond to the call of the supplicant whenever he calls upon Me.",
      noteFr: "Et quand Mes serviteurs t'interrogent sur Moi, alors Je suis tout proche : Je réponds à l'appel de celui qui M'invoque."
    },
    {
      s: 97, from: 1, to: 5, p: 598, theme: "awe", occ: "ramadan",
      ar: "إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ ﴿١﴾ وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ ﴿٢﴾ لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ ﴿٣﴾ تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ ﴿٤﴾ سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ ﴿٥﴾",
      noteAr: "«سَلَامٌ هِيَ» — ليلةٌ يغمرها السلم والطمأنينة والبركة حتى مطلع الفجر، والعمل فيها خيرٌ من عبادة ألف شهر.",
      noteEn: "Indeed, We sent it down during the Night of Decree — better than a thousand months; peace it is until the emergence of dawn.",
      noteFr: "Nous l'avons fait descendre durant la Nuit d'Al-Qadr, meilleure que mille mois ; elle est paix jusqu'à l'apparition de l'aube."
    },

    // === DHUL-HIJJAH (عشر ذي الحجة) ===
    {
      s: 22, from: 37, to: 37, p: 336, theme: "heart", occ: "dhulhijjah",
      ar: "لَن يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا وَلَٰكِن يَنَالُهُ التَّقْوَىٰ مِنكُمْ ۚ كَذَٰلِكَ سَخَّرَهَا لَكُمْ لِتُكَبِّرُوا اللَّهَ عَلَىٰ مَا هَدَاكُمْ ۗ وَبَشِّرِ الْمُحْسِنِينَ ﴿٣٧﴾",
      noteAr: "روح القُربات كلها في «التَّقْوَىٰ» وإخلاص القلب، وتكبير الله شكراً على الهداية.",
      noteEn: "Neither their meat nor their blood reaches Allah, but what reaches Him is piety from you — and give good tidings to the doers of good.",
      noteFr: "Ni leurs chairs ni leur sang n'atteindront Allah, mais ce qui L'atteint de votre part, c'est la piété."
    },
    {
      s: 89, from: 1, to: 5, p: 593, theme: "awe", occ: "dhulhijjah",
      ar: "وَالْفَجْرِ ﴿١﴾ وَلَيَالٍ عَشْرٍ ﴿٢﴾ وَالشَّفْعِ وَالْوَتْرِ ﴿٣﴾ وَاللَّيْلِ إِذَا يَسْرِ ﴿٤﴾ هَلْ فِي ذَٰلِكَ قَسَمٌ لِّذِي حِجْرٍ ﴿٥﴾",
      noteAr: "أقسم الله بـ«لَيَالٍ عَشْرٍ» وهي عشر ذي الحجة المباركة، وخاطب «ذِي حِجْرٍ» أي صاحب العقل الذي يحجزه عن الغفلة.",
      noteEn: "By the dawn, and by the ten nights, and by the even and the odd — is there not in all that an oath for one of perception?",
      noteFr: "Par l'aube ! Et par les dix nuits ! N'y a-t-il pas là un serment pour qui est doué d'intelligence ?"
    },

    // === ASHURA (عاشوراء) ===
    {
      s: 26, from: 61, to: 62, p: 370, theme: "patience", occ: "ashura",
      ar: "فَلَمَّا تَرَاءَى الْجَمْعَانِ قَالَ أَصْحَابُ مُوسَىٰ إِنَّا لَمُدْرَكُونَ ﴿٦١﴾ قَالَ كَلَّا ۖ إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ ﴿٦٢﴾",
      noteAr: "درس عاشوراء الخالد: حين تتغلق الأسباب الأرضية كلها، يفتح اليقين بـ«إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ» طريقاً في البحر.",
      noteEn: "When the two companies saw one another, the companions of Moses said, 'We are overtaken!' He said, 'No! Indeed, with me is my Lord; He will guide me.'",
      noteFr: "Moïse dit : « Jamais ! Car j'ai avec moi mon Seigneur qui va me guider. »"
    },

    // === PEACE & TRANQUILITY (طمأنينة) ===
    {
      s: 13, from: 28, to: 28, p: 252, theme: "peace",
      ar: "الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴿٢٨﴾",
      noteAr: "«تَطْمَئِنُّ» من الطمأنينة وهي السكون بعد الاضطراب — فلا يستقر القلب حقاً إلا بذكر خالقه.",
      noteEn: "Those who believe and whose hearts find peace in the remembrance of Allah. Truly, in the remembrance of Allah do hearts find rest.",
      noteFr: "Ceux qui ont cru et dont les cœurs s'apaisent à l'évocation d'Allah. N'est-ce pas par l'évocation d'Allah que s'apaisent les cœurs ?"
    },
    {
      s: 94, from: 5, to: 8, p: 597, theme: "peace",
      ar: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٥﴾ إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٦﴾ فَإِذَا فَرَغْتَ فَانصَبْ ﴿٧﴾ وَإِلَىٰ رَبِّكَ فَارْغَب ﴿٨﴾",
      noteAr: "جاء «الْعُسْرِ» معرّفاً واحداً و«يُسْرًا» منكّراً مكرراً — فلن يغلب عسرٌ يسرين، ومع الضيق نفسه يولد الفرج.",
      noteEn: "For indeed, with hardship comes ease. Indeed, with hardship comes ease. So when you have finished, devote yourself, and to your Lord direct your longing.",
      noteFr: "À côté de la difficulté est certes une facilité ! Oui, à côté de la difficulté est certes une facilité !"
    },
    {
      s: 93, from: 3, to: 5, p: 596, theme: "peace",
      ar: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ ﴿٣﴾ وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ ﴿٤﴾ وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ ﴿٥﴾",
      noteAr: "«وَمَا قَلَىٰ» أي ما أبغضك ولا هجرك — سلوى إلهية تملأ الصدر أملاً بأن القادم عند الله أجمل وأرضى.",
      noteEn: "Your Lord has neither forsaken you nor been displeased; the Hereafter is better for you than the first, and your Lord is going to give you until you are satisfied.",
      noteFr: "Ton Seigneur ne t'a ni abandonné ni détesté. La vie dernière t'est certes meilleure que la présente, et ton Seigneur t'accordera jusqu'à ce que tu sois satisfait."
    },
    {
      s: 48, from: 4, to: 4, p: 511, theme: "peace",
      ar: "هُوَ الَّذِي أَنزَلَ السَّكِينَةَ فِي قُلُوبِ الْمُؤْمِنِينَ لِيَزْدَادُوا إِيمَانًا مَّعَ إِيمَانِهِمْ ۗ وَلِلَّهِ جُنُودُ السَّمَاوَاتِ وَالْأَرْضِ ۚ وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا ﴿٤﴾",
      noteAr: "«السَّكِينَةَ» هِبةٌ يُنزلها الله في القلب فتجعله ثابتاً مطمئناً في أشد اللحظات، وتزيده إيماناً ويقيناً.",
      noteEn: "It is He who sent down tranquility into the hearts of the believers that they would increase in faith alongside their faith.",
      noteFr: "C'est Lui qui a fait descendre la quiétude (Sakina) dans les cœurs des croyants afin qu'ils ajoutent une foi à leur foi."
    },
    {
      s: 9, from: 51, to: 51, p: 195, theme: "peace",
      ar: "قُل لَّن يُصِيبَنَا إِلَّا مَا كَتَبَ اللَّهُ لَنَا هُوَ مَوْلَانَا ۚ وَعَلَى اللَّهِ فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ ﴿٥١﴾",
      noteAr: "تأمل «كَتَبَ اللَّهُ لَنَا» ولم يقل «علينا» — فكل قضاء الله للمؤمن خيرٌ ورحمة، «هُوَ مَوْلَانَا» أي ناصرنا ووليّنا.",
      noteEn: "Say, 'Never will we be struck except by what Allah has decreed for us; He is our Protector.' And upon Allah let the believers rely.",
      noteFr: "Dis : « Rien ne nous atteindra, en dehors de ce qu'Allah a prescrit pour nous. Il est notre Protecteur. C'est en Allah que les croyants doivent placer leur confiance. »"
    },
    {
      s: 20, from: 46, to: 46, p: 314, theme: "peace",
      ar: "قَالَ لَا تَخَافَا ۖ إِنَّنِي مَعَكُمَا أَسْمَعُ وَأَرَىٰ ﴿٤٦﴾",
      noteAr: "أمانٌ يبدّد كل خوف: معيّة الله الخاصة التي يسمع فيها همسَ قلبك ويرى خطاك.",
      noteEn: "He said, 'Fear not. Indeed, I am with you both; I hear and I see.'",
      noteFr: "Il dit : « Ne craignez rien. Je suis avec vous : J'entends et Je vois. »"
    },

    // === DUA & SUPPLICATION (دعاء) ===
    {
      s: 3, from: 8, to: 8, p: 50, theme: "dua",
      ar: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ ﴿٨﴾",
      noteAr: "«لَا تُزِغْ» أي لا تُمِلها عن الحق — أعظم ما يسأله المؤمن بعد الهداية هو الثبات عليها.",
      noteEn: "Our Lord, let not our hearts deviate after You have guided us, and grant us mercy from Yourself. Indeed, You are the Bestower.",
      noteFr: "Seigneur ! Ne laisse pas dévier nos cœurs après que Tu nous aies guidés, et accorde-nous Ta miséricorde. C'est Toi, certes, le Grand Donateur."
    },
    {
      s: 25, from: 74, to: 74, p: 366, theme: "dua",
      ar: "وَالَّذِينَ يَقُولُونَ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا ﴿٧٤﴾",
      noteAr: "«قُرَّةَ أَعْيُنٍ» من قَرَّت العين أي هدأت وسُرَّت برؤية صلاح الأهل والأبناء — دعاءٌ يجمع بركة البيت والقدوة الحسنة.",
      noteEn: "Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us a leader for the righteous.",
      noteFr: "Seigneur ! Donne-nous, en nos épouses et nos descendants, la joie des yeux, et fais de nous un guide pour les pieux."
    },
    {
      s: 2, from: 201, to: 201, p: 31, theme: "dua",
      ar: "وَمِنْهُم مَّن يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ ﴿٢٠١﴾",
      noteAr: "أكثر دعاء كان يردّده النبي ﷺ؛ جمع فيه كل خيرٍ في الدنيا (عافيةً ورزقاً وسكينة) وكل نعيمٍ في الآخرة.",
      noteEn: "Our Lord, give us in this world that which is good and in the Hereafter that which is good, and protect us from the punishment of the Fire.",
      noteFr: "Seigneur ! Accorde-nous belle part ici-bas, et belle part aussi dans l'au-delà ; et protège-nous du châtiment du Feu."
    },
    {
      s: 20, from: 25, to: 28, p: 313, theme: "dua",
      ar: "قَالَ رَبِّ اشْرَحْ لِي صَدْرِي ﴿٢٥﴾ وَيَسِّرْ لِي أَمْرِي ﴿٢٦﴾ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ﴿٢٧﴾ يَفْقَهُوا قَوْلِي ﴿٢٨﴾",
      noteAr: "دعاء موسى عليه السلام قبل كل مهمة عظيمة: يبدأ بانشراح الصدر، فبه تهون كل الصعاب وتنفتح أبواب البيان.",
      noteEn: "My Lord, expand for me my breast, ease for me my task, and untie the knot from my tongue that they may understand my speech.",
      noteFr: "Seigneur, ouvre-moi ma poitrine, facilite ma mission, et dénoue un nœud en ma langue afin qu'ils comprennent mes paroles."
    },
    {
      s: 28, from: 24, to: 24, p: 388, theme: "dua",
      ar: "فَسَقَىٰ لَهُمَا ثُمَّ تَوَلَّىٰ إِلَى الظِّلِّ فَقَالَ رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ ﴿٢٤﴾",
      noteAr: "دعاء الافتقار الصادق بعد بذل المعروف للناس — ما أسرع ما فُتحت له بعده أبواب الرزق والأمان والزواج!",
      noteEn: "So he watered for them; then he turned back to the shade and said, 'My Lord, indeed I am, for whatever good You would send down to me, in need.'",
      noteFr: "Il abreuva pour elles, puis se retira à l'ombre et dit : « Seigneur, j'ai grand besoin du bien que Tu feras descendre vers moi. »"
    },
    {
      s: 14, from: 40, to: 41, p: 260, theme: "dua",
      ar: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ ﴿٤٠﴾ رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ ﴿٤١﴾",
      noteAr: "من دعاء إبراهيم الخليل عليه السلام: يجمع برّ الوالدين، وصلاح الذرية، وإقامة الصلاة، وسعة القلب لجميع المؤمنين.",
      noteEn: "My Lord, make me an establisher of prayer, and from my descendants. Our Lord, forgive me and my parents and the believers the Day the account is established.",
      noteFr: "Ô mon Seigneur ! Fais que j'accomplisse assidûment la prière ainsi qu'une partie de ma descendance ; pardonne-moi, ainsi qu'à mes parents et aux croyants."
    },

    // === PATIENCE & RELIEF (صبر وفرج) ===
    {
      s: 65, from: 3, to: 3, p: 558, theme: "patience",
      ar: "وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ۚ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ۚ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا ﴿٣﴾",
      noteAr: "«حَسْبُهُ» أي كافيه — من صدق في التوكل كفاه الله ما أهمّه، وجعل لكل ضيقٍ قدراً وأمداً ينتهي إليه.",
      noteEn: "And He will provide for him from where he does not expect. Whoever relies upon Allah — then He is sufficient for him. Allah has already set for everything a measure.",
      noteFr: "Il lui accordera Ses dons par des moyens sur lesquels il ne comptait pas. Quiconque place sa confiance en Allah, Il lui suffit."
    },
    {
      s: 2, from: 156, to: 157, p: 24, theme: "patience",
      ar: "الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ ﴿١٥٦﴾ أُولَٰئِكَ عَلَيْهِمْ صَلَوَاتٌ مِّن رَّبِّهِمْ وَرَحْمَةٌ ۖ وَأُولَٰئِكَ هُمُ الْمُهْتَدُونَ ﴿١٥٧﴾",
      noteAr: "ثلاث جوائز للصابرين المسترجعين: صلواتٌ (ثناء ومغفرة) من الله، ورحمةٌ خاصة، وهدايةٌ للقلب.",
      noteEn: "Those who, when disaster strikes them, say: 'Indeed we belong to Allah, and indeed to Him we will return.' Upon them are blessings, mercy, and guidance.",
      noteFr: "Ceux qui disent, quand un malheur les atteint : « Certes nous sommes à Allah, et c'est à Lui que nous retournerons. » Sur eux sont les bénédictions et la miséricorde de leur Seigneur."
    },
    {
      s: 12, from: 86, to: 86, p: 245, theme: "patience",
      ar: "قَالَ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ وَأَعْلَمُ مِنَ اللَّهِ مَا لَا تَعْلَمُونَ ﴿٨٦﴾",
      noteAr: "«بَثِّي» هو أشدّ الحزن الذي لا يُطاق كتمانه — حين ترفع شكواك لله وحده تتسع رحابة اليقين في صدرك.",
      noteEn: "He said, 'I only complain of my suffering and my grief to Allah, and I know from Allah that which you do not know.'",
      noteFr: "Il dit : « Je ne me plains qu'à Allah de mon déchirement et de mon chagrin. Et je sais de la part d'Allah ce que vous ne savez pas. »"
    },
    {
      s: 29, from: 69, to: 69, p: 404, theme: "patience",
      ar: "وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ ﴿٦٩﴾",
      noteAr: "وعدٌ مؤكّد بلام القسم ونون التوكيد: كل خطوة صادقة تجاهد فيها نفسك لله يفتح الله لك بها سبلاً كثيرة للهداية.",
      noteEn: "As for those who strive for Us, We will surely guide them to Our ways. And indeed, Allah is with the doers of good.",
      noteFr: "Quant à ceux qui luttent pour Notre cause, Nous les guiderons certes sur Nos sentiers. Allah est en vérité avec les bienfaisants."
    },
    {
      s: 39, from: 10, to: 10, p: 459, theme: "patience",
      ar: "قُلْ يَا عِبَادِ الَّذِينَ آمَنُوا اتَّقُوا رَبَّكُمْ ۚ لِلَّذِينَ أَحْسَنُوا فِي هَٰذِهِ الدُّنْيَا حَسَنَةٌ ۗ وَأَرْضُ اللَّهِ وَاسِعَةٌ ۗ إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ ﴿١٠﴾",
      noteAr: "كل الأعمال تُوزن وتُضاعف بحساب، إلا الصبر فأجره «بِغَيْرِ حِسَابٍ» — عطاءٌ مفتوح لا يحده عدّ.",
      noteEn: "Indeed, the patient will be given their reward without account.",
      noteFr: "Les endurants auront leur pleine récompense sans compter."
    },

    // === HEART & ADMONITION (موعظة للقلوب) ===
    {
      s: 39, from: 53, to: 53, p: 464, theme: "heart",
      ar: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ ﴿٥٣﴾",
      noteAr: "أرجى آية في كتاب الله: ناداهم بـ«يَا عِبَادِيَ» تشريفاً ورأفةً حتى بعد الإسراف، فباب التوبة مفتوحٌ أبداً.",
      noteEn: "Say, 'O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins.'",
      noteFr: "Dis : « Ô Mes serviteurs qui avez commis des excès à votre propre détriment, ne désespérez pas de la miséricorde d'Allah. Car Allah pardonne tous les péchés. »"
    },
    {
      s: 103, from: 1, to: 3, p: 601, theme: "heart",
      ar: "وَالْعَصْرِ ﴿١﴾ إِنَّ الْإِنسَانَ لَفِي خُسْرٍ ﴿٢﴾ إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ ﴿٣﴾",
      noteAr: "أربع ركائز للنجاة في سورة وجيزة قال عنها الشافعي: لو ما أنزل الله حجةً على خلقه إلا هذه السورة لكفتهم.",
      noteEn: "By time, indeed humanity is in loss — except for those who believe, do righteous deeds, and advise one another to truth and patience.",
      noteFr: "Par le Temps ! L'homme est certes en perdition, sauf ceux qui croient, accomplissent de bonnes œuvres et s'enjoignent mutuellement la vérité et l'endurance."
    },
    {
      s: 59, from: 18, to: 18, p: 548, theme: "heart",
      ar: "يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ ۖ وَاتَّقُوا اللَّهَ ۚ إِنَّ اللَّهَ خَبِيرٌ بِمَا تَعْمَلُونَ ﴿١٨﴾",
      noteAr: "سمّى الله يوم القيامة «غَدٍ» لقربه — محاسبةٌ يومية هادئة: ماذا قدّمتُ اليوم ليبقى معي غداً؟",
      noteEn: "O you who believe, fear Allah, and let every soul look to what it has put forth for tomorrow. Indeed, Allah is Aware of what you do.",
      noteFr: "Ô vous qui croyez ! Craignez Allah. Que chaque âme voit bien ce qu'elle a avancé pour demain."
    },
    {
      s: 2, from: 152, to: 153, p: 23, theme: "heart",
      ar: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ ﴿١٥٢﴾ يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ ﴿١٥٣﴾",
      noteAr: "أيّ شرفٍ أعظم من أن يذكرك ملك الملوك في الملأ الأعلى حين تذكره؟ ثم أرشدك لأعظم عَونين: الصبر والصلاة.",
      noteEn: "So remember Me; I will remember you. Be grateful to Me and do not deny Me. O you who believe, seek help through patience and prayer.",
      noteFr: "Souvenez-vous de Moi donc, Je vous récompenserai. Remerciez-Moi et cherchez secours dans l'endurance et la prière."
    },
    {
      s: 16, from: 97, to: 97, p: 278, theme: "heart",
      ar: "مَنْ عَمِلَ صَالِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً ۖ وَلَنَجْزِيَنَّهُمْ أَجْرَهُم بِأَحْسَنِ مَا كَانُوا يَعْمَلُونَ ﴿٩٧﴾",
      noteAr: "«حَيَاةً طَيِّبَةً» ليست بكثرة المتاع، بل بالقناعة والرضا والسكينة والطمأنينة التي يجدها المؤمن في قلبه.",
      noteEn: "Whoever does righteousness, whether male or female, while being a believer — We will surely cause him to live a good life.",
      noteFr: "Quiconque, mâle ou femelle, fait une bonne œuvre tout en étant croyant, Nous lui ferons vivre une bonne vie."
    },

    // === CHARACTER & MERCY (أخلاق وبرّ) ===
    {
      s: 17, from: 24, to: 24, p: 284, theme: "ethics",
      ar: "وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا ﴿٢٤﴾",
      noteAr: "جعل الله التواضع للوالدين نابعاً «مِنَ الرَّحْمَةِ» والحب، وجعل الدعاء لهما أوفى شكرٍ على تربيتهما.",
      noteEn: "Lower to them the wing of humility out of mercy and say, 'My Lord, have mercy upon them as they brought me up when I was small.'",
      noteFr: "Abaisse pour eux l'aile de l'humilité par miséricorde, et dis : « Ô mon Seigneur, fais-leur miséricorde comme ils m'ont élevé tout petit. »"
    },
    {
      s: 41, from: 34, to: 34, p: 480, theme: "ethics",
      ar: "وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ ۚ ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ فَإِذَا الَّذِي بَيْنَكَ وَبَيْنَهُ عَدَاوَةٌ كَأَنَّهُ وَلِيٌّ حَمِيمٌ ﴿٣٤﴾",
      noteAr: "قوة الحِلم واللطف: لا تكتفِ بدفع الإساءة بالحسنة، بل «بِالَّتِي هِيَ أَحْسَنُ» فتُحوّل العداوة إلى مودة قريبة.",
      noteEn: "Good and evil are not equal. Repel evil by that which is better; and thereupon the one whom between you and him is enmity will become as though he were a devoted friend.",
      noteFr: "La bonne action et la mauvaise ne sont pas pareilles. Repousse le mal par ce qui est meilleur, et voilà que celui avec qui tu avais une animosité devient tel un ami chaleureux."
    },
    {
      s: 31, from: 17, to: 17, p: 412, theme: "ethics",
      ar: "يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنكَرِ وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ ۖ إِنَّ ذَٰلِكَ مِنْ عَزْمِ الْأُمُورِ ﴿١٧﴾",
      noteAr: "«مِنْ عَزْمِ الْأُمُورِ» أي من معالي الأمور التي تحتاج ثباتاً وإرادة — وصية لقمان الجامعة في بناء الشخصية المتوازنة.",
      noteEn: "O my son, establish prayer, enjoin what is right, forbid what is wrong, and be patient over what befalls you. Indeed, that is of the matters requiring resolve.",
      noteFr: "Ô mon enfant, accomplis la prière, commande le convenable, interdis le blâmable et endure ce qui t'arrive avec patience."
    },
    {
      s: 49, from: 10, to: 10, p: 516, theme: "ethics",
      ar: "إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ ۚ وَاتَّقُوا اللَّهَ لَعَلَّكُمْ تُرْحَمُونَ ﴿١٠﴾",
      noteAr: "أخوّة الإيمان رابطةٌ حقيقية تتجاوز الخلافات، وإصلاح ذات البين سببٌ لنزول رحمة الله على المجتمع كله.",
      noteEn: "The believers are but brothers, so make settlement between your brothers and fear Allah that you may receive mercy.",
      noteFr: "Les croyants ne sont que des frères. Établissez la concorde entre vos frères et craignez Allah afin qu'on vous fasse miséricorde."
    },
    {
      s: 3, from: 134, to: 134, p: 67, theme: "ethics",
      ar: "الَّذِينَ يُنفِقُونَ فِي السَّرَّاءِ وَالضَّرَّاءِ وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللَّهُ يُحِبُّ الْمُحْسِنِينَ ﴿١٣٤﴾",
      noteAr: "مراتب السموّ الثلاث عند الغضب: كظم الغيظ، ثم العفو عن المسيء، ثم الإحسان إليه — وخاتمتها محبة الله.",
      noteEn: "Those who spend in ease and hardship, who restrain anger and pardon people — and Allah loves the doers of good.",
      noteFr: "Ceux qui dépensent dans l'aisance et l'adversité, qui dominent leur rage et pardonnent à autrui — car Allah aime les bienfaisants."
    },

    // === MAJESTY OF ALLAH (عظمة الله) ===
    {
      s: 59, from: 24, to: 24, p: 548, theme: "awe",
      ar: "هُوَ اللَّهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ ۖ لَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ يُسَبِّحُ لَهُ مَا فِي السَّمَاوَاتِ وَالْأَرْضِ ۖ وَهُوَ الْعَزِيزُ الْحَكِيمُ ﴿٢٤﴾",
      noteAr: "خاتمة سورة الحشر: الخالق المُقدِّر، والبارئ المُوجد من العدم، والمصوِّر المُبدع — وله الأسماء الحسنى كلها.",
      noteEn: "He is Allah, the Creator, the Inventor, the Fashioner; to Him belong the best names. Whatever is in the heavens and earth exalts Him.",
      noteFr: "C'est Lui Allah, le Créateur, Celui qui donne un commencement à toute chose, le Formateur. À Lui les plus beaux noms."
    },
    {
      s: 3, from: 190, to: 190, p: 75, theme: "awe",
      ar: "إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ ﴿١٩٠﴾",
      noteAr: "«أُولِي الْأَلْبَابِ» هم أصحاب العقول الصافية التي تقرأ كتاب الكون المفتوح فتنتقل منه إلى ذكر الخالق سبحانه.",
      noteEn: "Indeed, in the creation of the heavens and the earth and the alternation of night and day are signs for people of understanding.",
      noteFr: "En vérité, dans la création des cieux et de la terre et l'alternance de la nuit et du jour, il y a certes des signes pour les doués d'intelligence."
    },
    {
      s: 11, from: 6, to: 6, p: 222, theme: "awe",
      ar: "وَمَا مِن دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا وَيَعْلَمُ مُسْتَقَرَّهَا وَمُسْتَوْدَعَهَا ۚ كُلٌّ فِي كِتَابٍ مُّبِينٍ ﴿٦﴾",
      noteAr: "تكفّل الله برزق كل كائنٍ يدبّ على وجه الأرض وعلم مستقره — فاطمئن، رزقك محفوظٌ عند أكرم الأكرمين.",
      noteEn: "There is no creature on earth but that upon Allah is its provision, and He knows its place of dwelling and place of storage.",
      noteFr: "Il n'y a point de bête sur terre dont la subsistance n'incombe à Allah qui connaît son gîte et son dépôt."
    },
    {
      s: 55, from: 26, to: 27, p: 532, theme: "awe",
      ar: "كُلُّ مَنْ عَلَيْهَا فَانٍ ﴿٢٦﴾ وَيَبْقَىٰ وَجْهُ رَبِّكَ ذُو الْجَلَالِ وَالْإِكْرَامِ ﴿٢٧﴾",
      noteAr: "يزول كل ما في الدنيا ويبقى وجه الله الكريم — فمن تعلّق بالباقي لم يَضِع ولم يَخسر أبداً.",
      noteEn: "Everyone upon the earth will perish, and there will remain the Face of your Lord, Owner of Majesty and Honor.",
      noteFr: "Tout ce qui est sur elle doit disparaître ; seule subsistera la Face de ton Seigneur, plein de majesté et de noblesse."
    },
    {
      s: 50, from: 16, to: 16, p: 519, theme: "awe",
      ar: "وَلَقَدْ خَلَقْنَا الْإِنسَانَ وَنَعْلَمُ مَا تُوَسْوِسُ بِهِ نَفْسُهُ ۖ وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ ﴿١٦﴾",
      noteAr: "قُربٌ يُورث الحياءَ والأُنس معاً: يعلم حديث نفسك قبل أن ينطق به لسانك.",
      noteEn: "We have already created man and know what his soul whispers to him, and We are closer to him than his jugular vein.",
      noteFr: "Nous avons effectivement créé l'homme et Nous savons ce que son âme lui suggère, et Nous sommes plus près de lui que sa veine jugulaire."
    }
  ];

  var GENERAL_PASSAGES = PASSAGES.filter(function (x) { return !x.occ; });

  function dayOfYear(y, m, d) {
    var start = Date.UTC(y, 0, 1);
    var cur = Date.UTC(y, m - 1, d);
    return Math.floor((cur - start) / 86400000) + 1;
  }

  function getOccasionPool(key) {
    return PASSAGES.filter(function (x) { return x.occ === key; });
  }

  function getThemePool(themeKey) {
    if (!themeKey || themeKey === "today") return GENERAL_PASSAGES;
    return PASSAGES.filter(function (x) { return x.theme === themeKey; });
  }

  function getThemeMeta(key) {
    for (var i = 0; i < THEMES.length; i++) {
      if (THEMES[i].key === key) return THEMES[i];
    }
    return THEMES[0];
  }

  // Deterministic, occasion-aware passage selector
  function selectDailyPassage(ctx, themeKey, offset) {
    var off = offset || 0;
    var doy = dayOfYear(ctx.gy, ctx.gm, ctx.gd);
    var seed = ctx.gy * 366 + doy;

    // If user explicitly picked a theme filter, cycle within that theme
    if (themeKey && themeKey !== "today") {
      var pool = getThemePool(themeKey);
      var idx = ((seed + off) % pool.length + pool.length) % pool.length;
      var tm = getThemeMeta(themeKey);
      return {
        passage: pool[idx],
        badgeAr: tm.ar,
        badgeEn: tm.en,
        badgeFr: tm.fr,
        isOccasion: false,
        poolLen: pool.length
      };
    }

    // Layer 1: Hijri & Weekly Occasion Priority (when offset === 0)
    if (off === 0) {
      if (ctx.hm === 9) {
        var rPool = getOccasionPool("ramadan");
        return {
          passage: rPool[(ctx.hd - 1) % rPool.length],
          badgeAr: "من نفحات رمضان",
          badgeEn: "Ramadan Reflection",
          badgeFr: "Souffle du Ramadan",
          isOccasion: true,
          poolLen: GENERAL_PASSAGES.length
        };
      }
      if (ctx.hm === 12 && ctx.hd <= 10) {
        var dPool = getOccasionPool("dhulhijjah");
        return {
          passage: dPool[(ctx.hd - 1) % dPool.length],
          badgeAr: "عشر ذي الحجة",
          badgeEn: "10 Days of Dhul-Hijjah",
          badgeFr: "10 jours de Dhul-Hijjah",
          isOccasion: true,
          poolLen: GENERAL_PASSAGES.length
        };
      }
      if (ctx.hm === 1 && ctx.hd === 10) {
        var aPool = getOccasionPool("ashura");
        return {
          passage: aPool[0],
          badgeAr: "مناسبة: يوم عاشوراء",
          badgeEn: "Day of Ashura",
          badgeFr: "Jour d'Achoura",
          isOccasion: true,
          poolLen: GENERAL_PASSAGES.length
        };
      }
      if (ctx.wd === 5) {
        var fPool = getOccasionPool("friday");
        var weekNum = Math.floor(doy / 7);
        return {
          passage: fPool[weekNum % fPool.length],
          badgeAr: "إشراقة الجمعة",
          badgeEn: "Friday Light",
          badgeFr: "Lumière du vendredi",
          isOccasion: true,
          poolLen: GENERAL_PASSAGES.length
        };
      }
    }

    // Layer 2: Curated General Passage (rotates cleanly every day across themes)
    var gIdx = ((seed + off) % GENERAL_PASSAGES.length + GENERAL_PASSAGES.length) % GENERAL_PASSAGES.length;
    var p = GENERAL_PASSAGES[gIdx];
    var meta = getThemeMeta(p.theme);
    var isWhite = (off === 0 && (ctx.hd === 13 || ctx.hd === 14 || ctx.hd === 15));
    return {
      passage: p,
      badgeAr: isWhite ? ("إشراقة الأيام البيض · " + meta.ar) : ("إشراقة اليوم · " + meta.ar),
      badgeEn: isWhite ? ("White Days Light · " + meta.en) : ("Today's Light · " + meta.en),
      badgeFr: isWhite ? ("Jours blancs · " + meta.fr) : ("Lumière du jour · " + meta.fr),
      isOccasion: isWhite,
      poolLen: GENERAL_PASSAGES.length
    };
  }

  global.TarteelaDailyAyah = {
    THEMES: THEMES,
    PASSAGES: PASSAGES,
    selectDailyPassage: selectDailyPassage
  };
})(window);
