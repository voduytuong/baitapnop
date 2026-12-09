import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BaiTapThucHanhLayout from './assets/layout_component'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BaiTapThucHanhLayout />
  </StrictMode>,
)
