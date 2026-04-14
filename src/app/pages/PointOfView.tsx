import { motion } from "motion/react";
import {
  Send,
  Upload,
  Mic,
  Users,
  Globe,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useState, useRef } from "react";
import "./PointOfView.css";
import "../pages/Home.css"; /* Reuse footer styles */

/* ── Social Icons for Footer (consistent with Home) ── */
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

/* ── Requirements ── */
const requirements = [
  "Industry experts with bold, unconventional insights",
  "Entrepreneurs with compelling origin stories",
  "Thought leaders challenging the status quo",
  "Creators pushing boundaries in their field",
  "Professionals with 5+ years of hands-on experience",
];

/* ── Component ── */
export function PointOfView() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    social: "",
    expertise: "",
    topic: "",
    pov: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Application submitted successfully! We'll review and get back to you within 2-3 business days.");
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  return (
    <div className="pov-page">
      {/* Ambient Spotlights */}
      <div className="pov-page__spot pov-page__spot--1" />
      <div className="pov-page__spot pov-page__spot--2" />
      <div className="pov-page__spot pov-page__spot--3" />

      <div className="pov-page__layout">
        <div className="pov-page__split">

          {/* ============================================================
              LEFT — The Manifesto
              ============================================================ */}
          <motion.div
            className="manifesto"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Open Status Badge */}
            <div className="manifesto__status">
              <span className="manifesto__status-dot" />
              Open for Submissions
            </div>

            <h1 className="manifesto__headline">
              Share Your Reality with{" "}
              <span className="manifesto__headline-gradient">
                187K+ Listeners
              </span>
            </h1>

            <p className="manifesto__desc">
              <strong>Point of View</strong> isn't just another podcast segment
              — it's a stage for the fearless. We invite bold thinkers who have
              something <strong>real</strong> to say to sit across from us and
              share their unfiltered perspective with a global audience of
              187,000+ subscribers.
            </p>

            {/* Requirements Card */}
            <div className="manifesto__req">
              <h3 className="manifesto__req-title">What We're Looking For</h3>
              <ul className="manifesto__req-list">
                {requirements.map((req, i) => (
                  <motion.li
                    key={i}
                    className="manifesto__req-item"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.06, duration: 0.5 }}
                  >
                    <span className="manifesto__req-dot" />
                    {req}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Quick Stats */}
            <div className="manifesto__stats">
              <div className="manifesto__stat">
                <div className="manifesto__stat-value">844+</div>
                <div className="manifesto__stat-label">Episodes</div>
              </div>
              <div className="manifesto__stat">
                <div className="manifesto__stat-value">43M+</div>
                <div className="manifesto__stat-label">Views</div>
              </div>
              <div className="manifesto__stat">
                <div className="manifesto__stat-value">187K</div>
                <div className="manifesto__stat-label">Subscribers</div>
              </div>
              <div className="manifesto__stat">
                <div className="manifesto__stat-value">4.9★</div>
                <div className="manifesto__stat-label">Rating</div>
              </div>
            </div>
          </motion.div>


          {/* ============================================================
              RIGHT — The Application Form
              ============================================================ */}
          <motion.div
            className="app-form"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="app-form__panel">
              <div className="app-form__shine" />

              <h2 className="app-form__title">Apply to be a Guest</h2>
              <p className="app-form__subtitle">
                Fill out the form below — we review every application personally.
              </p>

              <form onSubmit={handleSubmit} className="app-form__fields">
                {/* Row: Name + Email */}
                <div className="app-form__row">
                  <div className="app-form__field">
                    <label className="app-form__label">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="app-form__input"
                    />
                  </div>
                  <div className="app-form__field">
                    <label className="app-form__label">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className="app-form__input"
                    />
                  </div>
                </div>

                {/* Row: Phone + Social */}
                <div className="app-form__row">
                  <div className="app-form__field">
                    <label className="app-form__label">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+92 300 1234567"
                      className="app-form__input"
                    />
                  </div>
                  <div className="app-form__field">
                    <label className="app-form__label">Social Links</label>
                    <input
                      type="text"
                      name="social"
                      value={formData.social}
                      onChange={handleChange}
                      placeholder="Instagram, LinkedIn, or YouTube"
                      className="app-form__input"
                    />
                  </div>
                </div>

                {/* Expertise Select */}
                <div className="app-form__field">
                  <label className="app-form__label">Area of Expertise *</label>
                  <select
                    name="expertise"
                    value={formData.expertise}
                    onChange={handleChange}
                    required
                    className="app-form__input app-form__select"
                  >
                    <option value="">Select your expertise</option>
                    <option value="business">Business & Entrepreneurship</option>
                    <option value="technology">Technology & Innovation</option>
                    <option value="creative">Creative Arts</option>
                    <option value="health">Health & Wellness</option>
                    <option value="finance">Finance & Investment</option>
                    <option value="education">Education & Mentorship</option>
                    <option value="social">Social Impact</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Topic */}
                <div className="app-form__field">
                  <label className="app-form__label">Proposed Topic *</label>
                  <input
                    type="text"
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    required
                    placeholder="What would you like to discuss?"
                    className="app-form__input"
                  />
                </div>

                {/* Point of View — Textarea */}
                <div className="app-form__field">
                  <label className="app-form__label">
                    What is Your Point of View? *
                  </label>
                  <textarea
                    name="pov"
                    value={formData.pov}
                    onChange={handleChange}
                    required
                    placeholder="Share your unique perspective — what makes your viewpoint worth hearing? Why would our audience gain value from your story?"
                    className="app-form__input app-form__textarea"
                  />
                </div>

                {/* Upload Area */}
                <div className="app-form__field">
                  <label className="app-form__label">
                    Video Pitch / Media Kit (optional)
                  </label>
                  <div
                    className="app-form__upload"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/*,.pdf,.doc,.docx"
                      onChange={handleFile}
                      style={{ display: "none" }}
                    />
                    <div className="app-form__upload-icon">
                      <Upload />
                    </div>
                    {fileName ? (
                      <p className="app-form__upload-text">{fileName}</p>
                    ) : (
                      <>
                        <p className="app-form__upload-text">
                          Drag & drop your file here, or{" "}
                          <span className="app-form__upload-browse">browse</span>
                        </p>
                        <p className="app-form__upload-hint">
                          MP4, PDF, DOC — Max 50MB
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Submit */}
                <button type="submit" className="app-form__submit">
                  <Send />
                  Submit Application
                  <ArrowRight style={{ width: 15, height: 15, marginLeft: 2 }} />
                </button>

                <p className="app-form__note">
                  We review all applications carefully and will get back to you
                  within 2–3 business days.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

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
