import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, User, Key } from 'lucide-react'
import './Login.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const navigate = useNavigate()

  // --- GİRİŞ BİLGİLERİNİ BURADAN BELİRLE ---
  const ADMIN_EMAIL = "admin@zilan.com"
  const ADMIN_PASSWORD = "123" 

  const handleLogin = (e) => {
    e.preventDefault()
    
    // Hem E-posta hem Şifre doğru mu kontrol et
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      localStorage.setItem('isAdmin', 'true') // Tarayıcıya "bu kişi admin" notu düş
      localStorage.setItem('loginTime', Date.now().toString()) // Şu anki saati kaydet
      navigate('/admin') // Admin paneline gönder
    } else {
      setError(true) // Hata mesajı göster
    }
  }

  return (
    <div className="login-container">
      <div className="login-box glass-card">
        <div className="login-icon">
           <Lock size={40}/>
        </div>
        <h2>Yönetici Girişi</h2>
        <p>Panel erişimi için kimliğinizi doğrulayın.</p>
        
        <form onSubmit={handleLogin}>
          
          {/* E-POSTA GİRİŞİ */}
          <div className="input-group">
            <User size={18} className="input-icon"/>
            <input 
              type="email" 
              placeholder="E-posta Adresi"
              value={email}
              onChange={(e) => {setEmail(e.target.value); setError(false)}}
              className={error ? 'error' : ''}
              required
            />
          </div>

          {/* ŞİFRE GİRİŞİ */}
          <div className="input-group">
            <Key size={18} className="input-icon"/>
            <input 
              type="password" 
              placeholder="Şifre"
              value={password}
              onChange={(e) => {setPassword(e.target.value); setError(false)}}
              className={error ? 'error' : ''}
              required
            />
          </div>

          <button type="submit">Giriş Yap</button>
        </form>
        
        {error && <p className="error-msg">E-posta veya şifre hatalı!</p>}
      </div>
    </div>
  )
}