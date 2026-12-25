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
jest.mock('@/i18n', () => ({ __esModule: true, default: { language: 'sw' } }))

describe('Swahili', () => {
  afterEach(() => setDayjsLocale('en'))

  it('is a supported left-to-right language', () => {
    expect(resolveAppLanguage('sw')).toBe('sw')
    expect(resolveAppLanguage(null, 'sw-KE')).toBe('sw')
    expect(isRtlLanguage('sw')).toBe(false)
    expect(toIntlLocale('sw')).toBe('sw')
  })

  it('writes dates with Swahili month names', () => {
    setDayjsLocale('sw')
    expect(convertString('2026-12-02', 'DD MMMM YYYY')).toBe('02 Desemba 2026')
    expect(convertString('2026-12-02', 'DD MMM YYYY HH:mm')).toBe(
      '02 DES 2026 00:00'
    )
    expect(convertString('2026-12-02', 'MMM YYYY')).toBe('Des 2026')
    expect(convertString('2026-12-02', 'YYYY-MM-DD')).toBe('2026-12-02')
  })

  it('translates backend names and countries', () => {
    expect(
      getLocalizedProgramName({ key: 'immunization', name: 'IMUNISASI' }, 'sw')
    ).toBe('Chanjo')
    expect(getLocalizedActivityName('Rutin', 'sw')).toBe('Chanjo ya kawaida')
    expect(getLocalizedRoleName('Manufaktur', 'sw')).toBe('Mtengenezaji')
    expect(getLocalizedMasterName('Last Mile', 'sw')).toBe(
      'Usambazaji wa mwisho'
    )
    expect(getLocalizedMasterName('Need Repair', 'sw')).toBe(
      'Inahitaji ukarabati'
    )
    expect(getLocalizedMasterName('Nama Baru', 'sw')).toBe('Nama Baru')
    expect(getCountryName('JP')).toBe('Japani')
  })
})
