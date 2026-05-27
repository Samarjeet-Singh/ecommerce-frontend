"use client";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

interface AddToCartButtonProps {
  productId: string;
  name: string;
  price: string;
  category: string;
  icon?: string;
  className?: string;
  style?: React.CSSProperties;
  label?: string;
}

export default function AddToCartButton({
  productId,
  name,
  price,
  category,
  icon = "📦",
  className = "",
  style,
  label = "Add to Bag",
}: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleClick() {
    if (!user) {
      router.push("/login");
      return;
    }

    setStatus("loading");
    const result = await addToCart({ productId, name, price, category, icon });

    if (result.success) {
      setStatus("success");
      setMessage(result.message);
      setTimeout(() => setStatus("idle"), 2200);
    } else {
      setStatus("error");
      setMessage(result.message);
      setTimeout(() => setStatus("idle"), 3000);
    }
  }

  const isLoading = status === "loading";
  const isSuccess = status === "success";
  const isError = status === "error";

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button
        onClick={handleClick}
        disabled={isLoading}
        className={`atc-btn ${isSuccess ? "atc-success" : ""} ${isError ? "atc-error" : ""} ${isLoading ? "atc-loading" : ""} ${className}`}
        style={style}
        aria-label={`${label}: ${name}`}
      >
        {isLoading && <span className="atc-spinner" />}
        {isSuccess && <span className="atc-check">✓</span>}
        {isError && <span>⚠</span>}
        <span className="atc-label">
          {isLoading ? "Adding…" : isSuccess ? "Added to Bag!" : isError ? "Try again" : label}
        </span>
      </button>

      {(isSuccess || isError) && (
        <div className={`atc-toast ${isSuccess ? "atc-toast-success" : "atc-toast-error"}`}>
          {message}
        </div>
      )}

      <style>{`
        .atc-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 22px;
          background: #0071e3;
          color: #fff;
          border: none;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
          white-space: nowrap;
          box-shadow: 0 2px 8px rgba(0,113,227,0.25);
          font-family: inherit;
          letter-spacing: 0.01em;
        }
        .atc-btn:hover:not(:disabled) {
          background: #005bb5;
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(0,113,227,0.38);
        }
        .atc-btn:active:not(:disabled) { transform: translateY(0); }
        .atc-loading { opacity: 0.75; cursor: not-allowed; }
        .atc-success {
          background: #30d158 !important;
          box-shadow: 0 4px 16px rgba(48,209,88,0.35) !important;
        }
        .atc-error {
          background: #ff3b30 !important;
          box-shadow: 0 4px 16px rgba(255,59,48,0.3) !important;
        }
        .atc-spinner {
          display: inline-block;
          width: 14px; height: 14px;
          border: 2px solid rgba(255,255,255,0.4);
          border-top-color: #fff;
          border-radius: 50%;
          animation: atcSpin 0.7s linear infinite;
          flex-shrink: 0;
        }
        @keyframes atcSpin { to { transform: rotate(360deg); } }
        .atc-check {
          font-style: normal;
          font-weight: 700;
          animation: atcPop 0.3s cubic-bezier(0.34,1.56,0.64,1);
        }
        @keyframes atcPop {
          from { transform: scale(0); }
          to   { transform: scale(1); }
        }
        .atc-label { transition: all 0.2s; }

        
        .atc-toast {
          position: absolute;
          bottom: calc(100% + 10px);
          left: 50%;
          transform: translateX(-50%);
          white-space: nowrap;
          padding: 8px 14px;
          border-radius: 10px;
          font-size: 12px;
          font-weight: 600;
          pointer-events: none;
          z-index: 100;
          animation: atcToast 0.3s cubic-bezier(0.34,1.56,0.64,1);
          box-shadow: 0 4px 16px rgba(0,0,0,0.15);
        }
        .atc-toast-success {
          background: #30d158; color: #fff;
        }
        .atc-toast-error {
          background: #ff3b30; color: #fff;
        }
        @keyframes atcToast {
          from { opacity: 0; transform: translateX(-50%) translateY(8px) scale(0.9); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
