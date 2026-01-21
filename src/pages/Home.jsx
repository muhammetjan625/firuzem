import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Github, Mail, Instagram, MapPin, ExternalLink, Code, ArrowRight 
} from 'lucide-react'
import './Home.css'

export default function Home() {
  const [projects, setProjects] = useState([])
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    async function fetchData() {
      // Projeleri çek
      const { data: projectData } = await supabase.from('projects').select('*').order('created_at', { ascending: false })
      if (projectData) setProjects(projectData)
      
      // Profil verisini çek
      const { data: profileData } = await supabase.from('profile').select('*').limit(1).single()
      if (profileData) setProfile(profileData)
    }
    fetchData()
  }, [])

  // Başlık Bölme (Frontend Geliştirici vs.)
  const fullTitle = profile?.title || 'YARATICI GELİŞTİRİCİ'; 
  const titleParts = fullTitle.split(' ');
  const titleFirst = titleParts[0];
  const titleRest = titleParts.slice(1).join(' ');

  return (
    <div className="home-container">
      
      {/* 1. HEADER: BAŞLIK */}
      <header className="header">
        <h1 className="main-title">
            {titleFirst} <br/> 
            <span className="gradient-text">{titleRest}</span>
        </h1>
      </header>

      {/* 2. PROFİL KARTI */}
      <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card profile-section"
        >
          <div className="profile-content">
             <div className="profile-text">
                <h2 className="profile-name">Merhaba, Ben {profile?.full_name || '...'}</h2>
                <div className="location-badge">
                    <MapPin size={16} color="#db2777"/> Van, Türkiye
                </div>
                <p className="short-bio">
                  Van'da bilgisayar programcılığı okuyorum. Modern web teknolojileriyle kendimi geliştiriyor, 
                  projeler üretiyor ve kod dünyasını keşfediyorum.
                </p>
                <Link to="/about" className="read-more-btn">
                  Hakkımda daha fazlası <ArrowRight size={14}/>
                </Link>
             </div>
             
             <div className="social-links">
                <a href={profile?.github_link || '#'} target="_blank" title="Github"><Github size={22}/></a>
                <a href={profile?.instagram_link || '#'} target="_blank" title="Instagram"><Instagram size={22}/></a>
                <a href={`mailto:${profile?.mail_link}` || '#'} title="E-Posta"><Mail size={22}/></a>
             </div>
          </div>
      </motion.div>

      {/* 3. PROJELER GRID (YENİ TASARIM) */}
      <h3 className="section-heading">Seçilmiş Projeler</h3>
      
      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="project-card"
          >
             {/* Resim Alanı */}
             <div className="card-image">
               {project.image_url ? (
                 <img src={project.image_url} alt={project.title} />
               ) : (
                 <div className="placeholder-img"></div>
               )}
               {/* Resmin üzerindeki overlay (Detay butonu) */}
               <div className="card-overlay">
                  <Link to={`/project/${project.id}`} className="view-detail-btn">
                    Detayları İncele
                  </Link>
               </div>
             </div>

             {/* İçerik Alanı */}
             <div className="card-content">
               <h3 className="card-title">{project.title}</h3>
               <p className="card-desc">
                 {project.description.substring(0, 80)}
                 {project.description.length > 80 ? '...' : ''}
               </p>
               
               {/* Alt Linkler (Admin'den gelenler) */}
               <div className="card-actions">
                  {project.live_url && (
                    <a href={project.live_url} target="_blank" className="action-btn live">
                      <ExternalLink size={14}/> Canlı Site
                    </a>
                  )}
                  {project.source_url && (
                    <a href={project.source_url} target="_blank" className="action-btn code">
                      <Code size={14}/> Kodlar
                    </a>
                  )}
               </div>
             </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}