import type { AppLocale } from './i18n';
import { t } from './i18n';

export enum DrinkType {
  WATER = 'WATER',
  BOTTLE = 'BOTTLE',
  COFFEE = 'COFFEE',
  TEA = 'TEA',
  ELECTROLYTE = 'ELECTROLYTE',
  SODA = 'SODA',
  ALCOHOL = 'ALCOHOL',
  PROTEIN = 'PROTEIN',
  MEDICINE = 'MEDICINE',
  ENERGY = 'ENERGY',
  MINERAL = 'MINERAL',
  ESPRESSO = 'ESPRESSO',
  FILTER_COFFEE = 'FILTER_COFFEE',
}

/** Yalnızca SAFE kullanılır; diğerleri eski kayıtlar ve eski sürümler için durur. */
export enum ProfanityLevel {
  SAFE = 'SAFE',
  MOCKING = 'MOCKING',
  NEIGHBORHOOD = 'NEIGHBORHOOD',
  MILITARY = 'MILITARY',
  UNFILTERED = 'UNFILTERED',
}

export enum PunishmentIntensity {
  LIGHT = 'LIGHT',
  HARD = 'HARD',
  SIREN = 'SIREN',
}

export enum RoutineKind {
  INTERVAL = 'INTERVAL',
  SPECIFIC_TIMES = 'SPECIFIC_TIMES',
}

export enum ThreatStatus {
  PENDING = 'PENDING',
  PLAYED = 'PLAYED',
  COMPLETED = 'COMPLETED',
  MISSED = 'MISSED',
}

/** Diuretic / alcohol debt penalties in ml */
export const DEHYDRATION_PENALTY_ML: Partial<Record<DrinkType, number>> = {
  [DrinkType.COFFEE]: 50,
  [DrinkType.ESPRESSO]: 150,
  [DrinkType.FILTER_COFFEE]: 200,
  [DrinkType.TEA]: 30,
  [DrinkType.ENERGY]: 100,
  [DrinkType.ALCOHOL]: 500,
};

export const NET_HYDRATION_ML: Partial<Record<DrinkType, number>> = {
  [DrinkType.WATER]: 1,
  [DrinkType.BOTTLE]: 1,
  [DrinkType.ELECTROLYTE]: 1,
  [DrinkType.SODA]: 0.7,
  [DrinkType.MINERAL]: 1,
  [DrinkType.PROTEIN]: 0.9,
  [DrinkType.MEDICINE]: 1,
  [DrinkType.COFFEE]: 0.5,
  [DrinkType.ESPRESSO]: 0.3,
  [DrinkType.FILTER_COFFEE]: 0.4,
  [DrinkType.TEA]: 0.6,
  [DrinkType.ENERGY]: 0.4,
  [DrinkType.ALCOHOL]: 0,
};

export const DEFAULT_DAILY_GOAL_ML = 2500;
export const DEFAULT_QUICK_DRINK_ML = 300;

export const QUICK_ADD_PRESETS = [
  { type: DrinkType.WATER, labelKey: 'preset.WATER' as const, amountMl: 250, icon: 'water-outline' },
  { type: DrinkType.BOTTLE, labelKey: 'preset.BOTTLE' as const, amountMl: 500, icon: 'beer-outline' },
  { type: DrinkType.COFFEE, labelKey: 'preset.COFFEE' as const, amountMl: 180, icon: 'cafe-outline', penaltyMl: 50 },
  { type: DrinkType.ELECTROLYTE, labelKey: 'preset.ELECTROLYTE' as const, amountMl: 300, icon: 'flash-outline' },
  { type: DrinkType.MEDICINE, labelKey: 'preset.MEDICINE' as const, amountMl: 200, icon: 'medkit-outline' },
  { type: DrinkType.PROTEIN, labelKey: 'preset.PROTEIN' as const, amountMl: 400, icon: 'fitness-outline' },
] as const;

/** @deprecated use labelKey + t(locale, labelKey); kept for TR fallback */
export const QUICK_ADD_PRESET_LABELS_TR: Record<string, string> = {
  WATER: 'Küçük Su',
  BOTTLE: 'Büyük Şişe',
  COFFEE: 'Kahve / Çay',
  ELECTROLYTE: 'Elektrolit',
  MEDICINE: 'İlaç + Su',
  PROTEIN: 'Protein Shake',
};

export const VOLUME_PRESETS_ML = [100, 250, 330, 500, 1000] as const;

export const CHARACTER_SLUGS = {
  NEIGHBOR_BRO: 'ofkeli-mahalle-abisi',
  FITNESS_COACH: 'agresif-fitness-kocu',
  ANGRY_MOM: 'sinirli-balkan-annesi',
  DRACULA: 'dracula',
  CORPORATE: 'toksik-kurumsal-yonetici',
  SERGEANT: 'cavus-komutan',
  TAXI: 'taksi-soforu',
  TOXIC_EX: 'zehirli-ex',
  ER_DOCTOR: 'acil-doktor',
  NIGHT_GUARD: 'gece-bekcisi',
  SULTRY: 'seksi-ses',
  GOTHIC_LADY: 'gotik-leydi',
  JAPANESE: 'japon-ses',
} as const;

export type CharacterMeta = {
  name: string;
  description: string;
  badge: string;
  dosageLabel: string;
};

/** Display copy by slug — overrides API seed language when locale is set */
export const CHARACTER_META: Record<
  string,
  { tr: CharacterMeta; en: CharacterMeta }
> = {
  [CHARACTER_SLUGS.NEIGHBOR_BRO]: {
    tr: {
      name: 'Mahalle Abisi',
      description:
        'Seni kollar: su içmeyi unutursan mahalle usulü seslenir.',
      badge: 'MAHALLE',
      dosageLabel: 'Samimi',
    },
    en: {
      name: 'Neighborhood Bro',
      description:
        'Looks out for you and calls over when you forget your water.',
      badge: 'LOCAL',
      dosageLabel: 'Friendly',
    },
  },
  [CHARACTER_SLUGS.FITNESS_COACH]: {
    tr: {
      name: 'Fitness Koçu Goran',
      description:
        'Her bardağı bir set gibi sayar, tempoyu yüksek tutar.',
      badge: 'KOÇ',
      dosageLabel: 'Enerjik',
    },
    en: {
      name: 'Fitness Coach Goran',
      description:
        'Counts every glass like a set and keeps the energy high.',
      badge: 'COACH',
      dosageLabel: 'Energetic',
    },
  },
  [CHARACTER_SLUGS.ANGRY_MOM]: {
    tr: {
      name: 'Meraklı Anne',
      description:
        'Seni düşünür, bardağını doldurur, içtin mi diye sorar.',
      badge: 'ANNE',
      dosageLabel: 'Şefkatli',
    },
    en: {
      name: 'Caring Mom',
      description:
        'Worries about you, fills your glass, and asks if you drank it.',
      badge: 'MOM',
      dosageLabel: 'Caring',
    },
  },
  [CHARACTER_SLUGS.CORPORATE]: {
    tr: {
      name: 'Kurumsal Yönetici',
      description:
        'Su hedefini toplantı gündemine alır, bardağı takip eder.',
      badge: 'HEDEF',
      dosageLabel: 'Kurumsal',
    },
    en: {
      name: 'Corporate Manager',
      description:
        'Puts your water goal on the agenda and follows up on the glass.',
      badge: 'KPI',
      dosageLabel: 'Corporate',
    },
  },
  [CHARACTER_SLUGS.DRACULA]: {
    tr: {
      name: 'Dracula (Gotik Efendi)',
      description:
        'Şatosunda su biriktiren, kibar ve teatral bir vampir.',
      badge: 'GOTİK',
      dosageLabel: 'Teatral',
    },
    en: {
      name: 'Dracula (Gothic Lord)',
      description:
        'A polite, theatrical vampire who keeps a well-stocked water cellar.',
      badge: 'GOTHIC',
      dosageLabel: 'Theatrical',
    },
  },
  [CHARACTER_SLUGS.SERGEANT]: {
    tr: {
      name: 'Çavuş Komutan',
      description:
        'Disiplinli ve net: matara dolu, moral yüksek.',
      badge: 'GÖREV',
      dosageLabel: 'Disiplinli',
    },
    en: {
      name: 'Sergeant Commander',
      description:
        'Clear and disciplined: canteen full, spirits high.',
      badge: 'DUTY',
      dosageLabel: 'Disciplined',
    },
  },
  [CHARACTER_SLUGS.TAXI]: {
    tr: {
      name: 'Taksi Şoförü',
      description:
        'Rotayı bilir: bir sonraki durak su molası.',
      badge: 'TRAFİK',
      dosageLabel: 'Pratik',
    },
    en: {
      name: 'Taxi Driver',
      description:
        'Knows the route: next stop, a water break.',
      badge: 'TRAFFIC',
      dosageLabel: 'Practical',
    },
  },
  [CHARACTER_SLUGS.TOXIC_EX]: {
    tr: {
      name: 'Dramatik Arkadaş',
      description:
        'Boş bardağı dizi finali gibi yaşar, ama hep senin yanında.',
      badge: 'DRAMA',
      dosageLabel: 'Teatral',
    },
    en: {
      name: 'Dramatic Friend',
      description:
        'Treats an empty glass like a season finale, but is always on your side.',
      badge: 'DRAMA',
      dosageLabel: 'Theatrical',
    },
  },
  [CHARACTER_SLUGS.ER_DOCTOR]: {
    tr: {
      name: 'Doktor',
      description:
        'Sakin ve net bir tonla su molasını hatırlatır.',
      badge: 'SAKİN',
      dosageLabel: 'Net',
    },
    en: {
      name: 'Doctor',
      description:
        'Reminds you about water breaks in a calm, clear tone.',
      badge: 'CALM',
      dosageLabel: 'Clear',
    },
  },
  [CHARACTER_SLUGS.NIGHT_GUARD]: {
    tr: {
      name: 'Gece Bekçisi',
      description:
        'Gece turunda bardağına da göz atar.',
      badge: 'GECE',
      dosageLabel: 'Sessiz',
    },
    en: {
      name: 'Night Guard',
      description:
        'Checks on your glass during the night round.',
      badge: 'NIGHT',
      dosageLabel: 'Quiet',
    },
  },
  [CHARACTER_SLUGS.SULTRY]: {
    tr: {
      name: 'Sakin Fısıltı',
      description:
        'Yavaş ve dinlendirici bir sesle su molası verir.',
      badge: 'FISILTI',
      dosageLabel: 'Dingin',
    },
    en: {
      name: 'Calm Whisper',
      description:
        'Offers a water break in a slow, relaxing voice.',
      badge: 'WHISPER',
      dosageLabel: 'Serene',
    },
  },
  [CHARACTER_SLUGS.GOTHIC_LADY]: {
    tr: {
      name: 'Gotik Leydi',
      description:
        'Mum ışığında, masalsı bir dille su hatırlatır.',
      badge: 'GOTİK',
      dosageLabel: 'Masalsı',
    },
    en: {
      name: 'Gothic Lady',
      description:
        'Reminds you by candlelight, in a storybook tone.',
      badge: 'GOTHIC',
      dosageLabel: 'Storybook',
    },
  },
  [CHARACTER_SLUGS.JAPANESE]: {
    tr: {
      name: 'Sakura',
      description:
        'Nazik ve sakin bir tonla su hatırlatır.',
      badge: 'NAZİK',
      dosageLabel: 'Sakin',
    },
    en: {
      name: 'Sakura',
      description:
        'Reminds you to drink in a gentle, calm tone.',
      badge: 'GENTLE',
      dosageLabel: 'Calm',
    },
  },
};

export function localizeCharacter(
  slug: string | null | undefined,
  locale: AppLocale,
  fallback?: Partial<CharacterMeta>,
): CharacterMeta {
  const meta = slug ? CHARACTER_META[slug] : undefined;
  if (meta) return meta[locale] ?? meta.tr;
  return {
    name: fallback?.name ?? slug ?? 'Character',
    description: fallback?.description ?? '',
    badge: fallback?.badge ?? '',
    dosageLabel: fallback?.dosageLabel ?? '',
  };
}

/**
 * Hatırlatma metinleri: seed, önizleme ve yedek metinler hep buradan gelir.
 * App Store 1.1.1: küfür, hakaret, tehdit, aşağılama ve cinsel ima içeremez.
 */
export const CHARACTER_LINES: Record<AppLocale, Record<string, string[]>> = {
  tr: {
  [CHARACTER_SLUGS.NEIGHBOR_BRO]: [
    '{{name}}, bardak seni bekliyor. Bir su molası ver, gerisini hallederiz.',
    'Komşu, su içtin mi? Bir bardak doldur, keyfin yerine gelsin.',
    'Hedefe {{debtMl}} ml kaldı {{name}}. Bir bardakla başlayalım.',
    'Mahallede herkes suyunu içti, sıra sende. Afiyet olsun.',
    'Telefonu iki dakika bırak, bardağı al. Sohbet kaçmıyor.',
    'Bardak trip atmaya başladı {{name}}. Gönlünü al, bir yudum iç.',
  ],
  [CHARACTER_SLUGS.FITNESS_COACH]: [
    'Yeni set: bir bardak su. Tek tekrar, tam form!',
    '{{name}}, ısınma tamam. Şimdi 300 ml su, sonra devam!',
    'Hedefe {{debtMl}} ml kaldı. Bu seti birlikte bitiriyoruz!',
    'Dinlenme günü bile su günüdür. Haydi, bir bardak!',
    'Şişeyi kaldır, omuzlar rahat, yudumla. Harika gidiyorsun!',
    'Şampiyonlar su molasını atlamaz {{name}}. Sıra sende!',
  ],
  [CHARACTER_SLUGS.ANGRY_MOM]: [
    '{{name}}, suyunu koydum, soğumadan iç diyeceğim ama su bu. Yine de iç!',
    'Yemeğini yedin mi? Güzel. Üstüne bir bardak su, hadi canım.',
    'Dışarı çıkıyorsan hırkanı da al, suyunu da.',
    '{{debtMl}} ml kalmış. Bir bardak iç, içim rahat etsin.',
    'Bardağı mutfağa boş getir {{name}}, mutlu olayım.',
    'Ben sormadan içtiysen aferin. İçmediysen şimdi tam zamanı.',
  ],
  [CHARACTER_SLUGS.CORPORATE]: [
    '{{name}}, gündemin ilk maddesi: bir bardak su. Süre iki dakika.',
    'Hidrasyon hedefinde {{debtMl}} ml açık kaldı. Bir bardakla kapatalım.',
    'Bu toplantı bir yudum olabilirdi. Buyurun, su molası.',
    'Kahve sunumu bitti, söz suda. 250 ml rica ediyorum.',
    'Kısa bilgilendirme: bardak dolu, ekip hazır, sıra sende.',
    'Çeyrek hedefi güzel gidiyor {{name}}. Bir bardakla destekleyelim.',
  ],
  [CHARACTER_SLUGS.DRACULA]: [
    'İyi akşamlar {{name}}. Bu gece menüde yalnızca su var.',
    'Şatonun en nadide içeceği: bir bardak serin su. Buyur.',
    'Hedefe {{debtMl}} ml kaldı. Yarasalarım bile sayıyor.',
    'Aynada görünmüyorum ama boş bardağını görüyorum. Dolduralım mı?',
    'Yüzyıllardır yaşıyorum, sırrım belli: düzenli su molası.',
    'Pelerinimi düzelttim, kadehimi doldurdum. Sen de bana eşlik et.',
  ],
  [CHARACTER_SLUGS.SERGEANT]: [
    'Dikkat! Görev: bir bardak su. Başarılar {{name}}!',
    'Matara kontrolü! Dolu mu? Güzel. Şimdi bir yudum.',
    'Hedefe {{debtMl}} ml kaldı. İstikamet mutfak, ileri!',
    'Su molası başladı. Rahat! Yudumlamaya devam.',
    'Bugünün parolası: su. İşareti: boş bardak.',
    'Görev raporu bekliyorum {{name}}: bir bardak tamam mı?',
  ],
  [CHARACTER_SLUGS.TAXI]: [
    'Sıradaki durak: su molası. İnecek var mı {{name}}?',
    'Kırmızı ışık yandı. Bir yudum içecek kadar vaktin var.',
    'Hedefe {{debtMl}} ml yol kaldı. Trafik açık, devam edelim.',
    'Navigasyon diyor ki: yüz metre sonra mutfağa dönün.',
    'Depoyu doldurma vakti. Seninki suyla çalışıyor.',
    'Emniyet kemeri takılı, şişe yanımızda. Bir yudum ve yola devam.',
  ],
  [CHARACTER_SLUGS.TOXIC_EX]: [
    '{{name}}, bardak boş ve ben bu sahneyi kaldıramıyorum. Dolduralım!',
    'Bu bölümün finalinde kahramanımız bir bardak su içiyor. Işık, kamera!',
    'Hedefe {{debtMl}} ml kaldı. Heyecandan yerimde duramıyorum!',
    'Bardak pencereden yağmuru izliyor. Lütfen onu yalnız bırakma.',
    'Bir yudum su ve fonda duygusal müzik. Mükemmel sahne.',
    'Ayakta alkışlamaya hazırım {{name}}. Yeter ki bir bardak iç.',
  ],
  [CHARACTER_SLUGS.ER_DOCTOR]: [
    '{{name}}, kısa bir su molası iyi gelir. Bir bardakla başla.',
    'Günlük hedefine {{debtMl}} ml kaldı. Acele etmeden, yudum yudum.',
    'Küçük bir hatırlatma: bugün suyunu içtin mi?',
    'Masanda bir şişe su bulundur, hatırlaması kolaylaşır.',
    'Bugünün notu: düzenli yudumlar, düzenli molalar.',
    'Bir bardak su, birkaç derin nefes. Sonra kaldığın yerden devam.',
  ],
  [CHARACTER_SLUGS.NIGHT_GUARD]: [
    'Gece turu: kapılar kilitli, ışıklar tamam. Bir yudum su?',
    'Etraf sakin {{name}}. Bardağın da dolu olsun.',
    'Defterime yazdım: hedefe {{debtMl}} ml kalmış.',
    'Fenerimi bardağa tuttum, boş görünüyor. Dolduralım.',
    'Sessizce hatırlatıyorum: bir yudum su, sonra dinlenmeye devam.',
    'Bu gece nöbet bende, su molası sende.',
  ],
  [CHARACTER_SLUGS.SULTRY]: [
    'Küçük bir mola. Derin bir nefes, ardından bir yudum su.',
    '{{name}}, omuzlarını gevşet. Bir bardak su seni bekliyor.',
    'Hedefe {{debtMl}} ml kaldı. Acele yok, yavaş yavaş.',
    'Yağmur sesi, sakin bir an ve bir bardak su.',
    'Ekrandan uzaklaş, pencereden bak, suyunu yudumla.',
    'Günün en sakin dakikası: su molası.',
  ],
  [CHARACTER_SLUGS.GOTHIC_LADY]: [
    'Mumlar yandı {{name}}. Kristal bardakta serin su seni bekliyor.',
    'Eski kitaplar der ki: her masal bir yudum suyla başlar.',
    'Ay yükseldi, hedefe {{debtMl}} ml kaldı.',
    'Şatonun çeşmesi bu gece senin için akıyor.',
    'Kadife perdeler, uzun koridorlar ve bir bardak su. Kusursuz bir gece.',
    'Baykuş üç kez öttü. Su molası vakti geldi.',
  ],
  [CHARACTER_SLUGS.JAPANESE]: [
    '{{name}}, bir bardak suya ne dersin? Güzel bir mola olur.',
    'Küçük bir yudum, güzel bir başlangıç.',
    'Hedefe {{debtMl}} ml kaldı. Çok iyi gidiyorsun.',
    'Kiraz çiçekleri de suyu sever. Birlikte içelim mi?',
    'Kısa bir mola, temiz bir bardak, serin bir su.',
    'Bugün kendine nazik ol {{name}}. Bir yudum suyla başla.',
  ],
  },
  en: {
  [CHARACTER_SLUGS.NEIGHBOR_BRO]: [
    '{{name}}, your glass is waiting. Take a water break, we’ve got the rest.',
    'Hey neighbor, had your water? Pour a glass and enjoy it.',
    '{{debtMl}} ml to go, {{name}}. Let’s start with one glass.',
    'Phone down, water up. The chat will still be there.',
    'Your glass is starting to sulk. Cheer it up with a sip.',
  ],
  [CHARACTER_SLUGS.FITNESS_COACH]: [
    'New set: one glass of water. One rep, perfect form!',
    '{{name}}, warm-up done. 300 ml of water, then we go again!',
    '{{debtMl}} ml left. We finish this set together!',
    'Rest days are water days too. One glass, let’s go!',
    'Bottle up, shoulders relaxed, sip. You’re doing great!',
  ],
  [CHARACTER_SLUGS.ANGRY_MOM]: [
    '{{name}}, I poured you some water. Drink up, dear.',
    'Did you eat? Good. Now a glass of water with it.',
    'Going out? Take a jacket. And your water.',
    '{{debtMl}} ml left. One glass and I’ll stop worrying.',
    'If you drank before I asked, well done. If not, now is perfect.',
  ],
  [CHARACTER_SLUGS.CORPORATE]: [
    '{{name}}, first agenda item: a glass of water. Two minutes.',
    'We’re {{debtMl}} ml short of target. Let’s close it with one glass.',
    'This meeting could have been a sip. Water break, everyone.',
    'Coffee has presented. Water has the floor: 250 ml, please.',
    'Quick update: glass is full, team is ready, over to you.',
  ],
  [CHARACTER_SLUGS.DRACULA]: [
    'Good evening, {{name}}. Tonight’s menu is water, and only water.',
    'The finest drink in the castle: one cool glass of water.',
    '{{debtMl}} ml to go. Even my bats are counting.',
    'I don’t show up in mirrors, but I can see that empty glass.',
    'Centuries old, and my secret is simple: regular water breaks.',
  ],
  [CHARACTER_SLUGS.SERGEANT]: [
    'Attention! Mission: one glass of water. Good luck, {{name}}!',
    'Canteen check! Full? Excellent. Now take a sip.',
    '{{debtMl}} ml to go. Destination kitchen, forward march!',
    'Water break has begun. At ease, and keep sipping.',
    'Today’s password is water. The countersign is an empty glass.',
  ],
  [CHARACTER_SLUGS.TAXI]: [
    'Next stop: water break. Getting off here, {{name}}?',
    'Red light. Just enough time for a sip.',
    '{{debtMl}} ml of road left. Traffic is clear, let’s go.',
    'Navigation says: in one hundred meters, turn into the kitchen.',
    'Time to fill the tank. Yours runs on water.',
  ],
  [CHARACTER_SLUGS.TOXIC_EX]: [
    '{{name}}, the glass is empty and I can’t handle this scene. Fill it!',
    'In tonight’s finale, our hero drinks a glass of water. Lights, camera!',
    '{{debtMl}} ml to go. The suspense is incredible!',
    'Your glass is watching the rain by the window. Keep it company.',
    'I’m ready for a standing ovation, {{name}}. Just one glass.',
  ],
  [CHARACTER_SLUGS.ER_DOCTOR]: [
    '{{name}}, a short water break is a nice idea. Start with one glass.',
    '{{debtMl}} ml left to your daily goal. No rush, sip by sip.',
    'A small reminder: have you had your water today?',
    'Keep a bottle on your desk. It makes remembering easier.',
    'A glass of water, a few deep breaths, then carry on.',
  ],
  [CHARACTER_SLUGS.NIGHT_GUARD]: [
    'Night round: doors locked, lights fine. A sip of water?',
    'All quiet, {{name}}. Let’s keep your glass full too.',
    'I wrote it in my notebook: {{debtMl}} ml to go.',
    'I shined my torch on the glass. Looks empty. Let’s fill it.',
    'A quiet reminder: one sip, then back to resting.',
  ],
  [CHARACTER_SLUGS.SULTRY]: [
    'A small pause. One deep breath, then a sip of water.',
    '{{name}}, relax your shoulders. A glass of water is waiting.',
    '{{debtMl}} ml to go. No hurry, take your time.',
    'Rain on the window, a calm moment, a glass of water.',
    'Look away from the screen for a minute and enjoy your water.',
  ],
  [CHARACTER_SLUGS.GOTHIC_LADY]: [
    'The candles are lit, {{name}}. Cool water awaits in a crystal glass.',
    'The old books say every tale begins with a sip of water.',
    'The moon is up, and {{debtMl}} ml remain.',
    'The castle fountain is running for you tonight.',
    'The owl has called three times. It is time for a water break.',
  ],
  [CHARACTER_SLUGS.JAPANESE]: [
    '{{name}}, how about a glass of water? It makes a lovely break.',
    'One small sip is a good start.',
    '{{debtMl}} ml to go. You are doing very well.',
    'Cherry blossoms love water too. Shall we have some?',
    'Be kind to yourself today. Start with a sip of water.',
  ],
  },
};

function pickIndexedLine(lines: string[], salt?: string): string {
  if (!salt) return lines[Math.floor(Math.random() * lines.length)] ?? lines[0];
  let hash = 2166136261;
  for (let i = 0; i < salt.length; i++) {
    hash ^= salt.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return lines[(hash >>> 0) % lines.length] ?? lines[0];
}

export function sampleLineForCharacter(
  slug: string | null | undefined,
  locale: AppLocale = 'tr',
  salt?: string,
): string {
  const list = CHARACTER_LINES[locale][slug ?? ''] ?? [];
  if (!list.length) return t(locale, 'tone.fallback');
  return pickIndexedLine(list, salt);
}

export function computeNetMl(type: DrinkType, amountMl: number): {
  grossMl: number;
  penaltyMl: number;
  netMl: number;
} {
  const factor = NET_HYDRATION_ML[type] ?? 1;
  const penaltyMl = DEHYDRATION_PENALTY_ML[type] ?? 0;
  const hydrationFromDrink = Math.round(amountMl * factor);
  const netMl = hydrationFromDrink - penaltyMl;
  return { grossMl: amountMl, penaltyMl, netMl };
}

export function fillTemplate(
  template: string,
  vars: Record<string, string | number>,
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) =>
    vars[key] !== undefined ? String(vars[key]) : `{{${key}}}`,
  );
}

/** "Ad Soyad" → sadece ilk ad (hatırlatma metinleri için) */
export function firstName(displayName: string | null | undefined): string {
  const raw = (displayName ?? '').trim();
  if (!raw) return 'dostum';
  const first = raw.split(/\s+/)[0] ?? raw;
  return first || 'dostum';
}


export * from './landing';
export * from './i18n';
export * from './profanity';
