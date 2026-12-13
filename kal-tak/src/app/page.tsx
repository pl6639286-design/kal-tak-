 "use client";

import { useEffect, useMemo, useState } from "react";

type Language = "en" | "hi";

type Article = {
  id: number;
  category: string;
  image: string;
  time: string;
  title: { en: string; hi: string };
  summary: { en: string; hi: string };
};

const articles: Article[] = [
  {
    id: 1,
    category: "India",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1000",
    time: "10 min ago",
    title: {
      en: "India's latest developments: Top stories to watch today",
      hi: "भारत की ताजा खबरें: आज की प्रमुख खबरों पर एक नजर",
    },
    summary: {
      en: "Stay informed with the latest updates from across India.",
      hi: "देशभर की ताजा घटनाओं और महत्वपूर्ण खबरों से अपडेट रहें।",
    },
  },
  {
    id: 2,
    category: "World",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1000",
    time: "25 min ago",
    title: {
      en: "Global leaders discuss major international issues",
      hi: "वैश्विक नेताओं ने अंतरराष्ट्रीय मुद्दों पर चर्चा की",
    },
    summary: {
      en: "Important developments and updates from around the world.",
      hi: "दुनियाभर से महत्वपूर्ण घटनाओं और अपडेट की जानकारी।",
    },
  },
  {
    id: 3,
    category: "Technology",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000",
    time: "40 min ago",
    title: {
      en: "Technology is changing the future of everyday life",
      hi: "तकनीक बदल रही है हमारी रोजमर्रा की जिंदगी",
    },
    summary: {
      en: "Discover the latest innovations in science and technology.",
      hi: "विज्ञान और तकनीक की दुनिया के नए आविष्कार जानें।",
    },
  },
  {
    id: 4,
    category: "Business",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1000",
    time: "1 hour ago",
    title: {
      en: "Business and economy: Important market updates",
      hi: "बिजनेस और अर्थव्यवस्था: बाजार की अहम खबरें",
    },
    summary: {
      en: "Read about business, finance and economic developments.",
      hi: "बिजनेस, वित्त और अर्थव्यवस्था से जुड़ी खबरें पढ़ें।",
    },
  },
  {
    id: 5,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1000",
    time: "2 hours ago",
    title: {
      en: "Sports highlights and the latest match updates",
      hi: "खेल जगत की बड़ी खबरें और मैच के ताजा अपडेट",
    },
    summary: {
      en: "Follow sports news, match reports and tournament updates.",
      hi: "खेल समाचार, मैच रिपोर्ट और टूर्नामेंट अपडेट पढ़ें।",
    },
  },
  {
    id: 6,
    category: "Politics",
    image: "https://images.unsplash.com/photo-1520869562399-e772f042f422?w=1000",
    time: "3 hours ago",
    title: {
      en: "Political developments and important public updates",
      hi: "राजनीतिक घटनाक्रम और जनता से जुड़ी महत्वपूर्ण खबरें",
    },
    summary: {
      en: "Follow political news and public policy developments.",
      hi: "राजनीति और सार्वजनिक नीतियों से जुड़ी खबरें जानें।",
    },
  },
];

const categories = [
  { en: "All News", hi: "सभी खबरें" },
  { en: "India", hi: "भारत" },
  { en: "World", hi: "दुनिया" },
  { en: "Politics", hi: "राजनीति" },
  { en: "Business", hi: "बिजनेस" },
  { en: "Technology", hi: "टेक्नोलॉजी" },
  { en: "Sports", hi: "खेल" },
];

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [category, setCategory] = useState("All News");
  const [search, setSearch] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("kal-tak-theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    window.localStorage.setItem("kal-tak-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const updateClock = () => {
      setCurrentTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const hi = language === "hi";

  const filteredArticles = useMemo(
    () =>
      articles.filter((article) => {
        const matchesCategory =
          category === "All News" || article.category === category;
        const q = search.toLowerCase();
        const matchesSearch =
          article.title.en.toLowerCase().includes(q) ||
          article.title.hi.includes(search) ||
          article.summary.en.toLowerCase().includes(q) ||
          article.summary.hi.includes(search);
        return matchesCategory && matchesSearch;
      }),
    [category, search]
  );

  return (
    <main>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>{hi ? "आज की ताजा खबरें" : "Your daily news destination"}</span>
          <span className="topbar-right">
            <span className="live-clock" aria-live="off">● {currentTime || "India Standard Time"}</span>
            <span>India | World</span>
          </span>
        </div>
      </div>

      <header className="header">
        <div className="container header-inner">
          <a className="logo" href="#home">
            KAL <span>TAK</span>
            <small>{hi ? "आज की खबर, आज तक" : "NEWS THAT MATTERS"}</small>
          </a>
          <div className="header-actions">
            <button className="theme-btn" onClick={() => setDarkMode((value) => !value)} aria-label="Toggle dark mode">
              {darkMode ? "☀ Light" : "☾ Dark"}
            </button>
            <button className="language-btn" onClick={() => setLanguage(hi ? "en" : "hi")}>
              {hi ? "English" : "हिंदी"}
            </button>
          </div>
        </div>
      </header>

      <nav className="nav">
        <div className="container nav-inner">
          <a href="#home">{hi ? "होम" : "Home"}</a>
          <a href="#latest">{hi ? "ताजा खबरें" : "Latest News"}</a>
          <a href="#about">{hi ? "हमारे बारे में" : "About Us"}</a>
          <a href="#contact">{hi ? "संपर्क" : "Contact"}</a>
          <a href="https://youtube.com/@metrixgaming-br?si=3l_pdnwMedI03u1e" target="_blank" rel="noreferrer">YouTube</a>
          <a href="https://www.channelnewsasia.com/international" target="_blank" rel="noreferrer">CNA International</a>
        </div>
      </nav>

      <section className="breaking">
        <div className="container breaking-inner">
          <span className="breaking-label">{hi ? "ब्रेकिंग न्यूज़" : "BREAKING NEWS"}</span>
          <span>
            {hi
              ? "कल तक पर पढ़ें देश और दुनिया की ताजा खबरें"
              : "Read national and international headlines on Kal Tak"}
          </span>
        </div>
      </section>

      <section className="container hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">{hi ? "आपकी खबर, आपकी दुनिया" : "YOUR NEWS, YOUR WORLD"}</span>
          <h1>{hi ? "खबरों से जुड़े रहें, दुनिया से आगे रहें।" : "Stay informed. Stay ahead."}</h1>
          <p>
            {hi
              ? "भारत और दुनिया की ताजा खबरें एक ही जगह पर पढ़ें।"
              : "Your destination for news from India and around the world."}
          </p>
          <a href="#latest" className="primary-btn">{hi ? "ताजा खबरें पढ़ें" : "Explore Latest News"} →</a>
        </div>
        <div className="hero-visual">
          <div className="hero-circle">KT</div>
          <div className="hero-caption">
            <strong>KAL TAK</strong>
            <span>NEWS • INDIA • WORLD</span>
          </div>
        </div>
      </section>

      <section className="container news-section" id="latest">
        <div className="ad-slot" aria-label="Advertisement space">
          <span>Advertisement</span>
          <small>Google AdSense space — ready for future setup</small>
        </div>
        <div className="section-heading">
          <div>
            <span className="eyebrow">{hi ? "लेटेस्ट अपडेट" : "LATEST UPDATES"}</span>
            <h2>{hi ? "ताजा खबरें" : "Latest News"}</h2>
          </div>
          <label className="search-box">
            <span>⌕</span>
            <input
              type="search"
              placeholder={hi ? "खबर खोजें..." : "Search news..."}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
        </div>

        <div className="categories">
          {categories.map((item) => (
            <button
              key={item.en}
              className={category === item.en ? "category active" : "category"}
              onClick={() => setCategory(item.en)}
            >
              {hi ? item.hi : item.en}
            </button>
          ))}
        </div>

        <div className="news-grid">
          {filteredArticles.map((article) => (
            <article className="news-card" key={article.id}>
              <div className="news-image">
                {/* Remote demo images; replace with your own licensed images for publication. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={article.image} alt={article.title.en} />
                <span className="news-tag">
                  {categories.find((c) => c.en === article.category)?.[hi ? "hi" : "en"]}
                </span>
              </div>
              <div className="news-content">
                <span className="news-time">● {article.time}</span>
                <h3>{article.title[language]}</h3>
                <p>{article.summary[language]}</p>
                <button className="read-more" onClick={() => setSelectedArticle(article)}>
                  {hi ? "पूरी खबर पढ़ें" : "Read Full Story"} →
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="empty-state">{hi ? "कोई खबर नहीं मिली।" : "No news articles found."}</div>
        )}
      </section>

      {selectedArticle && (
        <div className="modal-backdrop" onClick={() => setSelectedArticle(null)}>
          <div className="article-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedArticle(null)} aria-label="Close article">×</button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={selectedArticle.image} alt={selectedArticle.title.en} />
            <span className="eyebrow">{selectedArticle.category} · {selectedArticle.time}</span>
            <h2>{selectedArticle.title[language]}</h2>
            <p>{selectedArticle.summary[language]}</p>
            <p className="demo-note">
              {hi
                ? "यह डेमो आर्टिकल है। वास्तविक खबरें बाद में एडमिन डैशबोर्ड से प्रकाशित होंगी।"
                : "This is a demo article. Real news will be published through the admin dashboard in a later development step."}
            </p>
          </div>
        </div>
      )}

      <section className="container source-section">
        <div>
          <span className="eyebrow">{hi ? "अंतरराष्ट्रीय न्यूज़ सोर्स" : "INTERNATIONAL NEWS SOURCE"}</span>
          <h2>{hi ? "CNA International से जुड़ें" : "Follow CNA International"}</h2>
          <p>{hi
            ? "एशिया और दुनिया की खबरों के लिए CNA International की आधिकारिक वेबसाइट देखें।"
            : "Explore Asia and global updates from Channel NewsAsia's official international news page."}</p>
        </div>
        <a className="primary-btn" href="https://www.channelnewsasia.com/international" target="_blank" rel="noreferrer">
          {hi ? "CNA पर खबरें पढ़ें" : "Visit CNA International"} →
        </a>
      </section>

      <section className="about-section" id="about">
        <div className="container">
          <span className="eyebrow">ABOUT KAL TAK</span>
          <h2>{hi ? "खबरों की दुनिया में आपका स्वागत है" : "Welcome to Kal Tak"}</h2>
          <p>
            {hi
              ? "कल तक एक डिजिटल न्यूज़ प्लेटफॉर्म है जो भारत और दुनिया की खबरें हिंदी और अंग्रेजी में प्रस्तुत करने के लिए बनाया जा रहा है।"
              : "Kal Tak is a digital news platform being built to bring readers news from India and around the world in Hindi and English."}
          </p>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="container footer-inner">
          <div>
            <h2>KAL TAK</h2>
            <p>{hi ? "आपकी खबर, आपकी दुनिया।" : "Your News. Your World."}</p>
          </div>
          <div>
            <strong>{hi ? "संपर्क" : "Contact"}</strong>
            <p><a href="https://mail.google.com/mail/?view=cm&fs=1" target="_blank" rel="noreferrer">Open Gmail to contact us ↗</a></p>
          </div>
          <div>
            <strong>{hi ? "महत्वपूर्ण लिंक" : "Quick Links"}</strong>
            <p><a href="#home">Home</a> · <a href="#latest">Latest News</a></p>
            <p><a href="https://youtube.com/@metrixgaming-br?si=3l_pdnwMedI03u1e" target="_blank" rel="noreferrer">YouTube Channel</a></p>
            <p><a href="https://www.channelnewsasia.com/international" target="_blank" rel="noreferrer">CNA International</a></p>
          </div>
        </div>
        <div className="ad-slot footer-ad" aria-label="Advertisement space">
          <span>Advertisement</span>
          <small>Google AdSense space — add your publisher ID after approval</small>
        </div>
        <div className="copyright">© {new Date().getFullYear()} Kal Tak. All rights reserved.</div>
      </footer>
    </main>
  );
}
