import { motion } from "motion/react";
import {
  ShoppingCart,
  Plus,
  ArrowRight,
  Crown,
  Sparkles,
  Star,
  Package,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import "./Merch.css";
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

/* ── Product Data ── */
interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  badge?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "EON Premium Hoodie",
    price: 5999,
    image:
      "https://images.unsplash.com/photo-1673092147872-5ddb03194341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHByZW1pdW0lMjBob29kaWUlMjBzd2VhdHNoaXJ0fGVufDF8fHx8MTc3NjE5NTgwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Apparel",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Signature T-Shirt",
    price: 2999,
    image:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwdHNoaXJ0JTIwbW9ja3VwJTIwYmxhY2t8ZW58MXx8fHwxNzc2MTk1ODA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Apparel",
  },
  {
    id: 3,
    name: "EON Baseball Cap",
    price: 1999,
    image:
      "https://images.unsplash.com/photo-1729550249173-f9b9df6f0272?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNlYmFsbCUyMGNhcCUyMGhhdCUyMG1lcmNoYW5kaXNlfGVufDF8fHx8MTc3NjE5NTgwNHww&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Accessories",
    badge: "Limited",
  },
  {
    id: 4,
    name: "Canvas Tote Bag",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1772890753143-bf12df009a51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3RlJTIwYmFnJTIwY2FudmFzJTIwbWVyY2hhbmRpc2V8ZW58MXx8fHwxNzc2MTk1ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Accessories",
  },
  {
    id: 5,
    name: "Premium Coffee Mug",
    price: 1499,
    image:
      "https://images.unsplash.com/photo-1651841689044-00521ab0fa66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtdWclMjBjZXJhbWljJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzYxOTU4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Lifestyle",
  },
  {
    id: 6,
    name: "Sticker Pack",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1597919697518-faa400f9403c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwc3RpY2tlciUyMHBhY2slMjBkZXNpZ258ZW58MXx8fHwxNzc2MTk1ODA2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    category: "Lifestyle",
    badge: "New",
  },
];


/* ── Component ── */
export function Merch() {
  const [cart, setCart] = useState<number[]>([]);

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  return (
    <div className="merch-page">
      {/* Ambient Studio Light */}
      <div className="merch-page__ambient">
        <div className="merch-page__glow" />
      </div>

      {/* ================================================================
          HERO — Collection Debut
          ================================================================ */}
      <section className="merch-hero" id="merch-hero">
        <div className="merch-hero__layout">
          <motion.div
            className="merch-hero__text"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="merch-hero__label">
              <Package /> New Drop
            </div>
            <h1 className="merch-hero__title">
              The POV
              <br />
              Collection{" "}
              <span className="merch-hero__title-thin">// 01</span>
            </h1>
            <p className="merch-hero__sub">
              Premium quality merchandise designed for the EON community —
              crafted with care, worn with pride.
            </p>
            <a href="#merch-products" className="merch-hero__shop-btn">
              Shop Now
              <ArrowRight />
            </a>
          </motion.div>

          <motion.div
            className="merch-hero__image-wrap"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="merch-hero__image-glow" />
            <img
              src={products[0].image}
              alt={products[0].name}
              loading="eager"
            />
          </motion.div>
        </div>
      </section>


      {/* ================================================================
          PRODUCT GRID — The Gallery
          ================================================================ */}
      <section className="merch-grid" id="merch-products">
        <div className="merch-grid__header">
          <div className="merch-grid__label">Shop Collection</div>
          <h2 className="merch-grid__title">All Products</h2>
        </div>

        <div className="merch-grid__items">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
              viewport={{ once: true, margin: "-40px" }}
            >
              <div className="merch-card">
                <div className="merch-card__image">
                  <img src={product.image} alt={product.name} loading="lazy" />

                  {product.badge && (
                    <div className="merch-card__badge">{product.badge}</div>
                  )}

                  <button
                    className="merch-card__quick-add"
                    onClick={() => addToCart(product.id)}
                  >
                    <Plus /> Quick Add
                  </button>
                </div>

                <div className="merch-card__info">
                  <div className="merch-card__category">{product.category}</div>
                  <h3 className="merch-card__name">{product.name}</h3>
                  <div className="merch-card__price">
                    PKR {product.price.toLocaleString()}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>


      {/* ================================================================
          MATERIAL FOCUS — The Detail
          ================================================================ */}
      <section className="merch-material" id="merch-material">
        <motion.div
          className="merch-material__panel"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <img
            src="https://images.unsplash.com/photo-1558171813-4c088753af8f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080&q=80"
            alt="Premium fabric close-up"
            loading="lazy"
          />
          <div className="merch-material__overlay" />

          <div className="merch-material__info">
            <div className="merch-material__info-tag">
              <Star /> Premium Quality
            </div>
            <h3 className="merch-material__info-title">
              Crafted for Comfort & Durability
            </h3>
            <p className="merch-material__info-desc">
              Every item in the POV Collection is made from premium 280 GSM
              cotton, featuring hand-finished details and limited production
              runs to ensure exclusivity.
            </p>
          </div>
        </motion.div>
      </section>


      {/* ================================================================
          MEMBER DISCOUNT BANNER
          ================================================================ */}
      <section className="merch-discount" id="merch-discount">
        <motion.div
          className="merch-discount__panel"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="merch-discount__shine" />
          <h3 className="merch-discount__title">
            Matrix Members Get{" "}
            <span className="merch-discount__title-accent">20% Off</span>
          </h3>
          <p className="merch-discount__desc">
            Join our exclusive membership to unlock special discounts on all
            merchandise and premium perks.
          </p>
          <Link to="/matrix-membership" className="merch-discount__cta">
            <Crown style={{ width: 14, height: 14 }} />
            Become a Member
            <ArrowRight />
          </Link>
        </motion.div>
      </section>


      {/* ================================================================
          FLOATING CART BUBBLE
          ================================================================ */}
      {cart.length > 0 && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          <Link to="/cart" className="merch-cart-bubble" aria-label="View cart">
            <ShoppingCart />
            <div className="merch-cart-bubble__count">{cart.length}</div>
          </Link>
        </motion.div>
      )}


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
