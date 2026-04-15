import { motion } from "motion/react";
import {
  Crown,
  Check,
  ArrowRight,
  Shield,
  Zap,
  Users,
  Video,
  Headphones,
  ShoppingBag,
  MessageCircle,
  Star,
  Award,
  Gem,
  Lock,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router";
import "./MatrixMembership.css";
import "../pages/Home.css"; /* Reuse footer styles */

/* ── Social Icons for Footer ── */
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
interface Tier {
  name: string;
  price: string;
  period: string;
  description: string;
  variant: "standard" | "pro" | "vip";
  benefits: string[];
  popular?: boolean;
}

const tiers: Tier[] = [
  {
    name: "Starter",
    price: "PKR 1,999",
    period: "/month",
    description: "Essential access to premium content for casual listeners.",
    variant: "standard",
    benefits: [
      "All premium episodes",
      "Early access (24 hours)",
      "Ad-free listening",
      "Community chat access",
    ],
  },
  {
    name: "Matrix Pro",
    price: "PKR 4,999",
    period: "/month",
    description: "The complete experience for dedicated podcast enthusiasts.",
    variant: "pro",
    popular: true,
    benefits: [
      "Everything in Starter",
      "Early access (48 hours)",
      "Exclusive documentaries",
      "Live Q&A sessions",
      "Members-only events",
      "15% off merchandise",
    ],
  },
  {
    name: "Matrix VIP",
    price: "PKR 9,999",
    period: "/month",
    description: "Elite access. Direct connection. The inner circle.",
    variant: "vip",
    benefits: [
      "Everything in Pro",
      "Direct line to hosts",
      "VIP networking events",
      "Exclusive documentaries",
      "30% off merchandise",
      "Priority guest nomination",
      "Annual VIP retreat invite",
    ],
  },
];

const timelineSteps = [
  {
    step: "01",
    title: "Choose Your Vault",
    desc: "Select the Matrix tier that matches your ambition — from Starter to VIP.",
  },
  {
    step: "02",
    title: "Unlock Your Access",
    desc: "Secure payment via bank transfer or WhatsApp checkout. Instant credentials.",
  },
  {
    step: "03",
    title: "Enter the Community",
    desc: "Join our private Discord, meet fellow members, and attend your first live session.",
  },
  {
    step: "04",
    title: "Experience the Matrix",
    desc: "Dive deep into exclusive content, documentaries, and premium episodes daily.",
  },
];

const communityChats = [
  {
    name: "Hassan A.",
    msg: "The latest documentary on AI governance was absolutely mind-blowing...",
    time: "2 min ago",
    color: "rgba(139, 92, 246, 0.3)",
    blurred: false,
  },
  {
    name: "Sarah K.",
    msg: "Just finished the interview mastery course. Game changer for my podcast...",
    time: "8 min ago",
    color: "rgba(236, 72, 153, 0.3)",
    blurred: true,
  },
  {
    name: "Ali R.",
    msg: "The networking event last weekend was incredible. Met three potential collaborators...",
    time: "15 min ago",
    color: "rgba(34, 211, 238, 0.3)",
    blurred: true,
  },
  {
    name: "Fatima Z.",
    msg: "Early access to tomorrow's episode is live! You won't believe the guest...",
    time: "22 min ago",
    color: "rgba(251, 191, 36, 0.3)",
    blurred: false,
  },
  {
    name: "Omar M.",
    msg: "The VIP retreat details just dropped. Can't wait for the Q3 event in Islamabad...",
    time: "1 hr ago",
    color: "rgba(34, 197, 94, 0.3)",
    blurred: true,
  },
  {
    name: "Ayesha T.",
    msg: "Does anyone have notes from last week's live session on content monetization?",
    time: "2 hrs ago",
    color: "rgba(249, 115, 22, 0.3)",
    blurred: true,
  },
];

const badges = [
  { label: "Founding Member", color: "rgba(251, 191, 36, 0.15)", textColor: "rgba(251, 191, 36, 0.8)", icon: Award },
  { label: "VIP Elite", color: "rgba(139, 92, 246, 0.12)", textColor: "rgba(139, 92, 246, 0.8)", icon: Crown },
  { label: "100 Days", color: "rgba(34, 211, 238, 0.1)", textColor: "rgba(34, 211, 238, 0.8)", icon: Star },
  { label: "Top Contributor", color: "rgba(236, 72, 153, 0.1)", textColor: "rgba(236, 72, 153, 0.8)", icon: Gem },
];


/* ── Component ── */
export function MatrixMembership() {
  return (
    <div className="matrix-page">
      {/* Ambient Background */}
      <div className="matrix-page__ambient">
        <div className="matrix-page__spot matrix-page__spot--1" />
        <div className="matrix-page__spot matrix-page__spot--2" />
        <div className="matrix-page__spot matrix-page__spot--3" />
        <div className="matrix-page__streak matrix-page__streak--1" />
        <div className="matrix-page__streak matrix-page__streak--2" />
        <div className="matrix-page__streak matrix-page__streak--3" />
        <div className="matrix-page__particle" />
        <div className="matrix-page__particle" />
        <div className="matrix-page__particle" />
        <div className="matrix-page__particle" />
        <div className="matrix-page__particle" />
        <div className="matrix-page__particle" />
      </div>

      {/* ================================================================
          HERO — "Unlock the Matrix"
          ================================================================ */}
      <section className="mx-hero" id="mx-hero">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mx-hero__badge">
            <Crown /> Exclusive Membership
          </div>

          <h1 className="mx-hero__title">
            Unlock the{" "}
            <span className="mx-hero__title-gradient">Matrix</span>
          </h1>

          <p className="mx-hero__subtitle">
            Exclusive access to premium content, private communities, and VIP
            experiences that transform the way you consume podcasts.
          </p>
        </motion.div>

        {/* Floating Matrix Keycard */}
        <motion.div
          className="mx-keycard"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mx-keycard__glow" />
          <div className="mx-keycard__card">
            <div className="mx-keycard__shimmer" />
            <div className="mx-keycard__top">
              <div className="mx-keycard__brand">EON</div>
              <div className="mx-keycard__tier">MATRIX</div>
            </div>
            <div className="mx-keycard__bottom">
              <div className="mx-keycard__number">•••• •••• •••• 2026</div>
              <div className="mx-keycard__chip" />
            </div>
          </div>
        </motion.div>
      </section>


      {/* ================================================================
          TIERS — Digital Glass Vaults
          ================================================================ */}
      <section className="mx-tiers" id="mx-tiers">
        <div className="mx-tiers__header">
          <div className="mx-tiers__label">
            <Shield style={{ width: 11, height: 11 }} />
            Choose Your Access
          </div>
          <h2 className="mx-tiers__title">Digital Glass Vaults</h2>
        </div>

        <div className="mx-tiers__grid">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              className={`mx-vault mx-vault--${tier.variant}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true, margin: "-60px" }}
            >
              <div className="mx-vault__shine" />
              {tier.popular && (
                <div className="mx-vault__popular">Most Popular</div>
              )}

              <div className="mx-vault__name">{tier.name}</div>
              <div className="mx-vault__price">
                {tier.price}
                <span className="mx-vault__price-period">{tier.period}</span>
              </div>
              <p className="mx-vault__desc">{tier.description}</p>

              <div className="mx-vault__divider" />

              <ul className="mx-vault__benefits">
                {tier.benefits.map((benefit, i) => (
                  <li key={i} className="mx-vault__benefit">
                    <div className="mx-vault__benefit-check">
                      <Check />
                    </div>
                    {benefit}
                  </li>
                ))}
              </ul>

              <Link
                to="/payment"
                className="mx-vault__cta"
              >
                {tier.variant === "vip" ? (
                  <>
                    <Crown style={{ width: 14, height: 14 }} />
                    Join VIP
                  </>
                ) : (
                  <>Subscribe</>
                )}
                <ArrowRight />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>


      {/* ================================================================
          TIMELINE — The Matrix Experience
          ================================================================ */}
      <section className="mx-timeline" id="mx-timeline">
        <div className="mx-timeline__header">
          <div className="mx-timeline__label">The Experience</div>
          <h2 className="mx-timeline__title">How It Works</h2>
        </div>

        <div className="mx-timeline__track">
          <div className="mx-timeline__line" />

          {timelineSteps.map((step, index) => (
            <motion.div
              key={index}
              className="mx-timeline__step"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true, margin: "-60px" }}
            >
              <div className="mx-timeline__node" />
              <div className="mx-timeline__card">
                <div className="mx-timeline__step-num">Step {step.step}</div>
                <h3 className="mx-timeline__step-title">{step.title}</h3>
                <p className="mx-timeline__step-desc">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>


      {/* ================================================================
          COMMUNITY — Value Showcase
          ================================================================ */}
      <section className="mx-community" id="mx-community">
        <div className="mx-community__header">
          <div className="mx-community__label">Inside the Community</div>
          <h2 className="mx-community__title">A Preview of the Matrix</h2>
        </div>

        <div className="mx-community__grid">
          {communityChats.map((chat, index) => (
            <motion.div
              key={index}
              className="mx-community__panel"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="mx-community__chat">
                <div
                  className="mx-community__avatar"
                  style={{ background: chat.color }}
                >
                  {chat.name.charAt(0)}
                </div>
                <div className="mx-community__chat-body">
                  <div className="mx-community__chat-name">{chat.name}</div>
                  <p
                    className={`mx-community__chat-msg ${
                      !chat.blurred ? "mx-community__chat-msg--visible" : ""
                    }`}
                  >
                    {chat.msg}
                  </p>
                  <div className="mx-community__chat-time">{chat.time}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Membership Badges */}
        <motion.div
          className="mx-community__badge-row"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          style={{ justifyContent: "center", marginTop: 32 }}
        >
          {badges.map((badge, i) => (
            <div
              key={i}
              className="mx-community__badge"
              style={{ background: badge.color, color: badge.textColor }}
            >
              <badge.icon style={{ width: 12, height: 12 }} />
              {badge.label}
            </div>
          ))}
        </motion.div>
      </section>


      {/* ================================================================
          FINAL CTA — "Join the Inner Circle"
          ================================================================ */}
      <section className="mx-cta" id="mx-cta">
        <motion.div
          className="mx-cta__panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="mx-cta__shine" />

          {/* Mini Keycard */}
          <div className="mx-cta__keycard">
            <div className="mx-cta__keycard-glow" />
            <div className="mx-cta__keycard-inner">
              <div className="mx-cta__keycard-brand">EON</div>
            </div>
          </div>

          <h2 className="mx-cta__title">Join the Inner Circle</h2>
          <p className="mx-cta__desc">
            Thousands of members have already unlocked the full potential of EON
            Podcasts. Your seat is waiting.
          </p>

          <Link to="/payment" className="mx-cta__btn">
            <Lock style={{ width: 15, height: 15 }} />
            Unlock Now
            <ArrowRight />
          </Link>

          <div className="mx-cta__guarantees">
            <div className="mx-cta__guarantee">
              <Check /> Cancel anytime
            </div>
            <div className="mx-cta__guarantee">
              <Check /> 30-day money-back
            </div>
            <div className="mx-cta__guarantee">
              <Check /> Instant access
            </div>
          </div>
        </motion.div>
      </section>


      {/* ================================================================
          FOOTER — Same Glass Footer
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
