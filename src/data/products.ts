export type CategoryId =
  | 'all'
  | 'erp'
  | 'pos'
  | 'hr'
  | 'crm'
  | 'web-ai';

export type ProductStatus =
  | 'live-demo'
  | 'public'
  | 'guided'
  | 'paused';

export type IconKey =
  | 'users'
  | 'package'
  | 'wrench'
  | 'briefcase'
  | 'utensils'
  | 'building'
  | 'shopping-bag'
  | 'truck'
  | 'landmark'
  | 'check-square'
  | 'home'
  | 'globe'
  | 'bot';

export interface Product {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  status: ProductStatus;
  icon: IconKey;
  accent: string;
  url: string;
  secondaryUrl?: { labelEn: string; labelAr: string; url: string };
  nameEn: string;
  nameAr: string;
  taglineEn: string;
  taglineAr: string;
  descriptionEn: string;
  descriptionAr: string;
  modulesEn: string[];
  modulesAr: string[];
  highlightsEn: string[];
  highlightsAr: string[];
  authType: 'unified' | 'custom-username' | 'public' | 'guided' | 'paused';
  loginUsername?: string;
  loginNoteEn?: string;
  loginNoteAr?: string;
}

export const UNIFIED_DEMO = {
  email: 'demo@nexerakw.com',
  password: 'NexeraDemo2026!',
};

export const CATEGORIES: { id: CategoryId; labelEn: string; labelAr: string }[] = [
  { id: 'all', labelEn: 'All Systems', labelAr: 'جميع الأنظمة' },
  { id: 'pos', labelEn: 'POS & Retail', labelAr: 'نقاط البيع والتجزئة' },
  { id: 'erp', labelEn: 'ERP & Operations', labelAr: 'إدارة الأعمال والمحاسبة' },
  { id: 'hr', labelEn: 'HR & Fleet', labelAr: 'الموارد البشرية والتوصيل' },
  { id: 'crm', labelEn: 'Sales & CRM', labelAr: 'المبيعات والعملاء' },
  { id: 'web-ai', labelEn: 'Web & AI Agents', labelAr: 'المواقع والذكاء الاصطناعي' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'hrm-system',
    category: 'hr',
    status: 'live-demo',
    icon: 'users',
    accent: 'from-blue-600 to-indigo-600',
    url: 'https://hrm.nexerakw.com',
    nameEn: 'Nexera HRM',
    nameAr: 'نيكسيرا للموارد البشرية',
    taglineEn: 'Kuwait Labor Law HR, Payroll & Document Renewals',
    taglineAr: 'الموارد البشرية والرواتب وتجديد المعاملات وفق قانون العمل الكويتي',
    descriptionEn:
      'Multi-brand HR, payroll, attendance, overtime, end-of-service indemnity (EOS), and Mandoob document renewal tracking tailored for Kuwait.',
    descriptionAr:
      'نظام متكامل لإدارة الموظفين، الرواتب، الحضور، الإضافي، مكافأة نهاية الخدمة، وتجديد الإقامات والمعاملات.',
    modulesEn: ['Payroll & EOS', 'Attendance & OT', 'Document Renewals', 'Bilingual EN/AR'],
    modulesAr: ['الرواتب ونهاية الخدمة', 'الحضور والإضافي', 'تجديد المعاملات', 'عربي / إنجليزي'],
    highlightsEn: [
      'Pre-loaded with Demo Company sample employees, payroll sheets, and attendance.',
      'Kuwait Labor Law compliant end-of-service indemnity and leave calculations.',
      'Tracks Residency (Iqama), Civil ID, passport, and license renewals for Mandoob teams.',
      'Full Arabic RTL & English interface with PDF/Excel exports.',
    ],
    highlightsAr: [
      'جاهز ببيانات شركة تجريبية متكاملة للموظفين والرواتب والحضور.',
      'حساب مكافأة نهاية الخدمة والإجازات وفق قانون العمل الكويتي.',
      'متابعة تجديد الإقامات والبطاقات المدنية وجوازات السفر لفريق المندوبين.',
      'واجهة ثنائية اللغة (عربي/إنجليزي) مع تقارير PDF و Excel.',
    ],
    authType: 'unified',
    loginNoteEn: 'Scoped to Demo Company workspace',
    loginNoteAr: 'مخصص لبيئة الشركة التجريبية',
  },
  {
    id: 'nexera-pos',
    category: 'pos',
    status: 'live-demo',
    icon: 'utensils',
    accent: 'from-orange-500 to-rose-600',
    url: 'https://mudawwarah-pos.fly.dev',
    nameEn: 'Restaurant POS & KDS',
    nameAr: 'نقطة بيع المطاعم والمطبخ',
    taglineEn: 'Multi-Brand Restaurant POS, Kitchen Display & Inventory',
    taglineAr: 'نقطة بيع للمطاعم متعددة العلامات مع شاشة المطبخ والمخزون',
    descriptionEn:
      'High-speed cashier terminal with modifiers, combos, Kitchen Display System (KDS), shift reconciliation, recipes, and loyalty.',
    descriptionAr:
      'نظام كاشير سريع مع الإضافات والوجبات، شاشة عرض المطبخ، إقفال الورديات، الوصفات، ونقاط الولاء.',
    modulesEn: ['POS Terminal', 'Kitchen Display (KDS)', 'Modifiers & Combos', 'Shifts & Stock'],
    modulesAr: ['شاشة الكاشير', 'شاشة المطبخ KDS', 'الإضافات والوجبات', 'الورديات والمخزون'],
    highlightsEn: [
      'Multi-brand & multi-branch architecture with strict role-based access control.',
      'Real-time Kitchen Display System (KDS) ticket workflow and thermal receipt printing.',
      'Automatic recipe-level stock deduction and cashier shift cash-drawer reconciliation.',
      'Built-in promotions, discount policies, void approvals, and customer loyalty.',
    ],
    highlightsAr: [
      'يدعم عدة علامات تجارية وفروع مع صلاحيات دقيقة للمستخدمين.',
      'شاشة مطبخ فورية لمتابعة الطلبات مع طباعة الفواتير الحرارية.',
      'خصم تلقائي للمخزون حسب الوصفات وإقفال الصندوق لكل وردية.',
      'إدارة العروض، الخصومات، موافقات الإلغاء، وبرامج الولاء.',
    ],
    authType: 'unified',
  },
  {
    id: 'restaurant-mgmt',
    category: 'erp',
    status: 'live-demo',
    icon: 'building',
    accent: 'from-emerald-600 to-teal-600',
    url: 'https://mudawwarah-pos-test.fly.dev',
    nameEn: 'Restaurant Management System',
    nameAr: 'نظام إدارة المطاعم المتكامل',
    taglineEn: 'Central Kitchen, Purchases, Branch P&L & Accounting',
    taglineAr: 'المطبخ المركزي والمشتريات وأرباح الفروع والمحاسبة',
    descriptionEn:
      'Back-office operations suite connecting POS sales, central purchases, central kitchen transfers, HR, expenses, and per-branch accounting.',
    descriptionAr:
      'إدارة شاملة لعمليات المطاعم تشمل مبيعات الفروع، المشتريات المركزية، تحويلات المطبخ المركزي، والمحاسبة.',
    modulesEn: ['Central Purchases', 'Branch Cost Centres', 'Sales Proceeds', 'Full Accounting'],
    modulesAr: ['المشتريات المركزية', 'مراكز تكلفة الفروع', 'تحصيل المبيعات', 'محاسبة كاملة'],
    highlightsEn: [
      'Separates Sales Branches from Administrative Units (Accounts, HR, Central Kitchen).',
      'Tracks multi-channel sales proceeds (Cash, KNET, Talabat, Jahez, Keeta, Website).',
      'Central purchasing with supplier ledgers, invoice scanning, and branch transfers.',
      'Safe demo sandbox mirroring the full restaurant back-office workflow.',
    ],
    highlightsAr: [
      'فصل كامل بين فروع المبيعات والوحدات الإدارية والمطبخ المركزي.',
      'متابعة قنوات البيع والتحصيل (كاش، كي نت، طلبات، جاهز، كيتا، الموقع).',
      'مشتريات مركزية مع حسابات الموردين والتحويلات للفروع.',
      'بيئة تجريبية آمنة تحاكي دورة التشغيل الكاملة.',
    ],
    authType: 'unified',
  },
  {
    id: 'pos-retail',
    category: 'pos',
    status: 'live-demo',
    icon: 'wrench',
    accent: 'from-amber-500 to-orange-600',
    url: 'https://nexera-pos-retail.fly.dev',
    nameEn: 'Garage & Retail POS',
    nameAr: 'نقطة بيع الكراجات وقطع الغيار',
    taglineEn: 'Auto Services, Spare Parts Fitment & Multi-Branch Retail',
    taglineAr: 'خدمات السيارات وقطع الغيار والمبيعات متعددة الفروع',
    descriptionEn:
      'Purpose-built POS for auto workshops and spare parts retailers with vehicle fitment lookup, service bundles, purchasing, and stock transfers.',
    descriptionAr:
      'نظام مخصص للكراجات ومحلات قطع الغيار مع البحث حسب نوع السيارة، باقات الخدمة، المشتريات، وتحويل المخزون.',
    modulesEn: ['Parts Fitment', 'Service Bundles', 'Customer Ledger', 'Branch Stock'],
    modulesAr: ['توافق قطع الغيار', 'باقات الصيانة', 'حسابات العملاء', 'مخزون الفروع'],
    highlightsEn: [
      'Pre-loaded with Shuwaikh Main Garage & Al-Rai Spare Parts demo branches.',
      'Search spare parts by vehicle origin, make, model, and part subsystem.',
      'Handles service bundles, credit customers, purchase orders, and stock counts.',
      'Full bilingual English & Arabic KWD billing.',
    ],
    highlightsAr: [
      'مزود ببيانات تجريبية لفرعي كراج الشويخ وقطع غيار الري.',
      'بحث سريع عن قطع الغيار حسب نوع وموديل السيارة.',
      'دعم باقات الخدمات، المبيعات الآجلة، أوامر الشراء، وجرد المخزون.',
      'فواتير بالدينار الكويتي باللغتين العربية والإنجليزية.',
    ],
    authType: 'unified',
  },
  {
    id: 'nexera-crm',
    category: 'crm',
    status: 'live-demo',
    icon: 'briefcase',
    accent: 'from-violet-600 to-purple-600',
    url: 'https://nexera-crm-demo.fly.dev',
    nameEn: 'Nexera CRM',
    nameAr: 'نيكسيرا لإدارة علاقات العملاء',
    taglineEn: 'Leads, Deals, Quotes, Approvals & Customer Ledgers',
    taglineAr: 'العملاء المحتملين، الصفقات، عروض الأسعار، والموافقات',
    descriptionEn:
      'Commercial CRM managing customer profiles, sales pipeline, scheduled follow-ups, commercial quotes, approval workflows, and invoicing.',
    descriptionAr:
      'منصة متكاملة لإدارة ملفات العملاء، مراحل البيع، المتابعات، عروض الأسعار، الموافقات، والفواتير.',
    modulesEn: ['Sales Pipeline', 'Quotes & Approvals', 'Follow-up Tasks', 'Customer Ledgers'],
    modulesAr: ['مسار المبيعات', 'عروض الأسعار', 'مهام المتابعة', 'كشوف حساب العملاء'],
    highlightsEn: [
      'End-to-end commercial workflow from lead capture to quote approval and invoice.',
      'Database-per-workspace SaaS isolation architecture ready for enterprise clients.',
      'Built-in customer account ledgers and executive pipeline reporting.',
      'Ready to connect directly with Nexera ERP accounting.',
    ],
    highlightsAr: [
      'دورة مبيعات كاملة من تسجيل العميل إلى عرض السعر والموافقة والفاتورة.',
      'عزل كامل لقاعدة البيانات لكل شركة عميلة.',
      'كشوف حساب العملاء وتقارير أداء المبيعات.',
      'جاهز للربط المباشر مع نظام نيكسيرا المحاسبي.',
    ],
    authType: 'unified',
  },
  {
    id: 'nexera-inventory',
    category: 'pos',
    status: 'live-demo',
    icon: 'package',
    accent: 'from-cyan-600 to-blue-600',
    url: 'https://nexera-inventory.fly.dev',
    nameEn: 'Nexera Inventory',
    nameAr: 'نيكسيرا لإدارة المخزون',
    taglineEn: 'Photo-First Raw Material, Fabric Roll & Stock Tracking',
    taglineAr: 'إدارة مخزون المواد الخام والأقمشة بالصور',
    descriptionEn:
      'Visual inventory platform built for ateliers, stones, fabrics, and raw materials with roll tracking, reservations, and low-stock alerts.',
    descriptionAr:
      'نظام مخزون بصري للمشاغل والأقمشة والمواد الخام مع متابعة الرولات والحجوزات وتنبيهات النفاد.',
    modulesEn: ['Photo Catalog', 'Fabric Rolls', 'Reservations', 'Low-Stock Alerts'],
    modulesAr: ['كتالوج بالصور', 'متابعة الرولات', 'حجز المواد', 'تنبيهات المخزون'],
    highlightsEn: [
      'Dedicated Demo Company workspace isolated from live client inventory.',
      'Photo-first item cards make identifying fabrics, stones, and materials effortless.',
      'Tracks usage requests, warehouse locations, suppliers, and stock movements.',
      'Supports single sign-on integration with Nexera HRM.',
    ],
    highlightsAr: [
      'بيئة شركة تجريبية معزولة تماماً عن بيانات العملاء الفعليين.',
      'تصميم يعتمد على الصور لتسهيل التعرف على الأقمشة والمواد.',
      'متابعة طلبات الصرف، المواقع، الموردين، وحركات المخزون.',
      'يدعم تسجيل الدخول الموحد مع نظام نيكسيرا للموارد البشرية.',
    ],
    authType: 'unified',
    loginNoteEn: 'Scoped to Demo Company workspace',
    loginNoteAr: 'مخصص لبيئة الشركة التجريبية',
  },
  {
    id: 'delivery-management',
    category: 'hr',
    status: 'live-demo',
    icon: 'truck',
    accent: 'from-sky-600 to-indigo-600',
    url: 'https://delivery-management-demo.onrender.com',
    nameEn: 'Delivery Fleet Management',
    nameAr: 'نظام إدارة شركات التوصيل والأسطول',
    taglineEn: 'Drivers, Vehicles & Aggregator Fleet Operations (Kuwait)',
    taglineAr: 'إدارة السائقين والمركبات لشركات التوصيل في الكويت',
    descriptionEn:
      'Built for Kuwait delivery companies operating drivers and car/motorbike fleets across Talabat, Keeta, Jahez, Snoonu, and more.',
    descriptionAr:
      'مصمم لشركات التوصيل لإدارة السائقين والسيارات والدراجات العاملة مع طلبات وكيتا وجاهز وسنونو.',
    modulesEn: ['Driver Onboarding', 'Fleet & Vehicles', 'Aggregator Ops', 'Built-in HRM'],
    modulesAr: ['تعيين السائقين', 'السيارات والدراجات', 'تطبيقات التوصيل', 'شؤون الموظفين'],
    highlightsEn: [
      'Full 11-stage driver onboarding pipeline from passport & visa to Civil ID & fleet assignment.',
      'Tracks cars, motorbikes, mobile SIMs, housing, and KWD salaries/deductions.',
      'Dedicated fictional demo environment safe for marketing walkthroughs.',
      'Uses username "demo" with the same unified password.',
    ],
    highlightsAr: [
      'متابعة كاملة لمراحل استقدام وتعيين السائق حتى تسليم المركبة والعمل.',
      'إدارة السيارات والدراجات وخطوط الهاتف والسكن والرواتب بالدينار.',
      'بيئة تجريبية مخصصة وآمنة للعروض التسويقية.',
      'استخدم اسم المستخدم demo مع نفس كلمة المرور الموحدة.',
    ],
    authType: 'custom-username',
    loginUsername: 'demo',
    loginNoteEn: 'Username: demo (same password)',
    loginNoteAr: 'اسم المستخدم: demo (نفس كلمة المرور)',
  },
  {
    id: 'online-ordering',
    category: 'pos',
    status: 'public',
    icon: 'shopping-bag',
    accent: 'from-pink-600 to-rose-600',
    url: 'https://mudawwarah-web-test.fly.dev',
    secondaryUrl: {
      labelEn: 'Live Storefront',
      labelAr: 'المتجر المباشر',
      url: 'https://www.madawarah.com/r/mdawra',
    },
    nameEn: 'Online Ordering Storefront',
    nameAr: 'متجر الطلبات الإلكتروني للمطاعم',
    taglineEn: 'Direct Branded Ordering Website Synced with POS',
    taglineAr: 'موقع طلبات إلكتروني مباشر مرتبط بنقطة البيع',
    descriptionEn:
      'Commission-free direct restaurant ordering storefront with live POS menu sync, modifiers, delivery zones, and KNET/card checkout.',
    descriptionAr:
      'موقع طلبات مباشر بدون عمولات مع مزامنة فورية للقائمة من الكاشير ومناطق التوصيل والدفع الإلكتروني.',
    modulesEn: ['POS Menu Sync', 'Modifiers & Cart', 'Delivery Zones', 'No Commission'],
    modulesAr: ['مزامنة القائمة', 'الإضافات والسلة', 'مناطق التوصيل', 'بدون عمولات'],
    highlightsEn: [
      'Open directly — no login required to browse the customer ordering experience.',
      'Menus and prices stay automatically synchronized with the Restaurant POS.',
      'Eliminates aggregator commissions on repeat direct customer orders.',
      'Includes both the test storefront and the live production brand showcase.',
    ],
    highlightsAr: [
      'متاح مباشرة بدون تسجيل دخول لتجربة طلب العميل.',
      'تحديث تلقائي للقوائم والأسعار مباشرة من نظام نقطة البيع.',
      'يوفر عمولات تطبيقات التوصيل على طلبات العملاء المباشرة.',
      'يتضمن النسخة التجريبية ورابط المتجر الفعلي.',
    ],
    authType: 'public',
  },
  {
    id: 'nexera-erp',
    category: 'erp',
    status: 'paused',
    icon: 'landmark',
    accent: 'from-slate-700 to-slate-900',
    url: 'https://nexera-erp.fly.dev',
    nameEn: 'Nexera ERP & Qayd XBRL',
    nameAr: 'نيكسيرا للمحاسبة وتقارير XBRL',
    taglineEn: 'Multi-Tenant Double-Entry Accounting & Kuwait MOCI Filing',
    taglineAr: 'نظام محاسبي متكامل متعدد الشركات وتقارير قيد XBRL',
    descriptionEn:
      'Enterprise SaaS accounting platform with Chart of Accounts, double-entry journals, bank statement import, financial statements, and XBRL filing.',
    descriptionAr:
      'منصة محاسبية سحابية تشمل دليل الحسابات، القيود اليومية، استيراد كشوف البنك، القوائم المالية، وتقارير XBRL.',
    modulesEn: ['Double-Entry Ledger', 'Bank Importer', 'Financial Statements', 'XBRL Filing'],
    modulesAr: ['القيد المزدوج', 'استيراد كشوف البنك', 'القوائم المالية', 'تقارير XBRL'],
    highlightsEn: [
      'Fils-precision KWD accounting with strict multi-company and multi-tenant isolation.',
      'Generic EN/AR Excel/CSV bank statement importer with saved per-bank templates.',
      'Generates IFRS-taxonomy XBRL files per legal entity / CR.',
      'Note: Free-tier Supabase DB is currently paused — unpause in Supabase dashboard to activate live demo.',
    ],
    highlightsAr: [
      'محاسبة دقيقة بالفلس الكويتي مع عزل كامل للشركات.',
      'استيراد كشوف الحسابات البنكية بقوالب محفوظة لكل بنك.',
      'تصدير ملفات XBRL لكل سجل تجاري.',
      'ملاحظة: قاعدة البيانات متوقفة مؤقتاً في Supabase — يرجى تفعيلها لتشغيل العرض.',
    ],
    authType: 'paused',
    loginNoteEn: 'Unpause Supabase DB to activate',
    loginNoteAr: 'يتطلب تفعيل قاعدة البيانات في Supabase',
  },
  {
    id: 'approve-mgmt',
    category: 'erp',
    status: 'guided',
    icon: 'check-square',
    accent: 'from-teal-600 to-emerald-700',
    url: 'https://approve.nexerakw.com',
    nameEn: 'Approve Business Management',
    nameAr: 'نظام أبروف لإدارة الأعمال',
    taglineEn: 'Sales, Purchases, Expenses, Legal Cases & Staff Operations',
    taglineAr: 'إدارة المبيعات والمشتريات والمصاريف والقضايا والموظفين',
    descriptionEn:
      'All-in-one SME business management platform covering sales contracts, installment receipts, legal case tracking, purchases, and expenses.',
    descriptionAr:
      'نظام شامل لإدارة الشركات الصغيرة والمتوسطة يشمل العقود، التحصيلات، القضايا القانونية، المشتريات، والمصاريف.',
    modulesEn: ['Sales & Contracts', 'Purchases & Expenses', 'Legal Case Tracking', 'Staff & Vouchers'],
    modulesAr: ['المبيعات والعقود', 'المشتريات والمصاريف', 'متابعة القضايا', 'سندات القبض'],
    highlightsEn: [
      'Running live in production — kept protected without public demo credentials.',
      'Tracks installment contracts, court receipts, and legal case balances.',
      'Ideal for guided live walkthroughs by the sales/marketing team.',
    ],
    highlightsAr: [
      'يعمل حالياً كنظام إنتاج فعلي — محمي بدون حساب تجريبي عام.',
      'يتابع عقود الأقساط وسندات القبض ومستحقات القضايا القانونية.',
      'مناسب للعروض المباشرة عبر فريق المبيعات والتسويق.',
    ],
    authType: 'guided',
    loginNoteEn: 'Live production DB — guided demo only',
    loginNoteAr: 'قاعدة بيانات إنتاجية — عرض موجه فقط',
  },
  {
    id: 'easy-property',
    category: 'erp',
    status: 'guided',
    icon: 'home',
    accent: 'from-indigo-600 to-blue-700',
    url: 'https://easy-property-management.onrender.com',
    nameEn: 'Easy Property Management',
    nameAr: 'نظام إدارة العقارات والأملاك',
    taglineEn: 'Tenants, Lease Contracts, Inquiries & Maintenance Tracking',
    taglineAr: 'إدارة المستأجرين وعقود الإيجار والصيانة',
    descriptionEn:
      'Real estate and property management portal handling tenant records, lease agreements, rental inquiries, and building maintenance requests.',
    descriptionAr:
      'منصة لإدارة العقارات تشمل سجلات المستأجرين، عقود الإيجار، الاستفسارات، وطلبات الصيانة.',
    modulesEn: ['Tenants & Units', 'Lease Contracts', 'Inquiries', 'Maintenance'],
    modulesAr: ['المستأجرين والوحدات', 'عقود الإيجار', 'الاستفسارات', 'الصيانة'],
    highlightsEn: [
      'Live web application hosted on Render with full EN/AR interface.',
      'Centralizes tenant profiles, contract renewals, and maintenance tickets.',
      'Ask the team to seed a shared demo account once admin access is connected.',
    ],
    highlightsAr: [
      'تطبيق ويب حي بواجهة عربية وإنجليزية كاملة.',
      'إدارة مركزية للمستأجرين وتجديد العقود وبلاغات الصيانة.',
      'متاح للعرض الموجه ويمكن ربط الحساب الموحد به لاحقاً.',
    ],
    authType: 'guided',
    loginNoteEn: 'Guided demo — admin seed pending',
    loginNoteAr: 'عرض موجه — بانتظار ربط الحساب الموحد',
  },
  {
    id: 'whatsapp-ai-agents',
    category: 'web-ai',
    status: 'public',
    icon: 'bot',
    accent: 'from-green-600 to-emerald-600',
    url: 'https://mudawwarah-voice-agent.onrender.com',
    secondaryUrl: {
      labelEn: 'Mieyar WhatsApp Agent',
      labelAr: 'وكيل معيار للواتساب',
      url: 'https://mieyar-whatsapp-agent.fly.dev',
    },
    nameEn: 'WhatsApp AI Voice & Sales Agents',
    nameAr: 'وكلاء المبيعات الصوتيين بالذكاء الاصطناعي',
    taglineEn: 'Kuwaiti-Dialect Voice Note Ordering & Automated Customer Care',
    taglineAr: 'استقبال الطلبات بالرسائل الصوتية باللهجة الكويتية عبر واتساب',
    descriptionEn:
      'Conversational AI sales agents on WhatsApp that understand and reply in authentic Kuwaiti Arabic voice notes, taking orders directly into the POS/website.',
    descriptionAr:
      'وكلاء ذكاء اصطناعي على واتساب يفهمون ويردون برسائل صوتية باللهجة الكويتية ويحولون الطلبات مباشرة للنظام.',
    modulesEn: ['Kuwaiti Voice Notes', 'WhatsApp Ordering', 'Live Menu API', '24/7 AI Sales'],
    modulesAr: ['رسائل صوتية كويتية', 'طلبات واتساب', 'ربط مباشر بالقائمة', 'مبيعات 24/7'],
    highlightsEn: [
      'Understands spoken customer voice notes via Whisper and replies in Kuwaiti Arabic TTS.',
      'Pulls live menu items and submits confirmed orders directly to the ordering API.',
      'Includes both the Restaurant Voice Sales Agent and the Mieyar WhatsApp Consultancy Agent.',
    ],
    highlightsAr: [
      'يفهم الرسائل الصوتية للعملاء ويرد بصوت طبيعي باللهجة الكويتية.',
      'يقرأ القائمة الحية ويرسل الطلبات المؤكدة مباشرة للنظام.',
      'يشمل وكيل مبيعات المطاعم ووكيل استشارات معيار على واتساب.',
    ],
    authType: 'public',
  },
  {
    id: 'mieyar-website',
    category: 'web-ai',
    status: 'public',
    icon: 'globe',
    accent: 'from-slate-600 to-blue-800',
    url: 'https://mieyaraccounting.com',
    nameEn: 'Mieyar Accounting Consultancy',
    nameAr: 'موقع معيار للاستشارات المحاسبية',
    taglineEn: 'Corporate Website & Advisory Presence',
    taglineAr: 'الموقع الرسمي لخدمات الاستشارات المحاسبية والمالية',
    descriptionEn:
      'Public corporate website showcasing accounting, bookkeeping, financial advisory, and compliance services across all industries.',
    descriptionAr:
      'الموقع التعريفي لخدمات المحاسبة ومسك الدفاتر والاستشارات المالية لجميع القطاعات.',
    modulesEn: ['Corporate Showcase', 'Service Catalog', 'Lead Capture', 'Bilingual Web'],
    modulesAr: ['موقع تعريفي', 'دليل الخدمات', 'استقبال الطلبات', 'ثنائي اللغة'],
    highlightsEn: [
      'Live production corporate website at mieyaraccounting.com.',
      'Industry-neutral positioning covering all business domains in Kuwait.',
      'Open directly — no login required.',
    ],
    highlightsAr: [
      'موقع حي على النطاق mieyaraccounting.com.',
      'تغطية شاملة لجميع القطاعات التجارية في الكويت.',
      'مفتوح مباشرة بدون تسجيل دخول.',
    ],
    authType: 'public',
  },
];
