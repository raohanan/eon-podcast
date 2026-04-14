import { motion } from "motion/react";
import { Check, Crown, Zap, Users, Video, Headphones, ShoppingBag } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { Link } from "react-router";

export function MatrixMembership() {
  const features = [
    {
      icon: Headphones,
      title: "Unlimited Access",
      description: "Stream all premium episodes without any restrictions",
    },
    {
      icon: Video,
      title: "Exclusive Documentaries",
      description: "Watch member-only documentary series and behind-the-scenes content",
    },
    {
      icon: Zap,
      title: "Early Releases",
      description: "Get new episodes 48 hours before public release",
    },
    {
      icon: Users,
      title: "Live Sessions",
      description: "Join exclusive live Q&A sessions with podcast hosts and guests",
    },
    {
      icon: ShoppingBag,
      title: "Merchandise Discount",
      description: "Enjoy 20% off on all EON merchandise and products",
    },
    {
      icon: Crown,
      title: "VIP Community",
      description: "Access to private Discord community and networking events",
    },
  ];

  const howItWorks = [
    {
      step: "01",
      title: "Choose Your Plan",
      description: "Select the Matrix Membership tier that works best for you",
    },
    {
      step: "02",
      title: "Complete Payment",
      description: "Secure payment via bank transfer or WhatsApp checkout",
    },
    {
      step: "03",
      title: "Get Instant Access",
      description: "Receive your credentials and unlock all premium content immediately",
    },
    {
      step: "04",
      title: "Enjoy Benefits",
      description: "Start exploring exclusive content and VIP perks right away",
    },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.5, 1, 1.5],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-1/4 left-0 w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-cyan-500/30 to-blue-500/30 blur-3xl"
        />
      </div>

      {/* Hero Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl bg-white/5 border border-white/10 mb-6">
              <Crown className="w-5 h-5 text-yellow-400" />
              <span className="text-white/80 text-sm">Exclusive Membership</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Enter the
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Matrix
              </span>
            </h1>
            <p className="text-xl text-white/60 mb-8 max-w-2xl mx-auto">
              Unlock unlimited access to premium content, exclusive documentaries,
              and VIP perks that elevate your podcast experience
            </p>
            <div className="text-6xl font-bold text-white mb-4">
              PKR 4,999
              <span className="text-2xl text-white/60 font-normal">/month</span>
            </div>
            <Link
              to="/payment"
              className="inline-block px-10 py-4 rounded-full backdrop-blur-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/30 transition-all hover:scale-105"
            >
              Subscribe Now
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Membership Benefits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <GlassCard className="p-8 h-full">
                  <div className="w-14 h-14 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-white/10 flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-white/60">{feature.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-16 text-center">
            How It Works
          </h2>
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-cyan-500" />

            {/* Steps */}
            <div className="space-y-12">
              {howItWorks.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div className="flex-1">
                    <GlassCard className="p-6">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-white/60">{item.description}</p>
                    </GlassCard>
                  </div>

                  {/* Node */}
                  <div className="relative shrink-0">
                    <div className="w-16 h-16 rounded-full backdrop-blur-xl bg-gradient-to-br from-purple-500 to-pink-500 border-4 border-white/20 flex items-center justify-center shadow-2xl shadow-purple-500/50">
                      <span className="text-white font-bold text-lg">{item.step}</span>
                    </div>
                  </div>

                  {/* Spacer for desktop */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Elevate Your Experience?
            </h2>
            <p className="text-xl text-white/60 mb-8 max-w-2xl mx-auto">
              Join thousands of members who have unlocked the full potential of
              EON Podcasts
            </p>
            <div className="space-y-4 mb-8">
              {[
                "Cancel anytime - No long-term commitment",
                "30-day money-back guarantee",
                "Instant access to all premium content",
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-center gap-3">
                  <div className="w-6 h-6 rounded-full backdrop-blur-xl bg-green-500/20 border border-green-500/50 flex items-center justify-center">
                    <Check className="w-4 h-4 text-green-400" />
                  </div>
                  <span className="text-white">{item}</span>
                </div>
              ))}
            </div>
            <Link
              to="/payment"
              className="inline-block px-10 py-4 rounded-full backdrop-blur-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/30 transition-all hover:scale-105"
            >
              Get Started Now
            </Link>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
