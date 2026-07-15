import React, { useEffect } from 'react';
import { blogDatabase } from '../data/blogData';

function BlogsList({ onSelectBlog }) {
  // Split arrays dynamically based on template matrix indices[cite: 5]
  const featuredPost = blogDatabase[0];
  const rightTopGridCards = blogDatabase.slice(1, 3);
  const bottomGridCards = blogDatabase.slice(3);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* 🚀 BLOG INFRASTRUCTURE HERO */}
      <section className="blog-hero scroll-reveal">
        <div className="pink-blob"></div>
        <div className="purple-ambient-glow"></div>
        <div className="wrap">
          <div className="eyebrow">The Intel Hub</div>
          <h1 style={{ fontSize: 'clamp(34px, 4.5vw, 54px)', fontWeight: 800, lineHeight: 1.2 }}>
            The Digital Whopper <span className="highlight text-shine">Blog's</span>
          </h1>
          <p className="lead" style={{ margin: '16px auto 0', maxWidth: "640px" }}>
            Bespoke marketing strategy manuals, platform engineering insights, and algorithmic breakdowns designed carefully by our growth engineers.
          </p>
        </div>
      </section>

      {/* 📦 MAGAZINE MAPPING GRID LAYOUT */}
      <section style={{ padding: '10px 0 80px' }}>
        <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '0 16px' }}>
          
          <div className="magazine-top-split" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
            
            {/* 🌟 Left Column: Big Featured Box[cite: 5] */}
            {featuredPost && (
              <div className="featured-blog-card" onClick={() => onSelectBlog(featuredPost.id)}>
                <div className="featured-img-frame">
                  <img src={featuredPost.image} alt={featuredPost.title} />
                </div>
                <div style={{ padding: '24px 32px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <div className="blog-meta-strip">
                    <span className="author-pill">{featuredPost.tag}</span>
                    <span>•</span>
                    <span>{featuredPost.readTime}</span>
                  </div>
                  <h2 className="featured-title-custom">{featuredPost.title}</h2>
                  <p className="featured-desc-truncate">{featuredPost.intro}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid rgba(0, 82, 255, 0.06)' }}>
                    <span style={{ fontSize: '12.5px', color: 'var(--muted)', fontWeight: 500 }}>🗓️ {featuredPost.date}</span>
                    <span style={{ color: '#0052ff', fontWeight: 700, fontSize: "14px" }}>Read Full Manual →</span>
                  </div>
                </div>
              </div>
            )}

            {/* 🌟 Right Column: 2 Cards Small Grid[cite: 5] */}
            <div className="blog-right-top-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
              {rightTopGridCards.map((post) => (
                <div className="blog-master-card" key={post.id} onClick={() => onSelectBlog(post.id)}>
                  <div className="blog-image-thumb-frame">
                    <img src={post.image} alt={post.title} />
                  </div>
                  <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <div className="blog-meta-strip">
                      <span className="author-pill">{post.tag}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <b style={{ fontSize: '16.5px', display: 'block', color: 'var(--text)', marginTop: '4px', fontFamily: 'Sora' }}>{post.title}</b>
                    <p style={{ color: 'var(--muted)', fontSize: '13.5px', margin: '8px 0 20px', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{post.intro}</p>
                    <div className="blog-card-footer">
                      <span className="blog-meta-badge">🗓️ {post.date}</span>
                      <span className="read-anchor-btn">Read ↗</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* 🌟 Bottom Row Grid: 4 Cards Line System[cite: 5] */}
          {bottomGridCards.length > 0 && (
            <div className="magazine-bottom-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '32px', marginTop: '4px' }}>
              {bottomGridCards.map((post) => (
                <div className="blog-master-card" key={post.id} onClick={() => onSelectBlog(post.id)}>
                  <div className="blog-image-thumb-frame">
                    <img src={post.image} alt={post.title} />
                  </div>
                  <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <div className="blog-meta-strip">
                      <span className="author-pill">{post.tag}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <b style={{ fontSize: '16px', display: 'block', color: 'var(--text)', marginTop: '4px', fontFamily: 'Sora' }}>{post.title}</b>
                    <p style={{ color: 'var(--muted)', fontSize: '13px', margin: '8px 0 20px', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{post.intro}</p>
                    <div className="blog-card-footer">
                      <span className="blog-meta-badge">🗓️ {post.date}</span>
                      <span className="read-anchor-btn">Read ↗</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>
    </>
  );
}

export default BlogsList;