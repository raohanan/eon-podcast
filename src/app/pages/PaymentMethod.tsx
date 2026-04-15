import { motion, AnimatePresence } from "motion/react";
import {
  Lock,
  Copy,
  CheckCircle,
  Shield,
  ShieldCheck,
  Landmark,
  Upload,
  FileCheck,
  MessageCircle,
} from "lucide-react";
import { useState, useRef } from "react";
import "./PaymentMethod.css";

/* ── WhatsApp SVG ── */
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);


/* ── Bank Details Data ── */
const bankDetails = {
  bankName: "Habib Bank Limited (HBL)",
  accountTitle: "EON Podcasts (Pvt) Ltd",
  iban: "PK36HABB0022950123456789",
  accountNumber: "0022950123456789",
};

type PayMethod = "whatsapp" | "bank";


/* ── Component ── */
export function PaymentMethod() {
  const [method, setMethod] = useState<PayMethod>("whatsapp");
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setUploadedFile(file.name);
  };

  return (
    <div className="pay-page">
      {/* Midnight Ambient */}
      <div className="pay-page__ambient">
        <div className="pay-page__glow" />
        <div className="pay-page__glow pay-page__glow--2" />
      </div>


      {/* ================================================================
          SECURE HEADER
          ================================================================ */}
      <header className="pay-header">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="pay-header__lock">
            <Lock />
          </div>
          <h1 className="pay-header__title">Secure Checkout</h1>
          <p className="pay-header__sub">
            Choose your preferred concierge payment method
          </p>
        </motion.div>
      </header>


      {/* ================================================================
          PAYMENT METHOD TOGGLES
          ================================================================ */}
      <div className="pay-toggles">
        {/* WhatsApp Toggle */}
        <motion.div
          className={`pay-toggle pay-toggle--whatsapp ${
            method === "whatsapp" ? "pay-toggle--active" : ""
          }`}
          onClick={() => setMethod("whatsapp")}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="pay-toggle__dot" />
          <div className="pay-toggle__icon">
            <WhatsAppIcon />
          </div>
          <div className="pay-toggle__name">WhatsApp</div>
          <div className="pay-toggle__desc">Instant Checkout via Concierge</div>
        </motion.div>

        {/* Bank Toggle */}
        <motion.div
          className={`pay-toggle pay-toggle--bank ${
            method === "bank" ? "pay-toggle--active" : ""
          }`}
          onClick={() => setMethod("bank")}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="pay-toggle__dot" />
          <div className="pay-toggle__icon">
            <Landmark />
          </div>
          <div className="pay-toggle__name">Bank Transfer</div>
          <div className="pay-toggle__desc">Direct Bank Deposit</div>
        </motion.div>
      </div>


      {/* ================================================================
          DYNAMIC INSTRUCTION AREA
          ================================================================ */}
      <section className="pay-details">
        <AnimatePresence mode="wait">
          {method === "bank" ? (
            <motion.div
              key="bank"
              className="pay-details__panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <div className="pay-details__shine" />

              {/* Digital Credit Card */}
              <div className="pay-bank-card">
                <div className="pay-bank-card__shimmer" />

                <div className="pay-bank-card__top">
                  <span className="pay-bank-card__bank-name">
                    {bankDetails.bankName}
                  </span>
                  <span className="pay-bank-card__secure">
                    <Shield /> Verified
                  </span>
                </div>

                {/* Account Title */}
                <div className="pay-bank-field">
                  <div className="pay-bank-field__label">Account Title</div>
                  <div className="pay-bank-field__row">
                    <span className="pay-bank-field__value pay-bank-field__value--title">
                      {bankDetails.accountTitle}
                    </span>
                    <button
                      className={`pay-copy-btn ${
                        copiedField === "title" ? "pay-copy-btn--copied" : ""
                      }`}
                      onClick={() =>
                        copyToClipboard(bankDetails.accountTitle, "title")
                      }
                      title="Copy"
                    >
                      {copiedField === "title" ? (
                        <CheckCircle />
                      ) : (
                        <Copy />
                      )}
                    </button>
                  </div>
                </div>

                {/* IBAN */}
                <div className="pay-bank-field">
                  <div className="pay-bank-field__label">IBAN</div>
                  <div className="pay-bank-field__row">
                    <span className="pay-bank-field__value">
                      {bankDetails.iban}
                    </span>
                    <button
                      className={`pay-copy-btn ${
                        copiedField === "iban" ? "pay-copy-btn--copied" : ""
                      }`}
                      onClick={() =>
                        copyToClipboard(bankDetails.iban, "iban")
                      }
                      title="Copy"
                    >
                      {copiedField === "iban" ? (
                        <CheckCircle />
                      ) : (
                        <Copy />
                      )}
                    </button>
                  </div>
                </div>

                {/* Account Number */}
                <div className="pay-bank-field">
                  <div className="pay-bank-field__label">Account Number</div>
                  <div className="pay-bank-field__row">
                    <span className="pay-bank-field__value">
                      {bankDetails.accountNumber}
                    </span>
                    <button
                      className={`pay-copy-btn ${
                        copiedField === "account" ? "pay-copy-btn--copied" : ""
                      }`}
                      onClick={() =>
                        copyToClipboard(bankDetails.accountNumber, "account")
                      }
                      title="Copy"
                    >
                      {copiedField === "account" ? (
                        <CheckCircle />
                      ) : (
                        <Copy />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Upload Proof */}
              <div className="pay-upload">
                <div className="pay-upload__label">
                  Upload Screenshot of Receipt
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleFileUpload}
                />

                {uploadedFile ? (
                  <div className="pay-upload__file">
                    <FileCheck />
                    {uploadedFile}
                  </div>
                ) : (
                  <div
                    className="pay-upload__zone"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <div className="pay-upload__icon">
                      <Upload />
                    </div>
                    <div className="pay-upload__text">
                      <strong>Click to upload</strong> or drag & drop
                    </div>
                    <div className="pay-upload__hint">
                      PNG, JPG up to 5MB
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="whatsapp"
              className="pay-details__panel"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <div className="pay-details__shine" />

              <p className="pay-whatsapp__desc">
                Our concierge team is available to assist you with a seamless
                checkout experience. Simply open a chat and share your order
                details — we'll handle the rest.
              </p>

              <a
                href="https://wa.me/923001234567?text=Hi%2C%20I%20would%20like%20to%20place%20an%20order"
                target="_blank"
                rel="noopener noreferrer"
                className="pay-whatsapp__btn"
              >
                <WhatsAppIcon />
                Open WhatsApp Chat
              </a>

              <div className="pay-whatsapp__steps">
                <div className="pay-whatsapp__step">
                  <span className="pay-whatsapp__step-num">1</span>
                  Open chat with our concierge team
                </div>
                <div className="pay-whatsapp__step">
                  <span className="pay-whatsapp__step-num">2</span>
                  Share your order details and preference
                </div>
                <div className="pay-whatsapp__step">
                  <span className="pay-whatsapp__step-num">3</span>
                  Complete payment securely via guided transfer
                </div>
                <div className="pay-whatsapp__step">
                  <span className="pay-whatsapp__step-num">4</span>
                  Receive instant confirmation & tracking
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>


      {/* ================================================================
          SECURITY NOTICE
          ================================================================ */}
      <section className="pay-security">
        <motion.div
          className="pay-security__card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="pay-security__icon">
            <ShieldCheck />
          </div>
          <div>
            <div className="pay-security__title">Secure & Verified</div>
            <div className="pay-security__desc">
              All transactions are verified by our team. Your personal
              information is protected and never shared with third parties.
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
