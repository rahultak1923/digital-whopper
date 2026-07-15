import React, { useEffect } from 'react';
import { blogDatabase } from '../data/blogData';

function BlogDetails({ blogId, onBack }) {
  const currentPost = blogDatabase.find(item => item.id === blogId);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (currentPost) {
      document.title = `${currentPost.title} | Digital Whopper`;
    }
    return () => {
      document.title = "Digital Whopper | Best Digital Marketing Agency";
    };
  }, [currentPost]);

  if (!currentPost) {
    return (
      <article className="blog-detail-container" style={{ textAlign: 'center' }}>
        <h1 className="main-article-title">Transmission Logs Not Found! ✕</h1>
        <button onClick={onBack} className="btn btn-gold" style={{ marginTop: '20px' }}>Return to Feed</button>
      </article>
    );
  }

  return (
    <article className="blog-detail-container">
      <button 
        onClick={onBack} 
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        className="back-to-feed-btn"
      >
        ← Back to Chronicles
      </button>
      
      <div className="detail-meta-row">
        <span className="author-pill">{currentPost.tag}</span>
        <span>• {currentPost.readTime}</span>
        <span>•</span>
        <span>{currentPost.date}</span>
      </div>
      
      <h1 className="main-article-title">{currentPost.title}</h1>
      <p className="article-intro-text">{currentPost.intro}</p>
      
      <div className="featured-banner-frame" style={{ width: '100%', height: '440px', borderRadius: '16px', overflow: 'hidden', marginBottom: '48px' }}>
        <img src={currentPost.image} alt={currentPost.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      
      {/* Dynamic innerHTML mapping block safely rendering rich text content */}
      <div 
        className="article-rich-body" 
        dangerouslySetInnerHTML={{ __html: currentPost.content }}
      />
    </article>
  );
}

export default BlogDetails;