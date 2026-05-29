'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// ─── Dictionnaires ────────────────────────────────────────────────────────────

const translations = {
  fr: {
    // Header nav
    nav_models:     'Modèles',
    nav_studio:     'Studio',
    nav_gallery:    'Galerie',
    nav_photo:      'Photo IA',
    nav_pricing:    'Tarifs',
    nav_guides:     'Guides',
    nav_login:      'Connexion',
    nav_signup:     'Créer un compte',
    nav_all_models: 'Voir tous les modèles',

    // Hero
    hero_badge:          'Propulsé par Kling 3.0 IA',
    hero_title_1:        'Le Studio Créatif IA —',
    hero_title_ai:       'Vidéos & Photos',
    hero_title_2:        'en quelques secondes',
    hero_subtitle:       "Crée des visuels professionnels par IA et paie en Dinars algériens. Sans abonnement, sans VPN, sans carte internationale.",
    hero_cta_primary:    'Commencer gratuitement',
    hero_cta_video:      'Générer une vidéo',
    hero_cta_photo:      'Générer une photo',
    hero_cta_secondary:  'Voir les tarifs',
    hero_counter_label:  'vidéos créées cette semaine',
    hero_trust_1:        'Sans abonnement obligatoire',
    hero_trust_2:        'Paiement en DZD',
    hero_trust_3:        'Résultats en 2 minutes',

    // Features
    features_title:    'Tout ce dont vous avez besoin',
    features_subtitle: 'Une plateforme complète conçue spécialement pour les créateurs algériens',
    feat_ai_title:       'Génération IA Kling 3.0',
    feat_ai_desc:        'Technologie de pointe pour créer des vidéos cinématiques réalistes en quelques minutes.',
    feat_presets_title:  'Bibliothèque de présets',
    feat_presets_desc:   '12 styles pré-configurés pour la publicité, lifestyle, anime, food, voyage et plus encore.',
    feat_storage_title:  'Stockage sécurisé',
    feat_storage_desc:   'Vos vidéos sont stockées en sécurité et disponibles pendant 30 jours depuis votre galerie.',
    feat_payment_title:  'Paiement en DZD',
    feat_payment_desc:   'Payez directement en dinars algériens. Fini les conversions en devises étrangères.',

    // Tutorial
    tutorial_badge:       'Guide vidéo',
    tutorial_title:       'Comment utiliser DinarStudio ?',
    tutorial_subtitle:    'Créez votre première vidéo IA en quelques minutes',
    tutorial_placeholder: 'Tutoriel vidéo bientôt disponible',
    tutorial_duration:    'Durée estimée : 1 min 30 sec',
    tutorial_official:    'Tutoriel officiel',
    tutorial_link:        'Voir tous les guides',
    tutorial_updated:     "Mise à jour : Aujourd'hui",

    // Showcase
    showcase_title:    'Ce que vous pouvez créer',
    showcase_subtitle: 'Des vidéos IA adaptées au marché algérien et MENA — cliquez pour voir le prompt',

    // Pricing
    pricing_title:         'Des tarifs accessibles en DZD',
    pricing_subtitle:      'À partir de 990 DA. Aucun engagement.',
    pricing_payment_label: 'Moyens de paiement acceptés en Algérie',
    pricing_more:          'Voir tous les détails',

    // CTA
    cta_title:      'Prêt à créer vos premières vidéos ?',
    cta_subtitle:   "Rejoignez les créateurs algériens qui utilisent l'IA pour transformer leur contenu",
    cta_primary:    'Commencer gratuitement',
    cta_secondary:  'Voir les tarifs',

    // Footer
    footer_tagline:   '🇩🇿 Fait en Algérie',
    footer_copyright: '© 2026 DinarStudio. Tous droits réservés. Fait en Algérie 🇩🇿',
    footer_prices:    'Tarifs',
    footer_models:    'Modèles',
    footer_cgu:       'CGU',
    footer_privacy:   'Confidentialité',
    footer_contact:   'Contact',
    footer_faq:       'FAQ',
  },

  ar: {
    // Header nav
    nav_models:     'النماذج',
    nav_studio:     'الاستديو',
    nav_gallery:    'المعرض',
    nav_photo:      'صورة IA',
    nav_pricing:    'الأسعار',
    nav_guides:     'الأدلة',
    nav_login:      'تسجيل الدخول',
    nav_signup:     'إنشاء حساب',
    nav_all_models: 'عرض جميع النماذج',

    // Hero
    hero_badge:          'مدعوم بـ Kling 3.0 AI',
    hero_title_1:        'استديو الإبداع الرقمي —',
    hero_title_ai:       'فيديو وصور',
    hero_title_2:        'في ثوانٍ بالدينار الجزائري',
    hero_subtitle:       'أنشئ مرئيات احترافية بالذكاء الاصطناعي وادفع بالدينار الجزائري. بدون اشتراك، بدون VPN، بدون بطاقة دولية.',
    hero_cta_primary:    'ابدأ مجاناً',
    hero_cta_video:      'إنشاء فيديو',
    hero_cta_photo:      'إنشاء صورة',
    hero_cta_secondary:  'عرض الأسعار',
    hero_counter_label:  'مقطع فيديو تم إنشاؤه هذا الأسبوع',
    hero_trust_1:        'بدون اشتراك إلزامي',
    hero_trust_2:        'الدفع بالدينار',
    hero_trust_3:        'نتائج في دقيقتين',

    // Features
    features_title:    'كل ما تحتاجه',
    features_subtitle: 'منصة متكاملة مصممة خصيصاً للمبدعين الجزائريين',
    feat_ai_title:       'توليد Kling 3.0 بالذكاء الاصطناعي',
    feat_ai_desc:        'تقنية متطورة لإنشاء مقاطع فيديو سينمائية واقعية في دقائق.',
    feat_presets_title:  'مكتبة الإعدادات المسبقة',
    feat_presets_desc:   '12 نمطاً جاهزاً للإعلانات ونمط الحياة والأنيمي والطعام والسفر والمزيد.',
    feat_storage_title:  'تخزين آمن',
    feat_storage_desc:   'مقاطع الفيديو الخاصة بك مخزنة بأمان ومتاحة لمدة 30 يوماً من معرضك.',
    feat_payment_title:  'الدفع بالدينار الجزائري',
    feat_payment_desc:   'ادفع مباشرة بالدينار الجزائري. لا مزيد من التحويلات بالعملات الأجنبية.',

    // Tutorial
    tutorial_badge:       'دليل فيديو',
    tutorial_title:       'كيفية استخدام DinarStudio؟',
    tutorial_subtitle:    'أنشئ أول فيديو بالذكاء الاصطناعي في دقائق',
    tutorial_placeholder: 'الفيديو التعليمي قريباً',
    tutorial_duration:    'المدة المقدرة: دقيقة و30 ثانية',
    tutorial_official:    'الدليل الرسمي',
    tutorial_link:        'عرض جميع الأدلة',
    tutorial_updated:     'آخر تحديث: اليوم',

    // Showcase
    showcase_title:    'ما يمكنك إنشاؤه',
    showcase_subtitle: 'مقاطع فيديو بالذكاء الاصطناعي مُكيَّفة للسوق الجزائرية والشرق الأوسط',

    // Pricing
    pricing_title:         'أسعار في متناول الجميع بالدينار',
    pricing_subtitle:      'ابتداءً من 990 دج. بدون التزام.',
    pricing_payment_label: 'وسائل الدفع المقبولة في الجزائر',
    pricing_more:          'عرض جميع التفاصيل',

    // CTA
    cta_title:     'هل أنت مستعد لإنشاء أول مقاطع الفيديو؟',
    cta_subtitle:  'انضم إلى المبدعين الجزائريين الذين يستخدمون الذكاء الاصطناعي لتحويل محتواهم',
    cta_primary:   'ابدأ مجاناً',
    cta_secondary: 'عرض الأسعار',

    // Footer
    footer_tagline:   '🇩🇿 صُنع في الجزائر',
    footer_copyright: '© 2026 DinarStudio. جميع الحقوق محفوظة. صُنع في الجزائر 🇩🇿',
    footer_prices:    'الأسعار',
    footer_models:    'النماذج',
    footer_cgu:       'الشروط',
    footer_privacy:   'الخصوصية',
    footer_contact:   'اتصل بنا',
    footer_faq:       'الأسئلة الشائعة',
  },

  en: {
    // Header nav
    nav_models:     'Models',
    nav_studio:     'Studio',
    nav_gallery:    'Gallery',
    nav_photo:      'AI Photo',
    nav_pricing:    'Pricing',
    nav_guides:     'Guides',
    nav_login:      'Login',
    nav_signup:     'Create account',
    nav_all_models: 'View all models',

    // Hero
    hero_badge:          'Powered by Kling 3.0 AI',
    hero_title_1:        'The AI Creative Studio —',
    hero_title_ai:       'Videos & Photos',
    hero_title_2:        'in seconds',
    hero_subtitle:       'Create professional visuals with AI and pay in Algerian Dinars. No subscription, no VPN, no international card.',
    hero_cta_primary:    'Start for free',
    hero_cta_video:      'Generate a video',
    hero_cta_photo:      'Generate a photo',
    hero_cta_secondary:  'View pricing',
    hero_counter_label:  'videos created this week',
    hero_trust_1:        'No mandatory subscription',
    hero_trust_2:        'Payment in DZD',
    hero_trust_3:        'Results in 2 minutes',

    // Features
    features_title:    'Everything you need',
    features_subtitle: 'A complete platform designed specifically for Algerian creators',
    feat_ai_title:       'Kling 3.0 AI Generation',
    feat_ai_desc:        'Cutting-edge technology to create realistic cinematic videos in minutes.',
    feat_presets_title:  'Preset library',
    feat_presets_desc:   '12 pre-configured styles for advertising, lifestyle, anime, food, travel and more.',
    feat_storage_title:  'Secure storage',
    feat_storage_desc:   'Your videos are securely stored and available for 30 days from your gallery.',
    feat_payment_title:  'Payment in DZD',
    feat_payment_desc:   'Pay directly in Algerian dinars. No more foreign currency conversions.',

    // Tutorial
    tutorial_badge:       'Video guide',
    tutorial_title:       'How to use DinarStudio?',
    tutorial_subtitle:    'Create your first AI video in minutes',
    tutorial_placeholder: 'Tutorial video coming soon',
    tutorial_duration:    'Estimated duration: 1 min 30 sec',
    tutorial_official:    'Official tutorial',
    tutorial_link:        'View all guides',
    tutorial_updated:     'Updated: Today',

    // Showcase
    showcase_title:    'What you can create',
    showcase_subtitle: 'AI videos adapted for the Algerian and MENA market — click to see the prompt',

    // Pricing
    pricing_title:         'Affordable pricing in DZD',
    pricing_subtitle:      'Starting from 990 DA. No commitment.',
    pricing_payment_label: 'Payment methods accepted in Algeria',
    pricing_more:          'View all details',

    // CTA
    cta_title:     'Ready to create your first videos?',
    cta_subtitle:  'Join Algerian creators using AI to transform their content',
    cta_primary:   'Start for free',
    cta_secondary: 'View pricing',

    // Footer
    footer_tagline:   '🇩🇿 Made in Algeria',
    footer_copyright: '© 2026 DinarStudio. All rights reserved. Made in Algeria 🇩🇿',
    footer_prices:    'Pricing',
    footer_models:    'Models',
    footer_cgu:       'Terms',
    footer_privacy:   'Privacy',
    footer_contact:   'Contact',
    footer_faq:       'FAQ',
  },
} as const;

export type LangCode    = keyof typeof translations;
export type Translation = keyof typeof translations['fr'];

// ─── Context ─────────────────────────────────────────────────────────────────

interface I18nCtx {
  lang:    LangCode;
  setLang: (code: LangCode) => void;
  t:       (key: Translation) => string;
}

const I18nContext = createContext<I18nCtx>({
  lang:    'fr',
  setLang: () => {},
  t:       (k) => k,
});

// ─── Provider ────────────────────────────────────────────────────────────────

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>('fr');

  useEffect(() => {
    const saved = localStorage.getItem('ds_lang') as LangCode | null;
    if (saved && saved in translations) applyLang(saved, false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyLang = (code: LangCode, save = true) => {
    setLangState(code);
    document.documentElement.setAttribute('lang', code);
    document.documentElement.setAttribute('dir', code === 'ar' ? 'rtl' : 'ltr');
    if (save) localStorage.setItem('ds_lang', code);
  };

  const t = (key: Translation): string =>
    (translations[lang] as Record<string, string>)[key]
    ?? (translations['fr'] as Record<string, string>)[key]
    ?? key;

  return (
    <I18nContext.Provider value={{ lang, setLang: applyLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useLanguage() {
  return useContext(I18nContext);
}
