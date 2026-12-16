// Generated from the lesson doc «Урок A0.1 – Український алфавіт (фінальна версія)» and the lesson mockup.
// Text fields with "|" hold EN|ES|ZH.

export interface Letter { up: string; low: string; lat: string; kind: "v" | "c" | "s"; hint: string; word: string; tr: string }
export const LETTERS: Letter[] = [
 {
  "up": "А",
  "low": "а",
  "lat": "a",
  "kind": "v",
  "hint": "a in father|como en «casa»|像拼音 a",
  "word": "адре́са",
  "tr": "address|dirección|地址"
 },
 {
  "up": "Б",
  "low": "б",
  "lat": "b",
  "kind": "c",
  "hint": "b in bed|como en «bueno»|浊音 b，声带振动",
  "word": "банк",
  "tr": "bank|banco|银行"
 },
 {
  "up": "В",
  "low": "в",
  "lat": "v/u",
  "kind": "c",
  "hint": "v in van; at the end ≈ w|«v» labial; al final ≈ «u»|像英语 v；词尾近似 u",
  "word": "вода́",
  "tr": "water|agua|水"
 },
 {
  "up": "Г",
  "low": "г",
  "lat": "h",
  "kind": "c",
  "hint": "voiced, breathy h|«j» suave, aspirada|浊的 h，喉部振动",
  "word": "гро́ші",
  "tr": "money|dinero|钱"
 },
 {
  "up": "Ґ",
  "low": "ґ",
  "lat": "g",
  "kind": "c",
  "hint": "g in go|como en «gato»|像英语 g（go）",
  "word": "ґа́нок",
  "tr": "porch|porche|门廊"
 },
 {
  "up": "Д",
  "low": "д",
  "lat": "d",
  "kind": "c",
  "hint": "d in dog|como en «dedo»|浊音 d，声带振动",
  "word": "дім",
  "tr": "home|casa|家"
 },
 {
  "up": "Е",
  "low": "е",
  "lat": "e",
  "kind": "v",
  "hint": "e in bed|como en «mesa»|像 ei 的开头，不滑动",
  "word": "екза́мен",
  "tr": "exam|examen|考试"
 },
 {
  "up": "Є",
  "low": "є",
  "lat": "ye",
  "kind": "v",
  "hint": "ye in yes|como en «yeso»|ye（耶）",
  "word": "Євро́па",
  "tr": "Europe|Europa|欧洲"
 },
 {
  "up": "Ж",
  "low": "ж",
  "lat": "zh",
  "kind": "c",
  "hint": "s in pleasure|«y» argentina: «yo»|像拼音 r，但更硬",
  "word": "життя́",
  "tr": "life|vida|生活"
 },
 {
  "up": "З",
  "low": "з",
  "lat": "z",
  "kind": "c",
  "hint": "z in zoo|«s» sonora: zzz|像英语 z（zoo）",
  "word": "зарпла́та",
  "tr": "salary|sueldo|工资"
 },
 {
  "up": "И",
  "low": "и",
  "lat": "ɪ",
  "kind": "v",
  "hint": "i in sit, short|entre «i» y «e», breve|介于 i 和 e 之间，短",
  "word": "ри́нок",
  "tr": "market|mercado|市场"
 },
 {
  "up": "І",
  "low": "і",
  "lat": "i",
  "kind": "v",
  "hint": "ee in see|como en «isla»|像拼音 i（衣）",
  "word": "імʼя́",
  "tr": "name|nombre|名字"
 },
 {
  "up": "Ї",
  "low": "ї",
  "lat": "yi",
  "kind": "v",
  "hint": "yee in yeast|«y» + «i»|yi（伊）",
  "word": "ї́жа",
  "tr": "food|comida|食物"
 },
 {
  "up": "Й",
  "low": "й",
  "lat": "y",
  "kind": "c",
  "hint": "y in boy|como en «hoy»|短促的 y",
  "word": "йо́гурт",
  "tr": "yogurt|yogur|酸奶"
 },
 {
  "up": "К",
  "low": "к",
  "lat": "k",
  "kind": "c",
  "hint": "k in sky, no puff|como en «casa»|像拼音 g，不送气",
  "word": "ка́ва",
  "tr": "coffee|café|咖啡"
 },
 {
  "up": "Л",
  "low": "л",
  "lat": "l",
  "kind": "c",
  "hint": "l in look|como en «lago»|像拼音 l",
  "word": "лі́кар",
  "tr": "doctor|médico|医生"
 },
 {
  "up": "М",
  "low": "м",
  "lat": "m",
  "kind": "c",
  "hint": "m in map|igual que en español|像拼音 m",
  "word": "мі́сто",
  "tr": "city|ciudad|城市"
 },
 {
  "up": "Н",
  "low": "н",
  "lat": "n",
  "kind": "c",
  "hint": "n in no|igual que en español|像拼音 n，别读成 l",
  "word": "ніч",
  "tr": "night|noche|夜晚"
 },
 {
  "up": "О",
  "low": "о",
  "lat": "o",
  "kind": "v",
  "hint": "o in order, always clear|siempre «o», nunca «a»|像拼音 o，始终清楚",
  "word": "о́фіс",
  "tr": "office|oficina|办公室"
 },
 {
  "up": "П",
  "low": "п",
  "lat": "p",
  "kind": "c",
  "hint": "p in spin, no puff|igual que en español|像拼音 b，不送气",
  "word": "пра́ця",
  "tr": "work|trabajo|工作"
 },
 {
  "up": "Р",
  "low": "р",
  "lat": "r",
  "kind": "c",
  "hint": "rolled r|vibrante, como en «pero»|舌尖颤音",
  "word": "ра́нок",
  "tr": "morning|mañana|早晨"
 },
 {
  "up": "С",
  "low": "с",
  "lat": "s",
  "kind": "c",
  "hint": "s in sun|como en «sol»|像拼音 s",
  "word": "сло́во",
  "tr": "word|palabra|词"
 },
 {
  "up": "Т",
  "low": "т",
  "lat": "t",
  "kind": "c",
  "hint": "t in stop, no puff|igual que en español|像拼音 d，不送气",
  "word": "таксі́",
  "tr": "taxi|taxi|出租车"
 },
 {
  "up": "У",
  "low": "у",
  "lat": "u",
  "kind": "v",
  "hint": "oo in food|como en «luna»|像拼音 u（乌）",
  "word": "уро́к",
  "tr": "lesson|clase|课"
 },
 {
  "up": "Ф",
  "low": "ф",
  "lat": "f",
  "kind": "c",
  "hint": "f in fun|igual que en español|像拼音 f",
  "word": "фільм",
  "tr": "film|película|电影"
 },
 {
  "up": "Х",
  "low": "х",
  "lat": "kh",
  "kind": "c",
  "hint": "ch in Scottish loch|como en «jamón»|像拼音 h（喝）",
  "word": "хліб",
  "tr": "bread|pan|面包"
 },
 {
  "up": "Ц",
  "low": "ц",
  "lat": "ts",
  "kind": "c",
  "hint": "ts in cats|como en «tsunami»|像拼音 z，不送气",
  "word": "ціна́",
  "tr": "price|precio|价格"
 },
 {
  "up": "Ч",
  "low": "ч",
  "lat": "ch",
  "kind": "c",
  "hint": "ch in chip|como en «chico»|像拼音 zh",
  "word": "час",
  "tr": "time|tiempo|时间"
 },
 {
  "up": "Ш",
  "low": "ш",
  "lat": "sh",
  "kind": "c",
  "hint": "sh in shop|como «¡shhh!»|像拼音 sh",
  "word": "шко́ла",
  "tr": "school|escuela|学校"
 },
 {
  "up": "Щ",
  "low": "щ",
  "lat": "shch",
  "kind": "c",
  "hint": "sh + ch: fresh cheese|«sh» + «ch» juntos|sh + ch 连读",
  "word": "ща́стя",
  "tr": "happiness|felicidad|幸福"
 },
 {
  "up": "Ь",
  "low": "ь",
  "lat": "ʼ",
  "kind": "s",
  "hint": "no sound: softens the consonant|no suena: ablanda|不发音：使前面的辅音软化",
  "word": "день",
  "tr": "day|día|天"
 },
 {
  "up": "Ю",
  "low": "ю",
  "lat": "yu",
  "kind": "v",
  "hint": "you|como en «yuca»|yu（优）",
  "word": "юри́ст",
  "tr": "lawyer|abogado|律师"
 },
 {
  "up": "Я",
  "low": "я",
  "lat": "ya",
  "kind": "v",
  "hint": "ya in yard|como en «ya»|ya（呀）",
  "word": "я́блуко",
  "tr": "apple|manzana|苹果"
 }
];

/** [letter, word1, word2, word3]; each word is "uk|en|es|zh", or "uk|" for a proper name */
export const WORDS_BY_LETTER: string[][] = [["А", "Аме́рика|", "анана́с|pineapple|piña|菠萝", "А́нна|"], ["Б", "бар|bar|bar|酒吧", "ба́ба|grandma|abuela|奶奶", "Брита́нія|"], ["В", "ва́за|vase|jarrón|花瓶", "вода́|water|agua|水", "Варша́ва|"], ["Г", "гара́ж|garage|garaje|车库", "гіта́ра|guitar|guitarra|吉他", "Голла́ндія|"], ["Ґ", "ґа́нок|porch|porche|门廊", "ґу́дзик|button|botón|纽扣", "ґа́ва|crow|corneja|乌鸦"], ["Д", "дім|home|casa|家", "друг|friend|amigo|朋友", "Да́нія|"], ["Е", "екра́н|screen|pantalla|屏幕", "еконо́міка|economics|economía|经济学", "Еква́дор|"], ["Є", "є́вро|euro|euro|欧元", "єно́т|raccoon|mapache|浣熊", "Єги́пет|"], ["Ж", "жа́ба|frog|rana|青蛙", "журна́л|magazine|revista|杂志", "Жене́ва|"], ["З", "зе́бра|zebra|cebra|斑马", "зі́рка|star|estrella|星星", "Зо́я|"], ["И", "ри́ба|fish|pez|鱼", "ми́ло|soap|jabón|肥皂", "Ки́їв|"], ["І", "Іта́лія|", "істо́рія|history|historia|历史", "Іва́н|"], ["Ї", "ї́жа|food|comida|食物", "їжа́к|hedgehog|erizo|刺猬", "Ки́їв|"], ["Й", "йо́гурт|yogurt|yogur|酸奶", "йо́га|yoga|yoga|瑜伽", "Йорда́нія|"], ["К", "ка́ва|coffee|café|咖啡", "кіно́|cinema|cine|电影院", "Кана́да|"], ["Л", "ла́мпа|lamp|lámpara|灯", "лимо́н|lemon|limón|柠檬", "Ло́ндон|"], ["М", "ма́ма|mom|mamá|妈妈", "мо́ре|sea|mar|海", "Мадри́д|"], ["Н", "ніс|nose|nariz|鼻子", "но́мер|number|número|号码", "Норве́гія|"], ["О", "о́фіс|office|oficina|办公室", "о́пера|opera|ópera|歌剧", "Оде́са|"], ["П", "парк|park|parque|公园", "па́спорт|passport|pasaporte|护照", "Пари́ж|"], ["Р", "ра́діо|radio|radio|收音机", "рука́|arm|brazo|手臂", "Рим|"], ["С", "сала́т|salad|ensalada|沙拉", "суп|soup|sopa|汤", "Севі́лья|"], ["Т", "таксі́|taxi|taxi|出租车", "торт|cake|tarta|蛋糕", "Торо́нто|"], ["У", "уро́к|lesson|clase|课", "університе́т|university|universidad|大学", "Украї́на|"], ["Ф", "фо́то|photo|foto|照片", "фільм|film|película|电影", "Фра́нція|"], ["Х", "хліб|bread|pan|面包", "хоке́й|hockey|hockey|冰球", "Ха́рків|"], ["Ц", "цирк|circus|circo|马戏团", "центр|centre|centro|中心", "Цю́рих|"], ["Ч", "чай|tea|té|茶", "час|time|tiempo|时间", "Чи́лі|"], ["Ш", "шко́ла|school|escuela|学校", "шокола́д|chocolate|chocolate|巧克力", "Шве́ція|"], ["Щ", "ща́стя|happiness|felicidad|幸福", "щу́ка|pike|lucio|梭子鱼", "борщ|borscht|borsch|红菜汤"], ["Ь", "день|day|día|天", "сіль|salt|sal|盐", "О́льга|"], ["Ю", "юри́ст|lawyer|abogado|律师", "ю́шка|fish soup|sopa de pescado|鱼汤", "Ю́лія|"], ["Я", "я́блуко|apple|manzana|苹果", "я́хта|yacht|yate|游艇", "Япо́нія|"]];
