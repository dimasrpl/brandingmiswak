import { useCallback, useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import {
  ASSETS,
  TRANSLATIONS,
  type DivisionKey,
  type Language,
  type PageView,
} from './i18n/translations';
import { SafeImage } from './components/SafeImage';
import { DivisionDetailView } from './components/DivisionDetailView';
import { BackToHomeButton } from './components/BackToHomeButton';

const STORAGE_LANG_KEY = 'livinsea_lang';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'en' || saved === 'id') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

function getPageFromLocation(): PageView {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/livinseafood' || path === '/seafood') return 'seafood';
  if (path === '/doktergigi' || path === '/dental') return 'dental';
  if (path === '/miswak') return 'miswak';
  return 'home';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [activePage, setActivePage] = useState<PageView>(getPageFromLocation);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  // Preserve current scroll position when toggling EN <-> ID
  const handleChangeLanguage = useCallback((nextLang: Language) => {
    const currentScrollY = window.scrollY;
    setLang(nextLang);
    requestAnimationFrame(() => {
      window.scrollTo({ top: currentScrollY, behavior: 'auto' });
    });
  }, []);

  const handleSelectDivision = useCallback((key: DivisionKey) => {
    const pathMap: Record<DivisionKey, string> = {
      seafood: '/livinseafood',
      dental: '/doktergigi',
      miswak: '/miswak',
    };
    try {
      window.history.pushState(null, '', pathMap[key]);
    } catch {
      // Ignore history errors
    }
    setActivePage(key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoHome = useCallback(() => {
    try {
      if (window.location.pathname !== '/') {
        window.history.pushState(null, '', '/');
      }
    } catch {
      // Ignore history errors
    }
    setActivePage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const divisionOrder: DivisionKey[] = ['seafood', 'dental', 'miswak'];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top-Right Minimal Bilingual Language Switcher with Icons */}
      <div
        role="group"
        aria-label="Language switcher"
        className="fixed top-4 right-4 z-40 inline-flex items-center gap-1 p-1 rounded-lg bg-white/95 backdrop-blur-sm border border-slate-200 shadow-sm"
      >
        <Globe className="w-3.5 h-3.5 text-slate-400 ml-1.5 mr-0.5 shrink-0" aria-hidden="true" />
        <button
          type="button"
          onClick={() => handleChangeLanguage('en')}
          aria-pressed={lang === 'en'}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            lang === 'en'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:text-slate-950'
          }`}
        >
          <svg
            viewBox="0 0 24 18"
            className="w-4 h-3 rounded-[2px] border border-black/10 shrink-0"
            aria-hidden="true"
          >
            <rect width="24" height="18" fill="#012169" />
            <path d="M0 0L24 18M24 0L0 18" stroke="#FFFFFF" strokeWidth="3.2" />
            <path d="M0 0L24 18M24 0L0 18" stroke="#C8102E" strokeWidth="1.6" />
            <path d="M12 0V18M0 9H24" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M12 0V18M0 9H24" stroke="#C8102E" strokeWidth="3" />
          </svg>
          <span>EN</span>
        </button>
        <button
          type="button"
          onClick={() => handleChangeLanguage('id')}
          aria-pressed={lang === 'id'}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            lang === 'id'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:text-slate-950'
          }`}
        >
          <svg
            viewBox="0 0 24 18"
            className="w-4 h-3 rounded-[2px] border border-black/10 shrink-0"
            aria-hidden="true"
          >
            <rect width="24" height="9" fill="#CE1126" />
            <rect y="9" width="24" height="9" fill="#FFFFFF" />
          </svg>
          <span>ID</span>
        </button>
      </div>

      {activePage === 'home' ? (
        <main className="flex-1 bg-white">
          {/* Top Subtle Band + Zigzag Divider matching original livinseaasia.com */}
          <div className="w-full h-10 bg-slate-50/70 shadow-[inset_0_-1px_6px_rgba(0,0,0,0.06)] overflow-hidden flex items-end">
            <svg
              viewBox="0 0 1800 8"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="w-full h-2 fill-white"
            >
              <polygon points="0,8 10,0 20,8 30,0 40,8 50,0 60,8 70,0 80,8 90,0 100,8 110,0 120,8 130,0 140,8 150,0 160,8 170,0 180,8 190,0 200,8 210,0 220,8 230,0 240,8 250,0 260,8 270,0 280,8 290,0 300,8 310,0 320,8 330,0 340,8 350,0 360,8 370,0 380,8 390,0 400,8 410,0 420,8 430,0 440,8 450,0 460,8 470,0 480,8 490,0 500,8 510,0 520,8 530,0 540,8 550,0 560,8 570,0 580,8 590,0 600,8 610,0 620,8 630,0 640,8 650,0 660,8 670,0 680,8 690,0 700,8 710,0 720,8 730,0 740,8 750,0 760,8 770,0 780,8 790,0 800,8 810,0 820,8 830,0 840,8 850,0 860,8 870,0 880,8 890,0 900,8 910,0 920,8 930,0 940,8 950,0 960,8 970,0 980,8 990,0 1000,8 1010,0 1020,8 1030,0 1040,8 1050,0 1060,8 1070,0 1080,8 1090,0 1100,8 1110,0 1120,8 1130,0 1140,8 1150,0 1160,8 1170,0 1180,8 1190,0 1200,8 1210,0 1220,8 1230,0 1240,8 1250,0 1260,8 1270,0 1280,8 1290,0 1300,8 1310,0 1320,8 1330,0 1340,8 1350,0 1360,8 1370,0 1380,8 1390,0 1400,8 1410,0 1420,8 1430,0 1440,8 1450,0 1460,8 1470,0 1480,8 1490,0 1500,8 1510,0 1520,8 1530,0 1540,8 1550,0 1560,8 1570,0 1580,8 1590,0 1600,8 1610,0 1620,8 1630,0 1640,8 1650,0 1660,8 1670,0 1680,8 1690,0 1700,8 1710,0 1720,8 1730,0 1740,8 1750,0 1760,8 1770,0 1780,8 1790,0 1800,8" />
            </svg>
          </div>

          {/* Original Centered Brand Header + Emblem + Taglines */}
          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-full max-w-[540px] px-2">
                <SafeImage
                  src={ASSETS.brandHeader}
                  alt="Livinsea Cakrawala Asia"
                  loading="eager"
                  className="w-full h-auto object-contain mx-auto"
                />
              </div>

              <div className="mt-6 w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
                <SafeImage
                  src={ASSETS.brandEmblem}
                  alt="Livinsea Asia Emblem"
                  loading="eager"
                  className="w-full h-full object-contain object-center"
                />
              </div>

              <h1 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
                {t.home.headlinePrimary}
              </h1>

              <h2 className="mt-14 sm:mt-18 font-display text-2xl sm:text-3xl lg:text-[2rem] font-bold tracking-tight text-slate-950 text-balance">
                {t.home.headlineSecondary}
              </h2>
            </div>
          </section>

          {/* Original 3-Column Circular Division Badges Row */}
          <section id="divisions" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16 sm:pb-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {divisionOrder.map((key) => {
                const div = t.divisions[key];

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectDivision(key)}
                    aria-label={div.cardTitle}
                    className="group flex flex-col items-center text-center rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 hover:border-[#0284C7]/60 hover:shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
                  >
                    {/* Original Division Icon matching livinseaasia.com */}
                    <div className="w-full py-3 flex items-center justify-center rounded-xl bg-white">
                      <SafeImage
                        src={div.logoImage}
                        alt={div.logoAlt}
                        fallbackLabel={div.cardTitle}
                        loading="eager"
                        className="w-36 h-36 sm:w-40 sm:h-40 object-contain object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Exact Division Title (or Wordmark Image) Directly Below Icon */}
                    <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-slate-950 group-hover:text-[#0284C7] transition-colors flex items-center justify-center min-h-[2rem]">
                      {div.titleImage ? (
                        <SafeImage
                          src={div.titleImage}
                          alt={div.cardTitle}
                          fallbackLabel={div.cardTitle}
                          loading="eager"
                          className="h-7 sm:h-8 w-auto max-w-full object-contain object-center"
                        />
                      ) : (
                        div.cardTitle
                      )}
                    </h3>
                  </button>
                );
              })}
            </div>
          </section>
        </main>
      ) : (
        <div className="flex-1 bg-white">
          <DivisionDetailView
            divisionKey={activePage}
            lang={lang}
            t={t}
            quotaExceeded={quotaExceeded}
            onSelectDivision={handleSelectDivision}
          />
        </div>
      )}

      <BackToHomeButton
        activePage={activePage}
        label={t.backToHome}
        onGoHome={handleGoHome}
      />
    </div>
  );
}
