import { motion } from "motion/react";
import {
  Lock,
  Play,
  Crown,
  ArrowRight,
  Shield,
  ChevronDown,
  Copy,
  CheckCircle,
  Clock,
  Star,
  Film,
  Sparkles,
  CreditCard,
} from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";
import "./Documentaries.css";
import "../pages/Home.css";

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
const featuredDoc = {
  title: "The Rise of Innovators",
  synopsis:
    "A cinematic deep-dive into the minds of tech entrepreneurs who are reshaping the future. Follow their journey from first idea to global impact — exclusive to Matrix Members.",
  duration: "52 min",
  year: "2026",
  rating: "4.9",
  image:
    "https://images.unsplash.com/photo-1758146869763-d3df94a61b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG0lMjBwcm9kdWN0aW9uJTIwY2luZW1hdGljfGVufDF8fHx8MTc3NjE5NTc0OXww&ixlib=rb-4.1.0&q=80&w=1080",
};

interface Documentary {
  title: string;
  year: string;
  duration: string;
  image: string;
}

const documentaries: Documentary[] = [
  {
    title: "The Rise of Innovators",
    year: "2026",
    duration: "52 min",
    image:
      "https://images.unsplash.com/photo-1758146869763-d3df94a61b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG0lMjBwcm9kdWN0aW9uJTIwY2luZW1hdGljfGVufDF8fHx8MTc3NjE5NTc0OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Voices Unheard",
    year: "2025",
    duration: "48 min",
    image:
      "https://images.unsplash.com/photo-1769693315227-cb7d83a844ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB2aWRlbyUyMHByb2R1Y3Rpb24lMjBkb2N1bWVudGFyeXxlbnwxfHx8fDE3NzYxOTU3NDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Beyond the Mic",
    year: "2025",
    duration: "45 min",
    image:
      "https://images.unsplash.com/photo-1627667050609-d4ba6483a368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwcmVjb3JkaW5nJTIwc3R1ZGlvJTIwbWljcm9waG9uZXxlbnwxfHx8fDE3NzYxOTU1NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Digital Frontiers",
    year: "2026",
    duration: "60 min",
    image:
      "https://images.unsplash.com/photo-1543235074-8257d766eb06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBjYW1lcmElMjBmaWxtaW5nfGVufDF8fHx8MTc3NjE5NTYyOXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Culture Shift",
    year: "2025",
    duration: "55 min",
    image:
      "https://images.unsplash.com/photo-1694881227503-ddc502d4b4cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcG9kY2FzdCUyMGhvc3RzJTIwc3BlYWtpbmd8ZW58MXx8fHwxNzc2MTk1NTU3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "The Creator Economy",
    year: "2026",
    duration: "42 min",
    image:
      "https://images.unsplash.com/photo-1679931942077-0be253938a30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpbyUyMG1peGluZyUyMHNvdW5kJTIwZW5naW5lZXJpbmd8ZW58MXx8fHwxNzc2MTk1NjI5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Startup Nation",
    year: "2025",
    duration: "50 min",
    image:
      "https://images.unsplash.com/photo-1759215524649-78b47fc790e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwc3RyYXRlZ3klMjBwbGFubmluZ3xlbnwxfHx8fDE3NzYxOTU2Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    title: "Sound & Vision",
    year: "2026",
    duration: "38 min",
    image:
      "https://images.unsplash.com/photo-1762330918491-f4288a62adb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBlZHVjYXRpb24lMjBsZWFybmluZyUyMGNvdXJzZXxlbnwxfHx8fDE3NzYxOTU1NTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const bankDetails = {
  bankName: "Habib Bank Limited (HBL)",
  accountTitle: "EON Podcasts (Pvt) Ltd",
  iban: "PK36HABB0022950123456789",
  accountNumber: "0022950123456789",
};


/* ── Component ── */
export function Documentaries() {
  const [showBankDetails, setShowBankDetails] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="docs-page">
      {/* Ambient Background */}
      <div className="docs-page__ambient">
        <div className="docs-page__spot docs-page__spot--1" />
        <div className="docs-page__spot docs-page__spot--2" />
        <div className="docs-page__spot docs-page__spot--3" />
      </div>


      {/* ================================================================
          CINEMATIC HERO — The Feature
          ================================================================ */}
      <section className="docs-hero" id="docs-hero">
        {/* Background Image */}
        <div className="docs-hero__bg">
          <img
            src={featuredDoc.image}
            alt={featuredDoc.title}
            loading="eager"
          />
          <div className="docs-hero__gradient-bottom" />
          <div className="docs-hero__gradient-top" />
        </div>

        {/* Floating Glass Panel */}
        <div className="docs-hero__panel">
          <motion.div
            className="docs-hero__glass"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="docs-hero__label">
              <Crown /> Members Only
            </div>

            <h1 className="docs-hero__title">{featuredDoc.title}</h1>
            <p className="docs-hero__synopsis">{featuredDoc.synopsis}</p>

            <div className="docs-hero__meta">
              <div className="docs-hero__meta-item">
                <Clock /> {featuredDoc.duration}
              </div>
              <div className="docs-hero__meta-item">
                <Film /> {featuredDoc.year}
              </div>
              <div className="docs-hero__meta-item">
                <Star style={{ color: "#fbbf24", fill: "#fbbf24" }} />{" "}
                {featuredDoc.rating}
              </div>
            </div>

            <div className="docs-hero__actions">
              <button className="docs-hero__play">
                <Play /> Play Trailer
              </button>
              <Link to="/matrix-membership" className="docs-hero__join">
                <Lock /> Join to Watch Full Film
                <ArrowRight style={{ width: 14, height: 14 }} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>


      {/* ================================================================
          CATALOG — Locked Vault Grid
          ================================================================ */}
      <section className="docs-catalog" id="docs-catalog">
        <div className="docs-catalog__header">
          <div className="docs-catalog__label">
            <Film /> The Collection
          </div>
          <h2 className="docs-catalog__title">Featured Documentaries</h2>
        </div>

        <div className="docs-catalog__grid">
          {documentaries.map((doc, index) => (
            <motion.div
              key={doc.title + index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.5 }}
              viewport={{ once: true, margin: "-40px" }}
            >
              <div className="docs-poster">
                <div className="docs-poster__thumb">
                  <img src={doc.image} alt={doc.title} loading="lazy" />

                  {/* Lock Overlay */}
                  <div className="docs-poster__lock">
                    <div className="docs-poster__lock-icon">
                      <Lock />
                    </div>
                  </div>

                  <div className="docs-poster__duration">{doc.duration}</div>
                </div>

                <div className="docs-poster__info">
                  <div className="docs-poster__title">{doc.title}</div>
                  <div className="docs-poster__year">{doc.year}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>


      {/* ================================================================
          PITCH — "Unlock The Stories Untold"
          ================================================================ */}
      <section className="docs-pitch" id="docs-pitch">
        <motion.div
          className="docs-pitch__panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="docs-pitch__shine" />

          {/* Mini Keycard */}
          <div className="docs-pitch__keycard">
            <div className="docs-pitch__keycard-brand">EON</div>
          </div>

          <div className="docs-pitch__text">
            <h2>
              Unlock The{" "}
              <span className="docs-pitch__text-gradient">
                Stories Untold
              </span>
            </h2>
            <p>
              Become a Matrix Member and gain instant, unlimited access to our
              entire library of exclusive documentaries, behind-the-scenes
              content, and premium filmmaker interviews.
            </p>
          </div>

          <Link to="/matrix-membership" className="docs-pitch__cta">
            <Crown style={{ width: 15, height: 15 }} />
            Become a Member
            <ArrowRight />
          </Link>
        </motion.div>
      </section>


      {/* ================================================================
          INVOICE — Membership Fee & Bank Details
          ================================================================ */}
      <section className="docs-invoice" id="docs-invoice">
        <motion.div
          className="docs-invoice__card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="docs-invoice__shine" />

          {/* Secure Badge */}
          <div className="docs-invoice__secure">
            <Shield /> Secure Payment
          </div>

          <div className="docs-invoice__price">
            PKR 4,999
            <span className="docs-invoice__price-period">/month</span>
          </div>
          <p className="docs-invoice__price-desc">
            Full access to all documentaries and premium content
          </p>

          {/* Subscribe Button */}
          <Link to="/payment" className="docs-invoice__subscribe">
            <CreditCard />
            Subscribe Now
            <ArrowRight style={{ width: 14, height: 14 }} />
          </Link>

          {/* Bank Details Accordion */}
          <div className="docs-invoice__divider" />

          <button
            className="docs-invoice__accordion-btn"
            onClick={() => setShowBankDetails(!showBankDetails)}
          >
            <span className="docs-invoice__accordion-label">
              <Sparkles /> Pay via Bank Transfer
            </span>
            <motion.span
              className="docs-invoice__accordion-chevron"
              animate={{ rotate: showBankDetails ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown />
            </motion.span>
          </button>

          <motion.div
            className="docs-invoice__bank"
            initial={false}
            animate={{
              height: showBankDetails ? "auto" : 0,
              opacity: showBankDetails ? 1 : 0,
            }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="docs-invoice__bank-inner">
              {/* Bank Name */}
              <div className="docs-invoice__bank-row">
                <div>
                  <div className="docs-invoice__bank-label">Bank</div>
                  <div className="docs-invoice__bank-value">
                    {bankDetails.bankName}
                  </div>
                </div>
                <button
                  className={`docs-invoice__copy-btn ${
                    copiedField === "bank"
                      ? "docs-invoice__copy-btn--copied"
                      : ""
                  }`}
                  onClick={() =>
                    copyToClipboard(bankDetails.bankName, "bank")
                  }
                  title="Copy"
                >
                  {copiedField === "bank" ? <CheckCircle /> : <Copy />}
                </button>
              </div>

              {/* Account Title */}
              <div className="docs-invoice__bank-row">
                <div>
                  <div className="docs-invoice__bank-label">Account Title</div>
                  <div className="docs-invoice__bank-value">
                    {bankDetails.accountTitle}
                  </div>
                </div>
                <button
                  className={`docs-invoice__copy-btn ${
                    copiedField === "title"
                      ? "docs-invoice__copy-btn--copied"
                      : ""
                  }`}
                  onClick={() =>
                    copyToClipboard(bankDetails.accountTitle, "title")
                  }
                  title="Copy"
                >
                  {copiedField === "title" ? <CheckCircle /> : <Copy />}
                </button>
              </div>

              {/* IBAN */}
              <div className="docs-invoice__bank-row">
                <div>
                  <div className="docs-invoice__bank-label">IBAN</div>
                  <div className="docs-invoice__bank-value">
                    {bankDetails.iban}
                  </div>
                </div>
                <button
                  className={`docs-invoice__copy-btn ${
                    copiedField === "iban"
                      ? "docs-invoice__copy-btn--copied"
                      : ""
                  }`}
                  onClick={() => copyToClipboard(bankDetails.iban, "iban")}
                  title="Copy"
                >
                  {copiedField === "iban" ? <CheckCircle /> : <Copy />}
                </button>
              </div>

              {/* Account Number */}
              <div className="docs-invoice__bank-row">
                <div>
                  <div className="docs-invoice__bank-label">Account Number</div>
                  <div className="docs-invoice__bank-value">
                    {bankDetails.accountNumber}
                  </div>
                </div>
                <button
                  className={`docs-invoice__copy-btn ${
                    copiedField === "account"
                      ? "docs-invoice__copy-btn--copied"
                      : ""
                  }`}
                  onClick={() =>
                    copyToClipboard(bankDetails.accountNumber, "account")
                  }
                  title="Copy"
                >
                  {copiedField === "account" ? <CheckCircle /> : <Copy />}
                </button>
              </div>
            </div>

            <p className="docs-invoice__bank-note">
              After payment, share your receipt to activate your subscription
              instantly.
            </p>
          </motion.div>
        </motion.div>
      </section>


      {/* ================================================================
          FOOTER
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
