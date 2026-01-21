import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { ArrowLeft, ExternalLink, Code, Calendar } from 'lucide-react'
import './ProjectDetail.css'

export default function ProjectDetail() {
  const { id } = useParams() // URL'den ID'yi al (örn: /project/123)
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProject() {
      // Sadece bu ID'ye sahip tek bir projeyi çek (.single())
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('id', id)
        .single()
      
      if (error) {
        console.error('Proje çekilemedi:', error)
      } else {
        setProject(data)
      }
      setLoading(false)
    }
    fetchProject()
  }, [id])

  if (loading) return <div className="loading-screen">Yükleniyor...</div>
  if (!project) return <div className="error-screen">Proje bulunamadı.</div>

  return (
    <div className="detail-container">
      
      {/* GERİ DÖN BUTONU */}
      <Link to="/" className="back-btn">
        <ArrowLeft size={20} /> Ana Sayfaya Dön
      </Link>

      {/* HERO GÖRSEL ALANI */}
      <div className="hero-section">
        {project.image_url ? (
          <img src={project.image_url} alt={project.title} className="hero-img" />
        ) : (
          <div className="placeholder-hero"></div>
        )}
        <div className="hero-overlay"></div>
      </div>

      {/* İÇERİK KUTUSU (Cam Efektli) */}
      <div className="content-wrapper">
        <div className="glass-card detail-card">
          
          {/* Başlık ve Tarih */}
          <div className="detail-header">
            <h1 className="project-title">{project.title}</h1>
            <div className="project-date">
              <Calendar size={16} />
              {new Date(project.created_at).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>

          {/* Uzun Açıklama */}
          <div className="project-description">
            {/* white-space: pre-wrap sayesinde admin panelinde yaptığın satır başları burada da görünür */}
            <p>{project.description}</p>
          </div>

          {/* Aksiyon Butonları */}
          <div className="detail-actions">
            {project.live_url && (
              <a href={project.live_url} target="_blank" rel="noopener noreferrer" className="big-action-btn live">
                <ExternalLink size={20} /> Projeyi Canlı Gör
              </a>
            )}
            {project.source_url && (
              <a href={project.source_url} target="_blank" rel="noopener noreferrer" className="big-action-btn code">
                <Code size={20} /> Kaynak Kodları İncele
              </a>
            )}
          </div>

        </div>
      </div>

    </div>
  )
}