export type LandingLink = {
  label: string;
  href: string;
};

export type LandingStep = {
  title: string;
  body: string;
};

export type LandingCastItem = {
  name: string;
  blurb: string;
};

export type LandingFaqItem = {
  question: string;
  answer: string;
};

export type LandingContent = {
  meta: {
    title: string;
    description: string;
    canonical: string;
    ogImage: string;
    keywords: string;
    siteUrl: string;
  };
  nav: {
    brand: string;
    linkLabel: string;
    linkHref: string;
  };
  hero: {
    brand: string;
    headline: string;
    sub: string;
    primaryCta: LandingLink;
    secondaryCta: LandingLink;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    steps: LandingStep[];
  };
  characters: {
    title: string;
    subtitle: string;
    items: LandingCastItem[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: LandingFaqItem[];
  };
  download: {
    title: string;
    body: string;
    primaryCta: LandingLink;
    secondaryCta: LandingLink;
  };
  footer: {
    left: string;
    right: string;
    privacyLabel: string;
    privacyHref: string;
    termsLabel: string;
    termsHref: string;
  };
};

export const SITE_URL = 'https://hydrorage.com.tr';

export const DEFAULT_LANDING_CONTENT: LandingContent = {
  meta: {
    title: 'HydroRage — Su içmeyi unutturmaz',
    description:
      'HydroRage: hidrasyon takibi, eğlenceli karakterlerden sesli hatırlatma ve haftalık karne.',
    canonical: `${SITE_URL}/`,
    ogImage: `${SITE_URL}/og-image.png`,
    keywords:
      'hidrasyon, su hatırlatıcı, su iç, dehidrasyon, motivasyon, HydroRage',
    siteUrl: SITE_URL,
  },
  nav: {
    brand: 'HydroRage',
    linkLabel: 'Nasıl çalışır',
    linkHref: '#nasil',
  },
  hero: {
    brand: 'HydroRage',
    headline: 'Su içmeyi unutturmaz.',
    sub: 'Hidrasyon takibi, sesli hatırlatma ve haftalık karne. Hedefinin gerisinde kaldığında seçtiğin karakter eğlenceli bir dille su molasını hatırlatır.',
    primaryCta: {
      label: 'App Store',
      href: 'https://apps.apple.com/app/hydrorage',
    },
    secondaryCta: {
      label: 'Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.hydrorage.app',
    },
  },
  howItWorks: {
    title: 'Üç adım. Sıfır bahane.',
    subtitle:
      'Hedefi koy, içtiğini kaydet, unutursan uygulamayı konuşurken duy.',
    steps: [
      {
        title: 'Hedefini kilitle',
        body: 'Günlük litre hedefini belirle. Streak’in peşinden koş.',
      },
      {
        title: 'Hızlı ekle',
        body: 'Su, kahve, elektrolit — net hidrasyon otomatik hesaplanır.',
      },
      {
        title: 'Hatırlatmayı duy',
        body: 'Rutin kaçınca sesli hatırlatma gelir. Karakterini seç, gerisini ona bırak.',
      },
    ],
  },
  characters: {
    title: 'Kim hatırlatacak?',
    subtitle:
      'Bir karakter seç. Her birinin sesi ve tarzı farklı.',
    items: [
      {
        name: 'Mahalle Abisi',
        blurb:
          'Seni kollar, unuttuğunda mahalle usulü seslenir.',
      },
      {
        name: 'Fitness Koçu Goran',
        blurb: 'Her bardağı bir set gibi sayar.',
      },
      {
        name: 'Meraklı Anne',
        blurb: 'Bardağını doldurur, içtin mi diye sorar.',
      },
      {
        name: 'Kurumsal Yönetici',
        blurb: 'Su hedefini gündemin ilk maddesi yapar.',
      },
    ],
  },
  faq: {
    title: 'Sık sorulanlar',
    subtitle: 'Kısa cevaplar — arama ve yapay zekâ motorları için net.',
    items: [
      {
        question: 'HydroRage nedir?',
        answer:
          'HydroRage, günlük su tüketimini takip eden ve hedefini kaçırınca eğlenceli karakterlerle sesli hatırlatma yapan bir hidrasyon uygulamasıdır.',
      },
      {
        question: 'Günde kaç ml su içmeliyim?',
        answer:
          'Varsayılan hedef 2500 ml’dir; onboarding veya profil ayarından kendi hedefini seçebilirsin. Kahve ve alkol su borcu ekler.',
      },
      {
        question: 'Bildirimler sesli mi okunur?',
        answer:
          'Uygulama açıkken ve sesli bildirimler aktifken bildirim metni TTS ile okunabilir. Ofis veya gece modunda ses kısılır.',
      },
      {
        question: 'Kafein su borcu nasıl hesaplanır?',
        answer:
          'Espresso, filtre kahve, enerji içeceği ve alkol diüretik ceza ml’si ekler; telafi için ekstra su içmen gerekir.',
      },
      {
        question: 'Verilerim nerede tutulur?',
        answer:
          'Hesap ve hidrasyon kayıtların sunucuda saklanır. Ayrıntılar Gizlilik Politikası sayfasındadır.',
      },
      {
        question: 'iOS ve Android’de var mı?',
        answer:
          'Evet. App Store ve Google Play indirme bağlantıları indirme bölümünde yayınlanır.',
      },
    ],
  },
  download: {
    title: 'İlk bardak seni bekliyor.',
    body: 'HydroRage iOS ve Android’de. Google veya Apple ile gir, suyu takip et, haftalık karneni paylaş.',
    primaryCta: {
      label: 'App Store',
      href: 'https://apps.apple.com/app/hydrorage',
    },
    secondaryCta: {
      label: 'Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.hydrorage.app',
    },
  },
  footer: {
    left: '© {{year}} HydroRage',
    right: '',
    privacyLabel: 'Gizlilik',
    privacyHref: '/gizlilik',
    termsLabel: 'Koşullar',
    termsHref: '/kosullar',
  },
};

export const DEFAULT_LANDING_CONTENT_EN: LandingContent = {
  meta: {
    title: 'HydroRage — Never forget your water',
    description:
      'HydroRage: hydration tracking, spoken reminders from playful characters, and a weekly report.',
    canonical: `${SITE_URL}/`,
    ogImage: `${SITE_URL}/og-image.png`,
    keywords:
      'hydration, water reminder, drink water, dehydration, motivation, HydroRage',
    siteUrl: SITE_URL,
  },
  nav: {
    brand: 'HydroRage',
    linkLabel: 'How it works',
    linkHref: '#nasil',
  },
  hero: {
    brand: 'HydroRage',
    headline: 'Never forget your water.',
    sub: 'Hydration tracking, spoken reminders, and a weekly report. When you fall behind, your chosen character reminds you in a playful way.',
    primaryCta: {
      label: 'App Store',
      href: 'https://apps.apple.com/app/hydrorage',
    },
    secondaryCta: {
      label: 'Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.hydrorage.app',
    },
  },
  howItWorks: {
    title: 'Three steps. Zero excuses.',
    subtitle: 'Set a goal, log what you drink, hear the app when you forget.',
    steps: [
      {
        title: 'Lock your goal',
        body: 'Pick a daily litre target. Chase the streak.',
      },
      {
        title: 'Quick add',
        body: 'Water, coffee, electrolytes — net hydration is calculated for you.',
      },
      {
        title: 'Hear the reminder',
        body: 'Miss a routine and get a spoken reminder. Pick the character you like.',
      },
    ],
  },
  characters: {
    title: 'Who will remind you?',
    subtitle: 'Pick a character. Each has its own voice and style.',
    items: [
      {
        name: 'Neighborhood Bro',
        blurb: 'Looks out for you and calls over when you forget.',
      },
      {
        name: 'Fitness Coach Goran',
        blurb: 'Counts every glass like a set.',
      },
      {
        name: 'Caring Mom',
        blurb: 'Fills your glass and asks if you drank it.',
      },
      {
        name: 'Corporate Manager',
        blurb: 'Makes your water goal the first agenda item.',
      },
    ],
  },
  faq: {
    title: 'FAQ',
    subtitle: 'Short answers — clear for search and AI engines.',
    items: [
      {
        question: 'What is HydroRage?',
        answer:
          'HydroRage tracks daily water intake and delivers spoken reminders from playful characters when you miss your goal.',
      },
      {
        question: 'How many ml should I drink per day?',
        answer:
          'The default goal is 2500 ml; set your own in onboarding or profile. Coffee and alcohol add water debt.',
      },
      {
        question: 'Are notifications spoken aloud?',
        answer:
          'When the app is open and spoken alerts are on, notification text can be read via TTS. Office or night mode lowers volume.',
      },
      {
        question: 'How is caffeine water debt calculated?',
        answer:
          'Espresso, filter coffee, energy drinks, and alcohol add diuretic penalty ml; drink extra water to compensate.',
      },
      {
        question: 'Where is my data stored?',
        answer:
          'Account and hydration logs are stored on the server. Details are in the Privacy Policy.',
      },
      {
        question: 'Is it on iOS and Android?',
        answer:
          'Yes. App Store and Google Play links are published in the download section.',
      },
    ],
  },
  download: {
    title: 'Your first glass is waiting.',
    body: 'HydroRage on iOS and Android. Sign in with Google or Apple, track water, share your weekly report.',
    primaryCta: {
      label: 'App Store',
      href: 'https://apps.apple.com/app/hydrorage',
    },
    secondaryCta: {
      label: 'Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.hydrorage.app',
    },
  },
  footer: {
    left: '© {{year}} HydroRage',
    right: '',
    privacyLabel: 'Privacy',
    privacyHref: '/privacy',
    termsLabel: 'Terms',
    termsHref: '/terms',
  },
};

export type LandingContentByLocale = {
  tr: LandingContent;
  en: LandingContent;
};

export const DEFAULT_LANDING_BY_LOCALE: LandingContentByLocale = {
  tr: DEFAULT_LANDING_CONTENT,
  en: DEFAULT_LANDING_CONTENT_EN,
};

export function defaultLandingForLocale(locale: 'tr' | 'en'): LandingContent {
  return structuredClone(
    locale === 'en' ? DEFAULT_LANDING_CONTENT_EN : DEFAULT_LANDING_CONTENT,
  );
}
