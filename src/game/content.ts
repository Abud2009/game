export type LangMode = "both" | "ar" | "cs";
export type Method = "pantomime" | "drawing";
export type Difficulty = "easy" | "medium" | "hard" | "insane";

export interface WordItem {
  ar: string;
  cs: string;
}

export interface Category {
  id: string;
  ar: string;
  cs: string;
  icon: string;
  color: string;
  words: WordItem[];
}

export const categories: Category[] = [
  {
    id: "kitchen", ar: "أدوات المطبخ", cs: "Kuchyňské pomůcky", icon: "chef", color: "#ff6b4a",
    words: [
      { ar: "ملعقة", cs: "Lžíce" }, { ar: "شوكة", cs: "Vidlička" }, { ar: "كوب", cs: "Hrnček" },
      { ar: "مقلاة", cs: "Pánev" }, { ar: "قدر", cs: "Hrnec" }, { ar: "سكين", cs: "Nůž" },
      { ar: "مصفاة", cs: "Cedník" }, { ar: "إبريق شاي", cs: "Konvice na čaj" }, { ar: "فنجان قهوة", cs: "Šálek kávy" },
      { ar: "مفرمة لحم", cs: "Mlýnek na maso" }, { ar: "قارورة", cs: "Láhev" }, { ar: "مغرفة حساء", cs: "Polévková naběračka" },
    ],
  },
  {
    id: "home", ar: "أشياء في المنزل", cs: "Věci v domácnosti", icon: "home", color: "#3978ff",
    words: [
      { ar: "مفتاح", cs: "Klíč" }, { ar: "وسادة", cs: "Polštář" }, { ar: "ساعة حائط", cs: "Nástěnné hodiny" },
      { ar: "مصباح", cs: "Lampa" }, { ar: "مرآة", cs: "Zrcadlo" }, { ar: "مكنسة", cs: "Smeták" },
      { ar: "مظلة", cs: "Deštník" }, { ar: "كرسي", cs: "Židle" }, { ar: "بطانية", cs: "Deka" },
      { ar: "سجادة", cs: "Koberec" }, { ar: "سلم", cs: "Žebřík" }, { ar: "مكواة", cs: "Žehlička" },
    ],
  },
  {
    id: "clothes", ar: "ملابس وأشياء نرتديها", cs: "Oblečení a doplňky", icon: "shirt", color: "#16a394",
    words: [
      { ar: "قبعة", cs: "Klobouk" }, { ar: "حذاء", cs: "Bota" }, { ar: "جورب", cs: "Ponožka" },
      { ar: "نظارة", cs: "Brýle" }, { ar: "حزام", cs: "Opasek" }, { ar: "قفاز", cs: "Rukavice" },
      { ar: "وشاح", cs: "Šála" }, { ar: "حقيبة يد", cs: "Kabelka" }, { ar: "معطف", cs: "Kabát" },
      { ar: "قميص", cs: "Košile" }, { ar: "حذاء رياضي", cs: "Teniska" }, { ar: "ساعة يد", cs: "Náramkové hodinky" },
    ],
  },
  {
    id: "bathroom", ar: "الحمام والنظافة", cs: "Koupelna a hygiena", icon: "sparkles", color: "#8b6ef2",
    words: [
      { ar: "فرشاة أسنان", cs: "Zubní kartáček" }, { ar: "صابونة", cs: "Mýdlo" }, { ar: "منشفة", cs: "Ručník" },
      { ar: "مشط", cs: "Hřeben" }, { ar: "زجاجة شامبو", cs: "Láhev šamponu" }, { ar: "معجون أسنان", cs: "Zubní pasta" },
      { ar: "مجفف شعر", cs: "Fén" }, { ar: "ورق تواليت", cs: "Toaletní papír" }, { ar: "قطن التنظيف", cs: "Vatový tampon" },
      { ar: "حوض استحمام", cs: "Vana" }, { ar: "دش", cs: "Sprcha" }, { ar: "ماكينة حلاقة", cs: "Holicí strojek" },
    ],
  },
  {
    id: "tools", ar: "أدوات وعمل", cs: "Nářadí a práce", icon: "hammer", color: "#d59b16",
    words: [
      { ar: "مطرقة", cs: "Kladivo" }, { ar: "مفك براغي", cs: "Šroubovák" }, { ar: "كماشة", cs: "Kleště" },
      { ar: "مجرفة", cs: "Lopata" }, { ar: "مقص", cs: "Nůžky" }, { ar: "شريط قياس", cs: "Svinovací metr" },
      { ar: "مثقاب", cs: "Vrtačka" }, { ar: "فأس", cs: "Sekera" }, { ar: "مسامير", cs: "Hřebíky" },
      { ar: "قفل", cs: "Visací zámek" }, { ar: "مفتاح ربط", cs: "Klíč na matice" }, { ar: "فرشاة طلاء", cs: "Štětec na malování" },
    ],
  },
  {
    id: "food", ar: "طعام وفاكهة", cs: "Jídlo a ovoce", icon: "apple", color: "#e34e78",
    words: [
      { ar: "تفاحة", cs: "Jablko" }, { ar: "موز", cs: "Banán" }, { ar: "بطيخ", cs: "Meloun" },
      { ar: "فراولة", cs: "Jahoda" }, { ar: "رغيف خبز", cs: "Chléb" }, { ar: "قطعة جبن", cs: "Sýr" },
      { ar: "بيضة", cs: "Vejce" }, { ar: "برتقالة", cs: "Pomeranč" }, { ar: "جزرة", cs: "Mrkev" },
      { ar: "بيتزا", cs: "Pizza" }, { ar: "سندويتش", cs: "Sendvič" }, { ar: "أيس كريم", cs: "Zmrzlina" },
    ],
  },
  {
    id: "sport", ar: "الرياضة والترفيه", cs: "Sport a volný čas", icon: "ball", color: "#267f5d",
    words: [
      { ar: "كرة قدم", cs: "Fotbalový míč" }, { ar: "مضرب تنس", cs: "Tenisová raketa" }, { ar: "دراجة", cs: "Kolo" },
      { ar: "طائرة ورقية", cs: "Drak" }, { ar: "جيتار", cs: "Kytara" }, { ar: "كرة سلة", cs: "Basketbalový míč" },
      { ar: "حبل قفز", cs: "Švihadlo" }, { ar: "لوح تزلج", cs: "Skateboard" }, { ar: "كرة بولينغ", cs: "Bowlingová koule" },
      { ar: "نرد", cs: "Hrácí kostka" }, { ar: "كاميرا", cs: "Fotoaparát" }, { ar: "سماعات رأس", cs: "Sluchátka" },
    ],
  },
  {
    id: "school", ar: "المدرسة والمكتب", cs: "Škola a kancelář", icon: "book", color: "#4670a8",
    words: [
      { ar: "قلم رصاص", cs: "Tužka" }, { ar: "ممحاة", cs: "Guma" }, { ar: "دفتر", cs: "Sešit" },
      { ar: "مسطرة", cs: "Pravítko" }, { ar: "حقيبة ظهر", cs: "Batoh" }, { ar: "مبراة", cs: "Ořezávátko" },
      { ar: "غراء", cs: "Lepidlo" }, { ar: "آلة حاسبة", cs: "Kalkulačka" }, { ar: "قلم تلوين", cs: "Pastelka" },
      { ar: "ملف أوراق", cs: "Složka na papíry" }, { ar: "لوحة مفاتيح", cs: "Klávesnice" }, { ar: "فأرة كمبيوتر", cs: "Počítačová myš" },
    ],
  },
];

const baseDifficulty: Difficulty[] = ["easy", "easy", "easy", "easy", "easy", "easy", "medium", "medium", "medium", "hard", "hard", "insane"];

const additionalWords: Record<string, Partial<Record<Difficulty, WordItem[]>>> = {
  kitchen: {
    medium: [{ ar: "صينية خبز", cs: "Plech na pečení" }, { ar: "غلاية كهربائية", cs: "Rychlovarná konvice" }, { ar: "وعاء سلطة", cs: "Mísa na salát" }],
    hard: [{ ar: "لوح تقطيع", cs: "Prkénko na krájení" }, { ar: "قفازات فرن", cs: "Chňapky do trouby" }, { ar: "فتاحة علب", cs: "Otvírák na konzervy" }],
    insane: [{ ar: "عصارة برتقال", cs: "Lis na pomeranče" }, { ar: "مطحنة قهوة", cs: "Mlýnek na kávu" }, { ar: "شواية كهربائية", cs: "Elektrický gril" }, { ar: "ماكينة صنع الخبز", cs: "Domácí pekárna" }, { ar: "مقلاة هوائية", cs: "Horkovzdušná fritéza" }],
  },
  home: {
    medium: [{ ar: "طاولة قهوة", cs: "Konferenční stolek" }, { ar: "سلة غسيل", cs: "Koš na prádlo" }, { ar: "علاقة معاطف", cs: "Věšák na kabáty" }],
    hard: [{ ar: "منبه", cs: "Budík" }, { ar: "ستائر", cs: "Záclony" }, { ar: "رف كتب", cs: "Police na knihy" }],
    insane: [{ ar: "مكنسة كهربائية", cs: "Vysavač" }, { ar: "مدفأة كهربائية", cs: "Elektrické topení" }, { ar: "آلة خياطة", cs: "Šicí stroj" }, { ar: "شماعة ملابس", cs: "Ramínko na oblečení" }, { ar: "مروحة سقف", cs: "Stropní ventilátor" }],
  },
  clothes: {
    medium: [{ ar: "بنطال", cs: "Kalhoty" }, { ar: "تنورة", cs: "Sukně" }, { ar: "سترة", cs: "Svetr" }],
    hard: [{ ar: "معطف مطر", cs: "Pláštěnka" }, { ar: "ربطة عنق", cs: "Kravata" }, { ar: "نظارة شمسية", cs: "Sluneční brýle" }],
    insane: [{ ar: "حذاء تزلج", cs: "Brusle" }, { ar: "خوذة دراجة", cs: "Cyklistická helma" }, { ar: "بدلة سباحة", cs: "Plavky" }, { ar: "قفازات ملاكمة", cs: "Boxerské rukavice" }, { ar: "حقيبة ظهر للمشي", cs: "Turistický batoh" }],
  },
  bathroom: {
    medium: [{ ar: "فرشاة تنظيف", cs: "Čisticí kartáč" }, { ar: "مرآة حمام", cs: "Koupelnové zrcadlo" }, { ar: "حامل صابون", cs: "Mýdlenka" }],
    hard: [{ ar: "مرآة مكبرة", cs: "Kosmetické zrcátko" }, { ar: "فرشاة شعر", cs: "Kartáč na vlasy" }, { ar: "مقص أظافر", cs: "Nůžky na nehty" }],
    insane: [{ ar: "جهاز تنظيف الأسنان بالماء", cs: "Ústní sprcha" }, { ar: "منظم أدوات الحمام", cs: "Koupelnový organizér" }, { ar: "ميزان حمام", cs: "Osobní váha" }, { ar: "منشفة ساونا", cs: "Saunová osuška" }, { ar: "جهاز بخار للوجه", cs: "Obličejová sauna" }],
  },
  tools: {
    medium: [{ ar: "مفك صغير", cs: "Malý šroubovák" }, { ar: "مفتاح إنجليزي", cs: "Nastavitelný klíč" }, { ar: "قفازات عمل", cs: "Pracovní rukavice" }],
    hard: [{ ar: "نظارة واقية", cs: "Ochranné brýle" }, { ar: "صندوق أدوات", cs: "Box na nářadí" }, { ar: "منشار يدوي", cs: "Ruční pila" }],
    insane: [{ ar: "مثقاب مطرقي", cs: "Vrtací kladivo" }, { ar: "رافعة سيارة", cs: "Automobilový zvedák" }, { ar: "آلة لحام", cs: "Svařovací stroj" }, { ar: "منشار كهربائي", cs: "Elektrická pila" }, { ar: "جهاز قياس ليزري", cs: "Laserový měřič" }],
  },
  food: {
    medium: [{ ar: "عنب", cs: "Hrozny" }, { ar: "خيار", cs: "Okurka" }, { ar: "طماطم", cs: "Rajče" }],
    hard: [{ ar: "سلطة فواكه", cs: "Ovocný salát" }, { ar: "علبة غداء", cs: "Svačinový box" }, { ar: "فشار", cs: "Popcorn" }],
    insane: [{ ar: "مشروب غازي", cs: "Sycený nápoj" }, { ar: "كعكة عيد ميلاد", cs: "Narozeninový dort" }, { ar: "شطيرة برغر", cs: "Hamburger" }, { ar: "رقائق بطاطس", cs: "Brambůrky" }, { ar: "زجاجة عصير", cs: "Láhev džusu" }],
  },
  sport: {
    medium: [{ ar: "كرة طائرة", cs: "Volejbalový míč" }, { ar: "قارب", cs: "Loďka" }, { ar: "طائرة شراعية", cs: "Rogalo" }],
    hard: [{ ar: "قفازات حارس المرمى", cs: "Brankářské rukavice" }, { ar: "شبكة كرة طائرة", cs: "Volejbalová síť" }, { ar: "طاولة بينغ بونغ", cs: "Stůl na stolní tenis" }],
    insane: [{ ar: "جهاز مشي", cs: "Běžecký pás" }, { ar: "حبل تسلق", cs: "Horolezecké lano" }, { ar: "عوامات ذراعين", cs: "Nafukovací rukávky" }, { ar: "دراجة ثابتة", cs: "Stacionární kolo" }, { ar: "حصيرة يوغا", cs: "Podložka na jógu" }],
  },
  school: {
    medium: [{ ar: "قلم حبر", cs: "Propiska" }, { ar: "مقصلة ورق", cs: "Páková řezačka na papír" }, { ar: "دباسة", cs: "Sešívačka" }],
    hard: [{ ar: "جهاز عرض", cs: "Projektor" }, { ar: "سبورة بيضاء", cs: "Bílá tabule" }, { ar: "خزانة ملفات", cs: "Kartotéka" }],
    insane: [{ ar: "طابعة", cs: "Tiskárna" }, { ar: "ماسح ضوئي", cs: "Skener" }, { ar: "آلة تغليف", cs: "Laminátor" }, { ar: "آلة تصوير مستندات", cs: "Kopírka" }, { ar: "مثقاب ورق", cs: "Děrovačka" }],
  },
};

export function wordsForDifficulty(category: Category, difficulty: Difficulty): WordItem[] {
  return [...category.words.filter((_, index) => baseDifficulty[index] === difficulty), ...(additionalWords[category.id]?.[difficulty] ?? [])];
}
