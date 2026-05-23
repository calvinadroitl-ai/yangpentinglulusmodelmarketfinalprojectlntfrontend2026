import MainLayout from "../../layouts/MainLayout";
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, ShieldCheck, ArrowLeft, CheckCircle2 } from "lucide-react";
import "./Payment.css";

function Payment() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setSubscriptionPlan, addNotification } = useApp();

  const planName = searchParams.get("plan") || "Elite Plan";

  // Plan Details lookup
  const getPlanDetails = (name) => {
    switch (name.toLowerCase()) {
      case "basic plan":
      case "basic":
        return { price: "$19", billing: "/month", desc: "Perfect for beginners exploring elite fashion talent." };
      case "premium plan":
      case "premium":
        return { price: "$149", billing: "/month", desc: "Luxury-level access for premium partnerships." };
      case "elite plan":
      case "elite":
      default:
        return { price: "$59", billing: "/month", desc: "Best for agencies and growing fashion brands." };
    }
  };

  const planDetails = getPlanDetails(planName);

  // Form States
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  // Format Card Number (adds spaces every 4 digits)
  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 16) value = value.slice(0, 16);
    const formatted = value.match(/.{1,4}/g)?.join(" ") || "";
    setCardNumber(formatted);
  };

  // Format Expiry (MM/YY)
  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setCardExpiry(value);
  };

  // Format CVV (max 3 digits)
  const handleCvvChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 3) value = value.slice(0, 3);
    setCardCvv(value);
  };

  // Form Validation
  const validateForm = () => {
    const errors = {};
    if (cardNumber.replace(/\s/g, "").length !== 16) {
      errors.cardNumber = "Must be a 16-digit card number";
    }
    if (!cardName.trim()) {
      errors.cardName = "Cardholder name is required";
    }
    const expiryRegex = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/;
    if (!expiryRegex.test(cardExpiry)) {
      errors.cardExpiry = "Expiry must be in MM/YY format";
    }
    if (cardCvv.length !== 3) {
      errors.cardCvv = "CVV must be 3 digits";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate luxury-grade checkout processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setSubscriptionPlan(planName);
      addNotification(`Upgraded to ${planName} successfully!`);
    }, 2500);
  };

  return (
    <MainLayout>
      <div className="payment-page">
        <button className="back-btn-premium" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} />
          <span>Back to Plans</span>
        </button>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="checkout-form"
              className="checkout-container"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              {/* LEFT SIDE: VISUALS & PLAN SUMMARY */}
              <div className="checkout-summary-section">
                <div className="plan-badge-highlight">SELECTED PLAN</div>
                <h1 className="selected-plan-title">{planName}</h1>
                <div className="selected-plan-price">
                  <span>{planDetails.price}</span>
                  <span className="billing-cycle">{planDetails.billing}</span>
                </div>
                <p className="selected-plan-desc">{planDetails.desc}</p>

                {/* THE DYNAMIC CREDIT CARD GRAPHIC */}
                <div className="card-graphic-wrapper">
                  <div className={`card-graphic ${isFlipped ? "flipped" : ""}`}>
                    {/* FRONT SIDE */}
                    <div className="card-front">
                      <div className="card-chip-brand">
                        <div className="card-chip"></div>
                        <CreditCard size={28} className="card-brand-icon" />
                      </div>
                      <div className="card-number-display">
                        {cardNumber || "•••• •••• •••• ••••"}
                      </div>
                      <div className="card-bottom-display">
                        <div className="card-holder-display">
                          <span>CARDHOLDER</span>
                          <p>{cardName.toUpperCase() || "YOUR NAME"}</p>
                        </div>
                        <div className="card-expiry-display">
                          <span>EXPIRES</span>
                          <p>{cardExpiry || "MM/YY"}</p>
                        </div>
                      </div>
                    </div>

                    {/* BACK SIDE */}
                    <div className="card-back">
                      <div className="card-stripe"></div>
                      <div className="card-signature-cvv">
                        <div className="card-signature-line"></div>
                        <div className="card-cvv-display">
                          <span>CVV</span>
                          <p>{cardCvv || "•••"}</p>
                        </div>
                      </div>
                      <div className="card-back-text">
                        ModelMarket Luxury Booking Network - Secure Encryption Enabled.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="secure-badge">
                  <ShieldCheck size={18} />
                  <span>256-bit Bank Grade SSL Security</span>
                </div>
              </div>

              {/* RIGHT SIDE: THE CHECKOUT FORM */}
              <div className="checkout-form-section">
                <h2>Secure Checkout</h2>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Cardholder Name</label>
                    <input
                      type="text"
                      placeholder="e.g. SOPHIA LAURENT"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      onFocus={() => setIsFlipped(false)}
                      className={formErrors.cardName ? "input-error" : ""}
                    />
                    {formErrors.cardName && <span className="error-text">{formErrors.cardName}</span>}
                  </div>

                  <div className="form-group">
                    <label>Card Number</label>
                    <input
                      type="text"
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      onFocus={() => setIsFlipped(false)}
                      className={formErrors.cardNumber ? "input-error" : ""}
                    />
                    {formErrors.cardNumber && <span className="error-text">{formErrors.cardNumber}</span>}
                  </div>

                  <div className="form-row-double">
                    <div className="form-group">
                      <label>Expiration Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={handleExpiryChange}
                        onFocus={() => setIsFlipped(false)}
                        className={formErrors.cardExpiry ? "input-error" : ""}
                      />
                      {formErrors.cardExpiry && <span className="error-text">{formErrors.cardExpiry}</span>}
                    </div>

                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        type="password"
                        placeholder="•••"
                        value={cardCvv}
                        onChange={handleCvvChange}
                        onFocus={() => setIsFlipped(true)}
                        onBlur={() => setIsFlipped(false)}
                        className={formErrors.cardCvv ? "input-error" : ""}
                      />
                      {formErrors.cardCvv && <span className="error-text">{formErrors.cardCvv}</span>}
                    </div>
                  </div>

                  <button type="submit" className="pay-submit-btn" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="spinner-loader">Processing Booking...</span>
                    ) : (
                      `Pay ${planDetails.price} Now`
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success-screen"
              className="checkout-success-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              <div className="success-icon-wrapper">
                <CheckCircle2 size={80} className="success-checkmark-icon" />
              </div>
              <h1>Subscription Confirmed!</h1>
              <p className="success-subheading">
                Thank you for your trust. You are now officially subscribed to the <strong>{planName}</strong>.
              </p>
              <div className="success-details-receipt">
                <div className="receipt-row">
                  <span>Paid Plan</span>
                  <strong>{planName}</strong>
                </div>
                <div className="receipt-row">
                  <span>Amount Paid</span>
                  <strong>{planDetails.price} / month</strong>
                </div>
                <div className="receipt-row">
                  <span>Status</span>
                  <span className="status-success-badge">ACTIVE</span>
                </div>
              </div>
              <button className="success-profile-btn" onClick={() => navigate("/profile")}>
                Go to Profile
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
}

export default Payment;
