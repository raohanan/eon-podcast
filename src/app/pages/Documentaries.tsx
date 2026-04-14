import { motion } from "motion/react";
import { Lock, ChevronDown, Copy, CheckCircle } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Link } from "react-router";
import { useState } from "react";

export function Documentaries() {
  const [showBankDetails, setShowBankDetails] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const documentaries = [
    {
      title: "The Rise of Innovators",
      description: "A deep dive into the minds of tech entrepreneurs changing the world",
      duration: "52 min",
      image: "https://images.unsplash.com/photo-1758146869763-d3df94a61b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG0lMjBwcm9kdWN0aW9uJTIwY2luZW1hdGljfGVufDF8fHx8MTc3NjE5NTc0OXww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Voices Unheard",
      description: "Stories from change-makers breaking barriers in their communities",
      duration: "48 min",
      image: "https://images.unsplash.com/photo-1769693315227-cb7d83a844ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB2aWRlbyUyMHByb2R1Y3Rpb24lMjBkb2N1bWVudGFyeXxlbnwxfHx8fDE3NzYxOTU3NDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Beyond the Mic",
      description: "Behind-the-scenes journey of creating impactful podcast content",
      duration: "45 min",
      image: "https://images.unsplash.com/photo-1627667050609-d4ba6483a368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwcmVjb3JkaW5nJTIwc3R1ZGlvJTIwbWljcm9waG9uZXxlbnwxfHx8fDE3NzYxOTU1NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const bankDetails = {
    accountTitle: "EON Podcasts (Pvt) Ltd",
    iban: "PK36HABB0022950123456789",
    accountNumber: "0022950123456789",
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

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
          className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-3xl"
        />
      </div>

      {/* Hero Section with Locked Content */}
      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden"
          >
            {/* Background Image */}
            <div className="relative h-[600px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758146869763-d3df94a61b0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG0lMjBwcm9kdWN0aW9uJTIwY2luZW1hdGljfGVufDF8fHx8MTc3NjE5NTc0OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Documentaries"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40" />

              {/* Frosted Glass Overlay */}
              <div className="absolute inset-0 flex items-end">
                <div className="w-full backdrop-blur-2xl bg-white/5 border-t border-white/10 p-12">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-full backdrop-blur-xl bg-white/10 border border-white/20">
                      <Lock className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h1 className="text-5xl font-bold text-white mb-2">
                        Exclusive Documentaries
                      </h1>
                      <p className="text-xl text-white/70">
                        Premium content available only for Matrix Members
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Become An Exclusive Member Banner */}
      <section className="relative py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <GlassCard className="p-12 text-center bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/20">
            <div className="inline-flex p-4 rounded-full backdrop-blur-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 mb-6">
              <Lock className="w-8 h-8 text-purple-300" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">
              Unlock All Documentaries
            </h2>
            <p className="text-xl text-white/60 mb-8 max-w-2xl mx-auto">
              Become a Matrix Member to gain instant access to our entire collection
              of exclusive documentaries and premium content
            </p>
            <Link
              to="/matrix-membership"
              className="inline-block px-10 py-4 rounded-full backdrop-blur-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/30 transition-all hover:scale-105"
            >
              Become a Member
            </Link>
          </GlassCard>
        </div>
      </section>

      {/* Locked Documentaries Preview */}
      <section className="relative py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8">Featured Documentaries</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {documentaries.map((doc, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <GlassCard className="overflow-hidden group relative">
                  <div className="relative aspect-video">
                    <ImageWithFallback
                      src={doc.image}
                      alt={doc.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="p-4 rounded-full backdrop-blur-xl bg-white/10 border border-white/20">
                        <Lock className="w-10 h-10 text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-2">{doc.title}</h3>
                    <p className="text-white/60 text-sm mb-3">{doc.description}</p>
                    <p className="text-white/50 text-sm">{doc.duration}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Fee Section */}
      <section className="relative py-16 px-6 pb-24">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Membership Fee
          </h2>

          {/* Pricing Card */}
          <GlassCard className="p-10 mb-6">
            <div className="text-center mb-8">
              <div className="text-6xl font-bold text-white mb-2">
                PKR 4,999
                <span className="text-2xl text-white/60 font-normal">/month</span>
              </div>
              <p className="text-white/60">Access to all documentaries and premium content</p>
            </div>

            {/* Payment Methods */}
            <div className="space-y-4 mb-8">
              <Link
                to="/payment"
                className="block w-full py-4 rounded-xl backdrop-blur-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-center hover:shadow-xl hover:shadow-purple-500/30 transition-all"
              >
                Subscribe Now
              </Link>
            </div>

            {/* Bank Details Accordion */}
            <div className="border-t border-white/10 pt-6">
              <button
                onClick={() => setShowBankDetails(!showBankDetails)}
                className="w-full flex items-center justify-between py-3 text-white hover:text-white/80 transition-colors"
              >
                <span className="font-medium">View Bank Details</span>
                <motion.div
                  animate={{ rotate: showBankDetails ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </button>

              <motion.div
                initial={false}
                animate={{
                  height: showBankDetails ? "auto" : 0,
                  opacity: showBankDetails ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 space-y-4">
                  {/* Bank Card Design */}
                  <div className="p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-white/20">
                    <p className="text-white/60 text-sm mb-6">Transfer to the following account</p>

                    {/* Account Title */}
                    <div className="mb-4">
                      <label className="text-white/50 text-xs mb-1 block">Account Title</label>
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium">{bankDetails.accountTitle}</span>
                        <button
                          onClick={() => copyToClipboard(bankDetails.accountTitle, "title")}
                          className="p-2 rounded-lg backdrop-blur-xl bg-white/5 hover:bg-white/10 transition-colors"
                          title="Copy to clipboard"
                        >
                          {copiedField === "title" ? (
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          ) : (
                            <Copy className="w-4 h-4 text-white/60" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* IBAN */}
                    <div className="mb-4">
                      <label className="text-white/50 text-xs mb-1 block">IBAN</label>
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium font-mono">{bankDetails.iban}</span>
                        <button
                          onClick={() => copyToClipboard(bankDetails.iban, "iban")}
                          className="p-2 rounded-lg backdrop-blur-xl bg-white/5 hover:bg-white/10 transition-colors"
                          title="Copy to clipboard"
                        >
                          {copiedField === "iban" ? (
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          ) : (
                            <Copy className="w-4 h-4 text-white/60" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Account Number */}
                    <div>
                      <label className="text-white/50 text-xs mb-1 block">Account Number</label>
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium font-mono">{bankDetails.accountNumber}</span>
                        <button
                          onClick={() => copyToClipboard(bankDetails.accountNumber, "account")}
                          className="p-2 rounded-lg backdrop-blur-xl bg-white/5 hover:bg-white/10 transition-colors"
                          title="Copy to clipboard"
                        >
                          {copiedField === "account" ? (
                            <CheckCircle className="w-4 h-4 text-green-400" />
                          ) : (
                            <Copy className="w-4 h-4 text-white/60" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-white/50 text-center">
                    After payment, please send your receipt to verify your subscription
                  </p>
                </div>
              </motion.div>
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
