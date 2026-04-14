import { motion } from "motion/react";
import {
  Play,
  ArrowRight,
  Clock,
  BookOpen,
  Star,
  Users,
  Sparkles,
  Lock,
} from "lucide-react";
import { useState } from "react";
import "./Courses.css";
import "../pages/Home.css"; /* Reuse footer styles */

/* ── Social Icons for Footer (same as Home) ── */
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.54 3.5 12 3.5 12 3.5s-7.54 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.7 31.7 0 0 0 0 12a31.7 31.7 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.84.55 9.38.55 9.38.55s7.54 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.7 31.7 0 0 0 24 12a31.7 31.7 0 0 0-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg>
);
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.97.25 2.43.41.61.24 1.05.52 1.51.98.46.46.74.9.98 1.51.17.46.36 1.26.41 2.43.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.97-.41 2.43a4.07 4.07 0 0 1-.98 1.51 4.07 4.07 0 0 1-1.51.98c-.46.17-1.26.36-2.43.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.97-.25-2.43-.41a4.07 4.07 0 0 1-1.51-.98 4.07 4.07 0 0 1-.98-1.51c-.17-.46-.36-1.26-.41-2.43C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.97.41-2.43.24-.61.52-1.05.98-1.51a4.07 4.07 0 0 1 1.51-.98c.46-.17 1.26-.36 2.43-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.77 5.77 0 0 0-2.09 1.36A5.77 5.77 0 0 0 .69 4.08C.39 4.84.19 5.72.13 6.99.07 8.27.06 8.68.06 11.94s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.36 2.09a5.77 5.77 0 0 0 2.09 1.36c.76.3 1.64.5 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.77 5.77 0 0 0 2.09-1.36 5.77 5.77 0 0 0 1.36-2.09c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.77 5.77 0 0 0-1.36-2.09A5.77 5.77 0 0 0 19.91.69c-.76-.3-1.64-.5-2.91-.56C15.72.07 15.31.06 12.05.06L12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 0-2.88 0 1.44 1.44 0 0 0 2.88 0z"/></svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>
);
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);
const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0z"/></svg>
);
const TiktokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
);

const socials = [
  { icon: InstagramIcon, url: "https://www.instagram.com/eonpodcast", label: "Instagram" },
  { icon: FacebookIcon, url: "https://www.facebook.com/eonpodcast", label: "Facebook" },
  { icon: TwitterIcon, url: "https://twitter.com/EonHoldings", label: "Twitter" },
  { icon: LinkedinIcon, url: "https://www.linkedin.com/company/eonpodcast", label: "LinkedIn" },
  { icon: TiktokIcon, url: "https://www.tiktok.com/@eonpodcastfull", label: "TikTok" },
  { icon: YoutubeIcon, url: "https://www.youtube.com/@EonPodcastReloaded", label: "YouTube" },
];

/* ── Data ── */
const categories = [
  "All",
  "Production",
  "Marketing",
  "Mindset",
  "Podcast Secrets",
  "Video",
  "Monetization",
];

const featuredCourse = {
  title: "Podcast Production Masterclass",
  description:
    "An all-encompassing journey from concept to distribution. Learn professional setup, audio engineering, editing, and grow your audience to thousands — taught by industry veterans.",
  instructor: "Sarah Mitchell",
  lessons: 24,
  duration: "12 hours",
  rating: 4.9,
  students: 2340,
  price: "PKR 15,000",
  image:
    "https://images.unsplash.com/photo-1764664035133-0d2ca12016dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb2RjYXN0JTIwZXF1aXBtZW50JTIwc2V0dXB8ZW58MXx8fHwxNzc2MTk1NjI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
};

interface Course {
  title: string;
  description: string;
  instructor: string;
  lessons: number;
  duration: string;
  rating: number;
  students: number;
  price: string;
  image: string;
  badge?: "new" | "exclusive" | "popular";
  category: string;
}

const courses: Course[] = [
  {
    title: "Content Strategy & Planning",
    description: "Master the art of creating compelling content strategies",
    instructor: "James Anderson",
    lessons: 18,
    duration: "9 hours",
    rating: 4.8,
    students: 1850,
    price: "PKR 12,000",
    image:
      "https://images.unsplash.com/photo-1759215524649-78b47fc790e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwc3RyYXRlZ3klMjBwbGFubmluZ3xlbnwxfHx8fDE3NzYxOTU2Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "popular",
    category: "Marketing",
  },
  {
    title: "Audio Engineering Essentials",
    description: "Professional audio mixing, editing, and mastering techniques",
    instructor: "Michael Chen",
    lessons: 20,
    duration: "10 hours",
    rating: 4.9,
    students: 2100,
    price: "PKR 14,000",
    image:
      "https://images.unsplash.com/photo-1679931942077-0be253938a30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpbyUyMG1peGluZyUyMHNvdW5kJTIwZW5naW5lZXJpbmd8ZW58MXx8fHwxNzc2MTk1NjI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "new",
    category: "Production",
  },
  {
    title: "Video Podcast Production",
    description: "Create professional video podcasts with cinematic quality",
    instructor: "Emily Rodriguez",
    lessons: 22,
    duration: "11 hours",
    rating: 4.7,
    students: 1620,
    price: "PKR 16,000",
    image:
      "https://images.unsplash.com/photo-1543235074-8257d766eb06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBjYW1lcmElMjBmaWxtaW5nfGVufDF8fHx8MTc3NjE5NTYyOXww&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "exclusive",
    category: "Video",
  },
  {
    title: "Interview Mastery",
    description: "Perfect your interviewing skills and create engaging conversations",
    instructor: "David Thompson",
    lessons: 16,
    duration: "8 hours",
    rating: 4.8,
    students: 1950,
    price: "PKR 11,000",
    image:
      "https://images.unsplash.com/photo-1627667050609-d4ba6483a368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwcmVjb3JkaW5nJTIwc3R1ZGlvJTIwbWljcm9waG9uZXxlbnwxfHx8fDE3NzYxOTU1NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Podcast Secrets",
  },
  {
    title: "Podcast Monetization",
    description: "Turn your podcast into a profitable business venture",
    instructor: "Rachel Kim",
    lessons: 15,
    duration: "7.5 hours",
    rating: 4.9,
    students: 2450,
    price: "PKR 13,000",
    image:
      "https://images.unsplash.com/photo-1694881227503-ddc502d4b4cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcG9kY2FzdCUyMGhvc3RzJTIwc3BlYWtpbmd8ZW58MXx8fHwxNzc2MTk1NTU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "popular",
    category: "Monetization",
  },
  {
    title: "The Mindset Blueprint",
    description: "Develop an unbreakable creator mindset for long-term success",
    instructor: "Ali Hassan",
    lessons: 14,
    duration: "7 hours",
    rating: 4.8,
    students: 1780,
    price: "PKR 10,000",
    image:
      "https://images.unsplash.com/photo-1762330918491-f4288a62adb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBlZHVjYXRpb24lMjBsZWFybmluZyUyMGNvdXJzZXxlbnwxfHx8fDE3NzYxOTU1NTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    badge: "new",
    category: "Mindset",
  },
];

/* ── Component ── */
export function Courses() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCourses =
    activeCategory === "All"
      ? courses
      : courses.filter((c) => c.category === activeCategory);

  return (
    <div className="courses-page">
      {/* Cinematic Spotlight Gradients */}
      <div className="courses-page__spot courses-page__spot--1" />
      <div className="courses-page__spot courses-page__spot--2" />
      <div className="courses-page__spot courses-page__spot--3" />

      {/* ================================================================
          PAGE HEADER
          ================================================================ */}
      <section className="courses-page__header">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="courses-page__label">
            <Sparkles style={{ width: 12, height: 12 }} />
            Premium Learning
          </div>
          <h1 className="courses-page__heading">
            Exclusive{" "}
            <span className="courses-page__heading-gradient">
              Content Vault
            </span>
          </h1>
          <p className="courses-page__tagline">
            Learn from industry experts and master the art of podcasting with
            our premium, handcrafted educational content.
          </p>
        </motion.div>
      </section>

      {/* ================================================================
          FEATURED COURSE — Hero Spotlight
          ================================================================ */}
      <section className="spotlight">
        <motion.div
          className="spotlight__banner"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="spotlight__shine" />

          {/* Text Side */}
          <div className="spotlight__text">
            <div className="spotlight__badge">
              <span className="spotlight__badge-dot" />
              Featured Course
            </div>
            <h2 className="spotlight__title">{featuredCourse.title}</h2>
            <p className="spotlight__desc">{featuredCourse.description}</p>

            <div className="spotlight__meta">
              <div className="spotlight__meta-item">
                <BookOpen />
                {featuredCourse.lessons} lessons
              </div>
              <div className="spotlight__meta-item">
                <Clock />
                {featuredCourse.duration}
              </div>
              <div className="spotlight__meta-item">
                <Users />
                {featuredCourse.students.toLocaleString()} enrolled
              </div>
              <div className="spotlight__meta-item">
                <Star style={{ color: "#fbbf24", fill: "#fbbf24" }} />
                {featuredCourse.rating}
              </div>
            </div>

            <button className="spotlight__cta">
              <Play style={{ width: 16, height: 16 }} />
              Start Learning — {featuredCourse.price}
            </button>
          </div>

          {/* Thumbnail Side */}
          <div className="spotlight__image-wrap">
            <img
              src={featuredCourse.image}
              alt={featuredCourse.title}
              className="spotlight__image"
              loading="eager"
            />
            <div className="spotlight__image-overlay" />
            <div className="spotlight__play">
              <Play />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================================================================
          FILTER PILLS — Glass Pill Menu
          ================================================================ */}
      <section className="filter-pills">
        <motion.div
          className="filter-pills__track"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-pills__pill ${
                activeCategory === cat ? "filter-pills__pill--active" : ""
              }`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </section>

      {/* ================================================================
          COURSE GRID — The Vault Layout
          ================================================================ */}
      <section className="vault">
        <div className="vault__grid">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
              viewport={{ once: true, margin: "-40px" }}
            >
              <div className="vault__card">
                {/* Thumbnail */}
                <div className="vault__card-thumb">
                  <img
                    src={course.image}
                    alt={course.title}
                    loading="lazy"
                  />

                  {/* Badge */}
                  {course.badge && (
                    <div
                      className={`vault__card-badge vault__card-badge--${course.badge}`}
                    >
                      {course.badge === "new" && "✦ New"}
                      {course.badge === "exclusive" && "Member Exclusive"}
                      {course.badge === "popular" && "🔥 Popular"}
                    </div>
                  )}

                  {/* Rating */}
                  <div className="vault__card-rating">
                    <Star />
                    {course.rating}
                  </div>
                </div>

                {/* Body */}
                <div className="vault__card-body">
                  <h3 className="vault__card-title">{course.title}</h3>
                  <p className="vault__card-instructor">
                    By {course.instructor}
                  </p>
                  <div className="vault__card-meta">
                    <span className="vault__card-meta-item">
                      <BookOpen />
                      {course.lessons} lessons
                    </span>
                    <span className="vault__card-meta-item">
                      <Clock />
                      {course.duration}
                    </span>
                  </div>
                  <div className="vault__card-footer">
                    <span className="vault__card-price">{course.price}</span>
                    <span className="vault__card-students">
                      {course.students.toLocaleString()} students
                    </span>
                  </div>
                </div>

                {/* Slide-up Enroll Button */}
                <button className="vault__card-enroll">
                  <Lock style={{ width: 13, height: 13 }} />
                  Unlock Course
                  <ArrowRight style={{ width: 14, height: 14 }} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================================================================
          FOOTER — Same Glass Footer as Home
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
