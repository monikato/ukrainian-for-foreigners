// Lesson A0.1 «Український алфавіт». Ukrainian text follows the project text rules:
// en dash – with spaces, stress mark U+0301 after the Cyrillic vowel, apostrophe ʼ (U+02BC).
// Strings with "|" are EN|ES|ZH.
export { LETTERS, WORDS_BY_LETTER } from './alphabet-gen';
import { WORDS_BY_LETTER as WBL } from './alphabet-gen';

export const SYL_VOWELS = ['а', 'о', 'у', 'е', 'и', 'і'];
export const SYL_CONS = ['м', 'н', 'л', 'р', 'д', 'т', 'б', 'п', 'в', 'к', 'с', 'ш'];

export const CHAINS: { text: string; note: string }[] = [
  { text: 'ми – ри – ди – ти – би – ви', note: 'И row|fila de И|И 行' },
  { text: 'мі – рі – ді – ті – бі – ві', note: 'І row: compare with line 1|fila de І: compárala con la 1|І 行：与第 1 行对比' },
  { text: 'ма – мо – му – ме – ми – мі', note: 'one consonant, all vowels|una consonante, todas las vocales|同一辅音配所有元音' },
  { text: 'ра – ро – ру – ре – ри – рі', note: 'rolled Р with every vowel|Р vibrante con cada vocal|颤音 Р 配每个元音' },
  { text: 'га – го – гу · ха – хо – ху · ґа – ґо – ґу', note: 'Г, Х, Ґ side by side|Г, Х, Ґ juntas|Г、Х、Ґ 对比' },
  { text: 'ша – шо – шу · ча – чо – чу · ща – що – щу', note: 'Ш, Ч, Щ|Ш, Ч, Щ|Ш、Ч、Щ' },
  { text: 'жа – жо – жу · за – зо – зу · ца – цо – цу', note: 'Ж, З, Ц|Ж, З, Ц|Ж、З、Ц' },
  { text: 'ма́-ма · та́-то · во-да́ · ка́-ва · ри́-нок', note: 'first real words|primeras palabras|第一批单词' },
];

/* ---------- Audio ----------
 * The speaker records one file per block (A…H) in the order below; the files are then cut at the pauses
 * and saved as /audio/a0-1/<block><nn>.mp3, e.g. B15.mp3 = ка́ва. A recording that is not in
 * public/audio yet is simply shown as text with a note (see audioIndex in the lesson page).
 */
const letterNames = 'а бе ве ге ґе де е є же зе и і ї йот ка ел ем ен о пе ер ес те у еф ха це че ша ща мʼякий_знак ю я'.split(' ');
const keyWords = 'адре́са банк вода́ гро́ші ґа́нок дім екза́мен Євро́па життя́ зарпла́та ри́нок імʼя́ ї́жа йо́гурт ка́ва лі́кар мі́сто ніч о́фіс пра́ця ра́нок сло́во таксі́ уро́к фільм хліб ціна́ час шко́ла ща́стя день юри́ст я́блуко'.split(' ');
const syllables = [...SYL_CONS.flatMap((c) => SYL_VOWELS.map((v) => c + v)), 'га', 'ха', 'ґа', 'ща', 'жа', 'за', 'ца', 'ча'];
const blockF = 'ня лю тя ля дю ся кін кінь лук люк дим дім бик бік'.split(' ');
const blockG = 'пʼять мʼя́со сімʼя́ пʼю бʼю мʼя́та вʼїзд пі́рʼя курʼє́р компʼю́тер інтервʼю́ лю́ди тюльпа́н дя́дько Тетя́на мʼяч ля́лька рюкза́к'.split(' ');
const blockH = 'ме́тро ка́са апте́ка вхід ви́хід туале́т по́шта рестора́н'.split(' ');

const strip = (s: string) => s.normalize('NFC').replace(/́/g, '').toLowerCase();
const AUDIO = new Map<string, string>();
const add = (block: string, list: string[]) => list.forEach((w, i) => {
  const k = strip(w.replace(/_/g, ' '));
  if (!AUDIO.has(k)) AUDIO.set(k, block + String(i + 1).padStart(2, '0'));
});

// Block E: every word of the "words by letter" table except those already in block B; Київ once.
const inB = new Set(keyWords.map(strip));
const blockE: string[] = [];
for (const row of WBL) for (const w of row.slice(1)) {
  const uk = w.split('|')[0];
  if (!inB.has(strip(uk)) && !blockE.some((x) => strip(x) === strip(uk))) blockE.push(uk);
}
// letter names are keyed "letter:<Л>" so that "е" (letter name) does not clash with other entries
letterNames.forEach((n, i) => AUDIO.set('letter:' + i, 'A' + String(i + 1).padStart(2, '0')));
add('B', keyWords);
add('C', syllables);
add('D', CHAINS.map((c) => c.text));
add('E', blockE);
add('F', blockF);
add('G', blockG);
add('H', blockH);

/** Audio id for a Ukrainian text, e.g. "ка́ва" -> "B15". */
export const audioId = (text: string) => AUDIO.get(strip(text));
export const letterAudioId = (index: number) => AUDIO.get('letter:' + index);
/** Everything the speaker has to record, in order: used for the recording checklist. */
export const RECORDING_LIST = { A: letterNames, B: keyWords, C: syllables, D: CHAINS.map((c) => c.text), E: blockE, F: blockF, G: blockG, H: blockH };

/* ---------- Exercises ---------- */
export type Item =
  | { kind: 'choice'; audio?: string; show: string; hideUntilAnswered?: boolean; options: { label: string; uk?: boolean }[]; correct: number; explain: string; after?: string }
  | { kind: 'build'; audio?: string; target: string; tr: string };

export interface Part { title?: string; question?: string; items?: Item[]; say?: string[]; sayTitle?: string; sayText?: string }
export interface Exercise { id: string; title: string; teaser: string; rule?: string; ruleTitle?: string; parts: Part[] }

const yesNo = (a: string, b: string) => [{ label: a }, { label: b }];

// 1. True friend or false friend? [letter, isTrue, latin look-alike, sound, word, translation]
const friends: [string, boolean, string, string, string, string][] = [
  ['Н', false, 'H', 'n', 'ніч', 'night|noche|夜晚'],
  ['А', true, 'A', 'a', 'ма́ма', 'mom|mamá|妈妈'],
  ['Р', false, 'P', 'r', 'ра́нок', 'morning|mañana|早晨'],
  ['К', true, 'K', 'k', 'ка́ва', 'coffee|café|咖啡'],
  ['В', false, 'B', 'v', 'вода́', 'water|agua|水'],
  ['О', true, 'O', 'o', 'о́фіс', 'office|oficina|办公室'],
  ['С', false, 'C', 's', 'сло́во', 'word|palabra|词'],
  ['Т', true, 'T', 't', 'таксі́', 'taxi|taxi|出租车'],
  ['У', false, 'Y', 'u', 'уро́к', 'lesson|clase|课'],
  ['М', true, 'M', 'm', 'мі́сто', 'city|ciudad|城市'],
  ['Х', false, 'X', 'kh', 'хліб', 'bread|pan|面包'],
  ['Е', true, 'E', 'e', 'екза́мен', 'exam|examen|考试'],
  ['І', true, 'I', 'i', 'імʼя́', 'name|nombre|名字'],
];
const friendExplain = ([l, ok, lat, snd, w, tr]: (typeof friends)[number]) => {
  const t = tr.split('|');
  return ok
    ? `${l} looks like ${lat} and sounds [${snd}]. ${w} – ${t[0]}|${l} se parece a ${lat} y suena [${snd}]. ${w} – ${t[1]}|${l} 像 ${lat}，读 [${snd}]。${w} – ${t[2]}`
    : `${l} looks like ${lat}, but sounds [${snd}]. ${w} – ${t[0]}|${l} se parece a ${lat}, pero suena [${snd}]. ${w} – ${t[1]}|${l} 像 ${lat}，但读 [${snd}]。${w} – ${t[2]}`;
};

const softQ: [string, 0 | 1, string][] = [
  ['на', 0, 'А does not soften Н.|La А no ablanda la Н.|А 不使 Н 变软。'],
  ['ня', 1, 'Я softens Н.|La Я ablanda la Н.|Я 使 Н 变软。'],
  ['лу', 0, 'У does not soften Л.|La У no ablanda la Л.|У 不使 Л 变软。'],
  ['лю', 1, 'Ю softens Л.|La Ю ablanda la Л.|Ю 使 Л 变软。'],
  ['та', 0, 'А does not soften Т.|La А no ablanda la Т.|А 不使 Т 变软。'],
  ['тя', 1, 'Я softens Т.|La Я ablanda la Т.|Я 使 Т 变软。'],
  ['си', 0, 'И does not soften С.|La И no ablanda la С.|И 不使 С 变软。'],
  ['сі', 1, 'І softens С.|La І ablanda la С.|І 使 С 变软。'],
  ['кін', 0, 'No Ь at the end: hard Н.|Sin Ь al final: Н dura.|词尾没有 Ь：Н 是硬音。'],
  ['кінь', 1, 'Ь softens Н. кінь – horse.|La Ь ablanda la Н. кінь – caballo.|Ь 使 Н 变软。кінь – 马。'],
];

// [hard, soft, translation hard, translation soft, which one is played: 0 hard / 1 soft]
const pairs: [string, string, string, string, 0 | 1][] = [
  ['лук', 'люк', 'onion|cebolla|洋葱', 'hatch|escotilla|舱口', 1],
  ['дим', 'дім', 'smoke|humo|烟', 'home|casa|家', 0],
  ['кін', 'кінь', 'stake|apuesta|赌注', 'horse|caballo|马', 1],
  ['бик', 'бік', 'bull|toro|公牛', 'side|lado|侧面', 0],
];

const apoQ: [string, 0 | 1, string][] = [
  ['мʼя́со', 0, 'Apostrophe: [m-ya-so].|Apóstrofo: [m-ya-so].|撇号：[m-ya-so]。'],
  ['лю́ди', 1, 'Ю softens Л: no [y].|La Ю ablanda la Л: sin [y].|Ю 使 Л 变软：没有 [y]。'],
  ['пʼять', 0, 'Apostrophe: [p-yat].|Apóstrofo: [p-yat].|撇号：[p-yat]。'],
  ['ряд', 1, 'Я softens Р: no [y].|La Я ablanda la Р: sin [y].|Я 使 Р 变软：没有 [y]。'],
  ['сімʼя́', 0, 'Apostrophe: [sim-ya].|Apóstrofo: [sim-ya].|撇号：[sim-ya]。'],
  ['тюльпа́н', 1, 'Ю softens Т: no [y].|La Ю ablanda la Т: sin [y].|Ю 使 Т 变软：没有 [y]。'],
  ['курʼє́р', 0, 'Apostrophe: [kur-yer].|Apóstrofo: [kur-yer].|撇号：[kur-yer]。'],
  ['дя́дько', 1, 'Я softens Д: no [y].|La Я ablanda la Д: sin [y].|Я 使 Д 变软：没有 [y]。'],
  ['компʼю́тер', 0, 'Apostrophe: [komp-yu-ter].|Apóstrofo: [komp-yu-ter].|撇号：[komp-yu-ter]。'],
  ['Тетя́на', 1, 'Я softens Т: no [y].|La Я ablanda la Т: sin [y].|Я 使 Т 变软：没有 [y]。'],
];

const lip = (l: string) => `${l} is a lip sound: apostrophe.|${l} es labial: apóstrofo.|${l} 是唇音：要写撇号。`;
const spell: [string, string, 0 | 1, string][] = [
  ['пʼять', 'пять', 0, lip('П')],
  ['мʼяч', 'мяч', 0, lip('М')],
  ['бʼю', 'бю', 0, lip('Б')],
  ['сімʼя́', 'сімя́', 0, lip('М')],
  ['лʼя́лька', 'ля́лька', 1, 'Л is not a lip sound: no apostrophe.|Л no es labial: sin apóstrofo.|Л 不是唇音：不写撇号。'],
  ['рʼюкза́к', 'рюкза́к', 1, 'Р takes an apostrophe only at the end of a syllable: пі́рʼя, but рюкза́к.|Р lleva apóstrofo solo al final de sílaba: пі́рʼя, pero рюкза́к.|Р 只有在音节末尾时才写撇号：пі́рʼя，但 рюкза́к。'],
];

// [what is played, options, correct index, explanation]
const GXG = ['Г', 'Х', 'Ґ'];
const choose: [string, string[], number, string][] = [
  ['га', GXG, 0, 'Г is a voiced, breathy [h]: га.|Г es una «j» suave y sonora: га.|Г 是浊的 h：га。'],
  ['ха', GXG, 1, 'Х is [kh], like ch in loch: ха.|Х suena como la «j» de «jamón»: ха.|Х 读 [kh]，像拼音 h：ха。'],
  ['ґа', GXG, 2, 'Ґ is a hard [g], as in go: ґа.|Ґ es una «g» dura, como en «gato»: ґа.|Ґ 是硬的 g，像英语 go：ґа。'],
  ['и', ['И', 'І'], 0, 'И is short, between i and e. І would be a clear ee.|И es breve, entre «i» y «e». І sería una «i» clara.|И 短促，介于 i 和 e 之间；І 是清楚的 i。'],
  ['ща', ['Ш', 'Щ'], 1, 'Щ is [shch]: sh + ch together.|Щ es «sh» + «ch» juntos.|Щ 是 sh + ch 连读。'],
  ['жа', ['Ж', 'Ш'], 0, 'Ж is voiced, like s in pleasure. Ш is voiceless.|Ж es sonora, como la «y» argentina. Ш es sorda.|Ж 是浊音，像拼音 r；Ш 是清音。'],
  ['за', ['З', 'С'], 0, 'З is a buzzing [z]. С is [s].|З es una «s» sonora: zzz. С es «s».|З 是浊音 z；С 是 s。'],
  ['ча', ['Ц', 'Ч'], 1, 'Ч is [ch], as in chip. Ц is [ts].|Ч es «ch», como en «chico». Ц es [ts].|Ч 读 [ch]，像拼音 zh；Ц 读 [ts]。'],
  ['є', ['Є', 'Е'], 0, 'Є is two sounds: [y] + [e]. Е is just [e].|Є son dos sonidos: [y] + [e]. Е es solo [e].|Є 是两个音：[y] + [e]；Е 只是 [e]。'],
  ['ї', ['Ї', 'І'], 0, 'Ї is always [yi]. І is just [i].|Ї siempre es [yi]. І es solo [i].|Ї 总是读 [yi]；І 只读 [i]。'],
];
const letterIndex = (l: string) => ['а','б','в','г','ґ','д','е','є','ж','з','и','і','ї','й','к','л','м','н','о','п','р','с','т','у','ф','х','ц','ч','ш','щ','ь','ю','я'].indexOf(l);

const build: [string, string][] = [
  ['ка́ва', 'coffee|café|咖啡'], ['хліб', 'bread|pan|面包'], ['ща́стя', 'happiness|felicidad|幸福'], ['життя́', 'life|vida|生活'],
  ['ї́жа', 'food|comida|食物'], ['день', 'day|día|天'], ['імʼя́', 'name|nombre|名字'], ['я́блуко', 'apple|manzana|苹果'],
];

// [sign, reading, translation]
const signs: [string, string, string][] = [
  ['МЕТРО', 'metro', 'metro|metro|地铁'],
  ['КАСА', 'kasa', 'ticket office|taquilla|售票处'],
  ['АПТЕКА', 'apteka', 'pharmacy|farmacia|药店'],
  ['ВХІД', 'vkhid', 'entrance|entrada|入口'],
  ['ВИХІД', 'vykhid', 'exit|salida|出口'],
  ['ТУАЛЕТ', 'tualet', 'toilet|aseos|厕所'],
  ['ПОШТА', 'poshta', 'post office|correos|邮局'],
  ['РЕСТОРАН', 'restoran', 'restaurant|restaurante|餐厅'],
];
// wrong options for each sign (indexes into signs): ВХІД and ВИХІД are shown together on purpose
const signWrong = [[2, 7], [6, 0], [7, 1], [4, 5], [3, 6], [1, 2], [0, 3], [5, 4]];
const signOrder = [[0, 1, 2], [1, 0, 2], [2, 0, 1], [1, 2, 0], [0, 2, 1], [2, 1, 0], [0, 1, 2], [1, 0, 2]];

export const EXERCISES: Exercise[] = [
  {
    id: 'friends',
    title: 'True friend or false friend?|¿Amigo verdadero o falso amigo?|真朋友还是假朋友？',
    teaser: '13 look-alike letters.|13 letras parecidas a las latinas.|13 个长得像拉丁字母的字母。',
    parts: [{
      question: 'Does this letter sound like the Latin letter it looks like?|¿Esta letra suena como la letra latina a la que se parece?|这个字母的读音和它长得像的拉丁字母一样吗？',
      items: friends.map((f) => ({
        kind: 'choice', show: f[0], audio: undefined,
        options: yesNo('True friend|Amigo verdadero|真朋友', 'False friend|Falso amigo|假朋友'),
        correct: f[1] ? 0 : 1, explain: friendExplain(f), after: f[4],
      })),
    }],
  },
  {
    id: 'hard-soft',
    title: 'Hard and soft sounds|Sonidos duros y blandos|硬音和软音',
    teaser: 'на – ня, лук – люк: hear the difference.|на – ня, лук – люк: oye la diferencia.|на – ня，лук – люк：听出区别。',
    ruleTitle: 'Hard and soft sounds|Sonidos duros y blandos|硬音和软音',
    rule: 'The consonants Д, Т, З, С, Ц, Л, Н can be hard or soft. They become soft before Я, Ю, Є, І and before Ь. A soft consonant sounds as if you say a short [y] together with it: the middle of the tongue rises to the roof of the mouth. лук and люк are different words!|Las consonantes Д, Т, З, С, Ц, Л, Н pueden ser duras o blandas. Se ablandan delante de Я, Ю, Є, І y delante de Ь: la parte media de la lengua sube hacia el paladar, como si dijeras una [y] breve a la vez. ¡лук y люк son palabras distintas!|辅音 Д、Т、З、С、Ц、Л、Н 有硬音和软音。在 Я、Ю、Є、І 和 Ь 前面变成软音：舌面中部抬向上颚，好像同时发一个短的 [y]。лук 和 люк 是不同的词！',
    parts: [
      {
        title: 'A. Hard or soft?|A. ¿Duro o blando?|A. 硬音还是软音？',
        question: 'Listen. Is the consonant hard or soft?|Escucha. ¿La consonante es dura o blanda?|听一听：这个辅音是硬音还是软音？',
        items: softQ.map(([s, c, e]) => ({ kind: 'choice', show: s, hideUntilAnswered: true, options: yesNo('Hard|Dura|硬音', 'Soft|Blanda|软音'), correct: c, explain: e })),
      },
      {
        title: 'B. Which word do you hear?|B. ¿Qué palabra oyes?|B. 你听到的是哪个词？',
        question: 'Listen and choose the word.|Escucha y elige la palabra.|听一听，选出你听到的词。',
        items: pairs.map(([h, s, th, ts, k]) => {
          const heard = k ? s : h;
          return {
            kind: 'choice', show: heard, hideUntilAnswered: true,
            options: [{ label: `${h}|${h}|${h}`, uk: true }, { label: `${s}|${s}|${s}`, uk: true }],
            correct: k,
            explain: k
              ? `${s} – ${ts.split('|')[0]}. Soft: compare ${h} – ${th.split('|')[0]}.|${s} – ${ts.split('|')[1]}. Blanda: compara con ${h} – ${th.split('|')[1]}.|${s} – ${ts.split('|')[2]}。软音；对比 ${h} – ${th.split('|')[2]}。`
              : `${h} – ${th.split('|')[0]}. Hard: compare ${s} – ${ts.split('|')[0]}.|${h} – ${th.split('|')[1]}. Dura: compara con ${s} – ${ts.split('|')[1]}.|${h} – ${th.split('|')[2]}。硬音；对比 ${s} – ${ts.split('|')[2]}。`,
          } as Item;
        }),
      },
      {
        sayTitle: 'C. Say it|C. Dilo|C. 说一说',
        sayText: 'Listen, record yourself and compare. First hard, then soft.|Escucha, grábate y compara. Primero la dura, luego la blanda.|听、录音、对比。先读硬音，再读软音。',
        say: ['на – ня', 'ла – ля', 'та – тя', 'ду – дю', 'са – ся', 'лук – люк', 'кін – кінь'],
      },
    ],
  },
  {
    id: 'apostrophe',
    title: 'Я, Ю, Є, Ї after the apostrophe|Я, Ю, Є, Ї después del apóstrofo|撇号后的 Я、Ю、Є、Ї',
    teaser: 'мʼя́со, пʼять, сімʼя́: do you hear [y]?|мʼя́со, пʼять, сімʼя́: ¿oyes la [y]?|мʼя́со、пʼять、сімʼя́：你听到 [y] 了吗？',
    ruleTitle: 'Я, Ю, Є, Ї after the apostrophe ʼ|Я, Ю, Є, Ї después del apóstrofo ʼ|撇号 ʼ 后的 Я、Ю、Є、Ї',
    rule: 'After Б, П, В, М, Ф and after Р at the end of a syllable, we write an apostrophe ʼ before Я, Ю, Є, Ї. The consonant stays hard, and you hear a clear [y]: мʼя́со = [m-ya-so]. Without an apostrophe, Я, Ю, Є just soften the consonant: ряд – no [y].|Después de Б, П, В, М, Ф y de Р al final de sílaba se escribe un apóstrofo ʼ delante de Я, Ю, Є, Ї. La consonante sigue dura y se oye una [y] clara: мʼя́со = [m-ya-so]. Sin apóstrofo, Я, Ю, Є solo ablandan la consonante: ряд – sin [y].|在 Б、П、В、М、Ф 以及音节末尾的 Р 后面，Я、Ю、Є、Ї 前要写撇号 ʼ。辅音保持硬音，能清楚听到 [y]：мʼя́со = [m-ya-so]。没有撇号时，Я、Ю、Є 只使辅音变软：ряд – 没有 [y]。',
    parts: [
      {
        sayTitle: 'A. Listen and repeat|A. Escucha y repite|A. 听并跟读',
        sayText: 'Record yourself and compare. Make the [y] clear.|Grábate y compara. Que la [y] se oiga clara.|录音并对比，把 [y] 读清楚。',
        say: ['пʼять', 'мʼя́со', 'імʼя́', 'сімʼя́', 'пʼю', 'бʼю', 'мʼя́та', 'вʼїзд', 'пі́рʼя', 'курʼє́р', 'компʼю́тер', 'інтервʼю́'],
      },
      {
        title: 'B. Do you hear [y]?|B. ¿Oyes la [y]?|B. 你听到 [y] 了吗？',
        question: 'Listen. Do you hear a clear [y] after the consonant?|Escucha. ¿Oyes una [y] clara después de la consonante?|听一听：辅音后面有清楚的 [y] 吗？',
        items: apoQ.map(([w, c, e]) => ({ kind: 'choice', show: w, hideUntilAnswered: true, options: yesNo('Yes, [y]|Sí, [y]|有 [y]', 'No [y]|Sin [y]|没有 [y]'), correct: c, explain: e })),
      },
      {
        title: 'C. Apostrophe or not?|C. ¿Con apóstrofo o sin él?|C. 要不要撇号？',
        question: 'Choose the correct spelling.|Elige la forma correcta.|选出正确的写法。',
        items: spell.map(([a, b, c, e]) => ({ kind: 'choice', show: '', options: [{ label: `${a}|${a}|${a}`, uk: true }, { label: `${b}|${b}|${b}`, uk: true }], correct: c, explain: e, after: c ? b : a })),
      },
    ],
  },
  {
    id: 'choose-letter',
    title: 'Listen and choose the letter|Escucha y elige la letra|听音选字母',
    teaser: 'Г, Х or Ґ? И or І? Ш or Щ?|¿Г, Х o Ґ? ¿И o І? ¿Ш o Щ?|Г、Х 还是 Ґ？И 还是 І？Ш 还是 Щ？',
    parts: [{
      question: 'Listen. Which letter do you hear?|Escucha. ¿Qué letra oyes?|听一听：你听到的是哪个字母？',
      items: choose.map(([s, opts, c, e]) => ({
        kind: 'choice', show: s, hideUntilAnswered: true,
        audio: s.length === 1 ? letterAudioId(letterIndex(s)) : audioId(s),
        options: opts.map((o) => ({ label: `${o}|${o}|${o}`, uk: true })), correct: c, explain: e,
      })),
    }],
  },
  {
    id: 'build',
    title: 'Build the word|Forma la palabra|拼单词',
    teaser: 'Listen and tap the letters: К-А-В-А.|Escucha y toca las letras: К-А-В-А.|听发音，点击字母：К-А-В-А。',
    parts: [{
      question: 'Listen and tap the letters in the right order.|Escucha y toca las letras en el orden correcto.|听发音，按正确顺序点击字母。',
      items: build.map(([w, tr]) => ({ kind: 'build', target: w, tr })),
    }],
  },
  {
    id: 'signs',
    title: 'Read the sign|Lee el cartel|读标牌',
    teaser: 'МЕТРО, АПТЕКА, ВИХІД: what do they mean?|МЕТРО, АПТЕКА, ВИХІД: ¿qué significan?|МЕТРО、АПТЕКА、ВИХІД 是什么意思？',
    parts: [{
      question: 'What does this sign mean?|¿Qué significa este cartel?|这个标牌是什么意思？',
      items: signs.map(([s, r, tr], i) => {
        const set = [i, ...signWrong[i]];
        const order = signOrder[i].map((k) => set[k]);
        const t = tr.split('|');
        return {
          kind: 'choice', show: s, audio: audioId(blockH[i]),
          options: order.map((k) => ({ label: signs[k][2] })),
          correct: order.indexOf(i),
          explain: `${s} reads [${r}]: ${t[0]}.|${s} se lee [${r}]: ${t[1]}.|${s} 读作 [${r}]：${t[2]}。`,
          after: blockH[i],
        } as Item;
      }),
    }],
  },
];

/** Items without an explicit audio id take the audio of the text they show or of the word played after the answer. */
for (const ex of EXERCISES) for (const p of ex.parts) for (const it of p.items ?? []) {
  if (it.kind === 'choice' && !it.audio) it.audio = audioId(it.after ?? it.show) ?? undefined;
  if (it.kind === 'build') it.audio = audioId(it.target);
}

export const LESSON_TEXT = {
  title: 'Украї́нський алфа́віт',
  en: {
    metaTitle: 'The Ukrainian alphabet: 33 letters with audio – A0 lesson 1',
    metaDesc: 'Learn the 33 letters of the Ukrainian alphabet: sounds, key words, syllables, reading practice and six exercises with explanations.',
    crumbs: ['A0 · Start from zero', 'Lesson 1'],
    sub: '33 letters · listen, repeat, record yourself',
    tabs: ['Alphabet', 'Reading', 'Practice', 'Worksheet PDF'],
    vowel: 'vowel', cons: 'consonant', sign: 'sign',
    videoTitle: '33 letters in 6 minutes', videoNote: 'Video with subtitles EN · ES · 中文 – being filmed.',
    howTitle: 'How to use this page',
    how1: 'Tap a letter. Listen to the letter and the word, then record yourself and compare.',
    how2: 'Ukrainian is read as it is written: one letter, one sound. The accent mark (а́) shows stress.',
    tip: 'Tip for English speakers: К, П, Т have no puff of air, and Р is rolled.',
    playLetter: 'Letter', playWord: 'Word', record: 'Record yourself', stop: 'Stop', again: 'Record again',
    recHelp: 'Your recording stays in your browser. Nothing is uploaded.', recording: 'Recording… say:',
    teacher: 'Teacher', you: 'You', both: 'Play both', selfCheck: 'Do they sound the same?',
    noMic: 'We could not use your microphone. Check the browser permission and try again.',
    tapCard: 'Tap any letter to practise it in the box above.',
    apoTitle: 'Apostrophe ʼ', apo: 'separates a consonant from я, ю, є, ї:', meat: 'meat',
    audioSoon: 'Audio is being recorded. For now, read it:', listen: 'Listen',
    tableTitle: 'Syllable table', tableText: 'Consonant + vowel. Tap a syllable to hear it, then record yourself.',
    pairTitle: 'Watch out: И and І', pairText: 'И is short, between i and e. І is a clear ee. They change meaning: бик (bull) ≠ бік (side).',
    chainTitle: 'Read the chains', chainText: 'Read aloud, then listen and compare. Start slowly, then speed up.',
    wordsTitle: 'Read words, letter by letter', wordsText: 'Choose a letter and read three words. Listen, record yourself, compare.', name: 'name',
    exTitle: 'Exercises in this lesson', right: 'Correct!', wrong: 'Not quite.', next: 'Next', again2: 'Try again', score: 'Score',
    done: 'Done! Your score:', undo: 'Undo', clear: 'Clear', check: 'Check', theWord: 'The word is:', start: 'Start', continueTo: 'Next exercise',
    pdfLang: 'ENGLISH', wsTitle: 'Alphabet worksheet: write, read, play',
    wsText: 'Handwriting practice for all 33 letters, reading, word games, 33 cut-out cards and answers. 8 pages, A4, prints well in black and white.',
    wsPages: ['Poster: all 33 letters, printed and handwritten', 'Handwriting: every capital and small letter', 'Handwriting: 12 words, and your name in Cyrillic', 'Reading: syllables, words and 8 street signs', 'Hard, soft and the apostrophe', 'Games: word search and “My alphabet”', 'Cut-out cards and answers'],
    wsBuy: 'Buy and download', next2: 'Next lesson: coming soon',
  },
  es: {
    metaTitle: 'El alfabeto ucraniano: 33 letras con audio – lección A0.1',
    metaDesc: 'Aprende las 33 letras del alfabeto ucraniano: sonidos, palabras clave, sílabas, lectura y seis ejercicios con explicaciones.',
    crumbs: ['A0 · Desde cero', 'Lección 1'],
    sub: '33 letras · escucha, repite, grábate',
    tabs: ['Alfabeto', 'Lectura', 'Práctica', 'Ficha PDF'],
    vowel: 'vocal', cons: 'consonante', sign: 'signo',
    videoTitle: '33 letras en 6 minutos', videoNote: 'Vídeo con subtítulos EN · ES · 中文 – en grabación.',
    howTitle: 'Cómo usar esta página',
    how1: 'Toca una letra. Escucha la letra y la palabra, grábate y compara.',
    how2: 'El ucraniano se lee como se escribe: una letra, un sonido. La tilde (а́) marca el acento.',
    tip: 'Para hispanohablantes: В es [v], no [b]; Г es una «j» suave.',
    playLetter: 'Letra', playWord: 'Palabra', record: 'Grábate', stop: 'Parar', again: 'Grabar otra vez',
    recHelp: 'Tu grabación se queda en tu navegador. No se sube nada.', recording: 'Grabando… di:',
    teacher: 'Profesora', you: 'Tú', both: 'Escuchar las dos', selfCheck: '¿Suenan igual?',
    noMic: 'No hemos podido usar el micrófono. Revisa el permiso del navegador e inténtalo otra vez.',
    tapCard: 'Toca una letra para practicarla en el recuadro de arriba.',
    apoTitle: 'Apóstrofo ʼ', apo: 'separa la consonante de я, ю, є, ї:', meat: 'carne',
    audioSoon: 'El audio se está grabando. Por ahora, léelo:', listen: 'Escuchar',
    tableTitle: 'Tabla de sílabas', tableText: 'Consonante + vocal. Toca una sílaba para escucharla y luego grábate.',
    pairTitle: 'Cuidado: И e І', pairText: 'И es breve, entre «i» y «e». І es una «i» clara. Cambian el significado: бик (toro) ≠ бік (lado).',
    chainTitle: 'Lee las cadenas', chainText: 'Lee en voz alta, escucha y compara. Empieza despacio y luego acelera.',
    wordsTitle: 'Lee palabras, letra por letra', wordsText: 'Elige una letra y lee tres palabras. Escucha, grábate y compara.', name: 'nombre propio',
    exTitle: 'Ejercicios de esta lección', right: '¡Correcto!', wrong: 'Casi.', next: 'Siguiente', again2: 'Otra vez', score: 'Puntos',
    done: '¡Hecho! Tu resultado:', undo: 'Deshacer', clear: 'Borrar', check: 'Comprobar', theWord: 'La palabra es:', start: 'Empezar', continueTo: 'Siguiente ejercicio',
    pdfLang: 'ESPAÑOL', wsTitle: 'Ficha del alfabeto: escribe, lee, juega',
    wsText: 'Caligrafía de las 33 letras, lectura, juegos de palabras, 33 tarjetas para recortar y soluciones. 8 páginas, A4, se imprime bien en blanco y negro.',
    wsPages: ['Póster: las 33 letras, de imprenta y manuscritas', 'Caligrafía: cada mayúscula y minúscula', 'Caligrafía: 12 palabras y tu nombre en cirílico', 'Lectura: sílabas, palabras y 8 carteles', 'Duras, blandas y el apóstrofo', 'Juegos: sopa de letras y «Mi alfabeto»', 'Tarjetas para recortar y soluciones'],
    wsBuy: 'Comprar y descargar', next2: 'Siguiente lección: próximamente',
  },
  zh: {
    metaTitle: '乌克兰语字母表：33 个字母（含音频）– A0 第 1 课',
    metaDesc: '学习乌克兰语 33 个字母：发音、关键词、音节、朗读练习和 6 个带讲解的练习。',
    crumbs: ['A0 · 零基础', '第 1 课'],
    sub: '33 个字母 · 听、跟读、录下自己的发音',
    tabs: ['字母', '朗读', '练习', 'PDF 练习册'],
    vowel: '元音', cons: '辅音', sign: '符号',
    videoTitle: '6 分钟学会 33 个字母', videoNote: '视频（EN · ES · 中文 字幕）正在拍摄中。',
    howTitle: '使用方法',
    how1: '点击字母，听字母和单词的发音，然后录音并对比。',
    how2: '乌克兰语怎么写就怎么读：一个字母一个音。重音符号（а́）表示重音。',
    tip: '给中文母语者：К、П、Т 不送气；Р 是舌尖颤音；В 是 v，不是 w。',
    playLetter: '字母', playWord: '单词', record: '录音', stop: '停止', again: '重新录音',
    recHelp: '录音只保存在你的浏览器里，不会上传。', recording: '正在录音… 请说：',
    teacher: '老师', you: '你', both: '依次播放', selfCheck: '听起来一样吗？',
    noMic: '无法使用麦克风。请检查浏览器权限后重试。',
    tapCard: '点击任意字母，在上方练习框中练习。',
    apoTitle: '撇号 ʼ', apo: '把辅音和 я、ю、є、ї 隔开：', meat: '肉',
    audioSoon: '音频正在录制中。现在请先阅读：', listen: '听',
    tableTitle: '音节表', tableText: '辅音 + 元音。点击音节听发音，然后录音。',
    pairTitle: '注意：И 和 І', pairText: 'И 短促，介于 i 和 e 之间；І 是清楚的 i。意思会变：бик（公牛）≠ бік（侧面）。',
    chainTitle: '朗读音节串', chainText: '先大声朗读，再听并对比。先慢后快。',
    wordsTitle: '按字母读单词', wordsText: '选一个字母，读三个单词。听、录音、对比。', name: '专有名词',
    exTitle: '本课练习', right: '正确！', wrong: '不对哦。', next: '下一个', again2: '再来一次', score: '得分',
    done: '完成！你的得分：', undo: '撤销', clear: '清除', check: '检查', theWord: '正确拼写：', start: '开始', continueTo: '下一个练习',
    pdfLang: '中文', wsTitle: '字母练习册：写、读、玩',
    wsText: '33 个字母书写练习、朗读、单词游戏、33 张剪切卡片和答案。8 页，A4，黑白打印效果良好。',
    wsPages: ['海报：33 个字母的印刷体和手写体', '书写：每个大写和小写字母', '书写：12 个单词，用西里尔字母写你的名字', '朗读：音节、单词和 8 个街头标牌', '硬音、软音和撇号', '游戏：找单词和「我的字母表」', '剪切卡片和答案'],
    wsBuy: '购买并下载', next2: '下一课：即将推出',
  },
} as const;
