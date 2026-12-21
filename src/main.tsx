import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted local WOFF2 fonts (zero runtime CDN requests)
import '@fontsource/zen-dots/400.css'
import '@fontsource/yuji-boku/400.css'
import '@fontsource/rock-salt/400.css'
import '@fontsource/space-grotesk/400.css'
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/700.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'

import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
