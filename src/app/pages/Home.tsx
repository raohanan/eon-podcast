import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Play,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Mic,
  BookOpen,
  Headphones,
  Sparkles,
  Crown,
  Send,
} from "lucide-react";
import { useRef } from "react";
import "./Home.css";

/* ── Social & Platform SVG Icons ── */
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.54 3.5 12 3.5 12 3.5s-7.54 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.7 31.7 0 0 0 0 12a31.7 31.7 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.84.55 9.38.55 9.38.55s7.54 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.7 31.7 0 0 0 24 12a31.7 31.7 0 0 0-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
  </svg>
);

const SpotifyIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.52 17.34c-.24.36-.66.48-1.02.24-2.82-1.74-6.36-2.1-10.56-1.14-.42.12-.78-.18-.9-.54-.12-.42.18-.78.54-.9 4.56-1.02 8.52-.6 11.64 1.32.42.18.48.66.3 1.02zm1.44-3.3c-.3.42-.84.6-1.26.3-3.24-1.98-8.16-2.58-11.94-1.38-.48.12-.99-.12-1.14-.6-.12-.48.12-.99.6-1.14 4.38-1.32 9.78-.66 13.5 1.62.36.24.54.78.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.3c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-.96.6-1.5.3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.97.25 2.43.41.61.24 1.05.52 1.51.98.46.46.74.9.98 1.51.17.46.36 1.26.41 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.97-.41 2.43a4.07 4.07 0 0 1-.98 1.51 4.07 4.07 0 0 1-1.51.98c-.46.17-1.26.36-2.43.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.25-2.43-.41a4.07 4.07 0 0 1-1.51-.98 4.07 4.07 0 0 1-.98-1.51c-.17-.46-.36-1.26-.41-2.43C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.97.41-2.43.24-.61.52-1.05.98-1.51a4.07 4.07 0 0 1 1.51-.98c.46-.17 1.26-.36 2.43-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.77 5.77 0 0 0-2.09 1.36A5.77 5.77 0 0 0 .69 4.08C.39 4.84.19 5.72.13 6.99.07 8.27.06 8.68.06 11.94s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.36 2.09a5.77 5.77 0 0 0 2.09 1.36c.76.3 1.64.5 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.77 5.77 0 0 0 2.09-1.36 5.77 5.77 0 0 0 1.36-2.09c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.77 5.77 0 0 0-1.36-2.09A5.77 5.77 0 0 0 19.91.69c-.76-.3-1.64-.5-2.91-.56C15.72.07 15.31.06 12.05.06L12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 0-2.88 0 1.44 1.44 0 0 0 2.88 0z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
  </svg>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z" />
  </svg>
);

const TiktokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

/* ── Data ── */
const trendingPodcasts = [
  {
    title: "The Future of AI & Humanity",
    episode: "EP 142",
    duration: "48 min",
    views: "324K views",
    url: "https://youtu.be/YpAS3NwF1NY?si=_fcI6wRg6z3icw7R",
    thumbnail: "https://img.youtube.com/vi/YpAS3NwF1NY/maxresdefault.jpg",
  },
  {
    title: "Building Resilience in Business",
    episode: "EP 141",
    duration: "52 min",
    views: "287K views",
    url: "https://youtu.be/mjT08gXza-w?si=86g6PbuTR-e6OyHA",
    thumbnail: "https://img.youtube.com/vi/mjT08gXza-w/maxresdefault.jpg",
  },
  {
    title: "Money Mindset & Wealth Creation",
    episode: "EP 140",
    duration: "45 min",
    views: "312K views",
    url: "https://youtu.be/bVcJIZ0DlQM?si=SpHmqSK7vzVWCdf2",
    thumbnail: "https://img.youtube.com/vi/bVcJIZ0DlQM/maxresdefault.jpg",
  },
  {
    title: "The Art of Storytelling",
    episode: "EP 139",
    duration: "41 min",
    views: "198K views",
    url: "https://youtu.be/YpAS3NwF1NY?si=_fcI6wRg6z3icw7R",
    thumbnail: "https://img.youtube.com/vi/YpAS3NwF1NY/maxresdefault.jpg",
  },
  {
    title: "Breaking Into Tech",
    episode: "EP 138",
    duration: "55 min",
    views: "256K views",
    url: "https://youtu.be/mjT08gXza-w?si=86g6PbuTR-e6OyHA",
    thumbnail: "https://img.youtube.com/vi/mjT08gXza-w/maxresdefault.jpg",
  },
];

const courses = [
  {
    title: "Podcast Mastery",
    desc: "Master the art of podcast production, from concept to distribution. Build your audience from zero.",
    lessons: "24 lessons",
    duration: "12 hours",
    price: "PKR 15,000",
    icon: Mic,
  },
  {
    title: "Content Strategy",
    desc: "Learn data-driven content strategies that drive engagement and grow your digital presence.",
    lessons: "18 lessons",
    duration: "9 hours",
    price: "PKR 12,000",
    icon: BookOpen,
  },
  {
    title: "Audio Production",
    desc: "Professional audio engineering techniques. Mix, master, and produce studio-quality sound.",
    lessons: "20 lessons",
    duration: "10 hours",
    price: "PKR 14,000",
    icon: Headphones,
  },
];

const membershipBenefits = [
  "Access to all premium episodes",
  "Early access to new content",
  "Exclusive documentaries",
  "Members-only live sessions",
  "Ad-free listening experience",
  "20% off on all merchandise",
];

const channels = [
  {
    name: "YouTube",
    handle: "@EonPodcastReloaded",
    url: "https://www.youtube.com/@EonPodcastReloaded",
    icon: YoutubeIcon,
    color: "#FF0000",
  },
  {
    name: "Eon Clips",
    handle: "@Eon_Clips",
    url: "https://www.youtube.com/@Eon_Clips",
    icon: YoutubeIcon,
    color: "#FF0000",
  },
  {
    name: "Spotify",
    handle: "EON Podcast",
    url: "#",
    icon: SpotifyIcon,
    color: "#1DB954",
  },
  {
    name: "Instagram",
    handle: "@eonpodcast",
    url: "https://www.instagram.com/eonpodcast",
    icon: InstagramIcon,
    color: "#E1306C",
  },
  {
    name: "Facebook",
    handle: "/eonpodcast",
    url: "https://www.facebook.com/eonpodcast",
    icon: FacebookIcon,
    color: "#1877F2",
  },
  {
    name: "TikTok",
    handle: "@eonpodcastfull",
    url: "https://www.tiktok.com/@eonpodcastfull",
    icon: TiktokIcon,
    color: "#fff",
  },
  {
    name: "Twitter / X",
    handle: "@EonHoldings",
    url: "https://twitter.com/EonHoldings",
    icon: TwitterIcon,
    color: "#fff",
  },
  {
    name: "LinkedIn",
    handle: "/eonpodcast",
    url: "https://www.linkedin.com/company/eonpodcast",
    icon: LinkedinIcon,
    color: "#0A66C2",
  },
];

const socials = [
  { icon: InstagramIcon, url: "https://www.instagram.com/eonpodcast", label: "Instagram" },
  { icon: FacebookIcon, url: "https://www.facebook.com/eonpodcast", label: "Facebook" },
  { icon: TwitterIcon, url: "https://twitter.com/EonHoldings", label: "Twitter" },
  { icon: LinkedinIcon, url: "https://www.linkedin.com/company/eonpodcast", label: "LinkedIn" },
  { icon: TiktokIcon, url: "https://www.tiktok.com/@eonpodcastfull", label: "TikTok" },
  { icon: YoutubeIcon, url: "https://www.youtube.com/@EonPodcastReloaded", label: "YouTube" },
];


/* ── Component ── */
export function Home() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;
    const scrollAmount = 360;
    carouselRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="home">

      {/* ================================================================
          SECTION 1: HERO — Full-Screen Video Background
          ================================================================ */}
      <section className="hero" id="hero">
        {/* Video Background */}
        <div className="hero__video-container">
          <video
            className="hero__video"
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1627667050609-d4ba6483a368?w=1920&q=80"
          >
            <source
              src="https://cdn.pixabay.com/video/2020/02/07/32089-390656647_large.mp4"
              type="video/mp4"
            />
          </video>
          <div className="hero__video-overlay" />
        </div>

        {/* Frosted Glass Content Panel */}
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            187K+ Subscribers
          </div>

          <h1 className="hero__title">
            The Conversations You{" "}
            <span className="hero__title-gradient">Won't Hear</span> Anywhere
            Else
          </h1>

          <p className="hero__subtitle">
            Raw, unfiltered discussions with industry leaders, entrepreneurs,
            and visionaries. Join 187K+ subscribers in the movement.
          </p>

          <div className="hero__stats">
            <div className="hero__stat">
              <div className="hero__stat-value">844+</div>
              <div className="hero__stat-label">Episodes</div>
            </div>
            <div className="hero__stat">
              <div className="hero__stat-value">43M+</div>
              <div className="hero__stat-label">Views</div>
            </div>
            <div className="hero__stat">
              <div className="hero__stat-value">187K</div>
              <div className="hero__stat-label">Subscribers</div>
            </div>
          </div>

          <div className="hero__ctas">
            <Link to="/courses" className="hero__cta-primary">
              <Sparkles style={{ width: 16, height: 16 }} />
              Explore Courses
            </Link>
            <a
              href="https://www.youtube.com/@EonPodcastReloaded"
              target="_blank"
              rel="noopener noreferrer"
              className="hero__cta-secondary"
            >
              <Play style={{ width: 16, height: 16 }} />
              Watch Now
            </a>
          </div>
        </motion.div>

        {/* Bottom fade */}
        <div className="hero__fade" />
      </section>


      {/* ================================================================
          SECTION 2: TRENDING PODCASTS — Apple TV Carousel
          ================================================================ */}
      <section className="trending" id="trending">
        <div className="trending__header">
          <div>
            <h2 className="trending__title">Trending Episodes</h2>
            <p className="trending__subtitle">The most watched this week</p>
          </div>
          <div className="trending__nav">
            <button
              className="trending__nav-btn"
              onClick={() => scrollCarousel("left")}
              aria-label="Previous"
            >
              <ChevronLeft style={{ width: 20, height: 20 }} />
            </button>
            <button
              className="trending__nav-btn"
              onClick={() => scrollCarousel("right")}
              aria-label="Next"
            >
              <ChevronRight style={{ width: 20, height: 20 }} />
            </button>
          </div>
        </div>

        <div className="trending__track" ref={carouselRef}>
          {trendingPodcasts.map((podcast, index) => (
            <motion.a
              key={index}
              href={podcast.url}
              target="_blank"
              rel="noopener noreferrer"
              className="trending__card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="trending__card-image-wrap">
                <img
                  src={podcast.thumbnail}
                  alt={podcast.title}
                  className="trending__card-image"
                  loading="lazy"
                />
                <div className="trending__card-image-overlay" />
                <div className="trending__card-play">
                  <Play />
                </div>
              </div>
              <div className="trending__card-body">
                <div className="trending__card-episode">{podcast.episode}</div>
                <div className="trending__card-title">{podcast.title}</div>
                <div className="trending__card-meta">
                  <span>{podcast.views}</span>
                  <span className="trending__card-meta-dot" />
                  <span>{podcast.duration}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </section>


      {/* ================================================================
          SECTION 3: APPLY FOR POINT OF VIEW
          ================================================================ */}
      <section className="pov-apply" id="pov-apply">
        <motion.div
          className="pov-apply__panel"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <div className="pov-apply__header">
            <div className="pov-apply__label">
              <Sparkles style={{ width: 12, height: 12 }} />
              Guest Application
            </div>
            <h2 className="pov-apply__title">
              Become a Point Of View Guest
            </h2>
            <p className="pov-apply__desc">
              Share your unique perspective with our global audience of 187K+
              subscribers. We're looking for bold thinkers and industry leaders.
            </p>
          </div>

          <form
            className="pov-apply__form"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="pov-apply__input-group">
              <input
                type="text"
                placeholder="Full Name"
                className="pov-apply__input"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="pov-apply__input"
              />
            </div>
            <div className="pov-apply__input-group">
              <input
                type="text"
                placeholder="Social Media Handle"
                className="pov-apply__input"
              />
              <input
                type="text"
                placeholder="Area of Expertise"
                className="pov-apply__input"
              />
            </div>
            <textarea
              placeholder="Tell us why you'd be a great guest..."
              className="pov-apply__input pov-apply__textarea"
            />
            <button type="submit" className="pov-apply__submit">
              <Send style={{ width: 16, height: 16, marginRight: 8, display: "inline" }} />
              Submit Application
            </button>
          </form>
        </motion.div>
      </section>


      {/* ================================================================
          SECTION 4: EXCLUSIVE COURSES — Translucent Glass Cubes
          ================================================================ */}
      <section className="courses" id="courses">
        <div className="courses__header">
          <div className="courses__label">Premium Learning</div>
          <h2 className="courses__title">Exclusive Courses</h2>
        </div>

        <div className="courses__grid">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true, margin: "-60px" }}
            >
              <div className="courses__card">
                <div className="courses__card-icon">
                  <course.icon />
                </div>
                <div className="courses__card-name">{course.title}</div>
                <div className="courses__card-desc">{course.desc}</div>
                <div className="courses__card-meta">
                  <span>{course.lessons}</span>
                  <span>•</span>
                  <span>{course.duration}</span>
                </div>
                <div className="courses__card-price">{course.price}</div>
                <Link to="/courses" className="courses__card-link">
                  View Course <ArrowRight />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>


      {/* ================================================================
          SECTION 5: MEMBERSHIP — Black Card Experience
          ================================================================ */}
      <section className="membership" id="membership">
        <div className="membership__container">
          <div className="membership__header">
            <div className="membership__label">
              <Crown style={{ width: 12, height: 12, display: "inline", marginRight: 4 }} />
              Exclusive Access
            </div>
            <h2 className="membership__title">Matrix Membership</h2>
          </div>

          <div className="membership__body">
            {/* Benefits */}
            <ul className="membership__benefits">
              {membershipBenefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  className="membership__benefit"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="membership__benefit-icon">
                    <Check />
                  </div>
                  {benefit}
                </motion.li>
              ))}
            </ul>

            {/* Black Card */}
            <motion.div
              className="membership__card-container"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="membership__card-ambient" />
              <div className="membership__card">
                <div className="membership__card-shimmer" />
                <div className="membership__card-top">
                  <div className="membership__card-brand">EON</div>
                  <div className="membership__card-tier">Matrix Elite</div>
                </div>
                <div className="membership__card-bottom">
                  <div>
                    <div className="membership__card-price">
                      PKR 4,999
                      <span className="membership__card-price-period">
                        /month
                      </span>
                    </div>
                  </div>
                  <div className="membership__card-chip" />
                </div>
              </div>
            </motion.div>
          </div>

          <div className="membership__cta-wrap">
            <Link to="/matrix-membership" className="membership__cta">
              Subscribe Now
              <ArrowRight style={{ width: 18, height: 18 }} />
            </Link>
          </div>
        </div>
      </section>


      {/* ================================================================
          SECTION 6: OUR CHANNELS — 3D Glass Platform Logos
          ================================================================ */}
      <section className="channels" id="channels">
        <div className="channels__header">
          <div className="channels__label">Our Ecosystem</div>
          <h2 className="channels__title">Listen Everywhere</h2>
        </div>

        <div className="channels__grid">
          {channels.map((channel, index) => (
            <motion.a
              key={index}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="channels__pedestal"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div
                className="channels__glow"
                style={{ background: channel.color }}
              />
              <div className="channels__icon-wrap">
                <channel.icon />
              </div>
              <div className="channels__name">{channel.name}</div>
              <div className="channels__handle">{channel.handle}</div>
            </motion.a>
          ))}
        </div>
      </section>


      {/* ================================================================
          SECTION 7: GET CONNECTED — Glass Footer
          ================================================================ */}
      <footer className="glass-footer" id="footer">
        <motion.div
          className="glass-footer__panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="glass-footer__content">
            {/* Newsletter */}
            <div className="glass-footer__newsletter">
              <h3 className="glass-footer__newsletter-title">Stay Connected</h3>
              <p className="glass-footer__newsletter-desc">
                Subscribe to our newsletter for exclusive updates,
                behind-the-scenes content, and special offers.
              </p>
              <form
                className="glass-footer__form"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="glass-footer__input"
                />
                <button type="submit" className="glass-footer__subscribe">
                  Subscribe
                </button>
              </form>
            </div>

            {/* Social */}
            <div className="glass-footer__socials-section">
              <h4 className="glass-footer__socials-title">Follow Us</h4>
              <div className="glass-footer__socials">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-footer__social-link"
                    aria-label={social.label}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-footer__divider" />

          <div className="glass-footer__bottom">
            <p className="glass-footer__copyright">
              © 2026 EON Podcasts. All rights reserved.
            </p>
            <div className="glass-footer__legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </motion.div>
      </footer>
    </div>
  );
}
