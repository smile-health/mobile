import dayjs from 'dayjs'
import arLocale from 'dayjs/locale/ar'
import ruLocale from 'dayjs/locale/ru'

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

/** Nama bulan dan hari mengikuti bahasa app; id dan en tetap seperti semula. */
export const setDayjsLocale = (language?: string | null) => {
  const base = language?.toLowerCase().split('-')[0]
  dayjs.locale(base === 'ar' || base === 'ru' ? base : 'en')
}
