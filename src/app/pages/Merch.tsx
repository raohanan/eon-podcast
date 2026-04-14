import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";
import { Link } from "react-router";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

export function Merch() {
  const [cart, setCart] = useState<number[]>([]);

  const products: Product[] = [
    {
      id: 1,
      name: "EON Premium Hoodie",
      price: 5999,
      image: "https://images.unsplash.com/photo-1673092147872-5ddb03194341?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHByZW1pdW0lMjBob29kaWUlMjBzd2VhdHNoaXJ0fGVufDF8fHx8MTc3NjE5NTgwM3ww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Apparel",
    },
    {
      id: 2,
      name: "Signature T-Shirt",
      price: 2999,
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwdHNoaXJ0JTIwbW9ja3VwJTIwYmxhY2t8ZW58MXx8fHwxNzc2MTk1ODA0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Apparel",
    },
    {
      id: 3,
      name: "EON Baseball Cap",
      price: 1999,
      image: "https://images.unsplash.com/photo-1729550249173-f9b9df6f0272?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXNlYmFsbCUyMGNhcCUyMGhhdCUyMG1lcmNoYW5kaXNlfGVufDF8fHx8MTc3NjE5NTgwNHww&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Accessories",
    },
    {
      id: 4,
      name: "Canvas Tote Bag",
      price: 2499,
      image: "https://images.unsplash.com/photo-1772890753143-bf12df009a51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3RlJTIwYmFnJTIwY2FudmFzJTIwbWVyY2hhbmRpc2V8ZW58MXx8fHwxNzc2MTk1ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Accessories",
    },
    {
      id: 5,
      name: "Premium Coffee Mug",
      price: 1499,
      image: "https://images.unsplash.com/photo-1651841689044-00521ab0fa66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtdWclMjBjZXJhbWljJTIwcHJlbWl1bXxlbnwxfHx8fDE3NzYxOTU4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Lifestyle",
    },
    {
      id: 6,
      name: "Sticker Pack",
      price: 799,
      image: "https://images.unsplash.com/photo-1597919697518-faa400f9403c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwc3RpY2tlciUyMHBhY2slMjBkZXNpZ258ZW58MXx8fHwxNzc2MTk1ODA2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Lifestyle",
    },
  ];

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  return (
    <div className="relative min-h-screen">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/3 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-3xl"
        />
      </div>

      {/* Header */}
      <section className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Official
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {" "}
                Merch
              </span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto mb-8">
              Premium quality merchandise designed for the EON community
            </p>
            {cart.length > 0 && (
              <Link
                to="/cart"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>{cart.length} item{cart.length !== 1 ? "s" : ""} in cart</span>
              </Link>
            )}
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="relative py-12 px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                {/* Product Image */}
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-white/5">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Glassmorphic Overlay on Hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute inset-0 backdrop-blur-xl bg-white/10 border border-white/20 flex items-center justify-center">
                      <button
                        onClick={() => addToCart(product.id)}
                        className="px-6 py-3 rounded-full backdrop-blur-xl bg-white text-black font-semibold flex items-center gap-2 hover:shadow-xl hover:shadow-white/30 transition-all hover:scale-105"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-2">
                  <p className="text-sm text-white/50">{product.category}</p>
                  <h3 className="text-xl font-semibold text-white group-hover:text-white/90 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-bold text-white">
                    PKR {product.price.toLocaleString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Member Discount Banner */}
      <section className="relative py-16 px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-10 text-center bg-gradient-to-r from-purple-500/10 to-pink-500/10">
            <h3 className="text-3xl font-bold text-white mb-4">
              Matrix Members Get 20% Off
            </h3>
            <p className="text-white/60 mb-6">
              Join our exclusive membership to unlock special discounts on all merchandise
            </p>
            <Link
              to="/matrix-membership"
              className="inline-block px-8 py-3 rounded-full backdrop-blur-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:shadow-xl hover:shadow-purple-500/30 transition-all"
            >
              Learn More
            </Link>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
