import { useI18n } from 'features/i18n'

export const LangToggle = () => {
  const { locale, changeLocale } = useI18n()
  const handleChangeLocale = () => {
    const newLocale = (() => {
      if (locale === 'en') return 'es'
      if (locale === 'es') return 'ru'
      return 'en'
    })()
    changeLocale(newLocale)
  }
  return (
    <button
      onClick={handleChangeLocale}
      className="flex items-center justify-center min-w-10 h-10 lg:min-w-0 lg:h-auto"
    >
      {locale.toUpperCase()}
    </button>
  )
}
