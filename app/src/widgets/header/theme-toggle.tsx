import { IconMoon, IconSun } from '@tabler/icons-react'

import { useTheme } from 'features/theme'

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      className="flex items-center justify-center min-w-10 h-10 lg:min-w-0 lg:h-auto"
    >
      {theme === 'light' ? <IconMoon size={18} /> : <IconSun size={18} />}
    </button>
  )
}
