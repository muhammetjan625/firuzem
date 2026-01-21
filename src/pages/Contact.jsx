import { useState } from 'react'
import { supabase } from '../supabaseClient'
import { Send, Mail, MapPin, Phone } from 'lucide-react'
import './Contact.css'

export default function Contact() {
  const [formData, setFormData] = useState({ sender_name: '', sender_email: '', message: '' })
  const [status, setStatus] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('Gönderiliyor...')
    const { error } = await supabase.from('messages').insert([formData])
    
    if (error) setStatus('Hata oluştu: ' + error.message)
    else {
        setStatus('Mesajın başarıyla iletildi! En kısa sürede döneceğim. 🚀')
        setFormData({ sender_name: '', sender_email: '', message: '' })
    }
  }

  return (
    <div className="contact-container">
       <h1 className="page-title">İletişime Geç</h1>
       
       <div className="contact-wrapper glass-card">
          {/* Sol: Bilgiler */}
          <div className="contact-info">
             <h3>İletişim Bilgileri</h3>
             <p className="info-text">Projeleriniz veya sorularınız için bana ulaşabilirsiniz.</p>
             
             <div className="info-item"><Mail size={18}/> mail@zilan.com</div>
             <div className="info-item"><MapPin size={18}/> Van, Türkiye</div>
             <div className="info-item"><Phone size={18}/> +90 555 000 00 00</div>
          </div>

          {/* Sağ: Form */}
          <form onSubmit={handleSubmit} className="contact-form">
             <div className="form-group">
                <label>Adınız</label>
                <input required className="input-field" value={formData.sender_name} onChange={e => setFormData({...formData, sender_name: e.target.value})} />
             </div>
             <div className="form-group">
                <label>E-posta</label>
                <input required type="email" className="input-field" value={formData.sender_email} onChange={e => setFormData({...formData, sender_email: e.target.value})} />
             </div>
             <div className="form-group">
                <label>Mesajınız</label>
                <textarea required rows="4" className="input-field" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
             </div>
             <button type="submit" className="submit-btn accent"><Send size={16}/> Gönder</button>
             {status && <p className="status-msg">{status}</p>}
          </form>
       </div>
    </div>
  )
}