import { createApp } from 'vue'
import '@fontsource-variable/manrope'
import '@fontsource/cormorant-garamond/cyrillic-600.css'
import '@fontsource/cormorant-garamond/cyrillic-600-italic.css'
import '@fontsource/cormorant-garamond/cyrillic-700.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-600-italic.css'
import '@fontsource/cormorant-garamond/latin-700.css'
import '@fontsource/cinzel/latin-600.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/tap-hint.css'
import App from './App.vue'
import { gifts } from './data/gifts'
import { validateGifts } from './domain/gifts'

if (import.meta.env.DEV) {
  const errors = validateGifts(gifts)
  if (errors.length) console.error('[gifts.ts]\n' + errors.join('\n'))
}

createApp(App).mount('#app')
