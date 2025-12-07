import React, { useEffect, useState } from 'react';
import '../styles/Home.css';

function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const newsItems = [
    { id: 1, title: 'כותרת חדשה 1', excerpt: 'תקציר החדשה הראשונה...', date: '07/12/2025' },
    { id: 2, title: 'כותרת חדשה 2', excerpt: 'תקציר החדשה השנייה...', date: '06/12/2025' },
    { id: 3, title: 'כותרת חדשה 3', excerpt: 'תקציר החדשה השלישית...', date: '05/12/2025' },
  ];

  const articles = [
    { id: 1, title: 'מאמר ראיוני 1', excerpt: 'תיאור המאמר הראיוני הראשון...', author: 'מור אדרי' },
    { id: 2, title: 'מאמר ראיוני 2', excerpt: 'תיאור המאמר הראיוני השני...', author: 'מור אדרי' },
  ];

  const radioPrograms = [
    { id: 1, title: 'תוכנית רדיו 1', time: 'ראשון 20:00', description: 'תיאור התוכנית' },
    { id: 2, title: 'תוכנית רדיו 2', time: 'רביעי 18:00', description: 'תיאור התוכנית' },
  ];

  return (
    <div className="home">
      <section
        className="hero-parallax"
        style={{
          backgroundPositionY: `${scrollY * 0.5}px`
        }}
      >
        <div className="hero-overlay">
          <h1 className="hero-title">מור אדרי - המצפן הדרומי</h1>
          <p className="hero-subtitle">המדריך שלך לעדכונים מהשטח</p>
        </div>
      </section>

      <div className="content-wrapper">
        <section id="about" className="section about-section">
          <h2 className="section-title">מי אני ומה זה המצפן הדרומי</h2>
          <div className="about-content">
            <div className="about-text">
              <p className="about-intro">
                שמי מור אדרי, ואני כתבת ופעילה חברתית המתמקדת בדיווח מהשטח על אירועים בדרום הארץ.
              </p>
              <p>
                "המצפן הדרומי" הוא הפלטפורמה שלי לחדשות, מאמרי ראיון, ותכנים ייחודיים שמביאים את הסיפורים מהשטח ישירות אליכם.
              </p>
              <p>
                כאן תמצאו עדכונים שוטפים, כתבות מעמיקות, תוכניות רדיו, ותכנים דיגיטליים המשקפים את המציאות בדרום.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-card">
                <div className="stat-number">500+</div>
                <div className="stat-label">כתבות ודיווחים</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">50K+</div>
                <div className="stat-label">עוקבים ברשתות</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">24/7</div>
                <div className="stat-label">דיווחים מהשטח</div>
              </div>
            </div>
          </div>
        </section>

        <section id="updates" className="section updates-section">
          <h2 className="section-title">עדכונים מהשטח</h2>
          <div className="news-grid">
            {newsItems.map(item => (
              <article key={item.id} className="news-card">
                <div className="news-card-header">
                  <span className="news-date">{item.date}</span>
                </div>
                <h3 className="news-title">{item.title}</h3>
                <p className="news-excerpt">{item.excerpt}</p>
                <a href="#" className="read-more">קרא עוד →</a>
              </article>
            ))}
          </div>
        </section>

        <section className="section articles-section">
          <h2 className="section-title">מאמרים ורעיונות</h2>
          <div className="articles-grid">
            {articles.map(article => (
              <article key={article.id} className="article-card">
                <h3 className="article-title">{article.title}</h3>
                <p className="article-author">מאת: {article.author}</p>
                <p className="article-excerpt">{article.excerpt}</p>
                <a href="#" className="read-more">קרא את המאמר המלא →</a>
              </article>
            ))}
          </div>
        </section>

        <section id="programs" className="section radio-section">
          <h2 className="section-title">תוכניות רדיו</h2>
          <div className="radio-grid">
            {radioPrograms.map(program => (
              <div key={program.id} className="radio-card">
                <h3 className="radio-title">{program.title}</h3>
                <div className="radio-time">{program.time}</div>
                <p className="radio-description">{program.description}</p>
                <button className="listen-btn">האזן עכשיו</button>
              </div>
            ))}
          </div>
        </section>

        <section className="section stories-section">
          <h2 className="section-title">כתבות וסיפורים</h2>
          <div className="stories-grid">
            <article className="story-card featured">
              <div className="story-tag">כתבה מומלצת</div>
              <h3 className="story-title">כתבה ראשית השבוע</h3>
              <p className="story-excerpt">תיאור הכתבה הראשית של השבוע...</p>
              <a href="#" className="read-more">קרא את הכתבה →</a>
            </article>
            <article className="story-card">
              <h3 className="story-title">כתבה נוספת</h3>
              <p className="story-excerpt">תיאור כתבה נוספת...</p>
              <a href="#" className="read-more">קרא עוד →</a>
            </article>
          </div>
        </section>

        <section className="section weekly-story-section">
          <div className="weekly-story-container">
            <h2 className="section-title">הסטורי השבועי</h2>
            <div className="weekly-story-content">
              <p className="weekly-intro">סיפור השבוע - מבט אישי על אירועי השבוע</p>
              <div className="weekly-preview">
                <h3>כותרת הסטורי השבועי</h3>
                <p>תקציר מרתק של הסיפור השבועי...</p>
                <button className="view-story-btn">צפה בסטורי →</button>
              </div>
            </div>
          </div>
        </section>

        <section id="tiktok" className="section tiktok-section">
          <h2 className="section-title">תכני טיקטוק</h2>
          <div className="tiktok-grid">
            <div className="tiktok-card">
              <div className="tiktok-placeholder">
                <span className="tiktok-icon">📱</span>
                <p>סרטון טיקטוק 1</p>
              </div>
            </div>
            <div className="tiktok-card">
              <div className="tiktok-placeholder">
                <span className="tiktok-icon">📱</span>
                <p>סרטון טיקטוק 2</p>
              </div>
            </div>
            <div className="tiktok-card">
              <div className="tiktok-placeholder">
                <span className="tiktok-icon">📱</span>
                <p>סרטון טיקטוק 3</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;
