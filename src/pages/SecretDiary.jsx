import { useState } from 'react'
import { Lock, Unlock } from 'lucide-react'
import './SecretDiary.css'

export default function SecretDiary() {
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  // Şifreni buradan belirle (Basit koruma)
  const MY_SECRET_PASSWORD = "kedi" 

  const handleUnlock = (e) => {
    e.preventDefault()
    if (password === MY_SECRET_PASSWORD) {
      setIsUnlocked(true)
      setError(false)
    } else {
      setError(true)
      setPassword('')
    }
  }

  // Eğer kilitli ise bunu göster:
  if (!isUnlocked) {
    return (
      <div className="secret-container locked-mode">
        <div className="glass-card lock-screen">
          <div className="lock-icon-wrapper">
             <Lock size={40} />
          </div>
          <h2>Bu Bölüm Kilitli</h2>
          <p>Devam etmek için sırrı bilmen gerekiyor.</p>
          
          <form onSubmit={handleUnlock} className="lock-form">
            <input 
              type="password" 
              placeholder="Şifreyi gir..." 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={error ? 'error-input' : ''}
            />
            <button type="submit">Kilidi Aç</button>
          </form>
          {error && <p className="error-msg">Yanlış şifre, tekrar dene.</p>}
        </div>
      </div>
    )
  }

  // Eğer kilit açıldıysa GÜNLÜK içeriği görünür:
  return (
    <div className="secret-container">
      <div className="glass-card diary-content">
        <div className="diary-header">
           <Unlock size={24} className="text-pink-500"/>
           <h1>Gizli Günlüğüm</h1>
        </div>
        <div className="diary-entry">
           <span className="date">20 Ekim 2025</span>
           <p>
             Bugün React projemde harika bir "Secret" sayfası yaptım. 
             Kimse buraya şifresiz giremeyecek. Kendimi tıpkı filmlerdeki gibi hissediyorum...
           </p>
        </div>
        
        {/* Buraya daha sonra Supabase'den gelen gerçek verileri de çekebiliriz */}
        <div className="diary-entry">
           <span className="date">15 Ekim 2025</span>
           <p>
             Supabase veritabanı bağlantısını kurdum. Kodlamak bazen yorucu ama sonuç harika.
           </p>
        </div>
      </div>
    </div>
  )
}