import 'intl-pluralrules'
import i18n from 'i18next'
import ChainedBackend from 'i18next-chained-backend'
import Backend from 'i18next-http-backend'
import resourceTobackend from 'i18next-resources-to-backend'
import { initReactI18next } from 'react-i18next'
import { setDayjsLocale } from './dayjsLocale'
import { resolveAppLanguage, SupportedLanguage } from './language'
import LangAr from './locales/ar.json'
import LangEn from './locales/en.json'
import LangEs from './locales/es.json'
import LangFr from './locales/fr.json'
import LangHi from './locales/hi.json'
import LangId from './locales/id.json'
import LangJa from './locales/ja.json'
import LangRu from './locales/ru.json'
import LangSw from './locales/sw.json'
import LangZh from './locales/zh.json'

export type TxCode = keyof typeof resources

export const resources = {
  id: { translation: LangId },
  en: { translation: LangEn },
  ar: { translation: LangAr },
  ru: { translation: LangRu },
  zh: { translation: LangZh },
  ja: { translation: LangJa },
  fr: { translation: LangFr },
  sw: { translation: LangSw },
  es: { translation: LangEs },
  hi: { translation: LangHi },
} satisfies Record<SupportedLanguage, unknown>

// Runs for the initial language too: init() emits `languageChanged`.
i18n.on('languageChanged', setDayjsLocale)

i18n
  .use(ChainedBackend)
  .use(initReactI18next)
  .init({
    lng: resolveAppLanguage(),
    ns: 'translation',
    fallbackLng: 'en',
    resources,
    backend: {
      backends: [Backend, resourceTobackend(resources)],
    },
  })

// eslint-disable-next-line unicorn/prefer-export-from
export default i18n
