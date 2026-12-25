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
jest.mock('@/i18n', () => ({ __esModule: true, default: { language: 'hi' } }))

describe('Hindi', () => {
  afterEach(() => setDayjsLocale('en'))

  it('is a supported left-to-right language', () => {
    expect(resolveAppLanguage('hi')).toBe('hi')
    expect(resolveAppLanguage(null, 'hi-IN')).toBe('hi')
    expect(isRtlLanguage('hi')).toBe(false)
    expect(toIntlLocale('hi')).toBe('hi')
    expect(new Intl.NumberFormat(toIntlLocale('hi')).format(1234)).toBe('1,234')
  })

  it('writes Hindi month names with Latin digits', () => {
    setDayjsLocale('hi')
    expect(convertString('2026-12-02', 'DD MMMM YYYY')).toBe('02 दिसंबर 2026')
    expect(convertString('2026-12-02', 'DD MMM YYYY HH:mm')).toBe(
      '02 दिस. 2026 00:00'
    )
    expect(convertString('2026-12-02', 'MMM YYYY')).toBe('दिस. 2026')
    expect(convertString('2026-12-02', 'YYYY-MM-DD')).toBe('2026-12-02')
  })

  it('translates backend names and countries', () => {
    expect(
      getLocalizedProgramName({ key: 'immunization', name: 'IMUNISASI' }, 'hi')
    ).toBe('टीकाकरण')
    expect(getLocalizedActivityName('Rutin', 'hi')).toBe('नियमित टीकाकरण')
    expect(getLocalizedRoleName('Manufaktur', 'hi')).toBe('निर्माता')
    expect(getLocalizedMasterName('Last Mile', 'hi')).toBe('अंतिम छोर वितरण')
    expect(getLocalizedMasterName('Need Repair', 'hi')).toBe('मरम्मत आवश्यक')
    expect(getLocalizedMasterName('Nama Baru', 'hi')).toBe('Nama Baru')
    expect(getCountryName('IN')).toBe('भारत')
  })
})
