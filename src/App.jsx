import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

// ... Diğer importlar aynı kalsın ...
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Admin from './pages/Admin'
import ProjectDetail from './pages/ProjectDetail'
import SecretDiary from './pages/SecretDiary'
import About from './pages/About'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Login from './pages/Login'

// --- GÜVENLİK KONTROLÜ (GÜNCELLENDİ) ---
const ProtectedRoute = ({ children }) => {
  const isAdmin = localStorage.getItem('isAdmin') === 'true'
  const loginTime = localStorage.getItem('loginTime')
  
  // SÜRE AYARI: 30 Dakika (İstersen değiştirebilirsin)
  // 1000 ms * 60 sn * 30 dk = 30 dakika
  const SESSION_TIMEOUT = 1000 * 60 * 30 

  // Kontrol:
  // 1. Admin girişi yoksa
  // 2. Giriş saati kaydı yoksa
  // 3. Aradan geçen süre, belirlediğimiz süreden fazlaysa
  if (!isAdmin || !loginTime || (Date.now() - parseInt(loginTime) > SESSION_TIMEOUT)) {
    
    // Temizlik yap (Oturumu kapat)
    localStorage.removeItem('isAdmin')
    localStorage.removeItem('loginTime')
    
    // Giriş sayfasına postala
    return <Navigate to="/login" replace />
  }

  // Her şey yolundaysa sayfayı göster
  return children
}

function App() {
  return (
    <BrowserRouter>
      <Navbar /> 
      <main style={{ paddingTop: '100px', paddingBottom: '80px', minHeight: '100vh', boxSizing: 'border-box' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/secret-diary" element={<SecretDiary />} />
          
          {/* LOGIN SAYFASI */}
          <Route path="/login" element={<Login />} />

          {/* ADMIN SAYFASI (KİLİTLİ KAPI) */}
          <Route path="/admin" element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          } />

        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App