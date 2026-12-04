import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import About from './pages/About.jsx'
import PressRelease from './pages/PressRelease.jsx'
import SendMoneyEstonia from './pages/SendMoneyEstonia.jsx'
import SendMoneySweden from './pages/SendMoneySweden.jsx'
import SendMoneyFrance from './pages/SendMoneyFrance.jsx'
import SendMoneyIndia from './pages/SendMoneyIndia.jsx'
import SendMoneyGermany from './pages/SendMoneyGermany.jsx'
import SendMoneyIreland from './pages/SendMoneyIreland.jsx'
import SendMoneyItaly from './pages/SendMoneyItaly.jsx'
import SendMoneyUK from './pages/SendMoneyUK.jsx'
import SendMoneyPhilippines from './pages/SendMoneyPhilippines.jsx'
// WalletCashBackTerms and WalletCashBackRates are hidden from live for now; page files stay in src/pages/CashBackPages.jsx.
import { OnlineSecurityAwarenessGuide, BpspBuyerAddendum, DepositInsurance } from './pages/CashBackPages.jsx'
import NotFound from './pages/NotFound.jsx'
import BookDemoModal from './components/BookDemoModal.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <BookDemoModal />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/about" element={<About />} />
        <Route path="/press-release" element={<PressRelease />} />
        <Route path="/send-money-estonia" element={<SendMoneyEstonia />} />
        <Route path="/send-money-sweden" element={<SendMoneySweden />} />
        <Route path="/send-money-france" element={<SendMoneyFrance />} />
        <Route path="/send-money-india" element={<SendMoneyIndia />} />
        <Route path="/send-money-germany" element={<SendMoneyGermany />} />
        <Route path="/send-money-ireland" element={<SendMoneyIreland />} />
        <Route path="/send-money-italy" element={<SendMoneyItaly />} />
        <Route path="/send-money-uk" element={<SendMoneyUK />} />
        <Route path="/send-money-philippines" element={<SendMoneyPhilippines />} />
        {/* Hidden from live: <Route path="/wallet-cash-back-terms" element={<WalletCashBackTerms />} /> */}
        {/* Hidden from live: <Route path="/wallet-cash-back-rates" element={<WalletCashBackRates />} /> */}
        <Route path="/online-security-awareness-guide" element={<OnlineSecurityAwarenessGuide />} />
        <Route path="/bpsp-buyer-addendum" element={<BpspBuyerAddendum />} />
        <Route path="/deposit-insurance" element={<DepositInsurance />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  </StrictMode>,
)

