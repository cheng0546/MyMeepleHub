import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { registerSW } from 'virtual:pwa-register'
import App from './App'
import './index.css'

registerSW({ immediate: true })

// 禁止复制、剪切、右键菜单与拖拽，避免连续触屏触发选中
for (const evt of ['copy', 'cut', 'contextmenu', 'dragstart'] as const) {
  document.addEventListener(evt, (e) => {
    if (!(e.target instanceof HTMLInputElement)) e.preventDefault()
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
