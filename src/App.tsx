import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  Briefcase,
  Building2,
  Check,
  CheckSquare,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  Home,
  Info,
  KeyRound,
  Landmark,
  Languages,
  Layers,
  Lock,
  Package,
  PauseCircle,
  Search,
  ShoppingBag,
  Sparkles,
  Truck,
  Users,
  UtensilsCrossed,
  Wrench,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  UNIFIED_DEMO,
  type CategoryId,
  type IconKey,
  type Product,
  type ProductStatus,
} from './data/products';

type Lang = 'en' | 'ar';

const ICONS: Record<IconKey, typeof Users> = {
  users: Users,
  package: Package,
  wrench: Wrench,
  briefcase: Briefcase,
  utensils: UtensilsCrossed,
  building: Building2,
  'shopping-bag': ShoppingBag,
  truck: Truck,
  landmark: Landmark,
  'check-square': CheckSquare,
  home: Home,
  globe: Globe,
  bot: Bot,
};

const UI = {
  en: {
    brand: 'Nexera',
    brandSub: 'Product Demo Hub',
    heroBadge: 'Unified Live Product Showcase',
    heroTitle: 'Explore Every Nexera System in One Place',
    heroSub:
      'Interactive live demos built for Kuwait & GCC businesses — ERP, POS, HRM, CRM, Inventory, Delivery Fleet, Online Ordering, and AI Agents.',
    credTitle: 'Unified Demo Credentials',
    credSubtitle: 'Works across Live Demos (Delivery Fleet uses username: demo)',
    emailLabel: 'Email / Username',
    passLabel: 'Password',
    copy: 'Copy',
    copied: 'Copied',
    copyBoth: 'Copy Login',
    closeModal: 'Close details',
    copyUserLabel: 'Copy demo username',
    copyPassLabel: 'Copy demo password',
    copyTenantLabel: 'Copy tenant slug',
    tenantLabel: 'Tenant',
    statTotal: 'Total Products',
    statLive: 'Unified Login Demos',
    statPublic: 'Public Showcases',
    searchPlaceholder: 'Search products, modules, industries...',
    launchDemo: 'Launch Demo',
    openSite: 'Open Live Site',
    openApp: 'Open System',
    demoGuide: 'Details',
    noLogin: 'No login required — open directly',
    unifiedLogin: 'Uses unified demo login',
    highlightsTitle: 'Key Capabilities & Demo Walkthrough',
    accessTitle: 'Demo Access',
    noResults: 'No systems match your search.',
    resetFilters: 'Reset filters',
    footerText: 'Nexera Business Suite · EasyOffice2026 · Built for live marketing demos & client discovery.',
    statusLabels: {
      'live-demo': 'Live Demo',
      public: 'Public Access',
      guided: 'Guided Demo',
      paused: 'DB Paused',
    } as Record<ProductStatus, string>,
  },
  ar: {
    brand: 'نيكسيرا',
    brandSub: 'بوابة العروض التجريبية',
    heroBadge: 'معرض الأنظمة الحية الموحد',
    heroTitle: 'استكشف جميع أنظمة نيكسيرا في مكان واحد',
    heroSub:
      'عروض تجريبية حية مصممة للشركات في الكويت والخليج — المحاسبة، نقاط البيع، الموارد البشرية، العملاء، المخزون، التوصيل، والذكاء الاصطناعي.',
    credTitle: 'بيانات الدخول الموحدة للعرض التجريبي',
    credSubtitle: 'تعمل على العروض الحية (نظام التوصيل يستخدم اسم المستخدم: demo)',
    emailLabel: 'البريد / اسم المستخدم',
    passLabel: 'كلمة المرور',
    copy: 'نسخ',
    copied: 'تم النسخ',
    copyBoth: 'نسخ البيانات',
    closeModal: 'إغلاق التفاصيل',
    copyUserLabel: 'نسخ اسم المستخدم التجريبي',
    copyPassLabel: 'نسخ كلمة المرور التجريبية',
    copyTenantLabel: 'نسخ اسم الشركة',
    tenantLabel: 'الشركة',
    statTotal: 'إجمالي الأنظمة',
    statLive: 'دخول موحد حي',
    statPublic: 'عروض مفتوحة',
    searchPlaceholder: 'ابحث عن نظام، وحدة، أو قطاع...',
    launchDemo: 'تشغيل العرض',
    openSite: 'فتح الموقع',
    openApp: 'فتح النظام',
    demoGuide: 'التفاصيل',
    noLogin: 'بدون تسجيل دخول — افتح مباشرة',
    unifiedLogin: 'يعمل ببيانات الدخول الموحدة',
    highlightsTitle: 'أبرز المزايا ودليل العرض',
    accessTitle: 'بيانات الدخول',
    noResults: 'لا توجد أنظمة مطابقة للبحث.',
    resetFilters: 'إعادة الضبط',
    footerText: 'مجموعة أنظمة نيكسيرا · EasyOffice2026 · بوابة العروض التسويقية والتعريفية.',
    statusLabels: {
      'live-demo': 'عرض حي',
      public: 'وصول مفتوح',
      guided: 'عرض موجه',
      paused: 'متوقف مؤقتاً',
    } as Record<ProductStatus, string>,
  },
};

function StatusBadge({ status, lang }: { status: ProductStatus; lang: Lang }) {
  const label = UI[lang].statusLabels[status];
  if (status === 'live-demo') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
        {label}
      </span>
    );
  }
  if (status === 'public') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700 ring-1 ring-sky-600/20">
        <Globe className="h-3 w-3" />
        {label}
      </span>
    );
  }
  if (status === 'paused') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-500/20">
        <PauseCircle className="h-3 w-3" />
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-600/20">
      <Lock className="h-3 w-3" />
      {label}
    </span>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [category, setCategory] = useState<CategoryId>('all');
  const [query, setQuery] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selected, setSelected] = useState<Product | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const t = UI[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    if (!selected) return;
    triggerRef.current = document.activeElement as HTMLElement | null;
    const dialog = modalRef.current;
    const getFocusable = () =>
      dialog
        ? Array.from(
            dialog.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          )
        : [];

    const initial = getFocusable()[0] ?? dialog;
    initial?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusable();
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !dialog?.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialog?.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      triggerRef.current?.focus();
    };
  }, [selected]);

  const copyText = async (text: string, key: string) => {
    let copied = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }
    if (!copied) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      } finally {
        document.body.removeChild(ta);
      }
    }
    if (!copied) return;
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      const haystack = [
        p.nameEn,
        p.nameAr,
        p.taglineEn,
        p.taglineAr,
        p.descriptionEn,
        p.descriptionAr,
        ...p.modulesEn,
        ...p.modulesAr,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  const liveCount = PRODUCTS.filter((p) => p.status === 'live-demo').length;
  const publicCount = PRODUCTS.filter((p) => p.status === 'public').length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-sm">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold tracking-tight text-slate-900">
                  {t.brand}
                </span>
                <span className="hidden rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 sm:inline-block">
                  {t.brandSub}
                </span>
              </div>
              <p className="text-xs text-slate-500">EasyOffice2026</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                copyText(
                  `Email: ${UNIFIED_DEMO.email} (Delivery Fleet username: demo)\nPassword: ${UNIFIED_DEMO.password}`,
                  'nav-both'
                )
              }
              className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
            >
              {copiedKey === 'nav-both' ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <KeyRound className="h-3.5 w-3.5 text-blue-600" />
              )}
              {copiedKey === 'nav-both' ? t.copied : t.copyBoth}
            </button>

            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-slate-300 hover:bg-slate-50"
            >
              <Languages className="h-3.5 w-3.5 text-indigo-600" />
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero + Unified Credentials */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(99,102,241,0.18),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-blue-200 ring-1 ring-white/15 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-blue-300" />
                {t.heroBadge}
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t.heroTitle}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100/85 sm:text-lg">
                {t.heroSub}
              </p>

              {/* Stats Strip */}
              <div className="mt-7 flex flex-wrap gap-3">
                <div className="rounded-xl bg-white/10 px-4 py-2.5 ring-1 ring-white/10 backdrop-blur-sm">
                  <div className="text-xl font-bold text-white">{PRODUCTS.length}</div>
                  <div className="text-xs text-blue-200/80">{t.statTotal}</div>
                </div>
                <div className="rounded-xl bg-emerald-500/15 px-4 py-2.5 ring-1 ring-emerald-400/25 backdrop-blur-sm">
                  <div className="text-xl font-bold text-emerald-300">{liveCount}</div>
                  <div className="text-xs text-emerald-100/85">{t.statLive}</div>
                </div>
                <div className="rounded-xl bg-sky-500/15 px-4 py-2.5 ring-1 ring-sky-400/25 backdrop-blur-sm">
                  <div className="text-xl font-bold text-sky-300">{publicCount}</div>
                  <div className="text-xs text-sky-100/85">{t.statPublic}</div>
                </div>
              </div>
            </div>

            {/* Unified Credentials Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/25 text-blue-200 ring-1 ring-blue-400/30">
                      <KeyRound className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-white">{t.credTitle}</h2>
                      <p className="text-xs text-blue-200/80">{t.credSubtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {/* Email / Username */}
                  <div className="rounded-xl bg-slate-950/50 p-3 ring-1 ring-white/10">
                    <div className="text-[11px] font-medium uppercase tracking-wider text-blue-200/70">
                      {t.emailLabel}
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <code
                        dir="ltr"
                        className="truncate font-mono text-sm font-semibold text-white"
                      >
                        {UNIFIED_DEMO.email}
                      </code>
                      <button
                        type="button"
                        onClick={() => copyText(UNIFIED_DEMO.email, 'hero-email')}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-white/20"
                      >
                        {copiedKey === 'hero-email' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        {copiedKey === 'hero-email' ? t.copied : t.copy}
                      </button>
                    </div>
                  </div>

                  {/* Password */}
                  <div className="rounded-xl bg-slate-950/50 p-3 ring-1 ring-white/10">
                    <div className="text-[11px] font-medium uppercase tracking-wider text-blue-200/70">
                      {t.passLabel}
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <code
                        dir="ltr"
                        className="truncate font-mono text-sm font-semibold text-white"
                      >
                        {showPass ? UNIFIED_DEMO.password : '•••••••••••••••'}
                      </code>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setShowPass((v) => !v)}
                          aria-label="Toggle password visibility"
                          className="rounded-lg bg-white/10 p-1.5 text-blue-100 transition hover:bg-white/20"
                        >
                          {showPass ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => copyText(UNIFIED_DEMO.password, 'hero-pass')}
                          className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-white/20"
                        >
                          {copiedKey === 'hero-pass' ? (
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copiedKey === 'hero-pass' ? t.copied : t.copy}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              const count =
                cat.id === 'all'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {lang === 'en' ? cat.labelEn : cat.labelAr}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 ltr:left-3 rtl:right-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-xl border border-slate-200 bg-white py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none ltr:pl-9 ltr:pr-3 rtl:pr-9 rtl:pl-3"
            />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-sm font-medium text-slate-600">{t.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="mt-3 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const Icon = ICONS[product.icon];
              const name = lang === 'en' ? product.nameEn : product.nameAr;
              const tagline = lang === 'en' ? product.taglineEn : product.taglineAr;
              const desc = lang === 'en' ? product.descriptionEn : product.descriptionAr;
              const modules = lang === 'en' ? product.modulesEn : product.modulesAr;
              const note = lang === 'en' ? product.loginNoteEn : product.loginNoteAr;

              const ctaLabel =
                product.status === 'live-demo'
                  ? t.launchDemo
                  : product.status === 'public'
                    ? t.openSite
                    : t.openApp;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                >
                  {/* Top Accent Strip */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${product.accent}`} />

                  <div className="flex flex-1 flex-col p-5">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${product.accent} text-white shadow-sm`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <StatusBadge status={product.status} lang={lang} />
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900">
                      {name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-blue-700">{tagline}</p>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                      {desc}
                    </p>

                    {/* Modules */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {modules.map((mod) => (
                        <span
                          key={mod}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>

                    {/* Login Info Strip */}
                    <div className="mt-4 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600 ring-1 ring-slate-200/70">
                      {product.authType === 'unified' && (
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-medium text-slate-700">
                            {note || t.unifiedLogin}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              copyText(
                                product.tenantSlug ?? UNIFIED_DEMO.email,
                                `card-${product.id}`
                              )
                            }
                            className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-blue-700 ring-1 ring-slate-200 hover:bg-blue-50"
                          >
                            {copiedKey === `card-${product.id}` ? (
                              <Check className="h-3 w-3 text-emerald-600" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                            {copiedKey === `card-${product.id}`
                              ? t.copied
                              : product.tenantSlug ?? t.copy}
                          </button>
                        </div>
                      )}
                      {product.authType === 'custom-username' && (
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate font-medium text-slate-700">
                            {note}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              copyText(product.loginUsername || 'demo', `card-${product.id}`)
                            }
                            className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-blue-700 ring-1 ring-slate-200 hover:bg-blue-50"
                          >
                            {copiedKey === `card-${product.id}` ? (
                              <Check className="h-3 w-3 text-emerald-600" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                            {copiedKey === `card-${product.id}` ? t.copied : product.loginUsername}
                          </button>
                        </div>
                      )}
                      {product.authType === 'public' && (
                        <span className="font-medium text-sky-700">{t.noLogin}</span>
                      )}
                      {(product.authType === 'guided' || product.authType === 'paused') && (
                        <span className="font-medium text-slate-600">{note}</span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex items-center gap-2">
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                      >
                        {ctaLabel}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelected(product)}
                        className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                      >
                        <Info className="h-3.5 w-3.5" />
                        {t.demoGuide}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          {t.footerText}
        </div>
      </footer>

      {/* Product Details Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="details-modal-title"
            tabIndex={-1}
            className="flex max-h-[calc(100vh-2rem)] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`h-2 w-full shrink-0 bg-gradient-to-r ${selected.accent}`} />
            <div className="overflow-y-auto p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <StatusBadge status={selected.status} lang={lang} />
                  <h3
                    id="details-modal-title"
                    className="mt-2.5 text-xl font-extrabold text-slate-900"
                  >
                    {lang === 'en' ? selected.nameEn : selected.nameAr}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-blue-700">
                    {lang === 'en' ? selected.taglineEn : selected.taglineAr}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label={t.closeModal}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {lang === 'en' ? selected.descriptionEn : selected.descriptionAr}
              </p>

              {/* Highlights */}
              <div className="mt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t.highlightsTitle}
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {(lang === 'en' ? selected.highlightsEn : selected.highlightsAr).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Credentials Box */}
              {(selected.authType === 'unified' || selected.authType === 'custom-username') && (
                <div className="mt-5 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t.accessTitle}
                  </div>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {selected.tenantSlug && (
                      <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 ring-1 ring-slate-200 sm:col-span-2">
                        <span className="text-xs text-slate-500">
                          {t.tenantLabel}:{' '}
                          <code dir="ltr" className="font-mono font-semibold text-slate-800">
                            {selected.tenantSlug}
                          </code>
                        </span>
                        <button
                          type="button"
                          aria-label={t.copyTenantLabel}
                          onClick={() => copyText(selected.tenantSlug!, 'modal-tenant')}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          {copiedKey === 'modal-tenant' ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    )}
                    <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 ring-1 ring-slate-200">
                      <code dir="ltr" className="truncate font-mono text-xs font-semibold text-slate-800">
                        {selected.authType === 'custom-username'
                          ? selected.loginUsername
                          : UNIFIED_DEMO.email}
                      </code>
                      <button
                        type="button"
                        aria-label={t.copyUserLabel}
                        onClick={() =>
                          copyText(
                            selected.authType === 'custom-username'
                              ? selected.loginUsername || 'demo'
                              : UNIFIED_DEMO.email,
                            'modal-user'
                          )
                        }
                        className="text-blue-600 hover:text-blue-800"
                      >
                        {copiedKey === 'modal-user' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                    <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 ring-1 ring-slate-200">
                      <code dir="ltr" className="truncate font-mono text-xs font-semibold text-slate-800">
                        {UNIFIED_DEMO.password}
                      </code>
                      <button
                        type="button"
                        aria-label={t.copyPassLabel}
                        onClick={() => copyText(UNIFIED_DEMO.password, 'modal-pass')}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        {copiedKey === 'modal-pass' ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  {selected.status === 'live-demo' ? t.launchDemo : t.openSite}
                  <ExternalLink className="h-4 w-4" />
                </a>
                {selected.secondaryUrl && (
                  <a
                    href={selected.secondaryUrl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    {lang === 'en' ? selected.secondaryUrl.labelEn : selected.secondaryUrl.labelAr}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
