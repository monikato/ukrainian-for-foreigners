// Vocabulary lessons: content, exercises and translations.
// Strings in "en|es|zh" are interface text (see pick() in i18n.ts); Ukrainian text is shared by all languages.
// Stress marks only at A0–A2 (project text rules). Audio codes match the recording list: public/audio/<audio>/<code>.mp3
import { sym, pie, face, type FaceSpec } from '../lib/vocab-art';

export interface Q { q: string; o: string[]; a?: number; fixed?: boolean; why: string; pic?: string }
export interface Card { id: string; uk: string; tr: string; pic: string; code: string; uk2?: string }
export type Line =
  | { uk: string; tr?: string; code?: string }
  | { p: string }
  | { x: string }
  | { tip: string }
  | { table: { heads: string[]; rows: { uk: string; q: string; ex: string; code: string }[] } };
export interface Block { h: string; wide?: boolean; lines: Line[] }
export interface Check { t: string; re?: string; any?: string[]; n?: number; words?: number }
export type Ex = { title: string; instr: string } & (
  | { kind: 'memory' }
  | { kind: 'scramble'; ids: string[] }
  | { kind: 'sort'; items: { uk: string; tr: string; bin: string[]; code: string; note?: string }[]; bins: string[] }
  | { kind: 'plan'; text: string; code: string; cells: { x: number; y: number; n?: number; a?: string; hall?: string }[]; opts: string[]; tf: Q[] }
  | { kind: 'speak'; p: string[]; model: string }
  | { kind: 'order'; sets: { t: string; from: string; to: string; i: string[]; why: string }[] }
  | { kind: 'mcq'; qs: Q[] }
  | { kind: 'faces' }
  | { kind: 'calendar'; days: string[]; rows: [string, string, number[]][]; qs: Q[] }
  | { kind: 'gaps'; text: string; code: string; bank: string[]; ans: number[]; why: string[] }
  | { kind: 'quiz'; a: string[]; q: { t: string; s: 'l' | 'o'; code: string }[]; r: { t: string; d: string }[]; talk: string }
  | { kind: 'write'; task: string; taskTr: string; ph: string; min: number; max: number; checks: Check[]; model: string; code?: string }
  | { kind: 'family'; heads: string[]; rows: (string | string[])[][] }
);
export interface Lesson {
  slug: string; level: 'A1' | 'A2' | 'B1'; audio: string; deco: string; title: string; tab: string;
  sub: string; topic: string; meta: string[]; metaTitle: string; metaDesc: string;
  info: 'house' | 'scale' | 'faces'; cards: Card[]; extra: [string, string, string][];
  scale?: { uk: string; tr: string; p: number; icon: string; ex: string; exTr: string; code: string }[];
  rule: Block[]; exercises: Ex[]; ws: string[]; tn: [string, string][];
  /** Extra blocks of the recording list that are not cards or rule lines. */
  rec: [string, string, string[]][];
}

const pad = (n: number) => String(n).padStart(2, '0');

/* ---------- A1 · rooms ---------- */
const ROOMS: [string, string, string][] = [
  ['ку́хня', 'kitchen|cocina|厨房', 'r-kitchen'], ['віта́льня', 'living room|salón|客厅', 'r-living'], ['спа́льня', 'bedroom|dormitorio|卧室', 'r-bed'],
  ['ва́нна кі́мната', 'bathroom|cuarto de baño|浴室', 'r-bath'], ['туале́т', 'toilet|aseo|卫生间', 'r-wc'], ['пере́дпокій', 'hallway|recibidor|门厅', 'r-hall'],
  ['балко́н', 'balcony|balcón|阳台', 'r-balcony'], ['кабіне́т', 'study|despacho|书房', 'r-study'], ['сад', 'garden|jardín|花园', 'r-garden'],
  ['гара́ж', 'garage|garaje|车库', 'r-garage'],
];
export const ROOM_SPRITES = Object.fromEntries(ROOMS.map((r, i) => ['w' + pad(i + 1), r[2]]));
const FURNITURE: [string, string, string[], string?][] = [
  ['лі́жко', 'bed|cama|床', ['w03']], ['плита́', 'cooker|cocina (fogón)|炉灶', ['w01']], ['холоди́льник', 'fridge|nevera|冰箱', ['w01']],
  ['дива́н', 'sofa|sofá|沙发', ['w02']], ['телеві́зор', 'TV|televisión|电视', ['w02', 'w03']], ['душ', 'shower|ducha|淋浴', ['w04']],
  ['уніта́з', 'toilet bowl|inodoro|马桶', ['w05', 'w04'], 'In some flats the toilet is in the bathroom too.|En algunos pisos el inodoro también está en el baño.|有些公寓的马桶也在浴室里。'],
  ['ві́шалка', 'coat rack|perchero|衣帽架', ['w06']], ['письмо́вий стіл', 'desk|escritorio|书桌', ['w08', 'w03']],
  ['компʼю́тер', 'computer|ordenador|电脑', ['w08', 'w03', 'w02']], ['маши́на', 'car|coche|汽车', ['w10']], ['дере́во', 'tree|árbol|树', ['w09']],
];
const OKSANA = 'Приві́т! Я Окса́на. Ось моя́ кварти́ра. Я захо́джу в пере́дпокій. Право́руч – ку́хня, а ліво́руч – ва́нна кі́мната. Пря́мо – віта́льня. Вона́ вели́ка і сві́тла. Ліво́руч від віта́льні – спа́льня. Право́руч від віта́льні – балко́н. Я ду́же люблю́ свою́ кварти́ру!';

const A1: Lesson = {
  slug: 'house', level: 'A1', audio: 'vocab-a1-house', deco: 'Д', title: 'У нас вели́ка ку́хня', tab: 'Дім|Casa|家',
  sub: 'Rooms and parts of the house|Las habitaciones y partes de la casa|房间和房屋的各个部分', topic: 'Home|Casa|家',
  meta: ['10 words|10 palabras|10 个词', '5 exercises|5 ejercicios|5 个练习', '≈ 45 min', 'Module 7 · Дім і пого́да|Módulo 7 · Дім і пого́да|第 7 单元 · Дім і пого́да'],
  metaTitle: 'Rooms of the house in Ukrainian – A1 vocabulary with pictures|Las partes de la casa en ucraniano – vocabulario A1 con imágenes|乌克兰语房间名称 – A1 图解词汇',
  metaDesc: 'Learn the rooms of a house in Ukrainian with pictures and audio: 10 words, phrases to say where things are and 5 exercises with explanations.|Aprende las partes de la casa en ucraniano con imágenes y audio: 10 palabras, frases para decir dónde está cada cosa y 5 ejercicios con explicaciones.|通过图片和音频学习乌克兰语房间名称：10 个词、表达方位的句子和 5 个带讲解的练习。',
  info: 'house',
  cards: ROOMS.map(([uk, tr, s], i) => ({ id: 'w' + pad(i + 1), uk, tr, pic: sym(s), code: 'W' + pad(i + 1) })),
  extra: [['дім', 'house|casa|房子', 'X01'], ['кварти́ра', 'flat, apartment|piso|公寓', 'X02'], ['кі́мната', 'room|habitación|房间', 'X03'], ['по́верх', 'floor, storey|planta|楼层', 'X04'],
    ['схо́ди', 'stairs|escaleras|楼梯', 'X05'], ['вікно́', 'window|ventana|窗户', 'X06'], ['две́рі', 'door|puerta|门', 'X07']],
  rule: [
    { h: 'Say what you have|Di lo que tienes|说说你有什么', lines: [
      { uk: 'У ме́не є балко́н.', tr: 'I have a balcony.|Tengo un balcón.|我有阳台。', code: 'P01' },
      { uk: 'У на́шій кварти́рі три кі́мнати.', tr: 'There are three rooms in our flat.|En nuestro piso hay tres habitaciones.|我们的公寓有三个房间。', code: 'P02' }] },
    { h: 'Say where it is|Di dónde está|说说在哪里', lines: [
      { uk: 'Право́руч – ку́хня.', tr: 'On the right is the kitchen.|A la derecha está la cocina.|右边是厨房。', code: 'P03' },
      { uk: 'Ліво́руч – ва́нна кі́мната.', tr: 'On the left is the bathroom.|A la izquierda está el baño.|左边是浴室。', code: 'P04' },
      { uk: 'Пря́мо – віта́льня.', tr: 'Straight ahead is the living room.|Todo recto está el salón.|正前方是客厅。', code: 'P05' }] },
    { h: 'Good to know|Conviene saber|小知识', lines: [
      { p: '<b>Ва́нна</b> is the bathtub, <b>ва́нна кі́мната</b> is the whole room. In many Ukrainian flats the toilet is a separate small room – <b>туале́т</b>.|<b>Ва́нна</b> es la bañera; <b>ва́нна кі́мната</b>, todo el cuarto de baño. En muchos pisos ucranianos el inodoro está en un cuarto pequeño aparte: el <b>туале́т</b>.|<b>Ва́нна</b> 是浴缸，<b>ва́нна кі́мната</b> 是整个浴室。很多乌克兰公寓的厕所是单独的小房间 – <b>туале́т</b>。' },
      { p: 'After <b>у / в</b> the ending changes: <b>у ку́хні</b>, <b>у спа́льні</b>, <b>у віта́льні</b>. More in the grammar lesson on location.|Después de <b>у / в</b> cambia la terminación: <b>у ку́хні</b>, <b>у спа́льні</b>, <b>у віта́льні</b>. Más detalles en la lección de gramática sobre el lugar.|在 <b>у / в</b> 之后词尾会变化：<b>у ку́хні</b>、<b>у спа́льні</b>、<b>у віта́льні</b>。详见“方位”语法课。' }] },
  ],
  exercises: [
    { kind: 'memory', title: 'Memory|Memoria|记忆配对', instr: 'Find the pairs: a picture and its word.|Encuentra las parejas: una imagen y su palabra.|找出配对：图片和对应的词。' },
    { kind: 'scramble', title: 'Unscramble the letters|Ordena las letras|字母排序', instr: 'Tap the letters in the right order to spell the room.|Toca las letras en el orden correcto para escribir la habitación.|按正确顺序点击字母，拼出房间名称。', ids: ['w01', 'w02', 'w03', 'w05', 'w06', 'w07', 'w08', 'w10'] },
    { kind: 'sort', title: 'What goes where?|¿Qué va dónde?|什么放在哪里？', instr: 'Put each thing in the right room.|Pon cada cosa en la habitación correcta.|把每样东西放进对应的房间。',
      items: FURNITURE.map(([uk, tr, bin, note], i) => ({ uk, tr, bin, note, code: 'F' + pad(i + 1) })), bins: ['w01', 'w02', 'w03', 'w04', 'w05', 'w06', 'w08', 'w09', 'w10'] },
    { kind: 'plan', title: 'Oksana’s flat|El piso de Oksana|奥克萨娜的公寓', instr: 'Listen and read. Then write the name of each room on the plan.|Escucha y lee. Luego escribe el nombre de cada habitación en el plano.|听并阅读，然后在平面图上标出每个房间。',
      text: OKSANA, code: 'T01',
      cells: [{ x: 0, y: 0, n: 1, a: 'w03' }, { x: 1, y: 0, n: 2, a: 'w02' }, { x: 2, y: 0, n: 3, a: 'w07' }, { x: 0, y: 1, n: 4, a: 'w04' }, { x: 1, y: 1, hall: 'пере́дпокій' }, { x: 2, y: 1, n: 5, a: 'w01' }],
      opts: ['w01', 'w02', 'w03', 'w04', 'w05', 'w07', 'w08'],
      tf: [
        { q: 'В Окса́ни вели́ка віта́льня.', o: ['Пра́вда', 'Непра́вда'], a: 0, fixed: true, why: '«Вона́ вели́ка і сві́тла» – the living room is big and bright.|«Вона́ вели́ка і сві́тла»: el salón es grande y luminoso.|«Вона́ вели́ка і сві́тла» – 客厅又大又明亮。' },
        { q: 'Ку́хня ліво́руч від пере́дпокою.', o: ['Пра́вда', 'Непра́вда'], a: 1, fixed: true, why: 'The kitchen is on the right: «Право́руч – ку́хня».|La cocina está a la derecha: «Право́руч – ку́хня».|厨房在右边：«Право́руч – ку́хня»。' }] },
    { kind: 'speak', title: 'Your turn: speak|Tu turno: habla|轮到你了：说一说', instr: 'Answer the questions out loud. Then compare with the model.|Responde a las preguntas en voz alta. Luego compara con el modelo.|大声回答问题，然后和范例对比。',
      p: ['Яка́ твоя́ кварти́ра або твій дім? Вели́ка чи невели́ка?', 'Скі́льки в ній кімна́т?', 'Що є право́руч, ліво́руч, пря́мо від пере́дпокою?', 'Яка́ твоя́ улю́блена кі́мната?'],
      model: 'У ме́не невели́ка кварти́ра. У ній дві кі́мнати: віта́льня і спа́льня. Є ку́хня, ва́нна кі́мната і балко́н. Право́руч від пере́дпокою – ку́хня, пря́мо – віта́льня. Моя́ улю́блена кі́мната – ку́хня!' },
  ],
  ws: ['Poster: the house with all 10 words (Track 01)|Póster: la casa con las 10 palabras (pista 01)|海报：带全部 10 个词的房子（音轨 01）', '20 picture and word cards to cut out for memory|20 tarjetas de imágenes y palabras para jugar a memoria|20 张图片和单词卡，用于记忆游戏',
    'Missing letters and a word search|Letras que faltan y sopa de letras|补全字母和找词游戏', 'Picture crossword: things and rooms|Crucigrama con imágenes: objetos y habitaciones|图片填字游戏：家具和房间',
    'Oksana’s flat: listen, read and label the plan (Track 02)|El piso de Oksana: escucha, lee y rotula el plano (pista 02)|奥克萨娜的公寓：听、读并标注平面图（音轨 02）', 'A new home: read flat ads and match them to people|Un piso nuevo: lee anuncios y elige uno para cada persona|新家：读房屋广告并为每个人选房',
    'What goes where: sort 12 things into the rooms|¿Qué va dónde?: clasifica 12 cosas por habitaciones|什么放在哪里：把 12 样东西分到各个房间', 'Spot 6 differences between two living rooms|Encuentra 6 diferencias entre dos salones|找出两个客厅的 6 处不同',
    'My flat: draw, write and describe it to a partner|Mi piso: dibuja, escribe y descríbeselo a un compañero|我的公寓：画一画、写一写、讲给同伴听', 'Board game «Мій дім» for 2–4 players|Juego de mesa «Мій дім» para 2–4 jugadores|桌游 «Мій дім»，2–4 人', 'Answer key|Soluciones|答案'],
  tn: [
    ['Goals|Objetivos|目标', 'Name the rooms of a home; say where they are (право́руч, ліво́руч, пря́мо); say what you have at home.|Nombrar las habitaciones; decir dónde están (право́руч, ліво́руч, пря́мо); decir qué hay en casa.|说出房间名称；说明位置（право́руч、ліво́руч、пря́мо）；说说家里有什么。'],
    ['Before|Antes|学前要求', 'Learners know the alphabet and «У ме́не є…».|Los alumnos conocen el alfabeto y «У ме́не є…».|学生已掌握字母和 «У ме́не є…»。'],
    ['In class|En clase|课堂活动', 'Do exercise 1 in pairs with printed cards. Turn exercise 5 into an information gap: A describes their flat, B draws the plan.|Haced el ejercicio 1 en parejas con las tarjetas impresas. Convertid el ejercicio 5 en un vacío de información: A describe su piso y B dibuja el plano.|练习 1 用打印的卡片两人一组做。练习 5 可做成信息差活动：A 描述公寓，B 画平面图。'],
    ['If time is short|Si hay poco tiempo|时间不够时', 'Infographic → exercises 3 and 4 → speaking.|Infografía → ejercicios 3 y 4 → expresión oral.|图解 → 练习 3 和 4 → 口语。'],
  ],
  rec: [['F', 'Things at home (exercise 3)', FURNITURE.map((f) => f[0])], ['T', 'Text: Oksana’s flat', [OKSANA]]],
};

/* ---------- A2 · how often ---------- */
const ADV: [string, string, number, string, string, string][] = [
  ['завжди́', 'always|siempre|总是', 100, 'i-coffee', 'Я завжди́ пʼю ка́ву вра́нці.', 'I always drink coffee in the morning.|Siempre tomo café por la mañana.|我早上总是喝咖啡。'],
  ['зазвича́й', 'usually|normalmente|通常', 90, 'i-bus', 'Зазвича́й я ї́жджу на робо́ту авто́бусом.', 'I usually go to work by bus.|Normalmente voy al trabajo en autobús.|我通常坐公交车上班。'],
  ['ча́сто', 'often|a menudo|经常', 70, 'i-book', 'Я ча́сто чита́ю пе́ред сном.', 'I often read before bed.|A menudo leo antes de dormir.|我经常睡前看书。'],
  ['і́ноді', 'sometimes|a veces|有时', 40, 'i-cook', 'І́ноді я готу́ю пі́цу.', 'Sometimes I make pizza.|A veces hago pizza.|我有时做披萨。'],
  ['рі́дко', 'rarely|pocas veces|很少', 20, 'i-film', 'Я рі́дко хо́джу в кіно́.', 'I rarely go to the cinema.|Voy pocas veces al cine.|我很少去电影院。'],
  ['ма́йже ніко́ли', 'hardly ever|casi nunca|几乎从不', 5, 'i-sport', 'Я ма́йже ніко́ли не займа́юся спо́ртом.', 'I hardly ever do sport.|Casi nunca hago deporte.|我几乎从不运动。'],
  ['ніко́ли', 'never|nunca|从不', 0, 'i-tv', 'Я ніко́ли не дивлю́ся телеві́зор.', 'I never watch TV.|Nunca veo la tele.|我从不看电视。'],
];
const MARIA = {
  text: 'Мене́ звуть Марі́я. Я {0} пʼю ка́ву й чита́ю нови́ни. На робо́ту я {1} ї́жджу метро́. В о́фісі я працю́ю {2} на ти́ждень, а вдо́ма – три дні. {3} я гуля́ю з соба́кою. Я {4} хо́джу в рестора́н, бо люблю́ готува́ти. Ми з дру́зями {5} гра́ємо в на́стільні і́гри. А в неді́лю я {6} не працю́ю!',
  bank: ['щора́нку', 'зазвича́й', 'дві́чі', 'щове́чора', 'рі́дко', 'і́ноді', 'ніко́ли'],
};
const mariaFull = MARIA.text.replace(/\{(\d+)\}/g, (_, n) => MARIA.bank[+n]).replace(/(^|\. )(\S)/g, (_, a, b) => a + b.toUpperCase());
const QUIZ = [['Я встаю́ ра́но, о шо́стій.', 'l'], ['Я ляга́ю спа́ти пі́сля пі́вночі.', 'o'], ['Я сні́даю вдо́ма.', 'l'], ['Я працю́ю або вчу́ся вночі́.', 'o'], ['Вра́нці в ме́не бага́то ене́ргії.', 'l']] as const;
const WHICH = 'Which sentence is correct?|¿Qué frase es correcta?|哪个句子正确？';

const A2: Lesson = {
  slug: 'how-often', level: 'A2', audio: 'vocab-a2-frequency', deco: 'Ч', title: 'Я ніко́ли не сні́даю', tab: 'Як ча́сто?',
  sub: 'Adverbs of frequency: how often do you do it?|Adverbios de frecuencia: ¿con qué frecuencia lo haces?|频率副词：你多久做一次？', topic: 'Daily life|Vida diaria|日常生活',
  meta: ['7 adverbs + 9 expressions|7 adverbios + 9 expresiones|7 个副词 + 9 个表达', '7 exercises|7 ejercicios|7 个练习', '≈ 60 min', 'Topic · Day and routine|Tema · El día y la rutina|主题 · 一天和日常'],
  metaTitle: 'Adverbs of frequency in Ukrainian: завжди́, ча́сто, ніко́ли – A2|Adverbios de frecuencia en ucraniano: завжди́, ча́сто, ніко́ли – A2|乌克兰语频率副词：завжди́、ча́сто、ніко́ли – A2',
  metaDesc: 'How to say how often you do things in Ukrainian: 7 adverbs, 9 expressions, double negation with ніко́ли не and 7 exercises with explanations.|Cómo decir con qué frecuencia haces algo en ucraniano: 7 adverbios, 9 expresiones, la doble negación con ніко́ли не y 7 ejercicios con explicaciones.|如何用乌克兰语表达做事的频率：7 个副词、9 个表达、ніко́ли не 双重否定和 7 个带讲解的练习。',
  info: 'scale',
  cards: ADV.map(([uk, tr, p], i) => ({ id: 'a' + i, uk, tr, pic: pie(p), code: 'W' + pad(i + 1) })),
  scale: ADV.map(([uk, tr, p, icon, ex, exTr], i) => ({ uk, tr, p, icon: sym(icon), ex, exTr, code: 'S' + pad(i + 1) })),
  extra: [['щодня́', 'every day|cada día|每天', 'X01'], ['щора́нку', 'every morning|cada mañana|每天早上', 'X02'], ['щове́чора', 'every evening|cada noche|每天晚上', 'X03'],
    ['щоти́жня', 'every week|cada semana|每周', 'X04'], ['щомі́сяця', 'every month|cada mes|每月', 'X05'], ['щоро́ку', 'every year|cada año|每年', 'X06'],
    ['раз на ти́ждень', 'once a week|una vez a la semana|每周一次', 'X07'], ['дві́чі на мі́сяць', 'twice a month|dos veces al mes|每月两次', 'X08'], ['три́чі на рік', 'three times a year|tres veces al año|每年三次', 'X09']],
  rule: [
    { h: 'ніко́ли + не', lines: [
      { p: 'Ukrainian uses double negation. With <b>ніко́ли</b> and <b>ма́йже ніко́ли</b> the verb always takes <b>не</b>:|El ucraniano usa la doble negación, como el español: con <b>ніко́ли</b> y <b>ма́йже ніко́ли</b> el verbo siempre lleva <b>не</b>:|乌克兰语使用双重否定。和 <b>ніко́ли</b>、<b>ма́йже ніко́ли</b> 连用时，动词前总要加 <b>не</b>：' },
      { uk: 'Я ніко́ли не сні́даю.', tr: 'I never have breakfast.|Nunca desayuno.|我从不吃早饭。' }, { x: '✗ Я ніко́ли сні́даю.' }] },
    { h: 'Where does it go?|¿Dónde va?|放在哪里？', lines: [
      { p: 'Usually right before the verb. To stress it, start the sentence with it:|Normalmente justo antes del verbo. Para destacarlo, ponlo al principio de la frase:|通常放在动词前。要强调时可以放在句首：' },
      { uk: 'Я ча́сто гуля́ю.' }, { uk: 'Ча́сто я гуля́ю вве́чері.' }] },
    { h: 'How many times?|¿Cuántas veces?|多少次？', lines: [
      { p: '<b>раз / дві́чі / три́чі</b> + <b>на</b> + period of time:|<b>раз / дві́чі / три́чі</b> + <b>на</b> + periodo de tiempo:|<b>раз / дві́чі / три́чі</b> + <b>на</b> + 时间段：' },
      { uk: 'раз на ти́ждень · дві́чі на мі́сяць' },
      { p: 'From four: <b>чоти́ри ра́зи на ти́ждень</b>, <b>пʼять разі́в на рік</b>.|A partir de cuatro: <b>чоти́ри ра́зи на ти́ждень</b>, <b>пʼять разі́в на рік</b>.|四次及以上：<b>чоти́ри ра́зи на ти́ждень</b>、<b>пʼять разі́в на рік</b>。' }] },
  ],
  exercises: [
    { kind: 'memory', title: 'Memory|Memoria|记忆配对', instr: 'Match each adverb with its percentage.|Une cada adverbio con su porcentaje.|把每个副词和百分比配对。' },
    { kind: 'order', title: 'On the scale|En la escala|排一排', instr: 'Tap the words in order.|Toca las palabras en orden.|按顺序点击单词。', sets: [
      { t: 'Put the adverbs on the scale.|Coloca los adverbios en la escala.|把副词排在刻度上。', from: '100%', to: '0%', i: ADV.map((a) => a[0]), why: 'From always to never.|De siempre a nunca.|从总是到从不。' },
      { t: 'Now the expressions: from most to least often.|Ahora las expresiones: de más a menos frecuente.|再排表达：从最常到最少。', from: 'most often|más a menudo|最常', to: 'least often|menos a menudo|最少',
        i: ['щодня́', 'дві́чі на ти́ждень', 'раз на мі́сяць', 'раз на рік'], why: 'Every day → twice a week → once a month → once a year.|Cada día → dos veces por semana → una vez al mes → una vez al año.|每天 → 每周两次 → 每月一次 → 每年一次。' }] },
    { kind: 'mcq', title: 'Never… not?|¿Nunca… no?|从不……不？', instr: 'Choose the correct sentence.|Elige la frase correcta.|选出正确的句子。', qs: [
      { q: WHICH, o: ['Я ніко́ли не сні́даю.', 'Я ніко́ли сні́даю.'], why: 'Double negation: ніко́ли + не + verb. Without «не» the sentence sounds broken.|Doble negación: ніко́ли + не + verbo, como en «no… nunca». Sin «не» la frase está mal.|双重否定：ніко́ли + не + 动词。少了 «не» 句子就不对。' },
      { q: WHICH, o: ['Він ма́йже ніко́ли не запі́знюється.', 'Він ма́йже ніко́ли запі́знюється.'], why: 'The same rule works for ма́йже ніко́ли: the verb needs «не».|La misma regla vale para ма́йже ніко́ли: el verbo necesita «не».|ма́йже ніко́ли 也一样：动词前要加 «не»。' },
      { q: '“I drink coffee every day.”|«Tomo café cada día.»|“我每天喝咖啡。”', o: ['Я пʼю ка́ву щодня́.', 'Я пʼю ка́ву щоде́нний.'], why: 'Щодня́ is an adverb (every day). Щоде́нний is an adjective (daily): щоде́нна ка́ва.|Щодня́ es un adverbio (cada día). Щоде́нний es un adjetivo (diario): щоде́нна ка́ва.|Щодня́ 是副词（每天）。Щоде́нний 是形容词（日常的）：щоде́нна ка́ва。' },
      { q: '“We play tennis twice a week.”|«Jugamos al tenis dos veces por semana.»|“我们每周打两次网球。”', o: ['Ми гра́ємо в те́ніс дві́чі на ти́ждень.', 'Ми гра́ємо в те́ніс дві́чі ти́ждень.'], why: 'The pattern is дві́чі + на + period: на ти́ждень, на мі́сяць, на рік.|La estructura es дві́чі + на + periodo: на ти́ждень, на мі́сяць, на рік.|结构是 дві́чі + на + 时间段：на ти́ждень、на мі́сяць、на рік。' },
      { q: '– Ти ча́сто бува́єш у Ки́єві? – …', o: ['Ні, ніко́ли.', 'Ні, не ніко́ли.'], why: 'In a short answer without a verb, ніко́ли stands alone. «Не» goes only before a verb: «Ні, я там ніко́ли не бува́ю».|En una respuesta corta sin verbo, ніко́ли va solo. «Не» solo va delante de un verbo: «Ні, я там ніко́ли не бува́ю».|没有动词的简短回答里，ніко́ли 单独使用。«не» 只放在动词前：«Ні, я там ніко́ли не бува́ю»。' }] },
    { kind: 'calendar', title: 'Taras’s week|La semana de Tarás|塔拉斯的一周', instr: 'Look at the calendar and answer.|Mira el calendario y responde.|看日历并回答。',
      days: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'],
      rows: [[sym('i-coffee'), 'ка́ва', [1, 1, 1, 1, 1, 1, 1]], [sym('i-sport'), 'спортза́л', [1, 0, 1, 0, 1, 0, 0]], [sym('i-book'), 'кни́жка', [1, 1, 0, 1, 1, 0, 1]],
        [sym('i-cook'), 'готува́ти', [0, 0, 0, 0, 0, 1, 1]], [sym('i-film'), 'кіно́', [0, 0, 0, 0, 0, 1, 0]], [sym('i-tv'), 'телеві́зор', [0, 0, 0, 0, 0, 0, 0]]],
      qs: [
        { q: 'Як ча́сто Тара́с пʼє ка́ву?', o: ['щодня́', 'рі́дко', 'раз на ти́ждень'], why: 'There is a dot every day of the week.|Hay un punto cada día de la semana.|一周每天都有圆点。' },
        { q: 'Як ча́сто він хо́дить у спортза́л?', o: ['три́чі на ти́ждень', 'дві́чі на ти́ждень', 'щодня́'], why: 'Monday, Wednesday and Friday – three times.|Lunes, miércoles y viernes: tres veces.|周一、周三和周五 – 三次。' },
        { q: 'Як ча́сто він чита́є?', o: ['ча́сто', 'рі́дко', 'ніко́ли'], why: 'Five days out of seven – often.|Cinco días de siete: a menudo.|七天中有五天 – 经常。' },
        { q: 'Як ча́сто він готу́є?', o: ['дві́чі на ти́ждень', 'щове́чора', 'ніко́ли'], why: 'Only at the weekend: Saturday and Sunday.|Solo el fin de semana: sábado y domingo.|只在周末：周六和周日。' },
        { q: 'Як ча́сто він хо́дить у кіно́?', o: ['раз на ти́ждень', 'щодня́', 'ніко́ли'], why: 'One dot – on Saturday.|Un punto, el sábado.|只有一个圆点 – 周六。' },
        { q: 'Тара́с диви́ться телеві́зор?', o: ['Ні, він ніко́ли не диви́ться телеві́зор.', 'Так, щове́чора.', 'Ні, він ніко́ли диви́ться телеві́зор.'], why: 'No dots at all → ніко́ли. And remember «не» before the verb.|Ningún punto → ніко́ли. Y recuerda «не» delante del verbo.|一个圆点都没有 → ніко́ли。别忘了动词前的 «не»。' }] },
    { kind: 'gaps', title: 'Maria’s week|La semana de María|玛丽亚的一周', instr: 'Complete the text. Each word is used once.|Completa el texto. Cada palabra se usa una vez.|补全短文。每个词只用一次。',
      text: MARIA.text, code: 'T01', bank: MARIA.bank, ans: [0, 1, 2, 3, 4, 5, 6], why: [
        'every morning – with coffee and the news.|cada mañana, con café y noticias.|每天早上 – 喝咖啡看新闻。',
        'her normal way to get to work.|su forma habitual de ir al trabajo.|她平时上班的方式。',
        'needs a number word before «на ти́ждень».|hace falta un número delante de «на ти́ждень».|«на ти́ждень» 前面需要表示次数的词。',
        'every evening – a daily walk with the dog.|cada noche, un paseo con el perro.|每天晚上 – 遛狗。',
        'she prefers cooking, so restaurants are rare.|prefiere cocinar, así que va poco a restaurantes.|她喜欢做饭，所以很少去餐馆。',
        'an occasional activity: sometimes.|una actividad ocasional: a veces.|偶尔的活动：有时。',
        'look at the «не» after the gap – only ніко́ли fits.|fíjate en el «не» después del hueco: solo encaja ніко́ли.|注意空格后的 «не» – 只有 ніко́ли 合适。'] },
    { kind: 'quiz', title: 'Night owl or early bird?|¿Búho o alondra?|夜猫子还是早起鸟？', instr: 'How often is it true for you? Then see your result.|¿Con qué frecuencia te pasa? Luego mira tu resultado.|这些情况你多久一次？然后查看结果。',
      a: ['завжди́', 'і́ноді', 'ніко́ли'], q: QUIZ.map(([t, s], i) => ({ t, s, code: 'Q' + pad(i + 1) })),
      r: [{ t: 'Ти жа́йворонок!', d: 'An early bird: mornings are your best time.|Eres alondra: tu mejor momento es la mañana.|你是早起鸟：早上是你状态最好的时候。' },
        { t: 'Ти сова́!', d: 'A night owl: you come alive in the evening.|Eres búho: cobras vida por la noche.|你是夜猫子：晚上才精神。' },
        { t: 'Ти і сова́, і жа́йворонок.', d: 'A bit of both – it depends on the day.|Un poco de las dos cosas: depende del día.|两者都有 – 看情况。' }],
      talk: 'Запита́й дру́га: «Як ча́сто ти встає́ш ра́но?» Compare your answers.|Запита́й дру́га: «Як ча́сто ти встає́ш ра́но?» Comparad las respuestas.|Запита́й дру́га: «Як ча́сто ти встає́ш ра́но?» 比较你们的答案。' },
    { kind: 'write', title: 'Write: my week|Escribe: mi semana|写作：我的一周', instr: 'Write, then tick the checklist.|Escribe y revisa la lista.|写完后对照清单检查。',
      task: 'Напиши́ про свій ти́ждень: 5–7 ре́чень.', taskTr: 'Write about your week in 5–7 sentences.|Escribe sobre tu semana en 5–7 frases.|用 5–7 句话写写你的一周。', ph: 'Щодня́ я…', min: 40, max: 80,
      checks: [
        { t: 'ніко́ли не + verb|ніко́ли не + verbo|ніко́ли не + 动词', re: ' ніколи не ' },
        { t: 'an expression with щ- (щодня́, щора́нку…)|una expresión con щ- (щодня́, щора́нку…)|一个 щ- 开头的表达（щодня́、щора́нку…）', re: ' щ(одня|оранку|овечора|отижня|омісяця|ороку) ' },
        { t: 'раз / дві́чі / три́чі на…', re: ' (раз|двічі|тричі|рази|разів) на ' },
        { t: 'at least two of: зазвича́й, ча́сто, і́ноді, рі́дко|al menos dos de: зазвича́й, ча́сто, і́ноді, рі́дко|至少两个：зазвича́й、ча́сто、і́ноді、рі́дко', any: [' зазвичай ', ' часто ', ' іноді ', ' рідко '], n: 2 },
        { t: '40 words or more|40 palabras o más|40 个词以上', words: 40 }],
      model: 'Щодня́ я встаю́ о сьо́мій і пʼю чай. Зазвича́й я ї́жджу на робо́ту велосипе́дом. Дві́чі на ти́ждень я хо́джу на ку́рси украї́нської. І́ноді вве́чері я дивлю́ся фі́льми. Я рі́дко готу́ю, бо не ма́ю ча́су. А в неді́лю я ніко́ли не встаю́ ра́но!' },
  ],
  ws: ['Poster: the frequency scale with pictures (Track 01)|Póster: la escala de frecuencia con imágenes (pista 01)|海报：带图的频率刻度（音轨 01）', 'The scale and «ніко́ли не»: order and correct|La escala y «ніко́ли не»: ordena y corrige|刻度和 «ніко́ли не»：排序和改错',
    'Word order and odd one out|Orden de las palabras y el intruso|词序和找不同类',
    'Taras’s week: calendar task|La semana de Tarás: tarea con calendario|塔拉斯的一周：日历任务', 'Maria’s week: listen and fill the gaps (Track 02)|La semana de María: escucha y completa (pista 02)|玛丽亚的一周：听并填空（音轨 02）',
    'A lazy cat’s week: a funny reading|La semana de un gato perezoso: lectura divertida|懒猫的一周：趣味阅读', 'Information gap for pairs: Petro and Olia|Vacío de información en parejas: Petró y Olia|两人信息差活动：彼得罗和奥莉娅',
    '“Find someone who…” class survey|Encuesta de clase «Encuentra a alguien que…»|课堂调查“找到这样的人……”', 'Healthy habits: give advice and check yourself|Hábitos sanos: da consejos y evalúate|健康习惯：提建议并自我检查',
    'Dice game and writing “My week”|Juego de dados y redacción «Mi semana»|骰子游戏和写作“我的一周”', 'Answer key|Soluciones|答案'],
  tn: [
    ['Goals|Objetivos|目标', 'Say how often you do things; use ніко́ли не; use щодня́, раз на ти́ждень.|Decir con qué frecuencia haces algo; usar ніко́ли не, щодня́, раз на ти́ждень.|表达做事频率；使用 ніко́ли не、щодня́、раз на ти́ждень。'],
    ['Before|Antes|学前要求', 'Present tense of common verbs (A1).|Presente de los verbos frecuentes (A1).|常用动词现在时（A1）。'],
    ['In class|En clase|课堂活动', 'Exercise 6 as a mingle: learners ask each other the quiz questions. The survey from the worksheet works well as a warm-up for the next lesson.|Ejercicio 6 como actividad de interacción: los alumnos se hacen las preguntas del test. La encuesta de la ficha sirve de calentamiento para la siguiente clase.|练习 6 可做成走动交流：学生互相提问测试题。练习册里的调查适合作为下节课的热身。'],
    ['Watch for|Atención a|注意', 'Learners often drop «не»: *Я ніко́ли сні́даю.|Los alumnos suelen olvidar «не»: *Я ніко́ли сні́даю.|学生常漏掉 «не»：*Я ніко́ли сні́даю。'],
  ],
  rec: [['Q', 'Quiz sentences', QUIZ.map((q) => q[0])], ['T', 'Text: Maria’s week', [mariaFull]]],
};

/* ---------- B1 · emotions (no stress marks from B1) ---------- */
const FACES: [string, string, string, FaceSpec][] = [
  ['щасливий', 'щаслива', 'happy|feliz|快乐', ['up', 'none', 'big', ['blush']]], ['сумний', 'сумна', 'sad|triste|难过', ['dot', 'up', 'frown', ['tear']]],
  ['сердитий', 'сердита', 'angry|enfadado|生气', ['dot', 'ang', 'frown', ['steam'], 'r']], ['здивований', 'здивована', 'surprised|sorprendido|惊讶', ['round', 'raise', 'o']],
  ['наляканий', 'налякана', 'scared|asustado|害怕', ['wide', 'up', 'wavy', ['sweat']]], ['втомлений', 'втомлена', 'tired|cansado|累', ['half', 'flat', 'flat', ['zzz']]],
  ['знервований', 'знервована', 'nervous|nervioso|紧张', ['side', 'up', 'teeth', ['sweat']]], ['спокійний', 'спокійна', 'calm|tranquilo|平静', ['dn', 'none', 'ss']],
  ['розчарований', 'розчарована', 'disappointed|decepcionado|失望', ['down', 'flat', 'sad2']], ['ображений', 'ображена', 'offended|ofendido|委屈', ['shut', 'tilt', 'pout', ['blush']]],
  ['задоволений', 'задоволена', 'pleased|satisfecho|满意', ['up', 'flat', 'smirk']], ['збентежений', 'збентежена', 'embarrassed|avergonzado|尴尬', ['side', 'up', 'awk', ['blush']]],
];
const VERBS: [string, string, string][] = [
  ['радіти', 'чому? · Д. в.', 'Діти радіють снігу.'], ['дивуватися', 'чому? · Д. в.', 'Ми здивувалися новині.'], ['боятися', 'кого? чого? · Р. в.', 'Я боюся темряви.'],
  ['соромитися', 'кого? чого? · Р. в.', 'Не соромся помилок!'], ['пишатися', 'ким? чим? · Ор. в.', 'Батьки пишаються сином.'], ['захоплюватися', 'ким? чим? · Ор. в.', 'Вона захоплюється джазом.'],
  ['сумувати', 'за ким? за чим? · за + Ор. в.', 'Я сумую за домом.'], ['сердитися, ображатися', 'на кого? · на + Зн. в.', 'Не сердься на мене.'], ['хвилюватися', 'за кого? через що? · Зн. в.', 'Мама хвилюється через мій іспит.'],
];
const B1_MODEL = 'Минулого літа я був дуже щасливий. Мій найкращий друг приїхав до мене з Канади, і я радів кожному дню разом із ним. Ми поїхали в Карпати. Спочатку я трохи хвилювався через погоду, бо прогноз був поганий. Але на другий день небо стало чистим, і ми були в захваті від краєвидів. Увечері ми сиділи біля вогнища, і я почувався зовсім спокійним. Коли друг поїхав, мені було сумно. Я досі сумую за тими днями, але пишаюся тим, що ми нарешті зустрілися.';
const MILD = 'mild|suave|弱', STRONG = 'very strong|muy fuerte|很强';

const B1: Lesson = {
  slug: 'emotions', level: 'B1', audio: 'vocab-b1-emotions', deco: 'Е', title: 'Я такий радий тебе бачити!', tab: 'Емоції',
  sub: 'Emotions and feelings: adjectives, verbs and the cases they need|Emociones y sentimientos: adjetivos, verbos y los casos que rigen|情绪和感受：形容词、动词及其支配的格', topic: 'People|Personas|人',
  meta: ['12 adjectives + 10 verbs|12 adjetivos + 10 verbos|12 个形容词 + 10 个动词', '6 exercises|6 ejercicios|6 个练习', '≈ 75 min', 'Topic · People and relationships|Tema · Personas y relaciones|主题 · 人与人际关系'],
  metaTitle: 'Emotions in Ukrainian: adjectives and verbs of feeling – B1|Las emociones en ucraniano: adjetivos y verbos de sentimiento – B1|乌克兰语情绪表达：形容词和情感动词 – B1',
  metaDesc: 'Talk about feelings in Ukrainian: 12 emotion adjectives with pictures, verbs of feeling with their cases, «мені сумно» and 6 exercises.|Habla de tus sentimientos en ucraniano: 12 adjetivos con imágenes, verbos de sentimiento con sus casos, «мені сумно» y 6 ejercicios.|用乌克兰语谈论感受：12 个带图的情绪形容词、情感动词及其支配的格、«мені сумно» 和 6 个练习。',
  info: 'faces',
  cards: FACES.map(([m, f, tr, spec], i) => ({ id: 'f' + i, uk: m, uk2: f, tr, pic: face(spec), code: 'W' + pad(i + 1) })),
  extra: [],
  rule: [
    { h: 'Verbs of feeling and their cases|Verbos de sentimiento y sus casos|情感动词及其支配的格', wide: true, lines: [
      { table: { heads: ['Verb|Verbo|动词', 'Question · case|Pregunta · caso|问题 · 格', 'Example|Ejemplo|例句'], rows: VERBS.map(([uk, q, ex], i) => ({ uk, q, ex, code: 'V' + pad(i + 1) })) } },
      { tip: '<b>Tip for English speakers:</b> no preposition after <b>боятися</b> – “afraid <u>of</u> dogs” is simply <b>боятися собак</b>. “Angry <u>with</u> someone” is <b>сердитися на</b> + accusative.|<b>Consejo para hispanohablantes:</b> después de <b>боятися</b> no hay preposición – «tener miedo <u>de</u> los perros» es <b>боятися собак</b>. «Enfadarse <u>con</u> alguien» es <b>сердитися на</b> + acusativo.|<b>给中文母语者的提示：</b><b>боятися</b> 后面不加前置词 – “怕狗”就是 <b>боятися собак</b>。“生某人的气”是 <b>сердитися на</b> + 宾格。' }] },
    { h: 'Я сумна or мені сумно?|¿Я сумна o мені сумно?|Я сумна 还是 мені сумно？', lines: [
      { p: 'Both are correct. The adjective describes <i>you</i>; the <b>-о</b> form with the dative describes how you feel right now:|Las dos son correctas. El adjetivo te describe <i>a ti</i>; la forma en <b>-о</b> con dativo describe cómo te sientes ahora (como «me da pena»):|两种都对。形容词描述<i>你这个人</i>的状态；与格 + <b>-о</b> 形式描述你此刻的感受：' },
      { uk: 'Я сумна. · Мені сумно.' }, { uk: 'Мені страшно / соромно / нудно.', tr: 'I feel scared / ashamed / bored.|Tengo miedo / me da vergüenza / me aburro.|我害怕 / 我羞愧 / 我无聊。' }] },
    { h: 'Agree the adjective|Concordancia del adjetivo|形容词的一致', lines: [
      { uk: 'Він щасливий. Вона щаслива. Вони щасливі.' },
      { p: 'All twelve adjectives follow this pattern: <b>-ий / -а / -і</b>.|Los doce adjetivos siguen este modelo: <b>-ий / -а / -і</b>.|这 12 个形容词都按这个规律变化：<b>-ий / -а / -і</b>。' }] },
  ],
  exercises: [
    { kind: 'faces', title: 'Who feels what?|¿Quién siente qué?|谁是什么感受？', instr: 'Look at the face and choose the word.|Mira la cara y elige la palabra.|看表情，选出对应的词。' },
    { kind: 'mcq', title: 'How do they feel?|¿Cómo se sienten?|他们感觉怎样？', instr: 'Read the situation. Choose the word with the right meaning and the right form.|Lee la situación. Elige la palabra con el significado y la forma correctos.|阅读情境，选出意思和形式都正确的词。', qs: [
      { q: 'Андрій працював 12 годин без перерви. Він дуже…', o: ['втомлений', 'втомлена', 'спокійний'], why: 'Андрій is masculine → втомлений. After 12 hours without a break he is tired, not calm.|Андрій es masculino → втомлений. Tras 12 horas sin descanso está cansado, no tranquilo.|Андрій 是阳性 → втомлений。连续工作 12 小时，他很累，而不是平静。' },
      { q: 'Марта чекала на подругу годину, а та не прийшла. Марта…', o: ['розчарована', 'розчарований', 'задоволена'], why: 'Марта is feminine → розчарована (disappointed).|Марта es femenino → розчарована (decepcionada).|Марта 是阴性 → розчарована（失望）。' },
      { q: 'Завтра в Олега важлива співбесіда. Він…', o: ['знервований', 'знервована', 'задоволений'], why: 'Before an important interview Олег is nervous: знервований.|Antes de una entrevista importante Олег está nervioso: знервований.|重要面试前 Олег 很紧张：знервований。' },
      { q: 'Уночі хтось постукав у вікно. Діти…', o: ['налякані', 'наляканий', 'задоволені'], why: 'Діти is plural → налякані.|Діти es plural → налякані.|Діти 是复数 → налякані。' },
      { q: 'Колега забув привітати Ірину з днем народження. Ірина…', o: ['ображена', 'ображений', 'щаслива'], why: 'Feminine → ображена. The verb: Ірина ображається на колегу (на + Зн. в.).|Femenino → ображена. El verbo: Ірина ображається на колегу (на + acusativo).|阴性 → ображена。动词：Ірина ображається на колегу（на + 宾格）。' },
      { q: 'У квітні раптом випав сніг. Усі були…', o: ['здивовані', 'здивований', 'втомлені'], why: 'Усі (everyone) is plural → здивовані. Snow in April is a surprise.|Усі (todos) es plural → здивовані. Nieve en abril es una sorpresa.|Усі（大家）是复数 → здивовані。四月下雪令人惊讶。' },
      { q: 'Ти розлив каву на сорочку директора. Тобі…', o: ['соромно', 'сором', 'соромний'], why: 'Dative + -о form: тобі соромно – you feel ashamed.|Dativo + forma en -о: тобі соромно – te da vergüenza.|与格 + -о 形式：тобі соромно – 你感到羞愧。' },
      { q: 'Нарешті відпустка! Ми…', o: ['щасливі', 'щаслива', 'сумні'], why: 'Ми → plural form щасливі.|Ми → forma plural щасливі.|Ми → 复数形式 щасливі。' }] },
    { kind: 'mcq', title: 'Verb + case|Verbo + caso|动词 + 格', instr: 'Choose the correct form.|Elige la forma correcta.|选出正确形式。', qs: [
      { q: 'Діти радіють ___.', o: ['снігу', 'сніг', 'снігом'], why: 'радіти чому? → dative: снігу.|радіти чому? → dativo: снігу.|радіти чому? → 与格：снігу。' },
      { q: 'Я дуже сумую за ___.', o: ['домом', 'дому', 'дім'], why: 'сумувати за ким? за чим? → за + instrumental: за домом.|сумувати за ким? за чим? → за + instrumental: за домом.|сумувати за ким? за чим? → за + 工具格：за домом。' },
      { q: 'Не сердься на ___!', o: ['мене', 'мені', 'мною'], why: 'сердитися на кого? → на + accusative: на мене.|сердитися на кого? → на + acusativo: на мене.|сердитися на кого? → на + 宾格：на мене。' },
      { q: 'Моя сестра боїться ___.', o: ['собак', 'собакам', 'собаками'], why: 'боятися кого? чого? → genitive, no preposition: собак.|боятися кого? чого? → genitivo, sin preposición: собак.|боятися кого? чого? → 属格，不用前置词：собак。' },
      { q: 'Батьки пишаються ___.', o: ['сином', 'сина', 'синові'], why: 'пишатися ким? → instrumental: сином.|пишатися ким? → instrumental: сином.|пишатися ким? → 工具格：сином。' },
      { q: 'Ми здивувалися ___.', o: ['новині', 'новину', 'новиною'], why: 'дивуватися чому? → dative: новині.|дивуватися чому? → dativo: новині.|дивуватися чому? → 与格：новині。' },
      { q: 'Він хвилюється через ___.', o: ['іспит', 'іспиту', 'іспитом'], why: 'через + accusative: через іспит.|через + acusativo: через іспит.|через + 宾格：через іспит。' },
      { q: 'Вона образилася на ___.', o: ['друга', 'другові', 'другом'], why: 'ображатися на кого? → на + accusative; for a male person the accusative looks like the genitive: друга.|ображатися на кого? → на + acusativo; para personas masculinas el acusativo coincide con el genitivo: друга.|ображатися на кого? → на + 宾格；指男性的人时，宾格与属格同形：друга。' }] },
    { kind: 'family', title: 'Word families|Familias de palabras|同根词', instr: 'Fill in the missing words.|Completa las palabras que faltan.|填写缺少的词。',
      heads: ['Noun|Sustantivo|名词', 'Verb|Verbo|动词', 'Adjective|Adjetivo|形容词'],
      rows: [['радість', ['радіти'], ['радісний']], [['сум'], ['сумувати'], 'сумний'], [['здивування'], 'дивуватися', ['здивований']],
        ['втома', ['втомлюватися', 'втомитися'], ['втомлений']], ['хвилювання', ['хвилюватися'], ['схвильований', 'стривожений']], [['страх'], 'боятися', ['наляканий', 'переляканий']]] },
    { kind: 'order', title: 'How strong is it?|¿Cuánta intensidad?|有多强烈？', instr: 'Put the words in order, from mild to very strong.|Ordena las palabras de más suave a más fuerte.|按从弱到强排序。', sets: [
      { t: 'Anger|Enfado|愤怒', from: MILD, to: STRONG, i: ['незадоволений', 'роздратований', 'злий', 'лютий'], why: 'лютий = furious. Yes, it is also the name of February.|лютий = furioso. Sí, también es el nombre de febrero.|лютий 意思是“暴怒的”，同时也是“二月”的名字。' },
      { t: 'Fear|Miedo|恐惧', from: MILD, to: STRONG, i: ['стривожений', 'наляканий', 'в жаху'], why: 'бути в жаху = to be horrified.|бути в жаху = estar horrorizado.|бути в жаху 意思是“惊恐万分”。' },
      { t: 'Joy|Alegría|喜悦', from: MILD, to: STRONG, i: ['задоволений', 'радий', 'щасливий', 'у захваті'], why: 'бути в захваті = to be thrilled.|бути в захваті = estar encantado.|бути в захваті 意思是“欣喜若狂”。' }] },
    { kind: 'write', title: 'Write about a day|Escribe sobre un día|写一写某一天', instr: 'Write, then tick the checklist.|Escribe y revisa la lista.|写完后对照清单检查。',
      task: 'Опиши день, коли ти був (була) дуже щасливий (щаслива) або дуже злий (зла).', taskTr: 'Describe a day when you were very happy or very angry. 80–120 words.|Describe un día en que estuviste muy feliz o muy enfadado/a. 80–120 palabras.|描述你非常开心或非常生气的一天。80–120 个词。', ph: 'Минулого літа…', min: 80, max: 120,
      checks: [
        { t: 'at least 3 different emotion adjectives|al menos 3 adjetivos de emoción distintos|至少 3 个不同的情绪形容词', any: ['щаслив', 'сумн', 'серди', 'здивован', 'налякан', 'втомлен', 'знервован', 'спокійн', 'розчарован', 'ображен', 'задоволен', 'збентежен', ' рад', 'злий', ' зла ', 'лют'], n: 3 },
        { t: 'at least 2 verbs of feeling (радіти, боятися, сумувати…)|al menos 2 verbos de sentimiento (радіти, боятися, сумувати…)|至少 2 个情感动词（радіти、боятися、сумувати…）', any: ['раді', 'сумува', 'сумую', 'сердив', 'сердил', 'серджу', 'боя', 'бої', 'пиша', 'хвилю', 'дивув', 'ображ', 'сором', 'захоплю'], n: 2 },
        { t: 'a linking word: бо, тому що, коли|un conector: бо, тому що, коли|一个连接词：бо、тому що、коли', re: ' (бо|тому що|коли) ' },
        { t: 'мені + -о form (мені сумно, мені страшно…)|мені + forma en -о (мені сумно, мені страшно…)|мені + -о 形式（мені сумно、мені страшно…）', re: ' мені (було )?(сумно|страшно|соромно|нудно|весело|спокійно|радісно|прикро) ' },
        { t: '80 words or more|80 palabras o más|80 个词以上', words: 80 }],
      model: B1_MODEL, code: 'T01' },
  ],
  ws: ['Poster: 12 emotions, he – she (Track 01)|Póster: 12 emociones, él – ella (pista 01)|海报：12 种情绪，他 – 她（音轨 01）', '24 emotion cards for charades|24 tarjetas de emociones para mímica|24 张情绪卡，用于比划猜词',
    'Verbs + case: table (Track 02) and 10 sentences|Verbos + caso: tabla (pista 02) y 10 frases|动词 + 格：表格（音轨 02）和 10 个句子', 'Situation cards for role-play and «мені + -о»|Tarjetas de situaciones para juegos de rol y «мені + -о»|角色扮演情境卡和 «мені + -о»',
    'Idioms of emotion: бути на сьомому небі and more|Expresiones de emoción: бути на сьомому небі y más|情绪习语：бути на сьомому небі 等', 'Picture story: write what happened|Historia en imágenes: cuenta qué pasó|看图写故事',
    'Word families and how strong is it?|Familias de palabras e intensidad|同根词和情绪强度', 'A letter to an advice column: read and reply|Carta a un consultorio: lee y responde|给咨询专栏的信：阅读并回信',
    '12 discussion cards and a mood diary|12 tarjetas de conversación y un diario de emociones|12 张讨论卡和情绪日记', 'Writing task with a self-check list|Tarea de escritura con lista de autoevaluación|写作任务和自评清单', 'Answer key|Soluciones|答案'],
  tn: [
    ['Goals|Objetivos|目标', 'Describe feelings; use verbs of feeling with the right case; choose between «я сумна» and «мені сумно».|Describir sentimientos; usar los verbos de sentimiento con el caso correcto; elegir entre «я сумна» y «мені сумно».|描述感受；正确使用情感动词的格；区分 «я сумна» 和 «мені сумно»。'],
    ['Before|Antes|学前要求', 'All cases in the singular (A2).|Todos los casos en singular (A2).|单数各格（A2）。'],
    ['In class|En clase|课堂活动', 'Charades with the face cards: one learner shows an emotion, the group guesses with the right gender. Exercise 2 works as role-play.|Mímica con las tarjetas de caras: un alumno muestra una emoción y el grupo la adivina con el género correcto. El ejercicio 2 funciona como juego de rol.|用表情卡玩比划猜词：一人表演情绪，其他人用正确的性猜出来。练习 2 可做角色扮演。'],
    ['Watch for|Atención a|注意', '*боятися від, *сердитися з – calques from other languages.|*боятися від, *сердитися з – calcos de otras lenguas.|*боятися від、*сердитися з – 受其他语言影响的错误。'],
  ],
  rec: [['T', 'Model text', [B1_MODEL]]],
};

export const VOCAB: Lesson[] = [A1, A2, B1];

/**
 * Recording list for a lesson, in the order of recording.
 * One file per block (e.g. vocab-a1-house_W.wav) with 2 s pauses; fragments become W01.mp3, W02.mp3…
 */
export function recordingList(l: Lesson): [string, string, string[]][] {
  const blocks: [string, string, string[]][] = [];
  blocks.push(['W', l.level === 'B1' ? 'Adjectives (he – she)' : 'Words', l.cards.map((c) => (c.uk2 ? `${c.uk} – ${c.uk2}` : c.uk))]);
  if (l.extra.length) blocks.push(['X', 'Also useful', l.extra.map((e) => e[0])]);
  if (l.scale) blocks.push(['S', 'Example sentences', l.scale.map((s) => s.ex)]);
  const lines = l.rule.flatMap((b) => b.lines);
  const phrases = lines.flatMap((x) => ('code' in x && x.code ? [x.uk] : []));
  if (phrases.length) blocks.push(['P', 'Phrases', phrases]);
  const table = lines.find((x) => 'table' in x) as { table: { rows: { ex: string }[] } } | undefined;
  if (table) blocks.push(['V', 'Verb examples', table.table.rows.map((r) => r.ex)]);
  blocks.push(...l.rec);
  const order = ['W', 'X', 'F', 'S', 'P', 'V', 'Q', 'T'];
  return blocks.sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]));
}
