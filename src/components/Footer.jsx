import { Heart } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>
          Designed with <Heart size={14} className="heart-icon" /> by Me.
        </p>
        <p className="copyright">© 2026 Tüm hakları (ve sırlarım) saklıdır.</p>
      </div>
    </footer>
  )
}