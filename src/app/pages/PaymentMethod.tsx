import { motion } from "motion/react";
import { Copy, CheckCircle, CreditCard, ShieldCheck } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { useState } from "react";

export function PaymentMethod() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const bankDetails = {
    accountTitle: "EON Podcasts (Pvt) Ltd",
    iban: "PK36HABB0022950123456789",
    accountNumber: "0022950123456789",
    bankName: "Habib Bank Limited",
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
            scale: [1, 1.3, 1],
            opacity: [0.25, 0.45, 0.25],
            rotate: [0, 180, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute top-1/4 right-0 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, -180, 0],
          }}
          transition={{ duration: 30, repeat: Infinity }}
          className="absolute bottom-1/4 left-0 w-[800px] h-[800px] rounded-full bg-gradient-to-tr from-cyan-500/30 to-blue-500/30 blur-3xl"
        />
      </div>

      <div className="relative py-24 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl bg-white/5 border border-white/10 mb-6">
              <ShieldCheck className="w-5 h-5 text-green-400" />
              <span className="text-white/80 text-sm">Secure Payment</span>
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">Payment Method</h1>
            <p className="text-xl text-white/60">
              Choose your preferred payment method to complete your purchase
            </p>
          </motion.div>

          {/* Payment Container */}
          <GlassCard className="p-10">
            {/* Step 1: WhatsApp Payment */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-10"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full backdrop-blur-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <span className="text-white font-bold">1</span>
                </div>
                <h2 className="text-2xl font-bold text-white">Buy via WhatsApp</h2>
              </div>
              <p className="text-white/60 mb-6 ml-13">
                Send us a message on WhatsApp to complete your order with our team
              </p>
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl backdrop-blur-xl bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold hover:shadow-2xl hover:shadow-green-500/30 transition-all hover:scale-105"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Contact on WhatsApp
              </a>
            </motion.div>

            <div className="relative my-10">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-4 backdrop-blur-xl bg-[#0a0a0f] text-white/60">OR</span>
              </div>
            </div>

            {/* Step 2: Payment Instructions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-10"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full backdrop-blur-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <span className="text-white font-bold">2</span>
                </div>
                <h2 className="text-2xl font-bold text-white">Direct Bank Transfer</h2>
              </div>
              <p className="text-white/60 mb-6 ml-13">
                Follow these simple steps to complete your payment
              </p>
              <div className="space-y-4 ml-13">
                {[
                  "Transfer the amount to the bank account below",
                  "Take a screenshot of your payment receipt",
                  "Send the receipt via WhatsApp or Email",
                  "Wait for confirmation (usually within 2 hours)",
                  "Receive your order confirmation and tracking details",
                ].map((instruction, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-white text-xs">{index + 1}</span>
                    </div>
                    <p className="text-white/70">{instruction}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Step 3: Bank Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full backdrop-blur-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <span className="text-white font-bold">3</span>
                </div>
                <h2 className="text-2xl font-bold text-white">Bank Account Details</h2>
              </div>

              {/* Bank Card */}
              <div className="ml-13">
                <div className="p-8 rounded-3xl backdrop-blur-xl bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-cyan-500/20 border border-white/20 relative overflow-hidden">
                  {/* Card Decoration */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-2xl" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-white/10 to-transparent rounded-full blur-2xl" />

                  <div className="relative">
                    <div className="flex items-center gap-3 mb-8">
                      <CreditCard className="w-8 h-8 text-white" />
                      <span className="text-white/60 text-sm">{bankDetails.bankName}</span>
                    </div>

                    {/* Account Title */}
                    <div className="mb-6">
                      <label className="text-white/50 text-xs mb-2 block uppercase tracking-wider">
                        Account Title
                      </label>
                      <div className="flex items-center justify-between">
                        <span className="text-white text-lg font-semibold">
                          {bankDetails.accountTitle}
                        </span>
                        <button
                          onClick={() => copyToClipboard(bankDetails.accountTitle, "title")}
                          className="p-2.5 rounded-lg backdrop-blur-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/20"
                          title="Copy to clipboard"
                        >
                          {copiedField === "title" ? (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          ) : (
                            <Copy className="w-5 h-5 text-white/80" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* IBAN */}
                    <div className="mb-6">
                      <label className="text-white/50 text-xs mb-2 block uppercase tracking-wider">
                        IBAN
                      </label>
                      <div className="flex items-center justify-between">
                        <span className="text-white text-lg font-mono tracking-wide">
                          {bankDetails.iban}
                        </span>
                        <button
                          onClick={() => copyToClipboard(bankDetails.iban, "iban")}
                          className="p-2.5 rounded-lg backdrop-blur-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/20"
                          title="Copy to clipboard"
                        >
                          {copiedField === "iban" ? (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          ) : (
                            <Copy className="w-5 h-5 text-white/80" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Account Number */}
                    <div>
                      <label className="text-white/50 text-xs mb-2 block uppercase tracking-wider">
                        Account Number
                      </label>
                      <div className="flex items-center justify-between">
                        <span className="text-white text-lg font-mono tracking-wide">
                          {bankDetails.accountNumber}
                        </span>
                        <button
                          onClick={() => copyToClipboard(bankDetails.accountNumber, "account")}
                          className="p-2.5 rounded-lg backdrop-blur-xl bg-white/10 hover:bg-white/20 transition-colors border border-white/20"
                          title="Copy to clipboard"
                        >
                          {copiedField === "account" ? (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          ) : (
                            <Copy className="w-5 h-5 text-white/80" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="mt-8 p-6 rounded-xl backdrop-blur-xl bg-white/5 border border-white/10">
                  <p className="text-white/60 text-sm mb-3">
                    After making the payment, please send your receipt to:
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-white/50 text-sm">WhatsApp:</span>
                      <a
                        href="https://wa.me/923001234567"
                        className="text-white hover:text-white/80 transition-colors"
                      >
                        +92 300 1234567
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-white/50 text-sm">Email:</span>
                      <a
                        href="mailto:payments@eonpodcasts.com"
                        className="text-white hover:text-white/80 transition-colors"
                      >
                        payments@eonpodcasts.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </GlassCard>

          {/* Security Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8"
          >
            <GlassCard className="p-6 bg-green-500/5 border-green-500/20">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-white font-semibold mb-2">Secure & Verified</h3>
                  <p className="text-white/60 text-sm">
                    All transactions are verified and secure. Your personal information
                    is protected and never shared with third parties.
                  </p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
