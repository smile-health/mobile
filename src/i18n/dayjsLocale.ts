import dayjs, { PluginFunc } from 'dayjs'
import arLocale from 'dayjs/locale/ar'
import esLocale from 'dayjs/locale/es'
import frLocale from 'dayjs/locale/fr'
import hiLocale from 'dayjs/locale/hi'
import jaLocale from 'dayjs/locale/ja'
import ruLocale from 'dayjs/locale/ru'
import swLocale from 'dayjs/locale/sw'
import zhLocale from 'dayjs/locale/zh-cn'

// Locale `ar` bawaan dayjs mengubah angka ke digit Arab-Hindi lewat
// preparse/postformat; BA-949 memutuskan digit Latin, jadi keduanya dibuang.
const arLatinDigits = {
  ...arLocale,
  name: 'ar',
  preparse: undefined,
  postformat: undefined,
}

dayjs.locale(arLatinDigits, undefined, true)
dayjs.locale(ruLocale, undefined, true)
dayjs.locale(jaLocale, undefined, true)
dayjs.locale(frLocale, undefined, true)
dayjs.locale(swLocale, undefined, true)
dayjs.locale(esLocale, undefined, true)
// Locale `hi` memakai digit Latin; nama bulan ditulis dengan anusvara seperti Intl.
dayjs.locale(
  {
    ...hiLocale,
    months:
      'जनवरी_फ़रवरी_मार्च_अप्रैल_मई_जून_जुलाई_अगस्त_सितंबर_अक्टूबर_नवंबर_दिसंबर'.split(
        '_'
      ),
  },
  undefined,
  true
)
// Bernama `zh-cn` di dayjs, sedangkan kode bahasa aplikasi `zh`.
dayjs.locale({ ...zhLocale, name: 'zh' }, undefined, true)

// Bahasa yang nama bulannya ikut bahasa app; id dan en tetap seperti semula.
const LOCALIZED_DATES = new Set([
  'ar',
  'ru',
  'zh',
  'ja',
  'fr',
  'sw',
  'es',
  'hi',
])
// Pola tanggal di app berurutan hari-bulan-tahun; bahasa Cina dan Jepang menulis tahun dulu.
const YEAR_FIRST_LOCALES = new Set(['zh', 'ja'])

const toYearFirstFormat = (format: string) =>
  format
    .replaceAll(/\bDD? MMMM? YYYY\b/g, 'YYYY年M月D日')
    .replaceAll(/\bMMMM? YYYY\b/g, 'YYYY年M月')
    .replaceAll(/\bDD? MMMM?\b/g, 'M月D日')

const yearFirstFormat: PluginFunc = (_option, dayjsClass) => {
  const format = dayjsClass.prototype.format
  dayjsClass.prototype.format = function (template?: string) {
    return format.call(
      this,
      template && YEAR_FIRST_LOCALES.has(this.locale())
        ? toYearFirstFormat(template)
        : template
    )
  }
}
dayjs.extend(yearFirstFormat)

/** Nama bulan dan hari mengikuti bahasa app; id dan en tetap seperti semula. */
export const setDayjsLocale = (language?: string | null) => {
  const base = language?.toLowerCase().split('-')[0] ?? ''
  dayjs.locale(LOCALIZED_DATES.has(base) ? base : 'en')
}
