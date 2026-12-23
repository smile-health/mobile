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
import ru from '../locales/ru.json'

jest.mock('expo-localization', () => ({
  getLocales: () => [{ languageCode: 'en', languageTag: 'en-US' }],
}))
jest.mock('@/i18n', () => ({ __esModule: true, default: { language: 'ru' } }))

describe('Russian', () => {
  afterEach(() => setDayjsLocale('en'))

  it('is a supported left-to-right language', () => {
    expect(resolveAppLanguage('ru')).toBe('ru')
    expect(resolveAppLanguage(null, 'ru-RU')).toBe('ru')
    expect(isRtlLanguage('ru')).toBe(false)
    expect(toIntlLocale('ru')).toBe('ru')
  })

  it('uses the Russian plural forms', async () => {
    const i18n = i18next.createInstance()
    await i18n.init({ lng: 'ru', resources: { ru: { translation: ru } } })
    const items = (count: number) => i18n.t('label.count_items', { count })
    expect(items(1)).toBe('1 позиция')
    expect(items(3)).toBe('3 позиции')
    expect(items(5)).toBe('5 позиций')
    expect(items(21)).toBe('21 позиция')
    expect(items(0)).toBe('0 позиций')
  })

  it('formats month names in the app language with Latin digits', () => {
    const format = () => convertString('2026-12-22', 'DD MMMM YYYY')
    expect(format()).toBe('22 December 2026')
    setDayjsLocale('ru')
    expect(format()).toBe('22 декабря 2026')
    setDayjsLocale('ar')
    expect(format()).toBe('22 ديسمبر 2026')
    setDayjsLocale('id')
    expect(format()).toBe('22 December 2026')
  })

  it('translates backend names and countries', () => {
    expect(getLocalizedProgramName({ key: 'hiv', name: 'HIV' }, 'ru')).toBe(
      'ВИЧ'
    )
    expect(getLocalizedActivityName('Rutin', 'ru')).toBe('Плановая иммунизация')
    expect(getLocalizedRoleName('Manufaktur', 'ru')).toBe('Производитель')
    expect(getCountryName('RU')).toBe('Россия')
  })

  it.each([
    ['Others', 'Прочее'],
    ['Lainnya', 'Прочее'],
    ['Referral Back', 'Обратное направление'],
    ['Low Stock', 'Низкий запас'],
    ['Population Growth', 'Рост населения'],
    ['Outbreak', 'Вспышка заболевания'],
    ['Last Mile', 'Конечное распределение'],
    ['Self Disposal', 'Самостоятельное уничтожение'],
    ['Need Repair', 'Требует ремонта'],
    ['VVM A', 'VVM A'],
    ['Nama Baru', 'Nama Baru'],
  ])('translates master data %s', (name, expected) => {
    expect(getLocalizedMasterName(name, 'ru')).toBe(expected)
    expect(getLocalizedMasterName(name, 'id')).toBe(name)
  })
})
