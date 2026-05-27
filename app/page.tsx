import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="w-full">
      <div className="apple-top-banner">
        <span>Choose another country or region to see content specific to your location and shop online.</span>
        <div className="apple-banner-actions">
          <select className="apple-select">
            <option>India</option>
            <option>United States</option>
          </select>
          <button className="apple-continue-btn">Continue</button>
          <button className="apple-close-btn">✕</button>
        </div>
      </div>

      <main className="apple-main-content">
        <section className="apple-hero apple-hero-light pt-large">
          <div className="apple-hero-text">
            <h2 className="apple-hero-title">iPhone</h2>
            <p className="apple-hero-subtitle">Meet the latest iPhone lineup.</p>
            <div className="apple-hero-links">
              <Link href="/iphone" className="apple-btn-primary">Learn more</Link>
              <Link href="/store" className="apple-btn-secondary">Shop iPhone</Link>
            </div>
          </div>
          <div className="apple-hero-image-container">
            <Image src="/iphone_lineup.png" alt="iPhone Lineup" fill className="apple-image-contain" priority />
          </div>
        </section>

        <section className="apple-hero apple-hero-white pt-large">
          <div className="apple-hero-text">
            <h2 className="apple-hero-title">MacBook Neo</h2>
            <p className="apple-hero-subtitle">Amazing Mac. Surprising price.</p>
            <div className="apple-hero-links">
              <Link href="/mac" className="apple-btn-primary">Learn more</Link>
              <Link href="/store" className="apple-btn-secondary-blue">Buy</Link>
            </div>
          </div>
          <div className="apple-hero-image-container">
            <Image src="/macbook_neo_hand.png" alt="MacBook Neo" fill className="apple-image-contain" />
          </div>
        </section>

        <section className="apple-hero apple-hero-light pt-large apple-card-promo">
          <div className="apple-hero-image-top-container">
             <Image src="/apple_card_promo.png" alt="Apple Card and AirPods" fill className="apple-image-contain-top" />
          </div>
          <div className="apple-hero-text pb-large">
            <h2 className="apple-hero-title apple-logo-title"><svg viewBox="-1.5 0 17 18" className="apple-title-logo"><path d="M8.88 2.05c.57-.73.96-1.65.85-2.58-1.01.04-2.04.59-2.65 1.35-.55.66-.99 1.62-.85 2.53 1.11.08 2.07-.56 2.65-1.3zM9.46 3.12c-1.42 0-2.68.91-3.35.91-.65 0-1.74-.84-2.91-.82-1.51.02-2.91.88-3.68 2.22-1.57 2.72-.4 6.74 1.13 8.94.75 1.08 1.62 2.29 2.8 2.25 1.14-.04 1.58-.74 2.96-.74 1.37 0 1.78.74 2.98.72 1.21-.02 1.98-1.12 2.73-2.22.86-1.26 1.21-2.48 1.23-2.54-.03-.01-2.38-.91-2.41-3.63-.02-2.27 1.85-3.36 1.94-3.41-1.07-1.56-2.73-1.77-3.34-1.84z"/></svg>Card</h2>
            <p className="apple-hero-subtitle-medium">Special new Apple Card and AirPods Pro 3 offer.</p>
            <p className="apple-legal-text">Limitations and spend requirements apply.¹</p>
            <div className="apple-hero-links pt-small">
              <Link href="/entertainment" className="apple-btn-primary">Learn more</Link>
            </div>
          </div>
        </section>

        <section className="apple-bento-grid">
          <div className="apple-bento-card apple-bg-black apple-text-white">
            <div className="apple-bento-text">
              <h3 className="apple-bento-title">WWDC26</h3>
              <p className="apple-bento-subtitle">Apple Worldwide Developers Conference.<br/>Join us online June 8–12.</p>
              <div className="apple-hero-links pt-small">
                <Link href="/support" className="apple-btn-primary">Learn more</Link>
              </div>
            </div>
            <div className="apple-bento-image">
              <Image src="/wwdc_logo.png" alt="WWDC26" fill className="apple-image-cover" />
            </div>
          </div>

          <div className="apple-bento-card apple-bg-light">
            <div className="apple-bento-text">
              <h3 className="apple-bento-title">Apple for College</h3>
              <p className="apple-bento-subtitle">Mac and iPad. Major in any field.</p>
              <div className="apple-hero-links pt-small">
                <Link href="/store" className="apple-btn-primary">Learn more</Link>
              </div>
            </div>
            <div className="apple-bento-image">
               <Image src="/apple_college.png" alt="College" fill className="apple-image-contain-bottom" />
            </div>
          </div>

          <div className="apple-bento-card apple-bg-lightblue">
            <div className="apple-bento-text">
              <h3 className="apple-bento-title">iPad <span className="font-italic font-light">air</span></h3>
              <p className="apple-bento-subtitle">Now supercharged by M4.</p>
              <div className="apple-hero-links pt-small">
                <Link href="/ipad" className="apple-btn-primary">Learn more</Link>
                <Link href="/store" className="apple-btn-secondary-blue">Buy</Link>
              </div>
            </div>
            <div className="apple-bento-image">
              <Image src="/ipad_air_bento.png" alt="iPad Air" fill className="apple-image-contain-bottom" />
            </div>
          </div>

          <div className="apple-bento-card apple-bg-white">
            <div className="apple-bento-text">
              <h3 className="apple-bento-title apple-logo-title-small"><svg viewBox="-1.5 0 17 18" className="apple-title-logo-small"><path d="M8.88 2.05c.57-.73.96-1.65.85-2.58-1.01.04-2.04.59-2.65 1.35-.55.66-.99 1.62-.85 2.53 1.11.08 2.07-.56 2.65-1.3zM9.46 3.12c-1.42 0-2.68.91-3.35.91-.65 0-1.74-.84-2.91-.82-1.51.02-2.91.88-3.68 2.22-1.57 2.72-.4 6.74 1.13 8.94.75 1.08 1.62 2.29 2.8 2.25 1.14-.04 1.58-.74 2.96-.74 1.37 0 1.78.74 2.98.72 1.21-.02 1.98-1.12 2.73-2.22.86-1.26 1.21-2.48 1.23-2.54-.03-.01-2.38-.91-2.41-3.63-.02-2.27 1.85-3.36 1.94-3.41-1.07-1.56-2.73-1.77-3.34-1.84z"/></svg>WATCH <span className="font-light">SERIES 11</span></h3>
              <p className="apple-bento-subtitle">The ultimate way to watch your health.</p>
              <div className="apple-hero-links pt-small">
                <Link href="/watch" className="apple-btn-primary">Learn more</Link>
                <Link href="/store" className="apple-btn-secondary-blue">Buy</Link>
              </div>
            </div>
            <div className="apple-bento-image">
              <Image src="/apple_watch_bento.png" alt="Apple Watch Series 11" fill className="apple-image-contain-bottom" />
            </div>
          </div>

          <div className="apple-bento-card apple-bg-black apple-text-white">
            <div className="apple-bento-text">
              <h3 className="apple-bento-title">MacBook Pro</h3>
              <p className="apple-bento-subtitle">Now with M5, M5 Pro, and M5 Max.</p>
              <div className="apple-hero-links pt-small">
                <Link href="/mac" className="apple-btn-primary">Learn more</Link>
                <Link href="/store" className="apple-btn-secondary-blue">Buy</Link>
              </div>
            </div>
            <div className="apple-bento-image">
               <Image src="/macbook_pro_bento.png" alt="MacBook Pro" fill className="apple-image-contain-bottom" />
            </div>
          </div>

          <div className="apple-bento-card apple-bg-white">
            <div className="apple-bento-text">
              <h3 className="apple-bento-title apple-logo-title-small"><svg viewBox="-1.5 0 17 18" className="apple-title-logo-small"><path d="M8.88 2.05c.57-.73.96-1.65.85-2.58-1.01.04-2.04.59-2.65 1.35-.55.66-.99 1.62-.85 2.53 1.11.08 2.07-.56 2.65-1.3zM9.46 3.12c-1.42 0-2.68.91-3.35.91-.65 0-1.74-.84-2.91-.82-1.51.02-2.91.88-3.68 2.22-1.57 2.72-.4 6.74 1.13 8.94.75 1.08 1.62 2.29 2.8 2.25 1.14-.04 1.58-.74 2.96-.74 1.37 0 1.78.74 2.98.72 1.21-.02 1.98-1.12 2.73-2.22.86-1.26 1.21-2.48 1.23-2.54-.03-.01-2.38-.91-2.41-3.63-.02-2.27 1.85-3.36 1.94-3.41-1.07-1.56-2.73-1.77-3.34-1.84z"/></svg>Trade In</h3>
              <p className="apple-bento-subtitle">Get up to $195-$685<br/>in credit when you trade in<br/>iPhone 13 or higher.²</p>
              <div className="apple-hero-links pt-small">
                <Link href="/store" className="apple-btn-primary">Get your estimate</Link>
              </div>
            </div>
            <div className="apple-bento-image">
               <Image src="/apple_tradein_bento.png" alt="Apple Trade In" fill className="apple-image-contain-bottom" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

