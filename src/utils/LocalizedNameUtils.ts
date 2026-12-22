/**
 * Nama program dan nama role berasal dari data backend (kolom `workspaces.name`
 * dan `roles.name`), bukan teks UI, jadi tidak ikut kamus i18next
 * (`src/i18n/locales/*.json` disinkron dari Tolgee dan akan tertimpa). Untuk
 * bahasa selain Indonesia (saat ini `ar`, `en`, dan `ru`) nama diterjemahkan di
 * klien. Pencarian memakai `key` program dulu, lalu label yang dinormalisasi.
 * Kalau tidak ada terjemahan, nama asli dikembalikan apa adanya.
 *
 * Disalin dari `packages/ui/src/utils/localized-name.ts` dan
 * `localized-name.en.ts` di repo smile-health/platform; jaga kamusnya tetap
 * sama. Setiap bahasa wajib punya key yang sama (dijaga oleh test).
 *
 * Hanya untuk tampilan. Jangan dipakai pada nilai form, payload API, ID, atau
 * kunci pencarian.
 */

import { MASTER_NAMES } from './MasterNames'

type NameDictionary = {
  byKey?: Record<string, string>
  byLabel: Record<string, string>
}

export const PROGRAM_NAMES: Record<string, NameDictionary> = {
  ar: {
    byKey: {
      waste_management: 'إدارة النفايات',
      immunization_beneficiaries: 'تحصين المستفيدين',
      immunization: 'التحصين',
      malaria: 'الملاريا',
      tb: 'السل',
      hiv: 'فيروس نقص المناعة البشرية',
      logistic: 'الأدوية الأساسية',
      dengue: 'حمى الضنك',
      dengue_beneficiaries: 'حمى الضنك',
      'bmhp-skrining': 'الفحص الصحي المجاني (PKG)',
      cancer: 'السرطان',
      hepatitis: 'التهاب الكبد',
      keswa: 'الصحة النفسية',
      frambusia: 'الداء العليقي',
      filariasis: 'داء الفيلاريات',
      diare: 'الإسهال',
      kusta: 'الجذام',
      kesga: 'صحة الأسرة',
      kesling: 'الصحة البيئية',
      Haji: 'الحج',
      Antivenom: 'مضاد السموم',
      rabies: 'داء الكلب',
    },
    byLabel: {
      waste_management: 'إدارة النفايات',
      immunization: 'تحصين المستفيدين',
      imunisasi: 'التحصين',
      malaria: 'الملاريا',
      tb: 'السل',
      tuberculosis: 'السل',
      tuberkulosis: 'السل',
      hiv: 'فيروس نقص المناعة البشرية',
      essential_medichines: 'الأدوية الأساسية',
      essential_medicines: 'الأدوية الأساسية',
      obat_essensial: 'الأدوية الأساسية',
      obat_esensial: 'الأدوية الأساسية',
      logistic: 'الأدوية الأساسية',
      global: 'عام',
      dengue: 'حمى الضنك',
      pkg: 'الفحص الصحي المجاني (PKG)',
      kanker: 'السرطان',
      cancer: 'السرطان',
      hepatitis: 'التهاب الكبد',
      kesehatan_jiwa: 'الصحة النفسية',
      frambusia: 'الداء العليقي',
      filariasis: 'داء الفيلاريات',
      diare: 'الإسهال',
      kusta: 'الجذام',
      kesehatan_keluarga: 'صحة الأسرة',
      kesehatan_lingkungan: 'الصحة البيئية',
      haji: 'الحج',
      antivenom: 'مضاد السموم',
      rabies: 'داء الكلب',
    },
  },
  en: {
    byKey: {
      waste_management: 'Waste Management',
      immunization_beneficiaries: 'Immunization for Beneficiaries',
      immunization: 'Immunization',
      malaria: 'Malaria',
      tb: 'TB',
      hiv: 'HIV',
      logistic: 'Essential Medicines',
      dengue: 'Dengue',
      dengue_beneficiaries: 'Dengue for Beneficiaries',
      'bmhp-skrining': 'Free Health Screening (PKG)',
      cancer: 'Cancer',
      hepatitis: 'Viral Hepatitis',
      keswa: 'Mental Health',
      frambusia: 'Yaws',
      filariasis: 'Lymphatic Filariasis',
      diare: 'Diarrhoeal Diseases',
      kusta: 'Leprosy',
      kesga: 'Family Health',
      kesling: 'Environmental Health',
      Haji: 'Hajj',
      Antivenom: 'Antivenom',
      rabies: 'Rabies',
    },
    byLabel: {
      waste_management: 'Waste Management',
      immunization: 'Immunization for Beneficiaries',
      imunisasi: 'Immunization',
      malaria: 'Malaria',
      tb: 'TB',
      tuberculosis: 'Tuberculosis',
      tuberkulosis: 'Tuberculosis',
      hiv: 'HIV',
      essential_medichines: 'Essential Medicines',
      essential_medicines: 'Essential Medicines',
      obat_essensial: 'Essential Medicines',
      obat_esensial: 'Essential Medicines',
      logistic: 'Essential Medicines',
      global: 'Global',
      dengue: 'Dengue',
      pkg: 'Free Health Screening (PKG)',
      kanker: 'Cancer',
      cancer: 'Cancer',
      hepatitis: 'Viral Hepatitis',
      kesehatan_jiwa: 'Mental Health',
      frambusia: 'Yaws',
      filariasis: 'Lymphatic Filariasis',
      diare: 'Diarrhoeal Diseases',
      kusta: 'Leprosy',
      kesehatan_keluarga: 'Family Health',
      kesehatan_lingkungan: 'Environmental Health',
      haji: 'Hajj',
      antivenom: 'Antivenom',
      rabies: 'Rabies',
    },
  },
  ru: {
    byKey: {
      waste_management: 'Управление отходами',
      immunization_beneficiaries: 'Иммунизация бенефициаров',
      immunization: 'Иммунизация',
      malaria: 'Малярия',
      tb: 'Туберкулез',
      hiv: 'ВИЧ',
      logistic: 'Основные лекарственные средства',
      dengue: 'Лихорадка денге',
      dengue_beneficiaries: 'Лихорадка денге (бенефициары)',
      'bmhp-skrining': 'Бесплатный медосмотр (PKG)',
      cancer: 'Онкология',
      hepatitis: 'Вирусные гепатиты',
      keswa: 'Психическое здоровье',
      frambusia: 'Фрамбезия',
      filariasis: 'Лимфатический филяриатоз',
      diare: 'Диарейные болезни',
      kusta: 'Лепра',
      kesga: 'Здоровье семьи',
      kesling: 'Гигиена окружающей среды',
      Haji: 'Хадж',
      Antivenom: 'Противоядные сыворотки',
      rabies: 'Бешенство',
    },
    byLabel: {
      waste_management: 'Управление отходами',
      immunization: 'Иммунизация бенефициаров',
      imunisasi: 'Иммунизация',
      malaria: 'Малярия',
      tb: 'Туберкулез',
      tuberculosis: 'Туберкулез',
      tuberkulosis: 'Туберкулез',
      hiv: 'ВИЧ',
      essential_medichines: 'Основные лекарственные средства',
      essential_medicines: 'Основные лекарственные средства',
      obat_essensial: 'Основные лекарственные средства',
      obat_esensial: 'Основные лекарственные средства',
      logistic: 'Основные лекарственные средства',
      global: 'Общие',
      dengue: 'Лихорадка денге',
      pkg: 'Бесплатный медосмотр (PKG)',
      kanker: 'Онкология',
      cancer: 'Онкология',
      hepatitis: 'Вирусные гепатиты',
      kesehatan_jiwa: 'Психическое здоровье',
      frambusia: 'Фрамбезия',
      filariasis: 'Лимфатический филяриатоз',
      diare: 'Диарейные болезни',
      kusta: 'Лепра',
      kesehatan_keluarga: 'Здоровье семьи',
      kesehatan_lingkungan: 'Гигиена окружающей среды',
      haji: 'Хадж',
      antivenom: 'Противоядные сыворотки',
      rabies: 'Бешенство',
    },
  },
}

export const ROLE_NAMES: Record<string, NameDictionary> = {
  ar: {
    byLabel: {
      super_admin: 'المسؤول العام',
      superadmin: 'المسؤول العام',
      admin: 'مسؤول',
      manager: 'مدير',
      operator: 'مشغّل',
      third_party: 'طرف ثالث',
      vendor_iot: 'مورّد إنترنت الأشياء',
      manufaktur: 'مُصنِّع',
      manufacture: 'مُصنِّع',
      manufacturer: 'مُصنِّع',
      operator_covid: 'مشغّل كوفيد',
      distributor_covid: 'موزّع كوفيد',
      manager_covid: 'مدير كوفيد',
      contact_center: 'مركز الاتصال',
      admin_so: 'مسؤول الجرد',
      // Role WMS (waste management)
      sanitarian: 'مفتش الصحة البيئية',
      operator_pengangkut: 'مشغّل النقل',
      operator_transporter: 'مشغّل النقل',
      operator_pengolah: 'مشغّل المعالجة',
      operator_treatment: 'مشغّل المعالجة',
      operator_penimbus: 'مشغّل الطمر',
      operator_landfill: 'مشغّل الطمر',
      operator_pemanfaat: 'مشغّل إعادة التدوير',
      operator_recycler: 'مشغّل إعادة التدوير',
      operator_pengangkut_khusus: 'مشغّل النقل المتخصص',
      operator_specialized_transport: 'مشغّل النقل المتخصص',
      pengangkut_limbah_lokal: 'ناقل النفايات المحلي',
      operator_local_transporter: 'ناقل النفايات المحلي',
      operator_bank_sampah: 'مشغّل بنك النفايات',
      operator_waste_bank: 'مشغّل بنك النفايات',
    },
  },
  en: {
    byLabel: {
      super_admin: 'Super Admin',
      superadmin: 'Super Admin',
      admin: 'Admin',
      manager: 'Manager',
      operator: 'Operator',
      third_party: 'Third Party',
      vendor_iot: 'IoT Vendor',
      manufaktur: 'Manufacturer',
      manufacture: 'Manufacturer',
      manufacturer: 'Manufacturer',
      operator_covid: 'COVID Operator',
      distributor_covid: 'COVID Distributor',
      manager_covid: 'COVID Manager',
      contact_center: 'Contact Center',
      admin_so: 'Stock Taking Admin',
      // Role WMS (waste management)
      sanitarian: 'Sanitarian',
      operator_pengangkut: 'Transport Operator',
      operator_transporter: 'Transport Operator',
      operator_pengolah: 'Treatment Operator',
      operator_treatment: 'Treatment Operator',
      operator_penimbus: 'Landfill Operator',
      operator_landfill: 'Landfill Operator',
      operator_pemanfaat: 'Recycling Operator',
      operator_recycler: 'Recycling Operator',
      operator_pengangkut_khusus: 'Specialized Transport Operator',
      operator_specialized_transport: 'Specialized Transport Operator',
      pengangkut_limbah_lokal: 'Local Waste Transporter',
      operator_local_transporter: 'Local Waste Transporter',
      operator_bank_sampah: 'Waste Bank Operator',
      operator_waste_bank: 'Waste Bank Operator',
    },
  },
  ru: {
    byLabel: {
      super_admin: 'Главный администратор',
      superadmin: 'Главный администратор',
      admin: 'Администратор',
      manager: 'Менеджер',
      operator: 'Оператор',
      third_party: 'Третья сторона',
      vendor_iot: 'Поставщик IoT',
      manufaktur: 'Производитель',
      manufacture: 'Производитель',
      manufacturer: 'Производитель',
      operator_covid: 'Оператор COVID',
      distributor_covid: 'Дистрибьютор COVID',
      manager_covid: 'Менеджер COVID',
      contact_center: 'Контакт-центр',
      admin_so: 'Администратор инвентаризации',
      sanitarian: 'Санитарный врач',
      operator_pengangkut: 'Оператор перевозки',
      operator_transporter: 'Оператор перевозки',
      operator_pengolah: 'Оператор обезвреживания',
      operator_treatment: 'Оператор обезвреживания',
      operator_penimbus: 'Оператор полигона',
      operator_landfill: 'Оператор полигона',
      operator_pemanfaat: 'Оператор переработки',
      operator_recycler: 'Оператор переработки',
      operator_pengangkut_khusus: 'Оператор специализированной перевозки',
      operator_specialized_transport: 'Оператор специализированной перевозки',
      pengangkut_limbah_lokal: 'Местный перевозчик отходов',
      operator_local_transporter: 'Местный перевозчик отходов',
      operator_bank_sampah: 'Оператор банка отходов',
      operator_waste_bank: 'Оператор банка отходов',
    },
  },
}

export const normalizeLabel = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .replaceAll(/[^\da-z]+/g, '_')
    .replaceAll(/^_+|_+$/g, '')

const baseLanguage = (language?: string | null) =>
  (language ?? '').toLowerCase().split('-')[0] ?? ''

type ProgramLike = { key?: string | null; name?: string | null }

export function getLocalizedProgramName(
  program: ProgramLike | string | null | undefined,
  language?: string | null
): string {
  if (!program) return ''
  const name = typeof program === 'string' ? program : (program.name ?? '')
  const key = typeof program === 'string' ? undefined : program.key
  const dictionary = PROGRAM_NAMES[baseLanguage(language)]
  if (!dictionary) return name

  if (key && dictionary.byKey?.[key]) return dictionary.byKey[key]
  return dictionary.byLabel[normalizeLabel(name)] ?? name
}

export function getLocalizedRoleName(
  roleLabel: string | null | undefined,
  language?: string | null
): string {
  if (!roleLabel) return roleLabel ?? ''
  const dictionary = ROLE_NAMES[baseLanguage(language)]
  if (!dictionary) return roleLabel
  return dictionary.byLabel[normalizeLabel(roleLabel)] ?? roleLabel
}

/**
 * Nama aktivitas (`ws_activities.name`) juga data backend. Dicocokkan lewat
 * label saja karena `code` tidak unik (mis. `ori` dipakai "ORI" dan
 * "ORI/Crash Program").
 */
export const ACTIVITY_NAMES: Record<string, Record<string, string>> = {
  ar: {
    malaria_rutin: 'الملاريا - روتيني',
    malaria_mbs: 'الملاريا - الفحص الجماعي والعلاج (MBS)',
    tb_program: 'السل - البرنامج',
    hiv_program: 'فيروس نقص المناعة البشرية - البرنامج',
    obat_pkd: 'الأدوية - الخدمات الصحية الأساسية (PKD)',
    tb_so: 'السل الحساس للأدوية (SO)',
    tb_ro: 'السل المقاوم للأدوية (RO)',
    tb_tpt: 'السل - العلاج الوقائي (TPT)',
    tb_non_oat: 'السل - غير الأدوية المضادة للسل',
    rutin: 'روتيني',
    routine: 'روتيني',
    bias: 'التحصين المدرسي (BIAS)',
    ori: 'الاستجابة لتفشي المرض (ORI)',
    ori_crash_program: 'الاستجابة لتفشي المرض / برنامج مكثف',
    kampanye: 'حملة',
    campaign: 'حملة',
    covid_19: 'كوفيد-19',
    bian: 'شهر التحصين الوطني (BIAN)',
    lanjutan_khusus: 'المتابعة والخاص',
    rabies: 'داء الكلب',
    pd3i: 'الأمراض التي يمكن الوقاية منها بالتحصين (PD3I)',
    dengue: 'حمى الضنك',
    antivenom_program: 'مضاد السموم - البرنامج',
    bmhp_skrining: 'المستلزمات الطبية الاستهلاكية - الفحص',
    diare_program: 'الإسهال - البرنامج',
    filariasis_program: 'داء الفيلاريات - البرنامج',
    frambusia_program: 'الداء العليقي - البرنامج',
    gizi_program: 'التغذية - البرنامج',
    haji_program: 'الحج - البرنامج',
    hepatitis_program: 'التهاب الكبد - البرنامج',
    kanker_program: 'السرطان - البرنامج',
    kia_program: 'صحة الأم والطفل - البرنامج',
    keswa_program: 'الصحة النفسية - البرنامج',
    kusta_program: 'الجذام - البرنامج',
    kesehatan_lingkungan: 'الصحة البيئية',
    pemeriksaan_air: 'فحص المياه',
    pemeriksaan_pangan: 'فحص الأغذية',
    pemeriksaan_udara: 'فحص الهواء',
    pencegahan_prep: 'الوقاية - العلاج الوقائي قبل التعرض (PrEP)',
    pengendalian_vektor: 'مكافحة نواقل الأمراض',
  },
  en: {
    malaria_rutin: 'Malaria - Routine',
    malaria_mbs: 'Malaria - Mass Blood Survey (MBS)',
    tb_program: 'TB - Program',
    hiv_program: 'HIV - Program',
    obat_pkd: 'Medicines - Primary Health Care (PKD)',
    tb_so: 'Drug-Susceptible TB (SO)',
    tb_ro: 'Drug-Resistant TB (RO)',
    tb_tpt: 'TB Preventive Treatment (TPT)',
    tb_non_oat: 'TB - Supplies Other Than Anti-TB Medicines',
    rutin: 'Routine Immunization',
    routine: 'Routine Immunization',
    bias: 'School Immunization Month (BIAS)',
    ori: 'Outbreak Response Immunization (ORI)',
    ori_crash_program: 'Outbreak Response Immunization / Crash Program (ORI)',
    kampanye: 'Immunization Campaign',
    campaign: 'Immunization Campaign',
    covid_19: 'COVID-19',
    bian: 'National Child Immunization Month (BIAN)',
    lanjutan_khusus: 'Booster and Special Immunization',
    rabies: 'Rabies',
    pd3i: 'Vaccine-Preventable Diseases (PD3I)',
    dengue: 'Dengue',
    antivenom_program: 'Antivenom - Program',
    bmhp_skrining: 'Medical Consumables - Screening',
    diare_program: 'Diarrhoeal Diseases - Program',
    filariasis_program: 'Lymphatic Filariasis - Program',
    frambusia_program: 'Yaws - Program',
    gizi_program: 'Nutrition - Program',
    haji_program: 'Hajj Health - Program',
    hepatitis_program: 'Viral Hepatitis - Program',
    kanker_program: 'Cancer - Program',
    kia_program: 'Maternal and Child Health - Program',
    keswa_program: 'Mental Health - Program',
    kusta_program: 'Leprosy - Program',
    kesehatan_lingkungan: 'Environmental Health',
    pemeriksaan_air: 'Water Testing',
    pemeriksaan_pangan: 'Food Testing',
    pemeriksaan_udara: 'Air Testing',
    pencegahan_prep: 'Prevention - Pre-Exposure Prophylaxis (PrEP)',
    pengendalian_vektor: 'Vector Control',
  },
  ru: {
    malaria_rutin: 'Малярия - плановая работа',
    malaria_mbs: 'Малярия - массовое обследование крови (MBS)',
    tb_program: 'Туберкулез - программа',
    hiv_program: 'ВИЧ - программа',
    obat_pkd: 'Лекарства - первичная медико-санитарная помощь (PKD)',
    tb_so: 'Лекарственно-чувствительный туберкулез (SO)',
    tb_ro: 'Лекарственно-устойчивый туберкулез (RO)',
    tb_tpt: 'Профилактическое лечение туберкулеза (TPT)',
    tb_non_oat: 'Туберкулез - материалы, кроме противотуберкулезных препаратов',
    rutin: 'Плановая иммунизация',
    routine: 'Плановая иммунизация',
    bias: 'Месяц школьной иммунизации (BIAS)',
    ori: 'Иммунизация в ответ на вспышку (ORI)',
    ori_crash_program:
      'Иммунизация в ответ на вспышку / срочная программа (ORI)',
    kampanye: 'Кампания иммунизации',
    campaign: 'Кампания иммунизации',
    covid_19: 'COVID-19',
    bian: 'Национальный месяц иммунизации детей (BIAN)',
    lanjutan_khusus: 'Бустерная и специальная иммунизация',
    rabies: 'Бешенство',
    pd3i: 'Вакциноуправляемые болезни (PD3I)',
    dengue: 'Лихорадка денге',
    antivenom_program: 'Противоядные сыворотки - программа',
    bmhp_skrining: 'Расходные медицинские материалы - скрининг',
    diare_program: 'Диарейные болезни - программа',
    filariasis_program: 'Лимфатический филяриатоз - программа',
    frambusia_program: 'Фрамбезия - программа',
    gizi_program: 'Питание - программа',
    haji_program: 'Здоровье паломников (хадж) - программа',
    hepatitis_program: 'Вирусные гепатиты - программа',
    kanker_program: 'Онкология - программа',
    kia_program: 'Здоровье матери и ребенка - программа',
    keswa_program: 'Психическое здоровье - программа',
    kusta_program: 'Лепра - программа',
    kesehatan_lingkungan: 'Гигиена окружающей среды',
    pemeriksaan_air: 'Исследование воды',
    pemeriksaan_pangan: 'Исследование пищевых продуктов',
    pemeriksaan_udara: 'Исследование воздуха',
    pencegahan_prep: 'Профилактика - доконтактная профилактика (PrEP)',
    pengendalian_vektor: 'Борьба с переносчиками',
  },
}

export function getLocalizedActivityName(
  name: string | null | undefined,
  language?: string | null
): string {
  if (!name) return name ?? ''
  const dictionary = ACTIVITY_NAMES[baseLanguage(language)]
  if (!dictionary) return name
  return dictionary[normalizeLabel(name)] ?? name
}

/**
 * Nama master data (tipe/alasan transaksi, metode pemusnahan, sumber anggaran,
 * dst.): aktivitas dulu, lalu `MASTER_NAMES`, sama seperti di web. Kalau tidak
 * dikenal, nama asli dikembalikan.
 */
export function getLocalizedMasterName(
  name: string | null | undefined,
  language?: string | null
): string {
  if (!name) return name ?? ''
  const lang = baseLanguage(language)
  const key = normalizeLabel(name)
  return ACTIVITY_NAMES[lang]?.[key] ?? MASTER_NAMES[lang]?.[key] ?? name
}
