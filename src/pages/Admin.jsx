import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import { 
  Trash2, Plus, User, Briefcase, BookOpen, Mail, LogOut, Save, Upload, Link as LinkIcon, Code 
} from 'lucide-react'
import './Admin.css'

export default function Admin() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('profile')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  // --- STATE'LER ---
  const [profile, setProfile] = useState({})
  const [projects, setProjects] = useState([])
  const [blogs, setBlogs] = useState([])
  const [messages, setMessages] = useState([])

  // Form State'leri
  // live_url ve source_url eklendi
  const [projectForm, setProjectForm] = useState({ title: '', description: '', live_url: '', source_url: '' })
  const [blogForm, setBlogForm] = useState({ title: '', summary: '', content: '' })
  
  // Resim Dosyası State'i (URL değil, dosya objesi tutar)
  const [selectedImage, setSelectedImage] = useState(null)
  const [uploading, setUploading] = useState(false)

  // --- VERİ ÇEKME ---
  useEffect(() => {
    fetchAllData()
  }, [])

  async function fetchAllData() {
    setLoading(true)
    const { data: prof } = await supabase.from('profile').select('*').single()
    if (prof) setProfile(prof)
    const { data: proj } = await supabase.from('projects').select('*').order('created_at', { ascending: false })
    if (proj) setProjects(proj)
    const { data: blg } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false })
    if (blg) setBlogs(blg)
    const { data: msg } = await supabase.from('messages').select('*').order('created_at', { ascending: false })
    if (msg) setMessages(msg)
    setLoading(false)
  }

  const handleLogout = () => {
    localStorage.removeItem('isAdmin')
    localStorage.removeItem('loginTime')
    navigate('/login')
  }

  // --- RESİM YÜKLEME FONKSİYONU ---
  async function uploadImage(file) {
    if (!file) return null;
    
    // Dosya ismini benzersiz yap (çakışmasın diye tarih ekliyoruz)
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;

    try {
      setUploading(true);
      // Supabase Storage'a yükle ('images' bucket ismidir)
      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Yüklenen resmin herkese açık URL'sini al
      const { data } = supabase.storage.from('images').getPublicUrl(filePath);
      return data.publicUrl;

    } catch (error) {
      console.error('Upload hatası:', error);
      showStatus(error, "Resim yüklenirken hata oluştu!");
      return null;
    } finally {
      setUploading(false);
    }
  }

  // --- CRUD İŞLEMLERİ ---

  // Profil Güncelle
  async function updateProfile(e) {
    e.preventDefault()
    const { error } = await supabase.from('profile').update(profile).eq('id', profile.id)
    showStatus(error, "Profil bilgileri güncellendi!")
  }

  // Proje Ekle
  async function addProject(e) {
    e.preventDefault()
    setStatus('Yükleniyor...')
    
    // 1. Önce resmi yükle
    let imageUrl = null;
    if (selectedImage) {
        imageUrl = await uploadImage(selectedImage);
        if (!imageUrl) return; // Hata varsa dur
    }

    // 2. Sonra veritabanına kaydet
    const newProject = { 
        ...projectForm, 
        image_url: imageUrl // Yüklenen resmin linkini buraya koyuyoruz
    }

    const { error } = await supabase.from('projects').insert([newProject])
    
    if (!error) {
        setProjectForm({ title: '', description: '', live_url: '', source_url: '' })
        setSelectedImage(null) // Resim seçimini temizle
        fetchAllData()
    }
    showStatus(error, "Yeni proje eklendi!")
  }

  async function deleteProject(id) {
    if(!confirm('Bu projeyi silmek istediğine emin misin?')) return;
    const { error } = await supabase.from('projects').delete().eq('id', id)
    if(!error) fetchAllData()
    else showStatus(error)
  }

  // Blog Ekle
  async function addBlog(e) {
    e.preventDefault()
    setStatus('Yükleniyor...')

    let imageUrl = null;
    if (selectedImage) {
        imageUrl = await uploadImage(selectedImage);
        if (!imageUrl) return;
    }

    const newBlog = {
        ...blogForm,
        image_url: imageUrl
    }

    const { error } = await supabase.from('blog_posts').insert([newBlog])
    if (!error) {
        setBlogForm({ title: '', summary: '', content: '' })
        setSelectedImage(null)
        fetchAllData()
    }
    showStatus(error, "Blog yazısı yayınlandı!")
  }

  async function deleteBlog(id) {
    if(!confirm('Bu yazıyı silmek istiyor musun?')) return;
    const { error } = await supabase.from('blog_posts').delete().eq('id', id)
    if(!error) fetchAllData()
    else showStatus(error)
  }

  async function deleteMessage(id) {
    if(!confirm('Mesajı silmek istiyor musun?')) return;
    const { error } = await supabase.from('messages').delete().eq('id', id)
    if(!error) fetchAllData()
    else showStatus(error)
  }

  function showStatus(error, successMsg) {
    if (error) setStatus('Hata: ' + error.message)
    else {
        setStatus(successMsg + ' ✅')
        setTimeout(() => setStatus(''), 3000)
    }
  }

  if (loading) return <div style={{textAlign:'center', color:'white', marginTop:'100px'}}>Yükleniyor...</div>

  return (
    <div className="admin-container">
      
      <div className="admin-header">
        <h1 className="admin-title">Yönetim Merkezi</h1>
        <button onClick={handleLogout} className="logout-btn">
            <LogOut size={18}/> Çıkış
        </button>
      </div>

      {status && <div className="status-message">{status}</div>}

      <div className="admin-tabs">
        <button className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
            <User size={18}/> Profil
        </button>
        <button className={`tab-btn ${activeTab === 'projects' ? 'active' : ''}`} onClick={() => setActiveTab('projects')}>
            <Briefcase size={18}/> Projeler
        </button>
        <button className={`tab-btn ${activeTab === 'blog' ? 'active' : ''}`} onClick={() => setActiveTab('blog')}>
            <BookOpen size={18}/> Blog
        </button>
        <button className={`tab-btn ${activeTab === 'inbox' ? 'active' : ''}`} onClick={() => setActiveTab('inbox')}>
            <Mail size={18}/> Gelen Kutusu ({messages.length})
        </button>
      </div>

      <div className="admin-content">
        
        {/* --- 1. PROFİL --- */}
        {activeTab === 'profile' && (
          <div className="tab-grid" style={{gridTemplateColumns: '1fr'}}>
            <div className="form-section">
                <h3>Profil Ayarları</h3>
                <form onSubmit={updateProfile} className="styled-form">
                    <div className="form-group">
                        <label>Ad Soyad</label>
                        <input className="input-field" value={profile.full_name || ''} onChange={e => setProfile({...profile, full_name: e.target.value})} />
                    </div>
                    <div className="form-group">
                        <label>Unvan</label>
                        <input className="input-field" value={profile.title || ''} onChange={e => setProfile({...profile, title: e.target.value})} />
                    </div>
                    <div className="form-group">
                        <label>Biyografi</label>
                        <textarea className="input-field" rows="5" value={profile.bio || ''} onChange={e => setProfile({...profile, bio: e.target.value})} />
                    </div>
                    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:'10px'}}>
                         <input className="input-field" placeholder="Github URL" value={profile.github_link || ''} onChange={e => setProfile({...profile, github_link: e.target.value})} />
                         <input className="input-field" placeholder="Instagram URL" value={profile.instagram_link || ''} onChange={e => setProfile({...profile, instagram_link: e.target.value})} />
                         <input className="input-field" placeholder="E-Posta" value={profile.mail_link || ''} onChange={e => setProfile({...profile, mail_link: e.target.value})} />
                    </div>
                    <button type="submit" className="submit-btn primary"><Save size={18}/> Kaydet</button>
                </form>
            </div>
          </div>
        )}

        {/* --- 2. PROJELER (YENİ ALANLAR EKLENDİ) --- */}
        {activeTab === 'projects' && (
          <div className="tab-grid">
             <div className="form-section">
                <h3>Yeni Proje Ekle</h3>
                <form onSubmit={addProject} className="styled-form">
                    
                    <input className="input-field" placeholder="Proje Başlığı" required value={projectForm.title} onChange={e => setProjectForm({...projectForm, title: e.target.value})} />
                    
                    <textarea className="input-field" placeholder="Açıklama" required value={projectForm.description} onChange={e => setProjectForm({...projectForm, description: e.target.value})} />
                    
                    {/* YENİ INPUTLAR: CANLI URL ve KAYNAK KOD */}
                    <div className="form-group">
                        <label><LinkIcon size={14}/> Canlı Site URL</label>
                        <input className="input-field" placeholder="https://..." value={projectForm.live_url} onChange={e => setProjectForm({...projectForm, live_url: e.target.value})} />
                    </div>

                    <div className="form-group">
                        <label><Code size={14}/> Kaynak Kod (Github)</label>
                        <input className="input-field" placeholder="https://github.com/..." value={projectForm.source_url} onChange={e => setProjectForm({...projectForm, source_url: e.target.value})} />
                    </div>

                    {/* YENİ RESİM YÜKLEME BUTONU */}
                    <div className="form-group">
                        <label>Proje Görseli</label>
                        <div className="file-upload-wrapper">
                            <input 
                                type="file" 
                                id="project-img" 
                                accept="image/*"
                                onChange={(e) => setSelectedImage(e.target.files[0])}
                                hidden
                            />
                            <label htmlFor="project-img" className="file-upload-btn">
                                <Upload size={18}/> 
                                {selectedImage ? selectedImage.name : "Bilgisayardan Resim Seç"}
                            </label>
                        </div>
                    </div>

                    <button disabled={uploading} className="submit-btn accent">
                        {uploading ? "Yükleniyor..." : <><Plus size={18}/> Projeyi Ekle</>}
                    </button>
                </form>
             </div>
             
             <div className="list-section custom-scroll">
                {projects.map(p => (
                    <div key={p.id} className="list-item">
                        <div style={{overflow:'hidden'}}>
                            <div style={{fontWeight:'bold', color:'white'}}>{p.title}</div>
                            {p.live_url && <a href={p.live_url} target="_blank" style={{fontSize:'0.8rem', color:'#f472b6', marginRight:'10px'}}>Canlı Site</a>}
                            {p.source_url && <a href={p.source_url} target="_blank" style={{fontSize:'0.8rem', color:'#f472b6'}}>Kodlar</a>}
                        </div>
                        <button onClick={() => deleteProject(p.id)} className="icon-btn delete"><Trash2 size={16}/></button>
                    </div>
                ))}
             </div>
          </div>
        )}

        {/* --- 3. BLOG --- */}
        {activeTab === 'blog' && (
           <div className="tab-grid">
             <div className="form-section">
                <h3>Yeni Yazı Paylaş</h3>
                <form onSubmit={addBlog} className="styled-form">
                    <input className="input-field" placeholder="Blog Başlığı" required value={blogForm.title} onChange={e => setBlogForm({...blogForm, title: e.target.value})} />
                    <input className="input-field" placeholder="Kısa Özet" required value={blogForm.summary} onChange={e => setBlogForm({...blogForm, summary: e.target.value})} />
                    <textarea className="input-field" rows="8" placeholder="İçerik..." required value={blogForm.content} onChange={e => setBlogForm({...blogForm, content: e.target.value})} />
                    
                    {/* RESİM YÜKLEME BUTONU */}
                    <div className="form-group">
                        <label>Kapak Görseli</label>
                        <div className="file-upload-wrapper">
                            <input 
                                type="file" 
                                id="blog-img" 
                                accept="image/*"
                                onChange={(e) => setSelectedImage(e.target.files[0])}
                                hidden
                            />
                            <label htmlFor="blog-img" className="file-upload-btn">
                                <Upload size={18}/> 
                                {selectedImage ? selectedImage.name : "Bilgisayardan Resim Seç"}
                            </label>
                        </div>
                    </div>

                    <button disabled={uploading} className="submit-btn primary">
                        {uploading ? "Yükleniyor..." : <><Plus size={18}/> Yayınla</>}
                    </button>
                </form>
             </div>
             
             <div className="list-section custom-scroll">
                {blogs.map(b => (
                    <div key={b.id} className="list-item">
                        <span>{b.title}</span>
                        <button onClick={() => deleteBlog(b.id)} className="icon-btn delete"><Trash2 size={16}/></button>
                    </div>
                ))}
             </div>
          </div>
        )}

        {/* --- 4. GELEN KUTUSU --- */}
        {activeTab === 'inbox' && (
           <div className="inbox-list custom-scroll">
              {messages.length === 0 && <p style={{color:'#666', gridColumn:'1/-1', textAlign:'center'}}>Boş.</p>}
              {messages.map(m => (
                  <div key={m.id} className="message-card">
                      <div className="msg-header">
                          <span className="msg-sender">{m.sender_name}</span>
                          <span className="msg-email">{m.sender_email}</span>
                      </div>
                      <p className="msg-body">{m.message}</p>
                      <div className="msg-footer">
                          <span className="msg-date">{new Date(m.created_at).toLocaleDateString()}</span>
                          <button onClick={() => deleteMessage(m.id)} className="icon-btn delete"><Trash2 size={14}/></button>
                      </div>
                  </div>
              ))}
           </div>
        )}

      </div>
    </div>
  )
}