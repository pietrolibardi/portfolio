import { create } from 'zustand'

// Tema claro / escuro. A escolha fica salva no navegador; sem escolha, segue o sistema.
// O index.html aplica o tema antes do React carregar, para a tela não piscar.
export type Theme = 'light' | 'dark'
const KEY = 'theme'

function initial(): Theme {
  if (typeof document === 'undefined') return 'dark'
  const attr = document.documentElement.getAttribute('data-theme')
  return attr === 'light' ? 'light' : 'dark'
}

interface ThemeState {
  theme: Theme
  toggle: () => void
}

export const useTheme = create<ThemeState>((set, get) => ({
  theme: initial(),
  toggle: () => {
    const next: Theme = get().theme === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* navegação privada: ignora */
    }
    set({ theme: next })
  },
}))

// Cores da cena 3D por tema
export const SCENE_COLORS: Record<Theme, { bg: string; top: string; bottom: string }> = {
  dark: { bg: '#0a0e16', top: '#23313b', bottom: '#0e1318' },
  light: { bg: '#eceef1', top: '#f5f6f8', bottom: '#d9dfe6' },
}
