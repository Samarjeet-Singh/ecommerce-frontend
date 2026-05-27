"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const { user, logout } = useAuth();
  const { totalCount } = useCart();
  const router = useRouter();

  useEffect(() => {
    const savedTheme = localStorage.getItem("apple-theme");
    if (savedTheme === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark-theme");
    } else {
      setIsDark(true);
      document.documentElement.classList.add("dark-theme");
      if (!savedTheme) localStorage.setItem("apple-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark-theme");
      localStorage.setItem("apple-theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark-theme");
      localStorage.setItem("apple-theme", "dark");
      setIsDark(true);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push("/");
    router.refresh();
  };

  const navItems = [
    { name: "Store", href: "/store" },
    { name: "Mac", href: "/mac" },
    { name: "iPad", href: "/ipad" },
    { name: "iPhone", href: "/iphone" },
    { name: "Watch", href: "/watch" },
    { name: "Vision", href: "/vision" },
    { name: "AirPods", href: "/airpods" },
    { name: "TV & Home", href: "/tv-home" },
    { name: "Entertainment", href: "/entertainment" },
    { name: "Accessories", href: "/accessories" },
    { name: "Support", href: "/support" },
  ];

  return (
    <nav className="apple-nav">
      <div className="apple-nav-container">
        <ul className="apple-nav-list">
          {}
          <li>
            <Link href="/" className="apple-nav-link apple-logo-icon" aria-label="Apple Home">
              <svg viewBox="-1.5 0 17 18">
                <path d="M8.88 2.05c.57-.73.96-1.65.85-2.58-1.01.04-2.04.59-2.65 1.35-.55.66-.99 1.62-.85 2.53 1.11.08 2.07-.56 2.65-1.3zM9.46 3.12c-1.42 0-2.68.91-3.35.91-.65 0-1.74-.84-2.91-.82-1.51.02-2.91.88-3.68 2.22-1.57 2.72-.4 6.74 1.13 8.94.75 1.08 1.62 2.29 2.8 2.25 1.14-.04 1.58-.74 2.96-.74 1.37 0 1.78.74 2.98.72 1.21-.02 1.98-1.12 2.73-2.22.86-1.26 1.21-2.48 1.23-2.54-.03-.01-2.38-.91-2.41-3.63-.02-2.27 1.85-3.36 1.94-3.41-1.07-1.56-2.73-1.77-3.34-1.84z" />
              </svg>
            </Link>
          </li>

          {}
          {navItems.map((item) => (
            <li key={item.name} className="apple-nav-item hidden-mobile">
              <Link href={item.href} className="apple-nav-link">
                {item.name}
              </Link>
            </li>
          ))}

          {}
          <li>
            <button onClick={toggleTheme} className="apple-nav-link" aria-label="Toggle Theme" style={{ fontSize: "14px" }}>
              {isDark ? "☀️" : "🌙"}
            </button>
          </li>

          {}
          {user ? (
            <>
              <li className="hidden-mobile">
                <span className="apple-nav-link" style={{ opacity: 1, cursor: "default" }}>
                  👤 {user.fullname.split(" ")[0]}
                </span>
              </li>
              <li className="hidden-mobile">
                <button onClick={handleLogout} className="apple-nav-link" style={{ color: "#ff3b30" }}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="hidden-mobile">
                <Link href="/login" className="apple-nav-link font-medium">Login</Link>
              </li>
              <li className="hidden-mobile">
                <Link href="/signup" className="apple-nav-link font-medium">Sign Up</Link>
              </li>
            </>
          )}

          {}
          <li>
            <button className="apple-nav-link" aria-label="Search">
              <svg viewBox="0 0 15 15" className="apple-icon">
                <path d="M14.65 13.94l-3.95-3.95A5.43 5.43 0 0012 6.5a5.5 5.5 0 10-5.5 5.5 5.43 5.43 0 003.49-1.3l3.95 3.95a.5.5 0 00.71-.71zM6.5 11A4.5 4.5 0 1111 6.5 4.5 4.5 0 016.5 11z" />
              </svg>
            </button>
          </li>

          {}
          <li style={{ position: "relative" }}>
            <Link href="/cart" className="apple-nav-link" aria-label="Shopping Bag" style={{ position: "relative", display: "inline-flex" }}>
              <svg viewBox="0 0 15 15" className="apple-icon">
                <path d="M11 3.5V3a3.5 3.5 0 00-7 0v.5H1v11h13V3.5h-3zm-6-.5a2.5 2.5 0 015 0v.5H5V3zm8 10.5H2V4.5h11v9z" />
              </svg>
              {totalCount > 0 && (
                <span style={{
                  position: "absolute",
                  top: "-6px",
                  right: "-8px",
                  background: "#0071e3",
                  color: "#fff",
                  borderRadius: "50%",
                  fontSize: "9px",
                  fontWeight: 700,
                  width: "16px",
                  height: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  lineHeight: 1,
                }}>
                  {totalCount > 99 ? "99+" : totalCount}
                </span>
              )}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
