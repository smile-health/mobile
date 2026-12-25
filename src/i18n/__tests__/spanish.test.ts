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
jest.mock('@/i18n', () => ({ __esModule: true, default: { language: 'es' } }))

describe('Spanish', () => {
  afterEach(() => setDayjsLocale('en'))

  it('is a supported left-to-right language', () => {
    expect(resolveAppLanguage('es')).toBe('es')
    expect(resolveAppLanguage(null, 'es-ES')).toBe('es')
    expect(isRtlLanguage('es')).toBe(false)
    expect(toIntlLocale('es')).toBe('es')
  })

  it('writes dates day first with Spanish month names', () => {
    setDayjsLocale('es')
    expect(convertString('2026-12-02', 'DD MMMM YYYY')).toBe('02 diciembre 2026')
    expect(convertString('2026-12-02', 'DD MMM YYYY HH:mm')).toBe(
      '02 DIC 2026 00:00'
    )
    expect(convertString('2026-12-02', 'MMM YYYY')).toBe('dic 2026')
    expect(convertString('2026-12-02', 'YYYY-MM-DD')).toBe('2026-12-02')
  })

  it('translates backend names and countries', () => {
    expect(
      getLocalizedProgramName({ key: 'immunization', name: 'IMUNISASI' }, 'es')
    ).toBe('Inmunización')
    expect(getLocalizedActivityName('Rutin', 'es')).toBe('Inmunización sistemática')
    expect(getLocalizedRoleName('Manufaktur', 'es')).toBe('Fabricante')
    expect(getLocalizedMasterName('Last Mile', 'es')).toBe('Última milla')
    expect(getLocalizedMasterName('Need Repair', 'es')).toBe('Requiere reparación')
    expect(getLocalizedMasterName('Nama Baru', 'es')).toBe('Nama Baru')
    expect(getCountryName('ES')).toBe('España')
  })
})
