import i18next from 'i18next'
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
import fr from '../locales/fr.json'
import id from '../locales/id.json'

jest.mock('expo-localization', () => ({
  getLocales: () => [{ languageCode: 'en', languageTag: 'en-US' }],
}))
jest.mock('@/i18n', () => ({ __esModule: true, default: { language: 'fr' } }))

describe('French', () => {
  afterEach(() => setDayjsLocale('en'))

  it('is a supported left-to-right language', () => {
    expect(resolveAppLanguage('fr')).toBe('fr')
    expect(resolveAppLanguage(null, 'fr-FR')).toBe('fr')
    expect(isRtlLanguage('fr')).toBe(false)
    expect(toIntlLocale('fr')).toBe('fr')
  })

  it('uses the French plural forms', async () => {
    const i18n = i18next.createInstance()
    await i18n.init({ lng: 'fr', resources: { fr: { translation: fr } } })
    const items = (count: number) => i18n.t('label.count_items', { count })
    expect(items(0)).toBe('0 article')
    expect(items(1)).toBe('1 article')
    expect(items(2)).toBe('2 articles')
    expect(items(1_000_000)).toBe('1000000 articles')
  })

  it('puts the noun after "Détails" in order titles', async () => {
    const i18n = i18next.createInstance()
    await i18n.init({
      lng: 'fr',
      resources: { fr: { translation: fr }, id: { translation: id } },
    })
    const title = (lng: string) =>
      i18n.t('order.detail_title.request', { id: 12, lng })
    expect(title('fr')).toBe('Détails de la commande - 12')
    expect(title('id')).toBe('Pesanan Rincian - 12')
  })

  it('formats month names in the app language with Latin digits', () => {
    const format = () => convertString('2026-12-22', 'DD MMMM YYYY')
    expect(format()).toBe('22 December 2026')
    setDayjsLocale('fr')
    expect(format()).toBe('22 décembre 2026')
    setDayjsLocale('ar')
    expect(format()).toBe('22 ديسمبر 2026')
    setDayjsLocale('id')
    expect(format()).toBe('22 December 2026')
  })

  it('translates backend names and countries', () => {
    expect(getLocalizedProgramName({ key: 'hiv', name: 'HIV' }, 'fr')).toBe(
      'VIH'
    )
    expect(getLocalizedActivityName('Rutin', 'fr')).toBe(
      'Vaccination de routine'
    )
    expect(getLocalizedRoleName('Manufaktur', 'fr')).toBe('Fabricant')
    expect(getCountryName('FR')).toBe('France')
  })

  it.each([
    ['Others', 'Autres'],
    ['Lainnya', 'Autres'],
    ['Referral Back', 'Contre-référence'],
    ['Low Stock', 'Stock faible'],
    ['Population Growth', 'Croissance démographique'],
    ['Outbreak', 'Flambée épidémique'],
    ['Last Mile', 'Distribution du dernier kilomètre'],
    ['Self Disposal', 'Auto-élimination'],
    ['Need Repair', 'À réparer'],
    ['VVM A', 'VVM A'],
    ['Nama Baru', 'Nama Baru'],
  ])('translates master data %s', (name, expected) => {
    expect(getLocalizedMasterName(name, 'fr')).toBe(expected)
    expect(getLocalizedMasterName(name, 'id')).toBe(name)
  })
})
