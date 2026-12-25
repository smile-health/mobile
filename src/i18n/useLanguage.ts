import { useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useTranslation } from 'react-i18next'
import { resetApiState } from '@/services/api'
import { setLanguage } from '@/services/features'
import { useAppDispatch } from '@/services/store'
import { removeMultipleLocalData } from '@/storage'
import { StorageKey } from '@/storage/types'
import { syncNativeDirection } from './direction'
import { SUPPORTED_LANGUAGES } from './language'
import { TxCode } from '.'

export type LanguageOption = { code: TxCode; name: string }

const LANGUAGE_NAMES: Record<TxCode, string> = {
  id: 'Indonesia',
  en: 'English',
  ar: 'العربية',
  ru: 'Русский',
  zh: '简体中文',
  ja: '日本語',
  fr: 'Français',
  sw: 'Kiswahili',
  es: 'Español',
  hi: 'हिन्दी',
}

export const languageOptions: LanguageOption[] = SUPPORTED_LANGUAGES.map(
  (code) => ({ code, name: LANGUAGE_NAMES[code] })
)

export const useLanguage = () => {
  const dispatch = useAppDispatch()
  const { t, i18n } = useTranslation()
  const [currentLang, setCurrentLang] = useState(
    languageOptions.find((lang) => lang.code === i18n.language)
  )

  const changeLanguage = async (code: TxCode) => {
    if (code === currentLang?.code) return
    const storageKeys = await AsyncStorage.getAllKeys()
    const trxTypeKeys = storageKeys.filter((key) =>
      key.includes('transactionType-')
    )
    await removeMultipleLocalData(trxTypeKeys as StorageKey[])
    dispatch(resetApiState())
    i18n.changeLanguage(code)
    dispatch(setLanguage(code))
    setCurrentLang(languageOptions.find((lang) => lang.code === code))
    // Switching to/from Arabic flips the layout; React Native needs a reload.
    await syncNativeDirection(code)
  }

  return { t, i18n, currentLang, changeLanguage, options: languageOptions }
}
