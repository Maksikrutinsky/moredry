import React, { useState, useEffect } from 'react';
import '../styles/NewsBar.css';

function NewsBar() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const newsItems = [
    "עדכון חם: חדשות מהשטח - דיווח בלעדי מהדרום",
    "מאמר חדש: מבט מעמיק על המצב הביטחוני באזור",
    "תוכנית רדיו חדשה: ראיון מיוחד עם אישי ציבור",
    "כתבה מיוחדת: סיפורים אנושיים מהשטח",
    "עדכון: כנס עיתונאות בדרום - השבוע הבא"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % newsItems.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [newsItems.length]);

  return (
    <div className="news-bar">
      <div className="news-bar-container">
        <div className="news-label">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L3.5 14h6.25V22l8.5-12h-6.25L12 2z"/>
          </svg>
          <span>עדכון חם</span>
        </div>
        <div className="news-content">
          <div className="news-slider" style={{ transform: `translateY(-${currentIndex * 100}%)` }}>
            {newsItems.map((item, index) => (
              <div key={index} className="news-item">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="news-dots">
          {newsItems.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default NewsBar;
