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
jest.mock('@/i18n', () => ({ __esModule: true, default: { language: 'ja' } }))

describe('Japanese', () => {
  afterEach(() => setDayjsLocale('en'))

  it('is a supported left-to-right language', () => {
    expect(resolveAppLanguage('ja')).toBe('ja')
    expect(resolveAppLanguage(null, 'ja-JP')).toBe('ja')
    expect(isRtlLanguage('ja')).toBe(false)
    expect(toIntlLocale('ja')).toBe('ja')
  })

  it('writes dates year first', () => {
    setDayjsLocale('ja')
    expect(convertString('2026-12-02', 'DD MMMM YYYY')).toBe('2026年12月2日')
    expect(convertString('2026-12-02', 'DD MMM YYYY HH:mm')).toBe(
      '2026年12月2日 00:00'
    )
    expect(convertString('2026-12-02', 'MMM YYYY')).toBe('2026年12月')
    expect(convertString('2026-12-02', 'YYYY-MM-DD')).toBe('2026-12-02')
  })

  it('translates backend names and countries', () => {
    expect(
      getLocalizedProgramName({ key: 'immunization', name: 'IMUNISASI' }, 'ja')
    ).toBe('予防接種')
    expect(getLocalizedActivityName('Rutin', 'ja')).toBe('定期接種')
    expect(getLocalizedRoleName('Manufaktur', 'ja')).toBe('製造業者')
    expect(getLocalizedMasterName('Last Mile', 'ja')).toBe('ラストマイル配布')
    expect(getLocalizedMasterName('Need Repair', 'ja')).toBe('要修理')
    expect(getLocalizedMasterName('Nama Baru', 'ja')).toBe('Nama Baru')
    expect(getCountryName('JP')).toBe('日本')
  })
})
