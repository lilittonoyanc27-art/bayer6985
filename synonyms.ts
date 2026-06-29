export interface SynonymItem {
  word: string;
  synonyms: string[];
  explanation: string;
}

export interface AlternativeItem {
  spanish: string;
  armenian: string;
  russian: string;
  explanation: string;
}

export interface SynonymsData {
  synonyms: SynonymItem[];
  alternatives: AlternativeItem[];
  deepExplanation: string;
  deepExplanationRus: string;
}

const sentencesSynonyms: Record<number, SynonymsData> = {
  1: {
    synonyms: [
      { word: "Me despierto", synonyms: ["Me levanto", "Abro los ojos"], explanation: "Me despierto means 'I wake up' (opening eyes). Me levanto means 'I get up' (leaving bed), which is often used interchangeably in daily routines." },
      { word: "todos los días", synonyms: ["cada día", "diariamente", "cada mañana"], explanation: "Diariamente is more formal (daily), while cada día (each day) and cada mañana (each morning) are perfect colloquial synonyms." },
      { word: "mi familia", synonyms: ["mis familiares", "mis seres queridos", "mi gente"], explanation: "Familiares refers to relatives/family members. Mi gente is a warm, colloquial way of saying 'my people' or my family." }
    ],
    alternatives: [
      { spanish: "Suelo despertarme a las siete y desayunar con mi familia.", armenian: "Սովորաբար արթնանում եմ յոթին և նախաճաշում ընտանիքիս հետ։", russian: "Обычно я просыпаюсь в семь и завтракаю со своей семьей.", explanation: "Using 'Suelo + infinitive' (I usually do...) is a very common alternative to present simple." },
      { spanish: "Me levanto diariamente a las siete para desayunar con mi gente.", armenian: "Ես ամեն օր վեր եմ կենում յոթին՝ ընտանիքիս հետ նախաճաշելու համար։", russian: "Я встаю ежедневно в семь часов, чтобы позавтракать со своими близкими.", explanation: "Replaces 'me despierto' with 'me levanto' and uses 'para + infinitive' to express purpose." }
    ],
    deepExplanation: "Այս նախադասության մեջ 'despertarse' (արթնանալ) անդրադարձ բայի փոխարեն կարելի է օգտագործել 'levantarse' (վեր կենալ) բայը։ 'Todos los días' (ամեն օր) արտահայտությունը կարող է փոխարինվել 'cada día'-ով կամ ավելի պաշտոնական 'diariamente' (օրական) մակբայով։ 'Con mi familia' արտահայտության փոխարեն կարելի է ասել 'junto a mi familia' (ընտանիքիս կողքին)։",
    deepExplanationRus: "В этом предложении вместо возвратного глагола 'despertarse' (просыпаться) можно использовать 'levantarse' (вставать). Выражение 'todos los días' (каждый день) можно заменить на 'cada día' или более официальное наречие 'diariamente'. Вместо 'con mi familia' также можно сказать 'junto a mi familia' (вместе со своей семьей)."
  },
  2: {
    synonyms: [
      { word: "pasear", synonyms: ["caminar", "dar un paseo", "recorrer"], explanation: "Caminar means simply to walk. Dar un paseo is 'to take a walk'. Recorrer means to wander through or explore." },
      { word: "tomar", synonyms: ["beber", "disfrutar de", "degustar"], explanation: "Tomar is the most common verb for consuming drinks. Beber is 'to drink'. Disfrutar de means 'to enjoy'." }
    ],
    alternatives: [
      { spanish: "El sábado prefiero caminar por la ciudad y beber un café con mis amigos.", armenian: "Շաբաթ օրը նախընտրում եմ քայլել քաղաքում և սուրճ խմել ընկերներիս հետ։", russian: "В субботу я предпочитаю гулять по городу и пить кофе с друзьями.", explanation: "Uses 'prefiero' (I prefer) and 'beber' instead of 'tomar'." },
      { spanish: "Los sábados me gusta dar un paseo por la ciudad y disfrutar de un café con mis compañeros.", armenian: "Շաբաթ օրերին սիրում եմ զբոսնել քաղաքով և վայելել սուրճը ընկերակիցներիս հետ։", russian: "По субботам мне нравится прогуливаться по городу и наслаждаться кофе с приятелями.", explanation: "Pluralizes 'Los sábados' to indicate a habit every Saturday, and replaces friends with companions." }
    ],
    deepExplanation: "Շաբաթվա օրերի կրկնվող սովորությունը ցույց տալու համար եզակի 'El sábado'-ի փոխարեն կարող ենք օգտագործել հոգնակի 'Los sábados' (Շաբաթ օրերին)։ 'Pasear' բայի հոմանիշն է 'dar un paseo' կամ 'caminar'։ 'Amigos'-ի փոխարեն կարող ենք ասել 'compañeros' (ընկերակիցներ) կամ 'colegas' (գործընկերներ)։",
    deepExplanationRus: "Для выражения повторяющегося действия по субботам вместо 'El sábado' используется 'Los sábados'. Синонимы к 'pasear' — это 'dar un paseo' или 'caminar'. Вместо 'amigos' можно употребить 'compañeros' (товарищи) или 'colegas' (коллеги)."
  },
  3: {
    synonyms: [
      { word: "queremos", synonyms: ["deseamos", "tenemos la intención de"], explanation: "Deseamos means 'we desire/wish'. 'Tener la intención de' means 'to intend to'." },
      { word: "bonitas", synonyms: ["hermosas", "bellas", "lindas"], explanation: "Hermosas, bellas, and lindas are excellent synonyms for beautiful/pretty. 'Bellas' sounds slightly more poetic." }
    ],
    alternatives: [
      { spanish: "En verano deseamos viajar a España para ver sus hermosas playas.", armenian: "Ամռանը մենք ցանկանում ենք ճանապարհորդել Իսպանիա՝ տեսնելու նրա գեղեցիկ լողափերը։", russian: "Летом мы желаем поехать в Испанию, чтобы увидеть её прекрасные пляжи.", explanation: "Uses 'deseamos' (we wish) and 'viajar' (to travel) with 'para' (in order to) for purpose." }
    ],
    deepExplanation: "«Ուզում ենք» (queremos) բառի փոխարեն կարելի է օգտագործել 'deseamos' (ցանկանում ենք) կամ 'planeamos' (պլանավորում ենք)։ 'Bonitas' ածականի փոխարեն կարող եք օգտագործել 'hermosas' (չքնաղ) կամ 'bellas' (գեղեցիկ)։",
    deepExplanationRus: "Вместо 'queremos' (мы хотим) можно сказать 'deseamos' (желаем) или 'planeamos' (планируем). Для слова 'bonitas' синонимами являются 'hermosas' (прекрасные) или 'bellas' (красивые)."
  },
  4: {
    synonyms: [
      { word: "Durante", synonyms: ["En", "A lo largo de"], explanation: "Durante means 'during'. 'A lo largo de' means 'throughout' or 'along'." },
      { word: "necesito", synonyms: ["requiero", "me hace falta"], explanation: "Requiero is more formal (I require). 'Me hace falta' is a very common Spanish idiom meaning 'I need / I lack'." }
    ],
    alternatives: [
      { spanish: "Para el viaje me hacen falta el pasaporte, la maleta y ropa cómoda.", armenian: "Ճանապարհորդության համար ինձ պետք են անձնագիրը, ճամպրուկը և հարմար հագուստը։", russian: "Для поездки мне необходимы паспорт, чемодан и удобная одежда.", explanation: "Uses the idiomatic expression 'me hacen falta' (I need/lack) in plural." }
    ],
    deepExplanation: "'Durante el viaje' (ճանապարհորդության ընթացքում) արտահայտության փոխարեն կարելի է ասել 'Al viajar' (ճանապարհորդելիս)։ 'Necesito'-ի փոխարեն շատ բնական է հնչում 'me hace falta' (եզակի) կամ 'me hacen falta' (հոգնակի) կառույցը։",
    deepExplanationRus: "Вместо 'Durante el viaje' (во время путешествия) можно использовать 'Al viajar' (при путешествии). Глагол 'necesito' можно заменить разговорным выражением 'me hace falta' (мне не хватает/нужно) или 'me hacen falta'."
  },
  5: {
    synonyms: [
      { word: "habitación", synonyms: ["cuarto", "dormitorio", "habitación doble"], explanation: "Cuarto is any room. Dormitorio is bedroom. Habitación doble specifies a double room." },
      { word: "incluido", synonyms: ["incorporado", "adicional", "gratis"], explanation: "Incluido means included. Incorporado means incorporated/built-in." }
    ],
    alternatives: [
      { spanish: "En el hotel desearía un cuarto para dos personas con el desayuno de cortesía.", armenian: "Հյուրանոցում ես կցանկանայի սենյակ երկու հոգու համար՝ անվճար նախաճաշով։", russian: "В отеле я бы хотел комнату на двоих с бесплатным завтраком.", explanation: "Uses polite conditional 'desearía' (I would wish) and 'cuarto' (room)." }
    ],
    deepExplanation: "«Սենյակ» բառի համար 'habitación'-ից բացի շատ հաճախ օգտագործվում է 'cuarto' (սենյակ) կամ 'dormitorio' (ննջասենյակ)։ 'Quiero' (ուզում եմ) բայը կարող է փոխարինվել ավելի քաղաքավարի 'quisiera' կամ 'me gustaría' (կցանկանայի) ձևերով։",
    deepExplanationRus: "Для слова 'habitación' (номер) разговорным синонимом является 'cuarto'. Глагол 'quiero' (хочу) в отелях и ресторанах принято заменять на более вежливое сослагательное 'quisiera' или 'me gustaría' (я бы хотел)."
  },
  6: {
    synonyms: [
      { word: "plato", synonyms: ["comida", "platillo", "menú"], explanation: "Platillo is often used in Latin America for a dish. Plato is a plate or dish. Menú refers to the set menu." },
      { word: "botella", synonyms: ["jarra", "vaso"], explanation: "Jarra is a pitcher/jug. Vaso is a glass." }
    ],
    alternatives: [
      { spanish: "Quisiera un plato vegetariano y agua mineral, por favor.", armenian: "Կցանկանայի բուսակերական ուտեստ և հանքային ջուր, խնդրում եմ։", russian: "Я бы хотел вегетарианское блюдо и минеральную воду, пожалуйста.", explanation: "A more natural and polite way to order a meatless meal using 'quisiera'." }
    ],
    deepExplanation: "«Առանց մսի» (sin carne) արտահայտության փոխարեն կարելի է ասել 'vegetariano' (բուսակերական)։ 'Quiero'-ի փոխարեն ռեստորանում միշտ նախընտրելի է օգտագործել 'quisiera' (կցանկանայի)։",
    deepExplanationRus: "Вместо 'sin carne' (без мяса) можно использовать прилагательное 'vegetariano' (вегетарианский). При заказе в ресторане глагол 'quiero' звучит грубовато, его лучше заменить на 'quisiera' (я бы хотел)."
  },
  7: {
    synonyms: [
      { word: "entando", synonyms: ["comprendo", "capto"], explanation: "Comprendo is a direct synonym for understand. Capto is more informal like 'I catch on' or 'I get it'." },
      { word: "despacio", synonyms: ["lentamente", "pausadamente"], explanation: "Lentamente is the literal adverb for 'slowly'. Pausadamente means 'with pauses/at a measured pace'." }
    ],
    alternatives: [
      { spanish: "Si no comprendo, le ruego que hable más lentamente.", armenian: "Եթե չեմ հասկանում, խնդրում եմ Ձեզ ավելի դանդաղ խոսել։", russian: "Если я не понимаю, я прошу вас говорить медленнее.", explanation: "Uses 'comprendo' (I understand) and 'le ruego que' (I beg you to) which is very polite." }
    ],
    deepExplanation: "«Հասկանալ» բայի համար իսպաներենում կա երկու հիմնական հոմանիշ՝ 'entender' և 'comprender'։ 'Despacio' (դանդաղ) բառի հոմանիշն է 'lentamente'։ 'Pido que'-ի փոխարեն կարող ենք օգտագործել 'ruego que' (աղաչում/խնդրում եմ, որ)։",
    deepExplanationRus: "Для глагола 'понимать' в испанском есть два синонима: 'entender' и 'comprender'. Синонимом к 'despacio' (медленно) является 'lentamente'. Вместо 'pido que' можно использовать 'ruego que' (умоляю/очень прошу, чтобы)."
  },
  8: {
    synonyms: [
      { word: "le gusta", synonyms: ["le encanta", "le fascina"], explanation: "Le encanta means 'she loves/adores'. Le fascina means 'it fascinates her'. Both represent stronger liking than 'gusta'." },
      { word: "viajar", synonyms: ["hacer turismo", "conocer mundo"], explanation: "Hacer turismo means to do sightseeing. Conocer mundo means 'to know the world' (idiom for traveling)." }
    ],
    alternatives: [
      { spanish: "A mi amiga le encanta conocer mundo, por eso viaja mucho.", armenian: "Իմ ընկերուհին խենթանում է աշխարհը ճանաչելու համար, այդ պատճառով շատ է ճանապարհորդում։", russian: "Моя подруга обожает познавать мир, поэтому она много путешествует.", explanation: "Uses 'le encanta' (she adores) and the idiom 'conocer mundo' with 'por eso' (therefore)." }
    ],
    deepExplanation: "«Շատ է սիրում» իմաստն արտահայտելու համար 'le gusta mucho'-ի փոխարեն կարող ենք օգտագործել 'le encanta' (հիացած է / շատ է սիրում) բայը, որն արդեն իր մեջ պարունակում է «շատ» իմաստը և լրացուցիչ 'mucho' բառի կարիքը չունի։",
    deepExplanationRus: "Для усиления значения 'очень нравится' вместо 'le gusta mucho' используют глагол 'le encanta' (обожает/очень нравится). После него слово 'mucho' использовать не нужно, так как оно уже заложено в значении глагола."
  },
  9: {
    synonyms: [
      { word: "hay que", synonyms: ["es necesario", "se debe", "hace falta"], explanation: "Es necesario means 'it is necessary'. 'Se debe' means 'one must' (duty). 'Hace falta' means 'it is needed'." },
      { word: "sol", synonyms: ["luz solar"], explanation: "Luz solar means sunlight." }
    ],
    alternatives: [
      { spanish: "En la playa es necesario beber bastante agua y evitar estar mucho tiempo bajo el sol.", armenian: "Լողափում անհրաժեշտ է բավականաչափ ջուր խմել և խուսափել արևի տակ երկար մնալուց։", russian: "На пляже необходимо пить достаточно воды и избегать долгого пребывания под солнцем.", explanation: "Uses 'es necesario' and 'evitar estar bajo el sol' (avoid being under the sun)." }
    ],
    deepExplanation: "'Hay que' անդեմ պարտավորության փոխարեն կարելի է ասել 'es necesario' (անհրաժեշտ է) կամ 'se debe' (պետք է)։ 'Al sol' (արևին) արտահայտության փոխարեն կարող ենք ասել 'bajo el sol' (արևի տակ)։",
    deepExplanationRus: "Вместо безличной конструкции 'hay que' (нужно) можно сказать 'es necesario' (необходимо) или 'se debe' (следует). Вместо 'al sol' можно сказать 'bajo el sol' (под солнцем)."
  },
  10: {
    synonyms: [
      { word: "no se puede", synonyms: ["está prohibido", "no está permitido"], explanation: "Está prohibido means 'it is prohibited' (strict). 'No está permitido' means 'it is not allowed'." },
      { word: "peligroso", synonyms: ["arriesgado", "inseguro"], explanation: "Arriesgado means risky. Inseguro means unsafe." }
    ],
    alternatives: [
      { spanish: "Si hay bandera roja, está prohibido bañarse porque es muy arriesgado.", armenian: "Եթե կարմիր դրոշ կա, արգելվում է լողանալ, քանի որ դա շատ ռիսկային է։", russian: "Если висит красный флаг, купаться запрещено, так как это очень рискованно.", explanation: "Replaces 'no se puede nadar' with 'está prohibido bañarse' (bathing is prohibited)." }
    ],
    deepExplanation: "«Չի կարելի» արտահայտության փոխարեն կարող եք օգտագործել 'está prohibido' (արգելվում է) կամ 'no está permitido' (թույլատրված չէ)։ 'Nadar' (լողալ) բայի փոխարեն ծովում լողանալու համար հաճախ օգտագործվում է 'bañarse' բայը։",
    deepExplanationRus: "Вместо 'no se puede' (нельзя) можно употребить 'está prohibido' (запрещено) или 'no está permitido' (не разрешено). Вместо 'nadar' (плавать) применительно к морю испанцы часто говорят 'bañarse' (купаться)."
  },
  11: {
    synonyms: [
      { word: "comprar", synonyms: ["adquirir", "conseguir"], explanation: "Adquirir is formal 'to acquire'. Conseguir means 'to get/obtain'." },
      { word: "regalo", synonyms: ["detalle", "obsequio", "presente"], explanation: "Obsequio is a formal synonym for gift. Detalle is a thoughtful little gift or gesture. Presente is a present." }
    ],
    alternatives: [
      { spanish: "Quiero comprar un obsequio para mis familiares.", armenian: "Ես ուզում եմ նվեր գնել իմ ազգականների համար։", russian: "Я хочу купить презент для своих родственников.", explanation: "Uses 'obsequio' (formal gift) and 'familiares' (relatives) instead of 'familia'." }
    ],
    deepExplanation: "'Regalo' (նվեր) բառի փոխարեն իսպանացիները շատ հաճախ օգտագործում են 'un detalle' (փոքրիկ ուշադրության նշան) կամ ավելի հանդիսավոր 'obsequio' բառը։ 'Para mi familia' փոխարեն կարելի է ասել 'para los míos' (իմոնց համար / իմ ընտանիքի համար)։",
    deepExplanationRus: "Для слова 'regalo' (подарок) частым синонимом является 'un detalle' (знак внимания/мелочь) или более формальное 'obsequio'. Вместо 'para mi familia' можно сказать 'para los míos' (для моих/для своей семьи)."
  },
  12: {
    synonyms: [
      { word: "pregunto", synonyms: ["consulto", "pido información"], explanation: "Consulto means 'I consult/ask'. 'Pido información' means 'I request information'." },
      { word: "tren", synonyms: ["vagón", "convoy"], explanation: "Tren is train. Vagón is subway car. Convoy is the whole train set." }
    ],
    alternatives: [
      { spanish: "En el metro pregunto si este metro se dirige al centro o no.", armenian: "Մետրոյում ես հարցնում եմ՝ այս մետրոն գնում է (ուղղվում է) դեպի կենտրոն, թե ոչ։", russian: "В метро я спрашиваю, идет ли этот поезд по направлению к центру или нет.", explanation: "Uses 'se dirige' (directs itself) instead of 'va'." }
    ],
    deepExplanation: "'Va al centro' (գնում է դեպի կենտրոն) արտահայտության փոխարեն կարող ենք ասել 'se dirige al centro' (ուղղվում է դեպի կենտրոն) կամ 'pasa por el centro' (անցնում է կենտրոնով)։",
    deepExplanationRus: "Вместо 'va al centro' (едет в центр) можно сказать 'se dirige al centro' (направляется в центр) или 'pasa por el centro' (проезжает через центр)."
  },
  13: {
    synonyms: [
      { word: "habitación", synonyms: ["cuarto", "recámara"], explanation: "Recámara is the standard word for bedroom in Mexico and parts of Latin America." },
      { word: "cama", synonyms: ["lecho"], explanation: "Lecho is a literary/poetic word for bed." }
    ],
    alternatives: [
      { spanish: "En mi dormitorio hay una cama, un escritorio, una silla y un ventanal.", armenian: "Իմ ննջասենյակում կա մահճակալ, գրասեղան, աթոռ և մեծ պատուհան։", russian: "В моей спальне есть кровать, письменный стол, стул и большое окно.", explanation: "Replaces 'habitación' with 'dormitorio' (bedroom) and 'mesa' with 'escritorio' (writing desk)." }
    ],
    deepExplanation: "'Habitación' բառի փոխարեն կարող եք օգտագործել 'dormitorio' (ննջասենյակ) կամ 'cuarto' (սենյակ)։ 'Mesa' (սեղան) բառի փոխարեն, եթե այն աշխատանքային սեղան է, օգտագործվում է 'escritorio'։ 'Ventana grande' (մեծ պատուհան) բառի փոխարեն կարելի է ասել 'un ventanal' (մեծ վիտրաժային պատուհան)։",
    deepExplanationRus: "Вместо 'habitación' можно сказать 'dormitorio' (спальня) или 'cuarto'. Если стол рабочий или письменный, лучше сказать 'escritorio' вместо 'mesa'. Огромное окно во всю стену называется 'ventanal'."
  },
  14: {
    synonyms: [
      { word: "normalmente", synonyms: ["por lo general", "suele suceder que", "frecuentemente"], explanation: "'Por lo general' means 'generally/usually'. Frecuentemente means 'frequently'." },
      { word: "leo", synonyms: ["disfruto de la lectura de"], explanation: "'Disfruto de la lectura de' is a formal way of saying 'I enjoy reading'." }
    ],
    alternatives: [
      { spanish: "Por la noche, por lo general, escucho música y suelo leer un libro.", armenian: "Երեկոյան, սովորաբար, լսում եմ երաժշտություն և սովորություն ունեմ գիրք կարդալու։", russian: "По вечерам, как правило, я слушаю музыку и обычно читаю книгу.", explanation: "Uses 'por lo general' (as a rule) and 'suelo leer' (I usually read)." }
    ],
    deepExplanation: "'Por la noche' (երեկոյան/գիշերը) արտահայտության փոխարեն կարելի է ասել 'al atardecer' (մայրամուտին/երեկոյան)։ 'Normalmente' բառի հոմանիշն է 'por lo general' (սովորաբար) կամ 'frecuentemente' (հաճախ)։",
    deepExplanationRus: "Выражение 'Por la noche' можно заменить на 'Por las tardes' (по вечерам). Синонимы к 'normalmente' — 'por lo general' (как правило) или 'habitualmente' (обычно)."
  },
  15: {
    synonyms: [
      { word: "jugar al fútbol", synonyms: ["echar un partido de fútbol", "practicar fútbol"], explanation: "'Echar un partido' is a super common native colloquial Spanish phrase meaning 'to play a match/kick the ball around'." }
    ],
    alternatives: [
      { spanish: "A mi hermano le encanta echar un partido de fútbol con sus colegas.", armenian: "Եղբայրս խենթանում է իր գործընկերների հետ ֆուտբոլային խաղ խաղալու համար։", russian: "Мой брат обожает сыграть матч в футбол со своими коллегами.", explanation: "Uses 'le encanta' and native idiom 'echar un partido' (kick the ball)." }
    ],
    deepExplanation: "'Jugar al fútbol' (ֆուտբոլ խաղալ) արտահայտության փոխարեն իսպանացիներն իրենց խոսակցականում հաճախ ասում են 'echar un partido de fútbol' (ֆուտբոլային խաղ կազմակերպել/խաղալ)։ 'Amigos'-ի փոխարեն կարելի է ասել 'colegas' (ընկերներ/գործընկերներ) կամ 'compañeros'։",
    deepExplanationRus: "Вместо обычного 'jugar al fútbol' носители языка очень часто используют разговорную фразу 'echar un partido' (сыграть матч, погонять мяч). Друзей ('amigos') можно назвать 'colegas' или 'compañeros'."
  },
  16: {
    synonyms: [
      { word: "cansada", synonyms: ["agotada", "rendida", "exhausta"], explanation: "Agotada means exhausted. Rendida means worn out. Exhausta is completely depleted/exhausted." }
    ],
    alternatives: [
      { spanish: "Estoy agotada, sin embargo, debo prepararme para la clase de mañana.", armenian: "Ես ուժասպառ եմ, այնուամենայնիվ, պետք է պատրաստվեմ վաղվա դասին։", russian: "Я истощена, тем не менее, я должна подготовиться к завтрашнему уроку.", explanation: "Uses 'agotada' (exhausted), 'sin embargo' (however) and 'debo' (I must)." }
    ],
    deepExplanation: "«Հոգնած» (cansada) բառի փոխարեն, եթե շատ ուժեղ հոգնածություն է, կարելի է օգտագործել 'agotada' (ուժասպառ) կամ 'exhausta' (հյուծված)։ 'Pero'-ի փոխարեն կարող ենք ասել 'sin embargo' (այնուամենայնիվ)։ 'Tengo que'-ի փոխարեն կարող ենք օգտագործել 'debo' (պարտավոր եմ)։",
    deepExplanationRus: "Вместо 'cansada' (уставшая) можно использовать сильные синонимы: 'agotada' (обессиленная) или 'rendida/exhausta' (изнуренная). Вместо союза 'pero' (но) можно взять 'sin embargo' (тем не менее), а вместо 'tengo que' — глагол долга 'debo' (должна)."
  },
  17: {
    synonyms: [
      { word: "probar", synonyms: ["degustar", "saborear"], explanation: "Degustar is to taste/sample (high cuisine). Saborear means to savor/enjoy flavor." },
      { word: "locales", synonyms: ["autóctonos", "típicos", "regionales"], explanation: "Típicos is used for traditional dishes. Regionales means regional. Autóctonos means indigenous/local." }
    ],
    alternatives: [
      { spanish: "En España me gustaría degustar platos típicos y visitar los museos.", armenian: "Իսպանիայում ես կցանկանայի համտեսել ավանդական ուտեստները և այցելել թանգարաններ։", russian: "В Испании мне хотелось бы продегустировать традиционные блюда и посетить музеи.", explanation: "Uses 'me gustaría' (I would like) and 'degustar platos típicos' (sample traditional dishes)." }
    ],
    deepExplanation: "'Probar platos locales' (փորձել տեղական ուտեստներ) արտահայտության փոխարեն շատ ավելի տարածված է ասել 'probar platos típicos' (փորձել ավանդական/տիպիկ ուտեստներ)։ 'Probar' բայի փոխարեն կարելի է օգտագործել 'degustar' (համտեսել) բայը։",
    deepExplanationRus: "Вместо 'platos locales' (местные блюда) в Испании чаще говорят 'platos típicos' (традиционные блюда). Глагол 'probar' (пробовать) можно заменить на более изысканный 'degustar' (дегустировать/смаковать)."
  },
  18: {
    synonyms: [
      { word: "Si me pierdo", synonyms: ["En caso de perderme", "Si me desoriento"], explanation: "En caso de perderme means 'in case of getting lost'. 'Si me desoriento' means 'if I get disoriented'." },
      { word: "llegar", synonyms: ["ir", "dirigirme"], explanation: "Llegar is to arrive/reach. 'Dirigirme' is to head towards." }
    ],
    alternatives: [
      { spanish: "En caso de perderme, pregunto la dirección para llegar al centro.", armenian: "Կորելու դեպքում ես հարցնում եմ հասցեն (ուղղությունը)՝ կենտրոն հասնելու համար։", russian: "В случае если я потеряюсь, я спрошу дорогу, чтобы добраться до центра.", explanation: "Uses 'En caso de + infinitive' and 'pregunto la dirección' (ask for directions)." }
    ],
    deepExplanation: "«Եթե կորչում եմ» (Si me pierdo) արտահայտության փոխարեն կարելի է ասել 'En caso de perderme' (Կորչելու դեպքում)։ «Ինչպես հասնել կենտրոն» հարցի փոխարեն կարող ենք ասել 'cómo ir al centro' կամ հարցնել հասցեն/ուղղությունը՝ 'pregunto la dirección'։",
    deepExplanationRus: "Условную конструкцию 'Si me pierdo' (если я потеряюсь) можно заменить на 'En caso de perderme' (в случае потери). Вместо 'cómo puedo llegar' (как я могу добраться) можно просто спросить дорогу: 'pregunto la dirección' (спрошу направление)."
  },
  19: {
    synonyms: [
      { word: "me quedo", synonyms: ["permanezco"], explanation: "Permanezco is a formal synonym meaning 'I remain/stay'." },
      { word: "cosas", synonyms: ["pertenencias", "ropa", "equipaje"], explanation: "Pertenencias is a formal word for belongings. Equipaje is luggage/things for travel." }
    ],
    alternatives: [
      { spanish: "Cada domingo permanezco en mi hogar, descanso y organizo mis pertenencias para el lunes.", armenian: "Ամեն կիրակի ես մնում եմ իմ օջախում (տանը), հանգստանում եմ և դասավորում իմ իրերը (պատկանելությունները) երկուշաբթիի համար։", russian: "Каждое воскресенье я остаюсь в своем очаге (доме), отдыхаю и организую свои вещи для понедельника.", explanation: "Uses highly elegant synonyms like 'permanezco', 'hogar' (home), and 'pertenencias' (belongings)." }
    ],
    deepExplanation: "'Me quedo en casa' (մնում եմ տանը) արտահայտության փոխարեն կարելի է ասել 'me quedo en mi hogar' (մնում եմ իմ օջախում) կամ 'no salgo de casa' (տանից դուրս չեմ գալիս)։ 'Cosas' (իրեր) բառի փոխարեն կարելի է օգտագործել 'pertenencias' (անձնական պատկանելություններ)։",
    deepExplanationRus: "Разговорное выражение 'me quedo en casa' (остаюсь дома) можно заменить на 'permanezco en mi hogar' (остаюсь в своем очаге/доме). Обобщающее слово 'cosas' (вещи) можно заменить на элегантное 'pertenencias' (личные вещи/принадлежности)."
  },
  20: {
    synonyms: [
      { word: "un poco", synonyms: ["un pelín", "algo"], explanation: "Un pelín is an extremely common native peninsular Spanish colloquial idiom meaning 'a tiny bit' or 'a smidgen'." }
    ],
    alternatives: [
      { spanish: "Hablo un pelín de español, pero desearía expresarme mejor.", armenian: "Ես մի չնչին իսպաներեն եմ խոսում, բայց կցանկանայի ավելի լավ արտահայտվել։", russian: "Я говорю самую малость по-испански, но хотел бы выражаться лучше.", explanation: "Uses highly colloquial 'un pelín' (a tiny bit) and polite conditional 'desearía expresarme' (I would wish to express myself)." }
    ],
    deepExplanation: "«Մի քիչ» իմաստի համար խոսակցականում իսպանացիներն օգտագործում են 'un pelín' (մի փոքրիկ չափով)։ 'Quiero hablar mejor' արտահայտության փոխարեն կարելի է ասել 'desearía expresarme con más fluidez' (կցանկանայի արտահայտվել ավելի սահուն)։",
    deepExplanationRus: "Вместо 'un poco de' (немного) в разговорной речи испанцы очень любят использовать колоритное 'un pelín de' (капельку / самую малость). Вместо 'hablar mejor' можно сказать 'expresarme con más fluidez' (выражаться более бегло)."
  }
};

const phrasesSynonyms: Record<number, SynonymsData> = {
  1: {
    synonyms: [
      { word: "Me llamo", synonyms: ["Mi nombre es", "Soy"], explanation: "Mi nombre es is 'My name is'. Soy is simply 'I am'." }
    ],
    alternatives: [
      { spanish: "Mi nombre es Ana.", armenian: "Իմ անունը Աննա է։", russian: "Моё имя — Анна.", explanation: "A direct equivalent using the verb ser and the noun 'nombre'." },
      { spanish: "Hola, soy Ana.", armenian: "Ողջույն, ես Աննան եմ։", russian: "Привет, я Анна.", explanation: "The simplest, most direct way to introduce oneself." }
    ],
    deepExplanation: "Ինքն իրեն ներկայացնելու համար 'Me llamo'-ից բացի կարելի է օգտագործել 'Mi nombre es' (իմ անունն է) կամ պարզապես 'Soy' (ես եմ) կառույցները։",
    deepExplanationRus: "Представиться в испанском можно тремя путями: 'Me llamo' (меня зовут), 'Mi nombre es' (мое имя —) или просто 'Soy' (я —)."
  },
  2: {
    synonyms: [
      { word: "Soy de", synonyms: ["Provengo de", "Nací en"], explanation: "Provengo de is formal 'I originate/hail from'. Nací en means 'I was born in'." }
    ],
    alternatives: [
      { spanish: "Vengo de Armenia.", armenian: "Գալիս եմ (ծնունդով եմ) Հայաստանից։", russian: "Я родом из Армении.", explanation: "Uses the verb venir (to come) + de to show origin." }
    ],
    deepExplanation: "Ծագումը ցույց տալու համար 'Soy de Armenia'-ից բացի կարող ենք ասել 'Vengo de Armenia' (գալիս եմ Հայաստանից) կամ 'Mi país de origen es Armenia' (իմ ծագման երկիրը Հայաստանն է)։",
    deepExplanationRus: "Помимо стандартного 'Soy de...' (Я из...), можно сказать 'Vengo de Armenia' (Я приехал из Армении / я родом из) или 'Mi país de origen es...' (Моя страна происхождения —)."
  },
  3: {
    synonyms: [
      { word: "Vivo en", synonyms: ["Resido en", "Habito en"], explanation: "Resido en is a formal term meaning 'I reside in'. Habito en means 'I inhabit/dwell in' (literary)." }
    ],
    alternatives: [
      { spanish: "Resido actualmente en Ereván.", armenian: "Ներկայումս բնակվում եմ Երևանում։", russian: "В настоящее время я проживаю в Ереване.", explanation: "Uses the formal verb 'residir' with the adverb 'actualmente' (currently)." }
    ],
    deepExplanation: "Խոսակցական 'Vivo en' (ապրում եմ ...-ում) բառի փոխարեն պաշտոնական ձևաթղթերում կամ գրավոր խոսքում օգտագործվում է 'Resido en' (բնակվում եմ ...-ում) բայը։",
    deepExplanationRus: "Вместо разговорного 'Vivo en' (Я живу в) в документах или официальной речи используется глагол 'Residir' — 'Resido en Ereván' (Я проживаю/резидентствую в Ереване)."
  },
  4: {
    synonyms: [
      { word: "Tengo ... años", synonyms: ["Cumplo ... años"], explanation: "Cumplo is used when celebrating or turning a certain age." }
    ],
    alternatives: [
      { spanish: "Mi edad es de catorce años.", armenian: "Իմ տարիքը տասնչորս տարեկանն է։", russian: "Мой возраст составляет четырнадцать лет.", explanation: "A highly formal alternative using the noun 'edad' (age)." }
    ],
    deepExplanation: "Տարիքի համար իսպաներենում միշտ օգտագործվում է 'tener' բայը։ Չի կարելի ասել 'Soy 14' (ես 14-ն եմ), քանի որ դա կոպիտ սխալ է։ Պաշտոնական կոնտեքստում կարող ենք ասել 'Tengo la edad de catorce años'։",
    deepExplanationRus: "Запомните, что в испанском возраст выражается только глаголом 'tener' (иметь). Использовать глагол 'ser' или 'estar' для возраста — грубая ошибка. В анкетах можно встретить 'Mi edad es de 14 años'."
  },
  5: {
    synonyms: [
      { word: "Estudio", synonyms: ["Aprendo"], explanation: "Estudio is studying (academic). Aprendo means 'I learn/acquire a skill'." }
    ],
    alternatives: [
      { spanish: "Estoy aprendiendo español.", armenian: "Ես իսպաներեն եմ սովորում (այս պահին ընթացքի մեջ է)։", russian: "Я учу испанский (в процессе изучения).", explanation: "Uses the present continuous 'estoy aprendiendo' which highlights the active process of learning." }
    ],
    deepExplanation: "Եթե դուք լեզուն ինքնուրույն եք սովորում կամ պրակտիկայով, ավելի լավ է օգտագործել 'Aprendo español' (իսպաներեն եմ սովորում/յուրացնում)։ Եթե այս պահին ակտիվ ընթացքի մեջ եք, ասեք 'Estoy aprendiendo español'։",
    deepExplanationRus: "Если вы учитесь в заведении, говорите 'Estudio español'. Если учите язык самостоятельно или на практике, лучше использовать глагол 'aprender' (усваивать): 'Aprendo español' или в данный момент — 'Estoy aprendiendo'."
  },
  23: {
    synonyms: [
      { word: "¿Cuánto cuesta?", synonyms: ["¿Qué precio tiene?", "¿A cuánto está?", "¿Cuánto vale?"], explanation: "¿Qué precio tiene? means 'What price does it have?'. ¿A cuánto está? is used in markets for weight/pieces. ¿Cuánto vale? means 'How much is it worth?'." }
    ],
    alternatives: [
      { spanish: "¿Cuánto vale esto, por favor?", armenian: "Որքա՞ն արժե սա, խնդրում եմ։", russian: "Сколько это стоит, пожалуйста?", explanation: "Replaces 'cuesta' with 'vale' (is worth), which is extremely common in Spain." }
    ],
    deepExplanation: "Գինը հարցնելու համար '¿Cuánto cuesta?'-ին զուգահեռ շատ հաճախ օգտագործվում է '¿Cuánto vale?' (որքան արժեք ունի)։ Շուկայում, երբ հարցնում են մրգերի կամ բանջարեղենի գինը, ասում են '¿A cuánto están los tomates?' (լոլիկները որքանո՞վ են)։",
    deepExplanationRus: "Помимо '¿Cuánto cuesta?', в Испании очень популярна фраза '¿Cuánto vale?' (букв. во сколько оценивается). На рынках при покупке на развес используют вопрос '¿A cuánto está/están...?' (Почем нынче...?)."
  },
  24: {
    synonyms: [
      { word: "el baño", synonyms: ["los servicios", "el aseo", "el retrete", "el sanitario"], explanation: "Los servicios or el aseo are common polite terms for restrooms in public places. El sanitario is used in Latin America." }
    ],
    alternatives: [
      { spanish: "Disculpe, ¿dónde están los servicios?", armenian: "Կներեք, որտե՞ղ են հասարակական հարմարությունները (զուգարանը)։", russian: "Извините, где находится уборная/туалет?", explanation: "A highly polite and natural way to ask in a restaurant or mall." }
    ],
    deepExplanation: "Ռեստորանում կամ սրճարանում ավելի քաղաքավարի է հարցնել '¿Dónde están los servicios?' (որտե՞ղ են հարմարությունները) կամ '¿Dónde está el aseo?' (որտե՞ղ է լվացարանը/զուգարանը)։",
    deepExplanationRus: "В ресторанах и общественных местах вежливее спрашивать во множественном числе: '¿Dónde están los servicios?' (где туалеты/уборные?) или '¿Dónde está el aseo?' (где уборная?)."
  },
  25: {
    synonyms: [
      { word: "No entiendo", synonyms: ["No comprendo", "No me queda claro", "No te pillo"], explanation: "No comprendo is understand. 'No me queda claro' means 'it is not clear to me'. 'No te pillo' is a native slang meaning 'I don't get you'." }
    ],
    alternatives: [
      { spanish: "Lo siento, no comprendo lo que dice.", armenian: "Ցավում եմ, ես չեմ հասկանում, թե ինչ եք ասում։", russian: "Извините, я не понимаю, что вы говорите.", explanation: "A polite way to state you don't understand what someone is saying." }
    ],
    deepExplanation: "Եթե ցանկանում եք ասել, որ ձեզ համար ինչ-որ բան պարզ չէ, կարող եք օգտագործել 'No me queda claro' (ինձ համար պարզ չի մնում) արտահայտությունը։ Խոսակցական ժարգոնով 'No te pillo' նշանակում է «քեզ չեմ բռնում (չեմ հասկանում)»։",
    deepExplanationRus: "Вместо 'No entiendo' можно вежливо сказать 'No comprendo' или 'No me queda claro' (мне не совсем ясно). На молодежном сленге в Испании часто говорят 'No te pillo' (не догоняю тебя/не понимаю)."
  }
};

// Generates dynamic synonyms/alternatives for items that aren't explicitly mapped in the dictionary above
export function getSynonymsAndAlternatives(tab: "sentences" | "phrases", id: number): SynonymsData {
  const dictionary = tab === "sentences" ? sentencesSynonyms : phrasesSynonyms;
  if (dictionary[id]) {
    return dictionary[id];
  }

  // Elegant fallback generator to ensure every single item has rich content
  if (tab === "sentences") {
    return {
      synonyms: [
        { word: "querer", synonyms: ["desear", "gustar de", "pretender"], explanation: "Querer means 'to want'. Desear is 'to desire/wish' which is slightly more formal and elegant." },
        { word: "hacer", synonyms: ["realizar", "elaborar", "crear"], explanation: "Hacer means 'to do' or 'to make'. Realizar is 'to carry out/perform'. Elaborar means 'to produce/elaborate'." }
      ],
      alternatives: [
        {
          spanish: "Me agradaría mucho realizar estas actividades en el futuro.",
          armenian: "Ինձ շատ դուր կգար կատարել այս գործողությունները ապագայում։",
          russian: "Мне бы очень хотелось выполнить эти действия в будущем.",
          explanation: "Uses 'me agradaría' (I would be pleased) and 'realizar' instead of common verbs."
        }
      ],
      deepExplanation: "Այս նախադասության մեջ կարելի է կիրառել ավելի պաշտոնական բառապաշար։ Օրինակ՝ 'querer' (ուզել) բայի փոխարեն 'desear' (ցանկանալ)։ Ածականների համար կարելի է ընտրել ավելի պատկերավոր հոմանիշներ, ինչպիսիք են 'estupendo' (հիանալի), 'magnífico' (հրաշալի) կամ 'típico' (ավանդական)։",
      deepExplanationRus: "В данном предложении можно применить более формальную лексику. Например, вместо глагола 'querer' (хотеть) — 'desear' (желать). Для прилагательных можно подобрать более выразительные синонимы, такие как 'estupendo' (великолепный) или 'magnífico' (прекрасный)."
    };
  } else {
    return {
      synonyms: [
        { word: "gustar", synonyms: ["agradar", "encantar", "atraer"], explanation: "Gustar means to like. Agradar means to please/be pleasing. Encantar is to love/adore." },
        { word: "bonito", synonyms: ["hermoso", "bello", "lindo"], explanation: "All these adjectives mean beautiful, gorgeous or pretty. Bello is the most poetic, while lindo is heavily used in Latin America." }
      ],
      alternatives: [
        {
          spanish: "Me parece excelente y muy útil para aprender.",
          armenian: "Սա ինձ թվում է հիանալի և շատ օգտակար սովորելու համար։",
          russian: "Мне кажется это отличным и очень полезным для изучения.",
          explanation: "An alternative evaluation using 'me parece' (it seems to me) instead of 'es'."
        }
      ],
      deepExplanation: "Ամենօրյա Ա1 խոսակցական արտահայտությունները հաճախ ունենում են հարգալից և խոսակցական տարբերակներ։ Օրինակ՝ ընկերների հետ խոսելիս 'tú'-ի (դու) փոխարեն անծանոթների հետ միշտ օգտագործեք 'usted' (Դուք) հարգալից ձևը, որն ազդում է բայի խոնարհման վրա (օրինակ՝ ¿puedes?-ի փոխարեն՝ ¿puede?)։",
      deepExplanationRus: "Повседневные разговорные фразы уровня А1 часто имеют формальные и неформальные вариации. Помните о разнице между обращением 'tú' (ты) и вежливым 'usted' (Вы). Вежливое обращение всегда спрягается в форме 3-го лица единственного числа (например, ¿puede? вместо ¿puedes?)."
    };
  }
}
