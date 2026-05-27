import Image from "next/image";

const addItem = () => {
  console.log("Item added to cart");

}

export default function Home() {
  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">LUVIX</div>
        <nav className="nav-links">
          <button className="menu-button" aria-label="Open menu">
            ☰
          </button>
          <span>Search</span>
          <span>🔍</span>
          <a href="#cart" className="cart-link" aria-label="View cart">
            🛍️
          </a>
        </nav>
      </header>

      <main className="hero-section">
        <div className="hero-media">
          <Image
            src="/banner.png"
            alt="AirPods Pro"
            fill
            sizes="100vw"
            loading="eager"
            className="hero-image"
          />
          <div className="hero-overlay" />

          <div className="bannertext">
            <p className="eyebrow">Premium Audio</p>
            <h1>
              AirPods <span className="Pro">Pro</span>
              <br />
              2nd Gen
            </h1>
            <p className="banner-copy">
              Discover immersive sound, Active Noise Cancellation, and a sleek design built to move with you.
            </p>
            <button className="shopnow">SHOP NOW</button>
          </div>
        </div>
      </main>

      <section className="features-section" id="cart">
        <div className="features-container">
          <div className="features-grid features-left">
            <div className="feature-card">
              <h2>Next-Gen Chip Performance</h2>
              <p>Experience unmatched speed and efficiency with our Next-Gen Chip. High-performance tasks.</p>
            </div>
            <div className="feature-card">
              <h2>Tailored Sound Delivery</h2>
              <p>Immerse yourself in audio crafted just for you with Tailored Sound Delivery.</p>
            </div>
          </div>

          <div className="features-center">
            <Image
              src="/image.png"
              alt="AirPods Pro Features"
              width={400}
              height={500}
              priority
              className="feature-image"
            />
          </div>

          <div className="features-grid features-right">
            <div className="feature-card">
              <h2>Intuitive Touch Interface</h2>
              <p>Navigate effortlessly with our Intuitive Touch Interface. Designed for smooth control.</p>
            </div>
            <div className="feature-card">
              <h2>Adaptive Noise Cancellation</h2>
              <p>Block out distractions and focus on what matters with Adaptive Noise Cancellation.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="journey-section">
        <h2 className="journey-title">Your Sound Journey Begins Here</h2>
        <div className="journey-container">
        </div>
      </section>

      <img src="qwerty.png" alt="qwerty" />
      <div className="ip" style={{display:"flex", justifyContent:"center"}}>

      <img src="ip54.png" alt="IP54 Rating" style={{backgroundPosition:"center"}} />
      </div>

      <section className="products-section">
        <h2 className="products-title">Our Premium Collection</h2>
        <div className="products-grid">
          <div className="product-card">
            <h3>Ultimate Wireless Audio Experience</h3>
            <p>Enjoy crystal-clear sound, smart connectivity, and all-day comfort. Perfect for calls, music,</p>
          </div>
          <div className="product-card">
            <h3>Premium Sound, No Wires</h3>
            <p>Immerse yourself in rich, dynamic audio. Fast pairing, adaptive sound, and lightweight design.</p>
          </div>
          <div className="product-card">
            <h3>Next-Level Wireless Earbuds</h3>
            <p>Fast pairing, adaptive sound, and ergonomic design deliver unmatched comfort and</p>
          </div>

          
          
        </div>
      </section>
      <div className="cart">
            <img src="airpods.png" alt="airpods" style={{borderRadius:"20px"}} />
              <div className="product-details">
                
              <h3>AirPods Pro</h3>
              <p>Experience the ultimate wireless audio with AirPods Pro. Featuring Active Noise Cancellation, immersive sound, and a comfortable fit for all-day wear.</p>
              <h4>
              $249.00
              </h4>

              <p>Quantity: <span className="counter">1</span></p>
            <button className="addtocart">Add to Cart</button>
              </div>

          </div>


          <a href="/products">See All Products</a>


    </div>
  );
}
