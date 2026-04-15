import { motion, AnimatePresence } from "motion/react";
import {
  Minus,
  Plus,
  X,
  ArrowRight,
  ArrowLeft,
  ShoppingBag,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import "./Cart.css";

/* ── Cart Item Type ── */
interface CartItem {
  id: number;
  name: string;
  size: string;
  price: number;
  image: string;
  quantity: number;
}

/* ── Suggested products (image-only) ── */
const suggestedProducts = [
  {
    id: 10,
    image:
      "https://images.unsplash.com/photo-1729550249173-f9b9df6f0272?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNlYmFsbCUyMGNhcCUyMGhhdCUyMG1lcmNoYW5kaXNlfGVufDF8fHx8MTc3NjE5NTgwNHww&ixlib=rb-4.1.0&q=80&w=400",
    name: "EON Baseball Cap",
  },
  {
    id: 11,
    image:
      "https://images.unsplash.com/photo-1772890753143-bf12df009a51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3RlJTIwYmFnJTIwY2FudmFzJTIwbWVyY2hhbmRpc2V8ZW58MXx8fHwxNzc2MTk1ODA1fDA&ixlib=rb-4.1.0&q=80&w=400",
    name: "Canvas Tote Bag",
  },
  {
    id: 12,
    image:
      "https://images.unsplash.com/photo-1651841689044-00521ab0fa66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtdWclMjBjZXJhbWljJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzYxOTU4MDV8MA&ixlib=rb-4.1.0&q=80&w=400",
    name: "Premium Coffee Mug",
  },
  {
    id: 13,
    image:
      "https://images.unsplash.com/photo-1597919697518-faa400f9403c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwc3RpY2tlciUyMHBhY2slMjBkZXNpZ258ZW58MXx8fHwxNzc2MTk1ODA2fDA&ixlib=rb-4.1.0&q=80&w=400",
    name: "Sticker Pack",
  },
];


/* ── Component ── */
export function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "EON Premium Hoodie",
      size: "Black / Large",
      price: 5999,
      image:
        "https://images.unsplash.com/photo-1673092147872-5ddb03194341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHByZW1pdW0lMjBob29kaWUlMjBzd2VhdHNoaXJ0fGVufDF8fHx8MTc3NjE5NTgwM3ww&ixlib=rb-4.1.0&q=80&w=400",
      quantity: 1,
    },
    {
      id: 2,
      name: "Signature T-Shirt",
      size: "Black / Medium",
      price: 2999,
      image:
        "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwdHNoaXJ0JTIwbW9ja3VwJTIwYmxhY2t8ZW58MXx8fHwxNzc2MTk1ODA0fDA&ixlib=rb-4.1.0&q=80&w=400",
      quantity: 2,
    },
  ]);

  const updateQuantity = (id: number, newQty: number) => {
    if (newQty < 1) return;
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: newQty } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = Math.round(subtotal * 0.16);
  const shipping = cartItems.length > 0 ? 250 : 0;
  const total = subtotal + tax + shipping;

  return (
    <div className="cart-page">
      {/* Cinematic Spotlight */}
      <div className="cart-page__ambient">
        <div className="cart-page__spotlight" />
      </div>


      {/* ================================================================
          HEADER
          ================================================================ */}
      <header className="cart-header">
        <Link to="/merch" className="cart-header__back">
          <span className="cart-header__back-arrow">
            <ArrowLeft />
          </span>
          Back to Store
        </Link>

        <motion.h1
          className="cart-header__title"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Your Selection.
        </motion.h1>
        <motion.p
          className="cart-header__count"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
        >
          {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
        </motion.p>
      </header>


      {/* ================================================================
          EMPTY STATE
          ================================================================ */}
      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <motion.div
            className="cart-empty__card"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="cart-empty__icon">
              <ShoppingBag />
            </div>
            <p className="cart-empty__text">Your selection is empty</p>
            <Link to="/merch" className="cart-empty__cta">
              Browse Collection
              <ArrowRight />
            </Link>
          </motion.div>
        </div>
      ) : (
        <>
          {/* ================================================================
              MAIN LAYOUT — Items + Summary
              ================================================================ */}
          <div className="cart-layout">
            {/* ── Items Column ── */}
            <div className="cart-items">
              <AnimatePresence>
                {cartItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    className="cart-slab"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40, height: 0, marginBottom: 0 }}
                    transition={{
                      delay: index * 0.08,
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    layout
                  >
                    {/* Thumbnail */}
                    <div className="cart-slab__thumb">
                      <img src={item.image} alt={item.name} />
                    </div>

                    {/* Product Info */}
                    <div className="cart-slab__info">
                      <div className="cart-slab__name">{item.name}</div>
                      <div className="cart-slab__size">{item.size}</div>
                    </div>

                    {/* Quantity Pill */}
                    <div className="cart-slab__qty">
                      <button
                        className="cart-slab__qty-btn"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                      >
                        <Minus />
                      </button>
                      <span className="cart-slab__qty-num">
                        {item.quantity}
                      </span>
                      <button
                        className="cart-slab__qty-btn"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="cart-slab__price">
                      PKR {(item.price * item.quantity).toLocaleString()}
                    </div>

                    {/* Remove */}
                    <button
                      className="cart-slab__remove"
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove item"
                    >
                      <X />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* ── Order Summary ── */}
            <div className="cart-summary">
              <motion.div
                className="cart-summary__card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
              >
                <div className="cart-summary__shine" />

                <h2 className="cart-summary__title">Order Summary</h2>

                <div className="cart-summary__row">
                  <span className="cart-summary__label">Subtotal</span>
                  <span className="cart-summary__value">
                    PKR {subtotal.toLocaleString()}
                  </span>
                </div>

                <div className="cart-summary__row">
                  <span className="cart-summary__label">Tax (16%)</span>
                  <span className="cart-summary__value">
                    PKR {tax.toLocaleString()}
                  </span>
                </div>

                <div className="cart-summary__row">
                  <span className="cart-summary__label">Shipping</span>
                  <span className="cart-summary__value">
                    PKR {shipping.toLocaleString()}
                  </span>
                </div>

                <div className="cart-summary__divider" />

                <div className="cart-summary__total-row">
                  <span className="cart-summary__total-label">Total</span>
                  <span className="cart-summary__total-value">
                    PKR {total.toLocaleString()}
                  </span>
                </div>

                <Link to="/payment" className="cart-summary__checkout">
                  <Shield style={{ width: 14, height: 14 }} />
                  Proceed to Checkout
                  <ArrowRight />
                </Link>

                <Link to="/merch" className="cart-summary__continue">
                  Continue Shopping
                </Link>
              </motion.div>
            </div>
          </div>


          {/* ================================================================
              UPSELL — "Complete the Look"
              ================================================================ */}
          <section className="cart-upsell">
            <h3 className="cart-upsell__title">Complete the Look</h3>
            <div className="cart-upsell__row">
              {suggestedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  <Link to="/merch" className="cart-upsell__card">
                    <img src={product.image} alt={product.name} />
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
