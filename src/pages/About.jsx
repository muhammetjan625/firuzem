// src/pages/About.jsx
import { motion } from 'framer-motion'
import { MapPin, Calendar, Heart } from 'lucide-react'
import './About.css'

export default function About() {
  return (
    <div className="about-container">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="about-card glass-card"
      >
        <div className="about-header">
           <h1>Hakkımda</h1>
           <span className="location"><MapPin size={16}/> Van, Türkiye</span>
        </div>

        <div className="about-content">
           <p>
             Van’da bilgisayar programcılığı eğitimi alan bir öğrenciyim. Yazılım dünyasına olan ilgim, 
             teknolojinin insan hayatını kolaylaştıran yönlerini keşfetme isteğimle başladı. 
             Şu anda kodlama yolculuğumun başındayım; temel programlama mantıklarını öğreniyor, 
             farklı diller ve teknolojilerle kendimi geliştirmeye çalışıyorum.
           </p>
           <p>
             Yeni şeyler öğrenmeyi, araştırmayı ve öğrendiklerimi küçük projelerle pekiştirmeyi seviyorum. 
             Kod yazarken karşılaştığım hataları bir engel değil, öğrenme sürecinin doğal bir parçası olarak görüyorum. 
             Bu süreç bana sabırlı olmayı, problem çözme becerilerimi geliştirmeyi ve analitik düşünmeyi öğretiyor.
           </p>
           <p>
             Amacım, zamanla kendini sürekli geliştiren, üretken ve fayda sağlayan bir yazılımcı olmak. 
             Önümüzdeki dönemde hem teknik becerilerimi artırmayı hem de gerçek projelerde yer alarak tecrübe kazanmayı hedefliyorum. 
             Bu web sitesi, öğrenme sürecimi, çalışmalarımı ve gelişim yolculuğumu paylaşmak için oluşturuldu.
           </p>
        </div>
        
        <div className="about-footer">
          <div className="tag"><Calendar size={14}/> Öğrenci</div>
          <div className="tag"><Heart size={14}/> Frontend</div>
        </div>
      </motion.div>
    </div>
  )
}