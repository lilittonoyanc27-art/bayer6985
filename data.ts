export interface WordBreakdown {
  word: string;
  translation: string;
  note: string;
}

export interface PhraseItem {
  id: number;
  armenian: string;
  spanish: string;
  explanationArm: string;
  explanationRus: string;
  breakdown: WordBreakdown[];
}

export const sentences20: PhraseItem[] = [
  {
    id: 1,
    armenian: "Ես ամեն առավոտ արթնանում եմ ժամը յոթին և նախաճաշում եմ ընտանիքիս հետ։",
    spanish: "Me despierto todos los días a las siete y desayuno con mi familia.",
    explanationArm: "Այս նախադասությունը ցույց է տալիս առօրյա գործողություն։ Իսպաներենում «արթնանալ» բայը անդրադարձ է (despertarse), ուստի օգտագործվում է 'me despierto' ձևը (առաջին դեմք)։ Ժամերի համար օգտագործվում է 'a las' նախդիրն ու որոշյալ հոդը։",
    explanationRus: "Это предложение описывает ежедневную рутину. Глагол 'despertarse' (просыпаться) является возвратным, поэтому в 1-м лице единственного числа используется частица 'me' перед глаголом: 'Me despierto'. Время обозначается с помощью предлога 'a' и определенного артикля женского рода во множественном числе 'las' ('a las siete').",
    breakdown: [
      { word: "Me despierto", translation: "Արթնանում եմ / Просыпаюсь", note: "Reflexive verb 'despertarse', 1st person singular present." },
      { word: "todos los días", translation: "ամեն օր / каждый день", note: "Idiomatic expression for 'every day'." },
      { word: "a las siete", translation: "ժամը յոթին / в семь часов", note: "Hours are feminine in Spanish, hence 'las'." },
      { word: "y", translation: "և / и", note: "Conjunction." },
      { word: "desayuno", translation: "նախաճաշում եմ / завтракаю", note: "Verb 'desayunar', 1st person singular present." },
      { word: "con", translation: "հետ / с", note: "Preposition." },
      { word: "mi familia", translation: "ընտանիքիս հետ / моей семьей", note: "'mi' is possessive adjective 'my'." }
    ]
  },
  {
    id: 2,
    armenian: "Շաբաթ օրը ես սիրում եմ զբոսնել քաղաքում և սուրճ խմել ընկերներիս հետ։",
    spanish: "El sábado me gusta pasear por la ciudad y tomar un café con mis amigos.",
    explanationArm: "Իսպաներենում շաբաթվա օրերի հետ օգտագործվում է արական սեռի որոշյալ հոդը (El sábado)։ «Ինձ դուր է գալիս» կառույցը թարգմանվում է 'me gusta' + անորոշ դերբայ (pasear, tomar)։",
    explanationRus: "Дни недели в испанском языке используются с мужским определенным артиклем 'El'. Конструкция 'мне нравится' переводится как 'me gusta' + инфинитив глагола (pasear - гулять, tomar - пить/принимать).",
    breakdown: [
      { word: "El sábado", translation: "Շաբաթ օրը / В субботу", note: "Days of the week are masculine in Spanish." },
      { word: "me gusta", translation: "ինձ դուր է գալիս / мне нравится", note: "Verb 'gustar' used with indirect object pronoun 'me'." },
      { word: "pasear", translation: "զբոսնել / прогуливаться", note: "Infinitive verb." },
      { word: "por la ciudad", translation: "քաղաքում / по городу", note: "'por' indicates movement through a place." },
      { word: "tomar", translation: "խմել / пить", note: "Lit. 'to take', commonly used for having drinks/coffee." },
      { word: "un café", translation: "սուրճ / кофе", note: "Masculine noun with indefinite article." },
      { word: "con mis amigos", translation: "ընկերներիս հետ / с моими друзьями", note: "'mis' is plural possessive adjective." }
    ]
  },
  {
    id: 3,
    armenian: "Ամռանը մենք ուզում ենք գնալ Իսպանիա և տեսնել գեղեցիկ լողափերը։",
    spanish: "En verano queremos ir a España y ver las playas bonitas.",
    explanationArm: "Տարվա եղանակների հետ օգտագործվում է 'en' նախդիրը։ Իսպաներենում ածականները սովորաբար դրվում են գոյականներից հետո (las playas bonitas - լողափերը գեղեցիկ) և համաձայնում են թվով ու սեռով։",
    explanationRus: "Времена года употребляются с предлогом 'en'. Прилагательные в испанском языке обычно ставятся после существительных и согласуются с ними в роде и числе ('las playas bonitas' - пляжи красивые).",
    breakdown: [
      { word: "En verano", translation: "Ամռանը / Летом", note: "Preposition 'en' + 'verano' (summer)." },
      { word: "queremos", translation: "ուզում ենք / хотим", note: "Verb 'querer' (to want), 1st person plural present." },
      { word: "ir a", translation: "գնալ / ехать в", note: "Verb 'ir' (to go) + preposition 'a' indicating direction." },
      { word: "España", translation: "Իսպանիա / Испания", note: "Country name." },
      { word: "ver", translation: "տեսնել / видеть", note: "Infinitive verb." },
      { word: "las playas bonitas", translation: "գեղեցիկ լողափերը / красивые пляжи", note: "Feminine plural noun and adjective agreement." }
    ]
  },
  {
    id: 4,
    armenian: "Ճանապարհորդության ժամանակ ինձ պետք են անձնագիր, ճամպրուկ և հարմար հագուստ։",
    spanish: "Durante el viaje necesito mi pasaporte, una maleta y ropa cómoda.",
    explanationArm: "«Ինձ պետք է» արտահայտելու համար օգտագործվում է 'necesito' (ես կարիք ունեմ) բայը։ 'Durante' նշանակում է «ընթացքում» կամ «ժամանակ»։",
    explanationRus: "Для выражения 'мне нужно' используется глагол 'necesitar' в первом лице: 'necesito' (я нуждаюсь). 'Durante' переводится как 'во время' или 'в течение'.",
    breakdown: [
      { word: "Durante", translation: "ընթացքում / во время", note: "Preposition." },
      { word: "el viaje", translation: "ճանապարհորդության / путешествие", note: "Masculine noun." },
      { word: "necesito", translation: "ինձ պետք է / мне нужно", note: "Verb 'necesitar' conjugated for 'yo'." },
      { word: "mi pasaporte", translation: "իմ անձնագիրը / мой паспорт", note: "Possessive 'mi' + 'pasaporte'." },
      { word: "una maleta", translation: "ճամպրուկ / чемодан", note: "Feminine singular noun with indefinite article." },
      { word: "ropa cómoda", translation: "հարմար հագուստ / удобная одежда", note: "Feminine singular. Ropa is uncountable, meaning clothing." }
    ]
  },
  {
    id: 5,
    armenian: "Հյուրանոցում ես ուզում եմ սենյակ երկու հոգու համար և նախաճաշ ներառված։",
    spanish: "En el hotel quiero una habitación para dos personas con desayuno incluido.",
    explanationArm: "«Սենյակ» բառը 'habitación' է (իգական սեռ)։ 'Para' նախդիրը ցույց է տալիս նպատակ կամ հասցեատեր (dos personas-ի համար)։ 'Incluido'-ն համաձայնում է 'desayuno' (արական) բառի հետ։",
    explanationRus: "Слово 'habitación' (комната/номер) — женского рода. Предлог 'para' выражает предназначение (для двух человек). Причастие 'incluido' (включен) согласуется с мужским родом слова 'desayuno' (завтрак).",
    breakdown: [
      { word: "En el hotel", translation: "Հյուրանոցում / В отеле", note: "Preposition 'en' + masculine article 'el' + hotel." },
      { word: "quiero", translation: "ուզում եմ / хочу", note: "Verb 'querer' in 1st person singular." },
      { word: "una habitación", translation: "սենյակ / номер", note: "Feminine singular." },
      { word: "para dos personas", translation: "երկու հոգու համար / для двух человек", note: "'para' (for) + 'dos' (two) + 'personas' (people)." },
      { word: "con desayuno", translation: "նախաճաշով / с завтраком", note: "'con' (with) + 'desayuno' (breakfast)." },
      { word: "incluido", translation: "ներառված / включенным", note: "Past participle functioning as adjective." }
    ]
  },
  {
    id: 6,
    armenian: "Ռեստորանում ես ուզում եմ ուտեստ առանց մսի և մի շիշ ջուր։",
    spanish: "En el restaurante quiero un plato sin carne y una botella de agua.",
    explanationArm: "'Sin' նշանակում է «առանց»։ Իսպաներենում «մի շիշ ջուր» արտահայտվում է 'una botella de agua' կառույցով, որտեղ 'de'-ն ցույց է տալիս պարունակությունը կամ պատկանելությունը։",
    explanationRus: "Предлог 'sin' переводится как 'без'. Конструкция 'бутылка воды' строится с помощью предлога 'de' ('una botella de agua'), указывающего на содержимое.",
    breakdown: [
      { word: "En el restaurante", translation: "Ռեստորանում / В ресторане", note: "Location construction." },
      { word: "quiero", translation: "ուզում եմ / хочу", note: "1st person singular present of 'querer'." },
      { word: "un plato", translation: "ուտեստ / блюдо", note: "Lit. 'a plate', masculine singular." },
      { word: "sin carne", translation: "առանց մսի / без мяса", note: "'sin' (without) + 'carne' (meat, feminine)." },
      { word: "una botella", translation: "մի շիշ / бутылка", note: "Feminine singular." },
      { word: "de agua", translation: "ջուր / воды", note: "'de' (of) + 'agua' (water)." }
    ]
  },
  {
    id: 7,
    armenian: "Եթե ես չեմ հասկանում, խնդրում եմ, որ մարդը ավելի դանդաղ խոսի։",
    spanish: "Si no entiendo, pido que la persona hable más despacio.",
    explanationArm: "Այս նախադասության մեջ 'pido que' (խնդրում եմ, որ) կառույցից հետո օգտագործվում է Subjuntivo (ըղձական եղանակ)՝ 'hable' (խոսի), քանի որ այն արտահայտում է խնդրանք կամ կամք։",
    explanationRus: "В этом предложении после конструкции 'pido que' (прошу, чтобы) требуется сослагательное наклонение (Subjuntivo) — 'hable' (говорил/говорила), так как выражается волеизъявление или просьба.",
    breakdown: [
      { word: "Si", translation: "Եթե / Если", note: "Conditional conjunction. Note: 'sí' with accent means 'yes'." },
      { word: "no entiendo", translation: "չեմ հասկանում / не понимаю", note: "Negative particle 'no' + verb 'entender' (1st person)." },
      { word: "pido que", translation: "խնդրում եմ, որ / прошу, чтобы", note: "Verb 'pedir' (to ask/request) + 'que' triggers Subjuntivo." },
      { word: "la persona", translation: "մարդը / человек", note: "Feminine noun meaning 'the person'." },
      { word: "hable", translation: "խոսի / говорил(а)", note: "Present Subjunctive of 'hablar' (3rd person singular)." },
      { word: "más despacio", translation: "ավելի դանդաղ / более медленно", note: "'más' (more) + 'despacio' (slowly)." }
    ]
  },
  {
    id: 8,
    armenian: "Իմ ընկերուհին սիրում է սովորել լեզուներ, որովհետև ուզում է շատ ճանապարհորդել։",
    spanish: "A mi amiga le gusta estudiar idiomas porque quiere viajar mucho.",
    explanationArm: "Իսպաներենում, երբ գործողությունը վերաբերում է կոնկրետ անձի որպես անուղղակի խնդիր (ում դուր է գալիս), նախադասությունը սկսվում է 'A' նախդիրով՝ 'A mi amiga le gusta...'։ 'Porque' նշանակում է «որովհետև» (գրվում է միասին, առանց շեշտի)։",
    explanationRus: "В испанском языке, когда действие направлено на конкретное лицо в роли косвенного дополнения, перед ним ставится предлог 'A': 'A mi amiga le gusta...'. 'Porque' переводится как 'потому что' (пишется слитно, без графического ударения).",
    breakdown: [
      { word: "A mi amiga", translation: "Իմ ընկերուհուն / Моей подруге", note: "Personal 'A' + 'mi amiga' (my friend)." },
      { word: "le gusta", translation: "դուր է գալիս / нравится", note: "Indirect pronoun 'le' (to her) + 'gusta'." },
      { word: "estudiar", translation: "սովորել / изучать", note: "Infinitive." },
      { word: "idiomas", translation: "լեզուներ / языки", note: "Masculine plural noun (el idioma)." },
      { word: "porque", translation: "որովհետև / потому что", note: "Conjunction of cause." },
      { word: "quiere", translation: "ուզում է / хочет", note: "3rd person singular present of 'querer'." },
      { word: "viajar mucho", translation: "շատ ճանապարհորդել / много путешествовать", note: "'viajar' (to travel) + 'mucho' (a lot)." }
    ]
  },
  {
    id: 9,
    armenian: "Լողափում պետք է խմել շատ ջուր և չմնալ երկար արևի տակ։",
    spanish: "En la playa hay que beber mucha agua y no quedarse mucho tiempo al sol.",
    explanationArm: "«Պետք է» անդեմ արտահայտությունը թարգմանվում է 'hay que' + անորոշ դերբայ։ 'Quedarse' անդրադարձ բայը ժխտական ձևով դառնում է 'no quedarse' (չմնալ)։ 'Al sol' նշանակում է «արևի տակ» (a + el = al)։",
    explanationRus: "Безличная необходимость выражается конструкцией 'hay que' + инфинитив. Возвратный глагол 'quedarse' в отрицательной форме инфинитива пишется как 'no quedarse'. Выражение 'al sol' означает 'на солнце/под солнцем' (слияние предлога a + артикля el = al).",
    breakdown: [
      { word: "En la playa", translation: "Լողափում / На пляже", note: "Location preposition + feminine noun." },
      { word: "hay que", translation: "պետք է / нужно (безлично)", note: "Expression of necessity." },
      { word: "beber", translation: "խմել / пить", note: "Infinitive." },
      { word: "mucha agua", translation: "շատ ջուր / много воды", note: "'Agua' is feminine, but uses masculine article 'el' in singular to avoid double 'a' sound; adjectives like 'mucha' remain feminine." },
      { word: "y no quedarse", translation: "և չմնալ / и не оставаться", note: "Negative infinitive of reflexive verb 'quedarse'." },
      { word: "mucho tiempo", translation: "երկար ժամանակ / много времени", note: "'mucho' (much) + 'tiempo' (time)." },
      { word: "al sol", translation: "արևի տակ / на солнце", note: "Contraction 'a' + 'el' = 'al' + 'sol' (sun)." }
    ]
  },
  {
    id: 10,
    armenian: "Եթե կարմիր դրոշ կա, չի կարելի լողալ, որովհետև դա վտանգավոր է։",
    spanish: "Si hay bandera roja, no se puede nadar porque es peligroсо.",
    explanationArm: "'Hay' բայը նշանակում է «կա/կան» (գոյություն ունի)։ «Չի կարելի» արտահայտվում է անդեմ 'no se puede' կառույցով։ 'Es peligroso' օգտագործում է 'ser' բայը, քանի որ վտանգավորությունը մշտական բնութագիր է։",
    explanationRus: "Глагол 'hay' означает 'есть/имеется'. 'Нельзя' переводится безличной формой 'no se puede'. Конструкция 'es peligroso' использует глагол 'ser' (быть), так как опасность является сущностной характеристикой.",
    breakdown: [
      { word: "Si hay", translation: "Եթե կա / Если есть", note: "'Si' (if) + 'hay' (there is)." },
      { word: "bandera roja", translation: "կարմիր դրոշ / красный флаг", note: "Feminine singular noun + color adjective." },
      { word: "no se puede", translation: "չի կարելի / нельзя", note: "Impersonal 'no' + passive pronoun 'se' + 'puede' (can)." },
      { word: "nadar", translation: "լողալ / плавать", note: "Infinitive." },
      { word: "porque", translation: "որովհետև / потому что", note: "Conjunction." },
      { word: "es peligroso", translation: "դա վտանգավոր է / это опасно", note: "Verb 'ser' (3rd person) + 'peligroso' (dangerous)." }
    ]
  },
  {
    id: 11,
    armenian: "Ես ուզում եմ գնել փոքր նվեր իմ ընտանիքի համար։",
    spanish: "Quiero comprar un pequeño regalo para mi familia.",
    explanationArm: "'Pequeño' (փոքր) ածականը կարող է դրվել գոյականից առաջ կամ հետո։ Այստեղ այն նախորդում է 'regalo' (նվեր) բառին։ 'Para' նախդիրը ցույց է տալիս, թե ում համար է նախատեսված նվերը։",
    explanationRus: "Прилагательное 'pequeño' (маленький) может стоять перед или после существительного. В данном случае оно предшествует слову 'regalo' (подарок). Предлог 'para' указывает на бенефициара (для кого).",
    breakdown: [
      { word: "Quiero", translation: "ուզում եմ / хочу", note: "Verb 'querer' in 1st person singular." },
      { word: "comprar", translation: "գնել / купить", note: "Infinitive." },
      { word: "un pequeño", translation: "փոքր / маленький", note: "Indefinite article + adjective." },
      { word: "regalo", translation: "նվեր / подарок", note: "Masculine singular noun." },
      { word: "para mi familia", translation: "իմ ընտանիքի համար / для моей семьи", note: "'para' (for) + 'mi' (my) + 'familia' (family)." }
    ]
  },
  {
    id: 12,
    armenian: "Մետրոյում ես հարցնում եմ՝ այս գնացքը գնում է դեպի կենտրոն, թե ոչ։",
    spanish: "En el metro pregunto si este tren va al centro o no.",
    explanationArm: "'Preguntar' բայը նշանակում է «հարցնել»։ 'Al centro' կառույցը առաջացել է 'a' (դեպի) նախդրի և 'el' (որոշյալ հոդ) բառի միաձուլումից (a + el = al)։",
    explanationRus: "Глагол 'preguntar' означает 'спрашивать'. Конструкция 'al centro' образуется слиянием предлога направления 'a' и определенного артикля мужского рода 'el' ('a' + 'el' = 'al').",
    breakdown: [
      { word: "En el metro", translation: "Մետրոյում / В метро", note: "Location preposition + noun." },
      { word: "pregunto", translation: "հարցնում եմ / спрашиваю", note: "1st person singular present of 'preguntar'." },
      { word: "si", translation: "արդյոք / ли (если)", note: "Conjunction used here in an indirect question." },
      { word: "este tren", translation: "այս գնացքը / этот поезд", note: "Demonstrative adjective 'este' (this) + 'tren'." },
      { word: "va", translation: "գնում է / идет", note: "3rd person singular present of 'ir' (to go)." },
      { word: "al centro", translation: "դեպի կենտրոն / в центр", note: "Contraction 'a' + 'el' = 'al' + 'centro'." },
      { word: "o no", translation: "թե ոչ / или нет", note: "'o' (or) + 'no' (not)." }
    ]
  },
  {
    id: 13,
    armenian: "Իմ սենյակում կա մահճակալ, սեղան, աթոռ և մեծ պատուհան։",
    spanish: "En mi habitación hay una cama, una mesa, una silla y una ventana grande.",
    explanationArm: "Գոյություն ունենալու կամ առկայության մասին խոսելիս օգտագործվում է 'hay' (կա/կան) անդեմ բայը։ Բոլոր նշված գոյականները իգական սեռի են, ուստի օգտագործվում է 'una' անորոշ հոդը։",
    explanationRus: "Для описания наличия предметов используется безличный глагол 'hay'. Все перечисленные предметы женского рода, поэтому они сопровождаются неопределенным артиклем 'una'. Прилагательное 'grande' (большой) ставится в конце.",
    breakdown: [
      { word: "En mi habitación", translation: "Իմ սենյակում / В моей комнате", note: "'habitación' is feminine singular." },
      { word: "hay", translation: "կա / есть", note: "Impersonal present of 'haber', meaning 'there is/are'." },
      { word: "una cama", translation: "մահճակալ / кровать", note: "Feminine noun." },
      { word: "una mesa", translation: "սեղան / стол", note: "Feminine noun." },
      { word: "una silla", translation: "աթոռ / стул", note: "Feminine noun." },
      { word: "y una ventana grande", translation: "և մեծ պատուհան / и большое окно", note: "'ventana' (window) + 'grande' (big, gender neutral)." }
    ]
  },
  {
    id: 14,
    armenian: "Երեկոյան ես սովորաբար լսում եմ երաժշտություն և կարդում եմ գիրք։",
    spanish: "Por la noche normalmente escucho música y leo un libro.",
    explanationArm: "«Երեկոյան» կամ «գիշերը» թարգմանվում է 'por la noche'։ 'Normalmente'-ն մակբայ է, որն առաջացել է 'normal' ածականից և '-mente' վերջավորությունից։",
    explanationRus: "Выражение 'вечером/ночью' переводится как 'por la noche'. Наречие 'normalmente' образовано от прилагательного 'normal' с помощью суффикса '-mente'. Глаголы 'escuchar' (слушать) и 'leer' (читать) сопряжены в 1-м лице.",
    breakdown: [
      { word: "Por la noche", translation: "Երեկոյան / Вечером (ночью)", note: "Fixed time expression." },
      { word: "normalmente", translation: "սովորաբար / обычно", note: "Adverb ending in '-mente'." },
      { word: "escucho", translation: "լսում եմ / слушаю", note: "1st person singular of 'escuchar' (to listen to)." },
      { word: "música", translation: "երաժշտություն / музыку", note: "Feminine noun." },
      { word: "y leo", translation: "և կարդում եմ / и читаю", note: "1st person singular of 'leer' (to read)." },
      { word: "un libro", translation: "գիրք / книгу", note: "Masculine noun." }
    ]
  },
  {
    id: 15,
    armenian: "Իմ եղբայրը շատ է սիրում ֆուտբոլ խաղալ իր ընկերների հետ։",
    spanish: "A mi hermano le gusta mucho jugar al fútbol con sus amigos.",
    explanationArm: "Ինչպես 8-րդ նախադասության մեջ, այստեղ ևս օգտագործվում է 'A mi hermano le gusta' կառույցը։ 'Jugar' (խաղալ) բայից հետո, երբ խոսքը սպորտաձևի մասին է, օգտագործվում է 'al' (a + el) նախդիրը՝ 'jugar al fútbol'։",
    explanationRus: "Аналогично предложению 8, используется конструкция 'A mi hermano le gusta'. После глагола 'jugar' (играть) при указании спортивных игр всегда ставится предлог 'a' с артиклем 'el' = 'al': 'jugar al fútbol'.",
    breakdown: [
      { word: "A mi hermano", translation: "Եղբորս / Моему брату", note: "Personal 'A' + 'mi hermano'." },
      { word: "le gusta mucho", translation: "շատ է սիրում / очень нравится", note: "'mucho' amplifies 'gusta'." },
      { word: "jugar", translation: "խաղալ / играть", note: "Infinitive." },
      { word: "al fútbol", translation: "ֆուտբոլ / в футбол", note: "Contraction 'a' + 'el' = 'al' + 'fútbol'." },
      { word: "con sus amigos", translation: "իր ընկերների հետ / со своими друзьями", note: "'sus' is plural possessive adjective 'his/her'." }
    ]
  },
  {
    id: 16,
    armenian: "Ես հոգնած եմ, բայց պետք է պատրաստվեմ վաղվա դասին։",
    spanish: "Estoy cansada, pero tengo que prepararme para la clase de mañana.",
    explanationArm: "«Հոգնած լինելը» ժամանակավոր վիճակ է, ուստի օգտագործվում է 'estar' բայը (estoy cansada)։ «Պետք է» (պարտականություն) արտահայտվում է 'tener que' + անորոշ դերբայ կառույցով։ 'Prepararse' անդրադարձ բայը միանում է դերբային որպես վերջածանց՝ 'prepararme'։",
    explanationRus: "Состояние усталости является временным, поэтому используется глагол 'estar' ('Estoy cansada'). Обязанность выражается конструкцией 'tener que' + инфинитив. Возвратное местоимение 'me' присоединяется к концу инфинитива: 'prepararme'.",
    breakdown: [
      { word: "Estoy cansada", translation: "Հոգնած եմ / Я устала", note: "Feminine ending 'cansada'. If masculine, it would be 'cansado'." },
      { word: "pero", translation: "բայց / но", note: "Conjunction." },
      { word: "tengo que", translation: "պետք է / я должна", note: "Verb 'tener' (1st person) + 'que' triggers necessity." },
      { word: "prepararme", translation: "պատրաստվեմ / подготовиться", note: "Infinitive 'preparar' + reflexive pronoun 'me' (myself)." },
      { word: "para la clase", translation: "դասին / к уроку (для урока)", note: "'para' (for) + 'clase' (class)." },
      { word: "de mañana", translation: "վաղվա / завтрашнему", note: "'de' (of) + 'mañana' (tomorrow)." }
    ]
  },
  {
    id: 17,
    armenian: "Իսպաներենում ես ուզում եմ փորձել տեղական ուտեստներ և այցելել թանգարաններ։",
    spanish: "En España quiero probar platos locales y visitar museos.",
    explanationArm: "«Փորձել» ուտելիքի իմաստով թարգմանվում է 'probar'։ 'Locales' (տեղական) ածականը հոգնակի է և համաձայնում է 'platos' (ուտեստներ) բառի հետ։",
    explanationRus: "Глагол 'probar' означает 'пробовать (на вкус)'. Прилагательное 'locales' согласовано во множественном числе со словом 'platos' (блюда).",
    breakdown: [
      { word: "En España", translation: "Իսպանիայում / В Испании", note: "Preposition 'en' + country." },
      { word: "quiero", translation: "ուզում եմ / хочу", note: "1st person singular of 'querer'." },
      { word: "probar", translation: "փորձել / попробовать", note: "Infinitive." },
      { word: "platos locales", translation: "տեղական ուտեստներ / местные блюда", note: "Masculine plural noun and adjective." },
      { word: "y visitar", translation: "և այցելել / и посетить", note: "'visitar' (to visit) in infinitive." },
      { word: "museos", translation: "թանգարաններ / музеи", note: "Plural masculine noun without article because it is general." }
    ]
  },
  {
    id: 18,
    armenian: "Եթե ես կորցնում եմ ճանապարհը, հարցնում եմ՝ ինչպես կարող եմ հասնել կենտրոն։",
    spanish: "Si me pierdo, pregunto cómo puedo llegar al centro.",
    explanationArm: "«Կորել» կամ «ճանապարհը կորցնել» իսպաներենում անդրադարձ բայ է՝ 'perderse' (si me pierdo - եթե կորչում եմ)։ 'Cómo' բառը հարցական է և ունի գրաֆիկական շեշտ (tilde)։",
    explanationRus: "Выражение 'теряться/заблудиться' в испанском является возвратным: 'perderse' ('si me pierdo' - если я теряюсь). Наречие 'cómo' (как) в косвенном вопросе пишется с графическим ударением.",
    breakdown: [
      { word: "Si me pierdo", translation: "Եթե կորչում եմ / Если я заблужусь", note: "'Si' (if) + reflexive present 1st person of 'perderse'." },
      { word: "pregunto", translation: "հարցնում եմ / спрашиваю", note: "1st person of 'preguntar'." },
      { word: "cómo", translation: "ինչպես / как", note: "Interrogative adverb with tilde." },
      { word: "puedo", translation: "կարող եմ / могу", note: "1st person of 'poder' (to be able to)." },
      { word: "llegar", translation: "հասնել / добраться", note: "Infinitive verb." },
      { word: "al centro", translation: "կենտրոն / в центр", note: "Contraction 'a' + 'el' = 'al'." }
    ]
  },
  {
    id: 19,
    armenian: "Ամեն կիրակի ես մնում եմ տանը, հանգստանում եմ և պատրաստում եմ իմ իրերը երկուշաբթիի համար։",
    spanish: "Cada domingo me quedo en casa, descanso y preparo mis cosas para el lunes.",
    explanationArm: "'Cada' նշանակում է «յուրաքանչյուր/ամեն»։ «Մնալ» բայը անդրադարձ է՝ 'quedarse' (me quedo)։ Շաբաթվա օրերի հետ օգտագործվում է որոշյալ հոդը՝ 'el lunes' (երկուշաբթի)։",
    explanationRus: "Слово 'cada' переводится как 'каждый'. Глагол 'оставаться' — возвратный: 'quedarse' ('me quedo'). Дни недели используются с определенным артиклем мужского рода: 'el lunes' (в понедельник).",
    breakdown: [
      { word: "Cada domingo", translation: "Ամեն կիրակի / Каждое воскресенье", note: "'Cada' (each/every) + 'domingo' (Sunday)." },
      { word: "me quedo", translation: "մնում եմ / остаюсь", note: "Reflexive verb 'quedarse' in 1st person singular." },
      { word: "en casa", translation: "տանը / дома", note: "Idiomatic expression 'at home'." },
      { word: "descanso", translation: "հանգստանում եմ / отдыхаю", note: "1st person singular of 'descansar'." },
      { word: "y preparo", translation: "և պատրաստում եմ / и готовлю", note: "1st person singular of 'preparar'." },
      { word: "mis cosas", translation: "իմ իրերը / мои вещи", note: "Plural possessive 'mis' + 'cosas' (things)." },
      { word: "para el lunes", translation: "երկուշաբթիի համար / для понедельника", note: "'para' (for) + 'el lunes' (the Monday)." }
    ]
  },
  {
    id: 20,
    armenian: "Ես մի քիչ իսպաներեն եմ խոսում, բայց ուզում եմ ավելի լավ խոսել։",
    spanish: "Hablo un poco de español, pero quiero hablar mejor.",
    explanationArm: "'Hablo' բայը (խոսում եմ) արդեն ցույց է տալիս առաջին դեմքը, ուստի 'yo' (ես) դերանունը սովորաբար բաց է թողնվում։ 'Un poco de' նշանակում է «մի քիչ»։",
    explanationRus: "Форма глагола 'hablo' (говорю) однозначно указывает на первое лицо, поэтому местоимение 'yo' обычно опускается. Выражение 'un poco de' переводится как 'немного'.",
    breakdown: [
      { word: "Hablo", translation: "Խոսում եմ / Говорю", note: "1st person singular present of 'hablar'." },
      { word: "un poco de", translation: "մի քիչ / немного", note: "Idiomatic partitive expression." },
      { word: "español", translation: "իսպաներեն / по-испански", note: "Language name." },
      { word: "pero quiero", translation: "բայց ուզում եմ / но хочу", note: "'pero' (but) + 'quiero' (I want)." },
      { word: "hablar mejor", translation: "խոսել ավելի լավ / говорить лучше", note: "'hablar' (to speak) + 'mejor' (better)." }
    ]
  }
];

export const phrasesA1: PhraseItem[] = [
  {
    id: 1,
    armenian: "Իմ անունը Աննա է։",
    spanish: "Me llamo Ana.",
    explanationArm: "Իսպաներենում «անունս ... է» արտահայտվում է «ես ինձ անվանում եմ» կառույցով՝ 'Me llamo' (llamarse բայից)։",
    explanationRus: "В испанском языке фраза представиться строится буквально как 'я называюсь': 'Me llamo' (от возвратного глагола 'llamarse').",
    breakdown: [
      { word: "Me llamo", translation: "Անունս... է / Меня зовут", note: "Reflexive verb 'llamarse' conjugated for 'yo'." },
      { word: "Ana", translation: "Աննա / Анна", note: "Proper name." }
    ]
  },
  {
    id: 2,
    armenian: "Ես Հայաստանից եմ։",
    spanish: "Soy de Armenia.",
    explanationArm: "Ծագումը կամ քաղաքացիությունը արտահայտելիս օգտագործվում է 'ser' բայը (soy) և 'de' (ից) նախդիրը։",
    explanationRus: "Для выражения происхождения или гражданства используется постоянный глагол 'ser' ('soy' - я есть) и предлог происхождения 'de' (из).",
    breakdown: [
      { word: "Soy", translation: "Ես եմ / Я есть", note: "Verb 'ser' (to be) 1st person singular." },
      { word: "de Armenia", translation: "Հայաստանից / из Армении", note: "Preposition 'de' (from) + Country." }
    ]
  },
  {
    id: 3,
    armenian: "Ես ապրում եմ Երևանում։",
    spanish: "Vivo en Ereván.",
    explanationArm: "«Ապրել» (vivir) բայը առաջին դեմքում դառնում է 'vivo'։ Տեղանունների հետ օգտագործվում է 'en' (մեջ, -ում) նախդիրը։",
    explanationRus: "Глагол 'vivir' (жить) в форме 1-го лица единственного числа приобретает вид 'vivo'. С географическими названиями используется предлог места 'en' (в).",
    breakdown: [
      { word: "Vivo", translation: "Ապրում եմ / Живу", note: "1st person singular of 'vivir'." },
      { word: "en Ereván", translation: "Երևանում / в Ереване", note: "Preposition 'en' (in) + City." }
    ]
  },
  {
    id: 4,
    armenian: "Ես տասնչորս տարեկան եմ։",
    spanish: "Tengo catorce años.",
    explanationArm: "Իսպաներենում տարիքն արտահայտվում է «ունենալ» (tener) բայով։ Բառացի՝ «Ես ունեմ 14 տարի»։",
    explanationRus: "Возраст в испанском языке выражается через глагол владения 'tener' (иметь). Буквально: 'Я имею 14 лет'.",
    breakdown: [
      { word: "Tengo", translation: "Ունեմ (տարեկան եմ) / Имею", note: "1st person singular of 'tener' (to have)." },
      { word: "catorce", translation: "տասնչորս / четырнадцать", note: "Number 14." },
      { word: "años", translation: "տարեկան (տարիներ) / лет", note: "Plural of 'año' (year)." }
    ]
  },
  {
    id: 5,
    armenian: "Ես իսպաներեն եմ սովորում։",
    spanish: "Estudio español.",
    explanationArm: "'Estudiar' նշանակում է սովորել կամ ուսումնասիրել։ 1-ին դեմքի խոնարհումը 'estudio' է։",
    explanationRus: "Глагол 'estudiar' означает учиться, изучать академический предмет. В первом лице — 'estudio'.",
    breakdown: [
      { word: "Estudio", translation: "Սովորում եմ / Изучаю", note: "1st person singular of 'estudiar'." },
      { word: "español", translation: "իսպաներեն / испанский", note: "Language name." }
    ]
  },
  {
    id: 6,
    armenian: "Ինձ դուր է գալիս ճանապարհորդել։",
    spanish: "Me gusta viajar.",
    explanationArm: "'Me gusta' (ինձ դուր է գալիս) կառույցից հետո գրվում է անորոշ դերբայը ('viajar')։",
    explanationRus: "После выражения 'me gusta' (мне нравится) используется инфинитив глагола ('viajar' - путешествовать).",
    breakdown: [
      { word: "Me gusta", translation: "Ինձ դուր է գալիս / Мне нравится", note: "'gustar' used with indirect object pronoun 'me'." },
      { word: "viajar", translation: "ճանապարհորդել / путешествовать", note: "Infinitive verb." }
    ]
  },
  {
    id: 7,
    armenian: "Ես ամռանը գնում եմ Իսպանիա։",
    spanish: "Voy a España en verano.",
    explanationArm: "'Voy' բայը 'ir' (գնալ) բայի ներկա ժամանակի առաջին դեմքն է, որին միշտ հետևում է 'a' նախդիրը ուղղություն ցույց տալու համար։",
    explanationRus: "Глагол 'voy' — это форма 1-го лица единственного числа глагола 'ir' (идти/ехать), после которого всегда требуется предлог направления 'a'.",
    breakdown: [
      { word: "Voy a", translation: "Գնում եմ դեպի / Еду в", note: "Verb 'ir' conjugated + preposition 'a'." },
      { word: "España", translation: "Իսպանիա / Испанию", note: "Destination country." },
      { word: "en verano", translation: "ամռանը / летом", note: "Time preposition + summer." }
    ]
  },
  {
    id: 8,
    armenian: "Ինձ պետք է իմ անձնագիրը։",
    spanish: "Necesito mi pasaporte.",
    explanationArm: "«Ինձ պետք է» թարգմանվում է ուղղակի 'necesito' (ես կարիք ունեմ) + գոյական։",
    explanationRus: "Фраза 'мне нужно' строится через глагол активного действия 'necesito' (мне необходим / я нуждаюсь в) + существительное.",
    breakdown: [
      { word: "Necesito", translation: "Կարիք ունեմ / Нуждаюсь в", note: "1st person present of 'necesitar'." },
      { word: "mi pasaporte", translation: "իմ անձնագիրը / мой паспорт", note: "Possessive adjective + noun." }
    ]
  },
  {
    id: 9,
    armenian: "Ես ունեմ փոքր ճամպրուկ։",
    spanish: "Tengo una maleta pequeña.",
    explanationArm: "Իգական սեռի 'maleta' (ճամպրուկ) բառի հետ օգտագործվում է 'una' անորոշ հոդը և 'pequeña' (փոքր) իգական ածականը։",
    explanationRus: "Существительное 'maleta' (чемодан) женского рода, поэтому используется неопределенный артикль 'una' и прилагательное женского рода 'pequeña'.",
    breakdown: [
      { word: "Tengo", translation: "Ունեմ / Имею", note: "Verb 'tener' in 1st person singular." },
      { word: "una maleta", translation: "ճամպրուկ / чемодан", note: "Feminine singular noun." },
      { word: "pequeña", translation: "փոքր / маленький", note: "Feminine adjective." }
    ]
  },
  {
    id: 10,
    armenian: "Ես հարմար հագուստ եմ կրում։",
    spanish: "Llevo ropa cómoda.",
    explanationArm: "'Llevar' բայը նշանակում է կրել (հագուստ), տանել։ 'Ropa' (հագուստ) բառը իգական սեռի է, ուստի 'cómoda' ածականը ևս իգական սեռով է գրված։",
    explanationRus: "Глагол 'llevar' означает носить одежду. Слово 'ropa' (одежда) женского рода, поэтому прилагательное принимает форму 'cómoda' (удобная).",
    breakdown: [
      { word: "Llevo", translation: "Կրում եմ / Ношу", note: "1st person present of 'llevar'." },
      { word: "ropa", translation: "հագուստ / одежду", note: "Feminine noun (uncountable)." },
      { word: "cómoda", translation: "հարմար / удобную", note: "Feminine singular adjective." }
    ]
  },
  {
    id: 11,
    armenian: "Ես ուզում եմ գնալ լողափ։",
    spanish: "Quiero ir a la playa.",
    explanationArm: "«Գնալ լողափ» արտահայտվում է 'ir a la playa' կառույցով, որտեղ 'la' որոշյալ հոդը ցույց է տալիս կոնկրետ վայր։",
    explanationRus: "Конструкция 'идти на пляж' строится как 'ir' (идти) + предлог направления 'a' + определенный артикль 'la' + 'playa'.",
    breakdown: [
      { word: "Quiero", translation: "Ուզում եմ / Хочу", note: "Verb 'querer' in 1st person." },
      { word: "ir a", translation: "գնալ դեպի / идти в", note: "Infinitive + preposition." },
      { word: "la playa", translation: "լողափ / пляж", note: "Feminine singular noun with definite article." }
    ]
  },
  {
    id: 12,
    armenian: "Շատ շոգ է։",
    spanish: "Hace mucho calor.",
    explanationArm: "Եղանակային պայմանների մասին խոսելիս իսպաներենում օգտագործվում է 'hacer' (անել) անդեմ բայը։ Բառացի՝ «Անում է շատ տաքություն»։",
    explanationRus: "При описании погоды используется безличная форма глагола 'hacer' (делать). Буквально: 'Делает много тепла'.",
    breakdown: [
      { word: "Hace", translation: "Անում է (եղանակի համար) / Делает", note: "Impersonal 3rd person singular of 'hacer'." },
      { word: "mucho", translation: "շատ / много", note: "Used as adverb/adjective here because 'calor' is masculine noun." },
      { word: "calor", translation: "տաքություն / жара", note: "Masculine noun meaning heat." }
    ]
  },
  {
    id: 13,
    armenian: "Ինձ ջուր է պետք։",
    spanish: "Necesito agua.",
    explanationArm: "Ինչպես նախորդ օրինակներում, 'necesito' նշանակում է «կարիք ունեմ»։ 'Agua'-ն արտասանության հարմարության համար եզակի թվով կարող է գրվել առանց հոդի կամ արական հոդով, բայց այն իգական սեռի է։",
    explanationRus: "'Necesito' переводится как 'мне нужно / я нуждаюсь'. Существительное 'agua' (вода) употребляется без артикля, когда речь идет о воде в целом.",
    breakdown: [
      { word: "Necesito", translation: "Ինձ պետք է / Мне нужно", note: "Verb 'necesitar' present tense." },
      { word: "agua", translation: "ջուր / вода", note: "Feminine noun." }
    ]
  },
  {
    id: 14,
    armenian: "Ես սոված եմ։",
    spanish: "Tengo hambre.",
    explanationArm: "Ֆիզիոլոգիական զգացողություններ արտահայտելու համար օգտագործվում է 'tener' (ունենալ) բայը։ Բառացի՝ «Ես ունեմ սով»։",
    explanationRus: "Физиологические ощущения выражаются с помощью глагола 'tener' (иметь). Дословно: 'У меня есть голод'.",
    breakdown: [
      { word: "Tengo", translation: "Ունեմ / Имею", note: "Verb 'tener' present tense." },
      { word: "hambre", translation: "սով / голод", note: "Feminine noun meaning hunger." }
    ]
  },
  {
    id: 15,
    armenian: "Ես ծարավ եմ։",
    spanish: "Tengo sed.",
    explanationArm: "Ինչպես և սոված լինելը, ծարավ լինելը արտահայտվում է 'tener' բայով։ Բառացի՝ «Ես ունեմ ծարավ»։",
    explanationRus: "По аналогии с чувством голода, жажда выражается через глагол 'tener'. Дословно: 'У меня есть жажда'.",
    breakdown: [
      { word: "Tengo", translation: "Ունեմ / Имею", note: "Verb 'tener' present tense." },
      { word: "sed", translation: "ծարավ / жажда", note: "Feminine noun meaning thirst." }
    ]
  },
  {
    id: 16,
    armenian: "Ես ուզում եմ կաթով սուրճ։",
    spanish: "Quiero un café con leche.",
    explanationArm: "'Café con leche'-ն ավանդական իսպանական արտահայտություն է կաթով սուրճի համար։ 'Con' նշանակում է «հետ/ով»։",
    explanationRus: "Фраза 'un café con leche' дословно переводится как 'кофе с молоком'. 'Con' — предлог союза 'с'.",
    breakdown: [
      { word: "Quiero", translation: "Ուզում եմ / Хочу", note: "Verb 'querer'." },
      { word: "un café", translation: "սուրճ / кофе", note: "Masculine noun with indefinite article." },
      { word: "con leche", translation: "կաթով / с молоком", note: "'con' (with) + 'leche' (milk, feminine)." }
    ]
  },
  {
    id: 17,
    armenian: "Լողափը մոտ է։",
    spanish: "La playa está cerca.",
    explanationArm: "Գտնվելու վայրը նշելիս օգտագործվում է 'estar' բայը (está), այլ ոչ թե 'ser'-ը։ 'Cerca' նշանակում է «մոտ»։",
    explanationRus: "При указании местоположения предметов или географических объектов всегда используется временный глагол 'estar' ('está'). 'Cerca' переводится как 'близко'.",
    breakdown: [
      { word: "La playa", translation: "Լողափը / Пляж", note: "Feminine singular noun with definite article." },
      { word: "está", translation: "գտնվում է / находится", note: "3rd person singular present of 'estar'." },
      { word: "cerca", translation: "մոտ / близко", note: "Adverb of place." }
    ]
  },
  {
    id: 18,
    armenian: "Հյուրանոցը գեղեցիկ է։",
    spanish: "El hotel es bonito.",
    explanationArm: "Մշտական հատկանիշ կամ նկարագրություն արտահայտելու համար օգտագործվում է 'ser' բայը (es)։ 'Bonito' (գեղեցիկ) համաձայնում է արական սեռի 'hotel' բառի հետ։",
    explanationRus: "Для описания качеств характера или постоянных признаков предметов используется глагол сущности 'ser' ('es'). 'Bonito' согласовано в мужском роде со словом 'hotel'.",
    breakdown: [
      { word: "El hotel", translation: "Հյուրանոցը / Отель", note: "Masculine noun." },
      { word: "es", translation: "է / является", note: "3rd person singular present of 'ser'." },
      { word: "bonito", translation: "գեղեցիկ / красивый", note: "Masculine adjective." }
    ]
  },
  {
    id: 19,
    armenian: "Սենյակը մեծ է։",
    spanish: "La habitación es grande.",
    explanationArm: "'Habitación' բառը իգական սեռի է (la)։ 'Grande' (մեծ) ածականը չեզոք է սեռի առումով, ուստի նույնն է և՛ արական, և՛ իգական սեռի համար։",
    explanationRus: "Слово 'habitación' (комната) женского рода. Прилагательное 'grande' (большой) имеет универсальное окончание для обоих родов.",
    breakdown: [
      { word: "La habitación", translation: "Սենյակը / Комната", note: "Feminine noun." },
      { word: "es", translation: "է / является", note: "3rd person of 'ser'." },
      { word: "grande", translation: "մեծ / большая", note: "Gender neutral adjective." }
    ]
  },
  {
    id: 20,
    armenian: "Ռեստորանը բաց է։",
    spanish: "El restaurante está abierto.",
    explanationArm: "«Բաց լինելը» վիճակ է, ուստի օգտագործվում է 'estar' բայը (está) և 'abierto' (բաց) ածականը։",
    explanationRus: "Состояние открытости заведения временно, поэтому употребляется глагол 'estar' ('está') и причастие-прилагательное 'abierto' (открыто).",
    breakdown: [
      { word: "El restaurante", translation: "Ռեստորանը / Ресторан", note: "Masculine noun with definite article." },
      { word: "está", translation: "գտնվում է (վիճակում) / находится", note: "3rd person singular present of 'estar'." },
      { word: "abierto", translation: "բաց / открыт", note: "Past participle of 'abrir' functioning as adjective." }
    ]
  },
  {
    id: 21,
    armenian: "Ես ուզում եմ սեղան երկուսի համար։",
    spanish: "Quiero una mesa para dos.",
    explanationArm: "'Una mesa para dos' նշանակում է սեղան երկու հոգու համար։ 'Para dos' բառացի՝ «երկուսի համար»։",
    explanationRus: "Выражение 'una mesa para dos' дословно означает 'стол для двоих'. Предлог 'para' указывает на цель.",
    breakdown: [
      { word: "Quiero", translation: "Ուզում եմ / Хочу", note: "Verb 'querer'." },
      { word: "una mesa", translation: "սեղան / стол", note: "Feminine singular noun." },
      { word: "para dos", translation: "երկուսի համար / для двоих", note: "'para' (for) + 'dos' (two)." }
    ]
  },
  {
    id: 22,
    armenian: "Ուտելիքը շատ համեղ է։",
    spanish: "La comida está muy buena.",
    explanationArm: "Երբ գնահատում ենք պատրաստված ուտելիքի համը կոնկրետ պահին, օգտագործվում է 'estar' բայը (está) և 'buena' (լավ/համեղ) ածականը։",
    explanationRus: "При оценке вкуса конкретного блюда в данный момент времени используется глагол 'estar' ('está muy buena' - очень вкусная сейчас).",
    breakdown: [
      { word: "La comida", translation: "Ուտելիքը / Еда", note: "Feminine noun." },
      { word: "está muy", translation: "շատ է / находится в очень", note: "'estar' + 'muy' (very)." },
      { word: "buena", translation: "համեղ (լավ) / вкусная", note: "Feminine singular adjective." }
    ]
  },
  {
    id: 23,
    armenian: "Որքա՞ն արժե։",
    spanish: "¿Cuánto cuesta?",
    explanationArm: "Գինը հարցնելու համար օգտագործվում է 'cuánto' (որքան) և 'costar' (արժենալ) բայի եզակի թվի ձևը՝ 'cuesta'։",
    explanationRus: "Для вопроса о цене используется вопросительное слово 'cuánto' (сколько) и глагол 'costar' (стоить) в 3-м лице единственного числа: 'cuesta'.",
    breakdown: [
      { word: "¿Cuánto", translation: "Որքա՞ն / Сколько", note: "Interrogative pronoun with accent mark." },
      { word: "cuesta?", translation: "արժե / стоит", note: "3rd person present of 'costar'." }
    ]
  },
  {
    id: 24,
    armenian: "Որտե՞ղ է լոգարանը։",
    spanish: "¿Dónde está el baño?",
    explanationArm: "Գտնվելու վայրը հարցնելիս միշտ օգտագործվում է 'estar' բայը (está)։ 'Dónde' (որտեղ) բառը հարցական նշանների մեջ ունի գրաֆիկական շեշտ։",
    explanationRus: "При вопросе о местонахождении объектов всегда используется глагол 'estar' ('está'). Слово 'dónde' (где) пишется с ударением.",
    breakdown: [
      { word: "¿Dónde", translation: "Որտե՞ղ / Где", note: "Interrogative adverb with tilde." },
      { word: "está", translation: "գտնվում է / находится", note: "3rd person present of 'estar'." },
      { word: "el baño?", translation: "լոգարանը / туалет (ванная)", note: "Masculine noun." }
    ]
  },
  {
    id: 25,
    armenian: "Ես չեմ հասկանում։",
    spanish: "No entiendo.",
    explanationArm: "'No' ժխտական մասնիկը միշտ դրվում է խոնարհված բայից առաջ ('entiendo' - հասկանում եմ)։",
    explanationRus: "Отрицательная частица 'no' всегда ставится непосредственно перед спрягаемым глаголом ('entiendo' - я понимаю).",
    breakdown: [
      { word: "No", translation: "չէ / не", note: "Negation." },
      { word: "entiendo", translation: "հասկանում եմ / понимаю", note: "1st person present of 'entender' (stem-changing verb e->ie)." }
    ]
  },
  {
    id: 26,
    armenian: "Կարո՞ղ եք կրկնել, խնդրում եմ։",
    spanish: "¿Puede repetir, por favor?",
    explanationArm: "'Puede' բայը 'poder' (կարողանալ) բայի հարգալից ձևն է (Դուք)։ 'Por favor' նշանակում է «խնդրում եմ»։",
    explanationRus: "Форма 'puede' является вежливым обращением 'Вы можете' (от глагола 'poder'). 'Por favor' переводится как 'пожалуйста'.",
    breakdown: [
      { word: "¿Puede", translation: "Կարո՞ղ եք / Можете ли Вы", note: "Formal 3rd person singular of 'poder'." },
      { word: "repetir,", translation: "կրկնել / повторить", note: "Infinitive verb." },
      { word: "por favor?", translation: "խնդրում եմ / пожалуйста", note: "Fixed polite expression." }
    ]
  },
  {
    id: 27,
    armenian: "Ես մի քիչ իսպաներեն եմ խոսում։",
    spanish: "Hablo un poco de español.",
    explanationArm: "Ինչպես նախորդ օրինակներում, 'hablo' (ես խոսում եմ) բայից հետո օգտագործվում է 'un poco de' (մի քիչ) կառույցը։",
    explanationRus: "Фраза строится аналогично предложению 20: 'hablo' (говорю) + 'un poco de' (немного) + язык.",
    breakdown: [
      { word: "Hablo", translation: "Խոսում եմ / Говорю", note: "1st person singular of 'hablar'." },
      { word: "un poco de", translation: "մի քիչ / немного", note: "Partitive idiom." },
      { word: "español", translation: "իսպաներեն / испанский", note: "Language name." }
    ]
  },
  {
    id: 28,
    armenian: "Ես հոգնած եմ։",
    spanish: "Estoy cansada.",
    explanationArm: "Եթե խոսողը կին է, ասում է 'Estoy cansada' (իգական սեռ), իսկ եթե տղամարդ՝ 'Estoy cansado'։",
    explanationRus: "Женщина говорит 'Estoy cansada' (с окончанием -a), мужчина говорит 'Estoy cansado' (с окончанием -o).",
    breakdown: [
      { word: "Estoy", translation: "Ես եմ (վիճակում) / Я нахожусь в состоянии", note: "1st person present of 'estar'." },
      { word: "cansada", translation: "հոգնած / уставшая", note: "Feminine past participle as adjective." }
    ]
  },
  {
    id: 29,
    armenian: "Ես գնում եմ հյուրանոց։",
    spanish: "Voy al hotel.",
    explanationArm: "'Voy a' + 'el hotel' միացումից ստացվում է 'Voy al hotel' (a + el = al)։",
    explanationRus: "Конструкция направления строится слиянием предлога 'a' и артикля 'el' перед существительным мужского рода 'hotel' ('a' + 'el' = 'al').",
    breakdown: [
      { word: "Voy", translation: "Գնում եմ / Иду", note: "1st person singular of 'ir'." },
      { word: "al", translation: "դեպի / в", note: "Contraction 'a' + 'el'." },
      { word: "hotel", translation: "հյուրանոց / отель", note: "Masculine singular noun." }
    ]
  },
  {
    id: 30,
    armenian: "Ինձ դուր է գալիս Իսպանիան։",
    spanish: "Me gusta España.",
    explanationArm: "'Me gusta' կառույցից հետո գրվում է երկիրը կամ առարկան։ Քանի որ Իսպանիան եզակի թիվ է, օգտագործվում է 'gusta' (և ոչ թե 'gustan')։",
    explanationRus: "Конструкция 'мне нравится' употребляется со словом 'España'. Так как существительное стоит в единственном числе, глагол принимает форму 'gusta'.",
    breakdown: [
      { word: "Me gusta", translation: "Ինձ դուր է գալիս / Мне нравится", note: "Lit. 'to me pleases'." },
      { word: "España", translation: "Իսպանիան / Испания", note: "Country." }
    ]
  }
];
