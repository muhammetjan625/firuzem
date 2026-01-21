import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import { Calendar } from 'lucide-react'
import './Blog.css'

export default function Blog() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    async function fetchPosts() {
      const { data } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false })
      if(data) setPosts(data)
    }
    fetchPosts()
  }, [])

  return (
    <div className="blog-container">
      <h1 className="page-title">Blog & Düşünceler</h1>
      
      <div className="blog-grid">
        {posts.map(post => (
           <div key={post.id} className="blog-card glass-card">
              {post.image_url && <img src={post.image_url} alt={post.title} className="blog-img" />}
              <div className="blog-content">
                  <h2>{post.title}</h2>
                  <div className="blog-date"><Calendar size={14}/> {new Date(post.created_at).toLocaleDateString()}</div>
                  <p className="blog-summary">{post.summary}</p>
                  <p className="blog-text">{post.content}</p> 
                  {/* Not: Gerçek bloglarda "Devamını Oku" yapılır ama şimdilik içeriği direkt gösterelim */}
              </div>
           </div>
        ))}
      </div>
      
      {posts.length === 0 && <p className="text-center text-gray-500">Henüz yazı eklenmedi.</p>}
    </div>
  )
}