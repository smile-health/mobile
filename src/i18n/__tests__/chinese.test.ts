import { getCountryName } from '@/components/phone-input/countryNames'
import { convertString } from '@/utils/DateFormatUtils'
import {
  getLocalizedActivityName,
  getLocalizedMasterName,
  getLocalizedProgramName,
  getLocalizedRoleName,
} from '@/utils/LocalizedNameUtils'
import { setDayjsLocale } from '../dayjsLocale'
import { isRtlLanguage, toIntlLocale } from '../direction'
import { resolveAppLanguage } from '../language'

jest.mock('expo-localization', () => ({
  getLocales: () => [{ languageCode: 'en', languageTag: 'en-US' }],
}))
jest.mock('@/i18n', () => ({ __esModule: true, default: { language: 'zh' } }))

describe('Chinese', () => {
  afterEach(() => setDayjsLocale('en'))

  it('is a supported left-to-right language', () => {
    expect(resolveAppLanguage('zh')).toBe('zh')
    expect(resolveAppLanguage(null, 'zh-CN')).toBe('zh')
    expect(isRtlLanguage('zh')).toBe(false)
    expect(toIntlLocale('zh')).toBe('zh')
  })

  it('writes dates year first', () => {
    setDayjsLocale('zh')
    expect(convertString('2026-12-02', 'DD MMMM YYYY')).toBe('2026年12月2日')
    expect(convertString('2026-12-02', 'DD MMM YYYY HH:mm')).toBe(
      '2026年12月2日 00:00'
    )
    expect(convertString('2026-12-02', 'MMM YYYY')).toBe('2026年12月')
    expect(convertString('2026-12-02', 'YYYY-MM-DD')).toBe('2026-12-02')
  })

  it('translates backend names and countries', () => {
    expect(getLocalizedProgramName({ key: 'hiv', name: 'HIV' }, 'zh')).toBe(
      '艾滋病毒'
    )
    expect(getLocalizedActivityName('Rutin', 'zh')).toBe('常规免疫')
    expect(getLocalizedRoleName('Manufaktur', 'zh')).toBe('生产商')
    expect(getLocalizedMasterName('Last Mile', 'zh')).toBe('末端分发')
    expect(getLocalizedMasterName('Need Repair', 'zh')).toBe('需要维修')
    expect(getLocalizedMasterName('Nama Baru', 'zh')).toBe('Nama Baru')
    expect(getCountryName('CN')).toBe('中国')
  })
})
