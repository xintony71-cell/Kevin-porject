import { useState } from "react";
import {
  AndroidLogo,
  ArrowRight,
  Compass,
  DownloadSimple,
  EnvelopeSimple,
  GlobeHemisphereWest,
  Heart,
  List,
  MapPin,
  PlayCircle,
  Sparkle,
  Star,
} from "@phosphor-icons/react";

const APP_ICON = "/assets/wanderlust-app-icon.png";
const HERO_PRODUCT_IMAGE = "/assets/wanderlust-hero-product-v2.png";
const APK_DOWNLOAD_URL = import.meta.env.VITE_APK_DOWNLOAD_URL?.trim() ?? "";
const APK_VERSION = import.meta.env.VITE_APK_VERSION?.trim() || "1.1.1";
const APK_SIZE = import.meta.env.VITE_APK_SIZE?.trim() || "279.7 MB";
const APK_CHANNEL = import.meta.env.VITE_APK_CHANNEL?.trim() || "测试版";

const navItems = [
  { label: "首页", href: "#home" },
  { label: "探索", href: "#destinations" },
  { label: "功能", href: "#features" },
  { label: "目的地", href: "#destinations" },
  { label: "关于我们", href: "#about" },
  { label: "联系我们", href: "#contact" },
];

const featureItems = [
  {
    icon: GlobeHemisphereWest,
    title: "全球探索",
    lines: ["覆盖200+国家和地区", "发现世界著名地标"],
  },
  {
    icon: Heart,
    title: "你的收藏",
    lines: ["收藏心动目的地", "打造你的旅行清单"],
  },
  {
    icon: Star,
    title: "景点推荐",
    lines: ["个性化推荐热门景点", "发现更多精彩体验"],
  },
];

const destinations = [
  {
    category: "城市",
    title: "探索浪漫的巴黎",
    location: "法国 · 巴黎",
    rating: "4.9",
    image: "/assets/destinations/eiffel-paris.png",
    imagePosition: "50% 56%",
  },
  {
    category: "古迹",
    title: "金字塔日出",
    location: "埃及 · 吉萨",
    rating: "4.8",
    image: "/assets/destinations/pyramids.png",
    imagePosition: "50% 55%",
  },
  {
    category: "海岛",
    title: "圣托里尼日落",
    location: "希腊 · 圣托里尼",
    rating: "4.9",
    image: "/assets/destinations/santorini-sunset.jpg",
    imagePosition: "50% 54%",
  },
  {
    category: "自然",
    title: "冰岛蓝湖温泉",
    location: "冰岛 · 雷克雅未克 · 蓝湖",
    rating: "4.9",
    image: "/assets/destinations/iceland-blue-lagoon.png",
    imagePosition: "50% 58%",
  },
];

function Header({ menuOpen, setMenuOpen }) {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Wanderlust 首页">
        <img className="brand-icon" src={APP_ICON} alt="Wanderlust App 图标" />
        <span className="brand-copy">
          <strong>Wanderlust</strong>
          <small>探索世界，发现美好</small>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="主导航">
        {navItems.map((item, index) => (
          <a className={index === 0 ? "active" : ""} href={item.href} key={item.label}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <a className="apk-button header-apk" href="#download">
          <AndroidLogo size={20} weight="fill" />
          下载 Android APK
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="打开导航菜单"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <List size={26} weight="bold" />
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="移动端导航">
          {navItems.map((item) => (
            <a href={item.href} key={item.label} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="#download" onClick={() => setMenuOpen(false)}>
            下载 Android APK
          </a>
        </nav>
      )}
    </header>
  );
}

function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-copy">
        <div className="eyebrow">
          <Sparkle size={17} weight="fill" />
          你的全球旅行探索伙伴
        </div>
        <h1>
          探索世界，
          <br />
          从此刻启程
        </h1>
        <p>
          发现世界地标，规划专属路线，收藏心动目的地，
          <br className="desktop-break" />
          让每一次旅行都成为难忘的故事。
        </p>
        <div className="hero-actions">
          <a className="primary-button" href="#destinations">
            立即探索
            <ArrowRight size={20} />
          </a>
          <a className="secondary-button" href="#features">
            查看案例
            <PlayCircle size={21} weight="fill" />
          </a>
        </div>
      </div>

      <div className="hero-visual" aria-label="Wanderlust App 双手机展示">
        <img
          className="hero-visual-image"
          src={HERO_PRODUCT_IMAGE}
          alt="重新制作的 Wanderlust 地图首页和目的地推荐页双手机产品展示"
        />
      </div>
    </section>
  );
}

function FeatureSection() {
  return (
    <section className="feature-section" id="features">
      <div className="section-heading">
        <div className="eyebrow centered">
          <Sparkle size={17} weight="fill" />
          在推荐页收藏你的心动地点
        </div>
        <h2>
          挑选你的心动目的地<span aria-hidden="true">❤</span>
        </h2>
        <p>探索你感兴趣的城市、景点和旅行体验</p>
      </div>

      <div className="feature-grid">
        {featureItems.map(({ icon: Icon, title, lines }) => (
          <article className="feature-item" key={title}>
            <span className="feature-icon">
              <Icon size={44} weight="regular" />
            </span>
            <h3>{title}</h3>
            <p>
              {lines[0]}
              <br />
              {lines[1]}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

function DestinationCard({ destination }) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="destination-card">
      <div className="destination-image">
        <img
          className="destination-photo"
          src={destination.image}
          style={{ objectPosition: destination.imagePosition }}
          alt={`${destination.title}旅行照片`}
        />
        <button
          className={`save-button ${saved ? "saved" : ""}`}
          type="button"
          aria-label={saved ? `取消收藏${destination.title}` : `收藏${destination.title}`}
          aria-pressed={saved}
          onClick={() => setSaved((value) => !value)}
        >
          <Heart size={24} weight={saved ? "fill" : "bold"} />
        </button>
      </div>
      <div className="destination-body">
        <span className="destination-category">{destination.category}</span>
        <h3>{destination.title}</h3>
        <p className="destination-location">
          <MapPin size={16} weight="fill" />
          {destination.location}
        </p>
        <div className="rating" aria-label={`评分 ${destination.rating}`}>
          <span className="stars" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((star) => (
              <Star key={star} size={17} weight="fill" />
            ))}
          </span>
          <strong>{destination.rating}</strong>
        </div>
      </div>
    </article>
  );
}

function DestinationSection() {
  return (
    <section className="destination-section" id="destinations">
      <div className="destination-grid">
        {destinations.map((destination) => (
          <DestinationCard destination={destination} key={destination.title} />
        ))}
      </div>
    </section>
  );
}

function DownloadSection() {
  return (
    <section className="download-section" id="download">
      <div className="download-product">
        <img
          className="download-icon"
          src={APP_ICON}
          alt="Wanderlust 蓝色地球航线 App 图标"
        />
        <div className="download-copy">
          <h2>Wanderlust Android APK</h2>
          <div className="download-meta" aria-label="安装包信息">
            <span>v{APK_VERSION}</span>
            <span>{APK_SIZE}</span>
            <span>{APK_CHANNEL}</span>
          </div>
          <p>安装前请允许“安装未知应用”权限</p>
        </div>
      </div>

      {APK_DOWNLOAD_URL ? (
        <a
          className="download-button"
          href={APK_DOWNLOAD_URL}
          aria-label={`下载 Wanderlust v${APK_VERSION} Android APK`}
        >
          <DownloadSimple size={24} weight="bold" />
          下载 APK
        </a>
      ) : (
        <button
          className="download-button is-disabled"
          type="button"
          aria-label="APK 下载地址尚未配置"
          disabled
        >
          <DownloadSimple size={24} weight="bold" />
          暂不可下载
        </button>
      )}
      <span className="download-status" role="status">
        {APK_DOWNLOAD_URL ? `v${APK_VERSION} ${APK_CHANNEL}安装包已就绪` : "下载地址配置中"}
      </span>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-copy">
        <div className="eyebrow">
          <EnvelopeSimple size={18} weight="fill" />
          联系 Wanderlust
        </div>
        <h2>联系我们</h2>
        <p>如果你对 Wanderlust 有建议、合作想法或使用问题，欢迎随时发送邮件。</p>
      </div>
      <a className="contact-email" href="mailto:2432096586@qq.com">
        <span className="contact-email-icon" aria-hidden="true">
          <EnvelopeSimple size={30} weight="duotone" />
        </span>
        <span>
          <small>联系邮箱</small>
          <strong>2432096586@qq.com</strong>
        </span>
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="about">
      <div>
        <strong>Wanderlust</strong>
        <p>把世界装进口袋，让每次出发都有故事。</p>
      </div>
      <div className="footer-links">
        <a href="mailto:2432096586@qq.com">2432096586@qq.com</a>
        <span>© 2026 Wanderlust</span>
      </div>
    </footer>
  );
}

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <HeroSection />
        <FeatureSection />
        <DestinationSection />
        <DownloadSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
