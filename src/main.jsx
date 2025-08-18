import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import DetailsPage from './DetailsPage'
import App from './App.jsx'
import Footer from './Footer.jsx'

createRoot(document.getElementById('root')).render(
  < >
    <App />
    <Footer />
    {/* <DetailsPage/> */}
  </>,
)
