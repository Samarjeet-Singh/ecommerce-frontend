"use client";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { items, totalCount, loading, removeFromCart, updateQuantity, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const subtotal = items.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, ""));
    return sum + (isNaN(price) ? 0 : price * item.quantity);
  }, 0);

  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (!user) {
    return (
      <div className="cart-page">
        <div className="cart-empty-state">
          <div className="cart-empty-icon">🛍️</div>
          <h1 className="cart-empty-title">Your bag is waiting</h1>
          <p className="cart-empty-sub">Sign in to view your saved items and continue shopping.</p>
          <div className="cart-empty-actions">
            <Link href="/login" className="cart-signin-btn">Sign In</Link>
            <Link href="/store" className="cart-browse-btn">Browse Store</Link>
          </div>
        </div>
        <style>{cartStyles}</style>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="cart-page">
        <div className="cart-loading">
          <div className="cart-loading-spinner" />
          <p>Loading your bag…</p>
        </div>
        <style>{cartStyles}</style>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty-state">
          <div className="cart-empty-icon">🛒</div>
          <h1 className="cart-empty-title">Your bag is empty</h1>
          <p className="cart-empty-sub">Looks like you haven't added anything yet. Start exploring.</p>
          <div className="cart-empty-actions">
            <Link href="/store" className="cart-signin-btn">Shop Now</Link>
            <Link href="/" className="cart-browse-btn">Go Home</Link>
          </div>
        </div>
        <style>{cartStyles}</style>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        {}
        <div className="cart-header">
          <div>
            <h1 className="cart-title">My Bag</h1>
            <p className="cart-subtitle">{totalCount} {totalCount === 1 ? "item" : "items"} • Saved for {user.fullname}</p>
          </div>
          <button onClick={clearCart} className="cart-clear-btn" title="Clear bag">
            🗑 Clear All
          </button>
        </div>

        <div className="cart-layout">
          {}
          <div className="cart-items-list">
            {items.map((item) => {
              const price = parseFloat(item.price.replace(/[^0-9.]/g, ""));
              const itemTotal = isNaN(price) ? 0 : price * item.quantity;

              return (
                <div key={item.productId} className="cart-item-card">
                  <div className="cart-item-icon-wrap">
                    <span className="cart-item-emoji">{item.icon}</span>
                  </div>

                  <div className="cart-item-details">
                    <div className="cart-item-top">
                      <div>
                        <h3 className="cart-item-name">{item.name}</h3>
                        <span className="cart-item-category">{item.category}</span>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="cart-item-remove"
                        title="Remove item"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="cart-item-bottom">
                      <div className="cart-qty-control">
                        <button
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          −
                        </button>
                        <span className="cart-qty-value">{item.quantity}</span>
                        <button
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <div className="cart-item-pricing">
                        <span className="cart-item-unit-price">{item.price} each</span>
                        <span className="cart-item-total">${itemTotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {}
          <div className="cart-summary">
            <div className="cart-summary-card">
              <h2 className="cart-summary-title">Order Summary</h2>

              <div className="cart-summary-rows">
                <div className="cart-summary-row">
                  <span>Subtotal ({totalCount} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="cart-summary-row">
                  <span>Shipping</span>
                  <span className="cart-free">FREE</span>
                </div>
                <div className="cart-summary-row">
                  <span>Estimated Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="cart-summary-divider" />
                <div className="cart-summary-row cart-summary-total">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <button className="cart-checkout-btn">
                Checkout →
              </button>

              <p className="cart-summary-note">
                🔒 Secure checkout. Free returns within 14 days.
              </p>
            </div>

            <div className="cart-promo-card">
              <span className="cart-promo-icon">🎁</span>
              <div>
                <p className="cart-promo-title">Apple Gift Card?</p>
                <p className="cart-promo-sub">Enter your code at checkout.</p>
              </div>
            </div>

            <Link href="/store" className="cart-continue-link">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      <style>{cartStyles}</style>
    </div>
  );
}

const cartStyles = `
  .cart-page {
    min-height: 100vh;
    background: var(--apple-bg);
    padding: 80px 16px 60px;
  }
  .cart-container {
    max-width: 1100px;
    margin: 0 auto;
  }

  
  .cart-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 32px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--apple-border);
  }
  .cart-title {
    font-size: 2.8rem;
    font-weight: 700;
    letter-spacing: -0.04em;
    color: var(--apple-text);
    margin: 0 0 4px;
  }
  .cart-subtitle {
    font-size: 14px;
    color: var(--apple-secondary-text);
    margin: 0;
  }
  .cart-clear-btn {
    background: transparent;
    border: 1.5px solid var(--apple-border);
    border-radius: 20px;
    padding: 8px 16px;
    color: var(--apple-secondary-text);
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s;
    display: flex; align-items: center; gap: 6px;
  }
  .cart-clear-btn:hover {
    border-color: #ff3b30;
    color: #ff3b30;
    background: rgba(255,59,48,0.06);
  }

  
  .cart-layout {
    display: grid;
    grid-template-columns: 1fr 360px;
    gap: 32px;
    align-items: start;
  }
  @media (max-width: 900px) {
    .cart-layout { grid-template-columns: 1fr; }
  }

  
  .cart-items-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .cart-item-card {
    display: flex;
    gap: 20px;
    background: var(--apple-nav-bg);
    backdrop-filter: blur(20px);
    border: 1px solid var(--apple-border);
    border-radius: 20px;
    padding: 20px 24px;
    transition: transform 0.2s, box-shadow 0.2s;
    animation: itemSlideIn 0.4s ease both;
  }
  .cart-item-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(0,0,0,0.1);
  }
  @keyframes itemSlideIn {
    from { opacity: 0; transform: translateX(-16px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  .cart-item-icon-wrap {
    flex-shrink: 0;
    width: 72px; height: 72px;
    background: linear-gradient(135deg, var(--apple-hero-light), var(--apple-border));
    border-radius: 16px;
    display: flex; align-items: center; justify-content: center;
    font-size: 36px;
  }
  .cart-item-details { flex: 1; display: flex; flex-direction: column; gap: 12px; }
  .cart-item-top { display: flex; justify-content: space-between; align-items: flex-start; }
  .cart-item-name {
    font-size: 16px; font-weight: 600; color: var(--apple-text);
    margin: 0 0 4px;
  }
  .cart-item-category {
    font-size: 12px; color: var(--apple-secondary-text);
    background: var(--apple-hero-light);
    padding: 2px 10px;
    border-radius: 99px;
  }
  .cart-item-remove {
    background: none; border: none; cursor: pointer;
    color: var(--apple-secondary-text); font-size: 14px;
    width: 28px; height: 28px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s;
  }
  .cart-item-remove:hover { background: rgba(255,59,48,0.12); color: #ff3b30; }

  .cart-item-bottom {
    display: flex; justify-content: space-between; align-items: center;
  }
  .cart-qty-control {
    display: flex; align-items: center; gap: 4px;
    background: var(--apple-hero-light);
    border-radius: 12px; padding: 4px;
  }
  .cart-qty-btn {
    width: 32px; height: 32px; border: none; border-radius: 8px;
    background: var(--apple-nav-bg);
    color: var(--apple-text);
    font-size: 18px; font-weight: 500;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: all 0.15s;
  }
  .cart-qty-btn:hover:not(:disabled) { background: #0071e3; color: #fff; }
  .cart-qty-btn:disabled { opacity: 0.3; cursor: not-allowed; }
  .cart-qty-value {
    min-width: 32px; text-align: center;
    font-size: 15px; font-weight: 600; color: var(--apple-text);
  }
  .cart-item-pricing { text-align: right; }
  .cart-item-unit-price {
    display: block; font-size: 11px; color: var(--apple-secondary-text); margin-bottom: 2px;
  }
  .cart-item-total { font-size: 17px; font-weight: 700; color: var(--apple-text); }

  
  .cart-summary { display: flex; flex-direction: column; gap: 16px; }
  .cart-summary-card {
    background: var(--apple-nav-bg);
    backdrop-filter: blur(20px);
    border: 1px solid var(--apple-border);
    border-radius: 20px;
    padding: 28px 24px;
  }
  .cart-summary-title {
    font-size: 18px; font-weight: 700; color: var(--apple-text);
    margin: 0 0 20px;
  }
  .cart-summary-rows { display: flex; flex-direction: column; gap: 12px; }
  .cart-summary-row {
    display: flex; justify-content: space-between; align-items: center;
    font-size: 14px; color: var(--apple-secondary-text);
  }
  .cart-free { color: #30d158; font-weight: 600; }
  .cart-summary-divider {
    height: 1px; background: var(--apple-border); margin: 4px 0;
  }
  .cart-summary-total {
    font-size: 17px; font-weight: 700; color: var(--apple-text);
  }
  .cart-checkout-btn {
    width: 100%; margin-top: 20px;
    padding: 16px; background: #0071e3;
    color: #fff; border: none; border-radius: 12px;
    font-size: 15px; font-weight: 700; cursor: pointer;
    transition: all 0.2s;
    box-shadow: 0 4px 16px rgba(0,113,227,0.35);
    letter-spacing: 0.01em;
  }
  .cart-checkout-btn:hover {
    background: #005bb5;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(0,113,227,0.45);
  }
  .cart-summary-note {
    text-align: center; font-size: 11px; color: var(--apple-secondary-text);
    margin: 12px 0 0;
  }

  .cart-promo-card {
    background: var(--apple-nav-bg);
    border: 1px solid var(--apple-border);
    border-radius: 16px;
    padding: 16px 20px;
    display: flex; gap: 14px; align-items: center;
  }
  .cart-promo-icon { font-size: 28px; }
  .cart-promo-title { font-size: 14px; font-weight: 600; color: var(--apple-text); margin: 0 0 2px; }
  .cart-promo-sub { font-size: 12px; color: var(--apple-secondary-text); margin: 0; }

  .cart-continue-link {
    display: block; text-align: center;
    color: #0071e3; font-size: 14px; font-weight: 600;
    text-decoration: none; padding: 8px;
    transition: opacity 0.2s;
  }
  .cart-continue-link:hover { opacity: 0.7; }

  
  .cart-empty-state, .cart-loading {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    min-height: 60vh; text-align: center; gap: 16px;
  }
  .cart-empty-icon { font-size: 72px; animation: bounce 2s ease-in-out infinite; }
  @keyframes bounce {
    0%,100% { transform: translateY(0); }
    50%      { transform: translateY(-12px); }
  }
  .cart-empty-title {
    font-size: 2rem; font-weight: 700; color: var(--apple-text); margin: 0;
  }
  .cart-empty-sub {
    font-size: 16px; color: var(--apple-secondary-text); margin: 0; max-width: 360px;
  }
  .cart-empty-actions { display: flex; gap: 12px; margin-top: 8px; }
  .cart-signin-btn {
    background: #0071e3; color: #fff; border: none; border-radius: 12px;
    padding: 12px 28px; font-size: 15px; font-weight: 700;
    text-decoration: none; transition: all 0.2s;
    box-shadow: 0 4px 16px rgba(0,113,227,0.35);
  }
  .cart-signin-btn:hover { background: #005bb5; transform: translateY(-1px); }
  .cart-browse-btn {
    background: transparent; color: var(--apple-text);
    border: 1.5px solid var(--apple-border);
    border-radius: 12px; padding: 12px 28px; font-size: 15px; font-weight: 700;
    text-decoration: none; transition: all 0.2s;
  }
  .cart-browse-btn:hover { border-color: #0071e3; color: #0071e3; }
  .cart-loading-spinner {
    width: 40px; height: 40px;
    border: 3px solid var(--apple-border);
    border-top-color: #0071e3;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
`;
