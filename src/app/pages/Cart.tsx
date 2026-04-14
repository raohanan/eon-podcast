import { motion } from "motion/react";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";
import { Link } from "react-router";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "EON Premium Hoodie",
      price: 5999,
      image: "https://images.unsplash.com/photo-1673092147872-5ddb03194341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHByZW1pdW0lMjBob29kaWUlMjBzd2VhdHNoaXJ0fGVufDF8fHx8MTc3NjE5NTgwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      quantity: 1,
    },
    {
      id: 2,
      name: "Signature T-Shirt",
      price: 2999,
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwdHNoaXJ0JTIwbW9ja3VwJTIwYmxhY2t8ZW58MXx8fHwxNzc2MTk1ODA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      quantity: 2,
    },
  ]);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.16; // 16% tax
  const shipping = 250;
  const total = subtotal + tax + shipping;

  return (
    <div className="relative min-h-screen">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-3xl"
        />
      </div>

      <div className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-5xl font-bold text-white mb-4">Shopping Cart</h1>
            <p className="text-white/60">{cartItems.length} items in your cart</p>
          </motion.div>

          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <GlassCard className="p-12 max-w-md mx-auto">
                <p className="text-2xl text-white/60 mb-6">Your cart is empty</p>
                <Link
                  to="/merch"
                  className="inline-block px-8 py-3 rounded-full backdrop-blur-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:shadow-xl hover:shadow-purple-500/30 transition-all"
                >
                  Continue Shopping
                </Link>
              </GlassCard>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <GlassCard className="p-6">
                      <div className="flex gap-6">
                        {/* Product Image */}
                        <div className="w-32 h-32 rounded-xl overflow-hidden bg-white/5 shrink-0">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-xl font-semibold text-white mb-2">
                              {item.name}
                            </h3>
                            <p className="text-2xl font-bold text-white">
                              PKR {item.price.toLocaleString()}
                            </p>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-8 h-8 rounded-lg backdrop-blur-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center"
                              >
                                <Minus className="w-4 h-4 text-white" />
                              </button>
                              <span className="text-white font-medium w-8 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-8 h-8 rounded-lg backdrop-blur-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center"
                              >
                                <Plus className="w-4 h-4 text-white" />
                              </button>
                            </div>

                            <button
                              onClick={() => removeItem(item.id)}
                              className="ml-auto p-2 rounded-lg backdrop-blur-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-colors"
                            >
                              <Trash2 className="w-5 h-5 text-red-400" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="sticky top-32"
                >
                  <GlassCard className="p-8">
                    <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>

                    <div className="space-y-4 mb-6">
                      <div className="flex justify-between text-white/60">
                        <span>Subtotal</span>
                        <span className="text-white">PKR {subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-white/60">
                        <span>Tax (16%)</span>
                        <span className="text-white">PKR {tax.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-white/60">
                        <span>Shipping</span>
                        <span className="text-white">PKR {shipping.toLocaleString()}</span>
                      </div>
                      <div className="pt-4 border-t border-white/10">
                        <div className="flex justify-between">
                          <span className="text-xl font-semibold text-white">Total</span>
                          <span className="text-2xl font-bold text-white">
                            PKR {total.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Link
                      to="/payment"
                      className="block w-full py-4 rounded-xl backdrop-blur-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-center hover:shadow-xl hover:shadow-purple-500/30 transition-all flex items-center justify-center gap-2"
                    >
                      Proceed to Checkout
                      <ArrowRight className="w-5 h-5" />
                    </Link>

                    <Link
                      to="/merch"
                      className="block w-full mt-4 py-3 rounded-xl backdrop-blur-xl bg-white/5 border border-white/10 text-white text-center hover:bg-white/10 transition-colors"
                    >
                      Continue Shopping
                    </Link>
                  </GlassCard>
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
