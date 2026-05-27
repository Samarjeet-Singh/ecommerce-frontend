"use client";
import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "../components/AddToCartButton";

export default function MacPage() {
  const lineup = [
    {
      id: "macbook-neo",
      name: "MacBook Neo",
      tagline: "Stunningly thin. Supercharged by M4.",
      specs: ["13.6\" or 15.3\" Liquid Retina display", "Apple M4 chip", "Up to 24GB Unified Memory", "Up to 18 hours battery life"],
      price: "$1,099",
      imgSrc: "/macbook_neo_hero.png",
      popular: true,
    },
    {
      id: "macbook-pro",
      name: "MacBook Pro",
      tagline: "A mind-blowing powerhouse for pros.",
      specs: ["14.2\" or 16.2\" Liquid XDR display", "Apple M5, M5 Pro, or M5 Max", "Up to 128GB Unified Memory", "Up to 22 hours battery life"],
      price: "$1,599",
      imgSrc: "/macbook_pro_bento.png",
      popular: false,
    },
    {
      id: "imac",
      name: "iMac",
      tagline: "Thin design. Vibrant colors. Brilliant screen.",
      specs: ["24\" 4.5K Retina display", "Apple M4 chip", "Up to 32GB Unified Memory", "Includes color-matched accessories"],
      price: "$1,299",
      imgSrc: "/macbook_neo_hero.png",
      popular: false,
    },
    {
      id: "mac-studio",
      name: "Mac Studio",
      tagline: "Compact footprint. Massive performance.",
      specs: ["Built for heavy developer workflows", "Apple M4 Max or M4 Ultra", "Up to 192GB Unified Memory", "Super-fast cooling design"],
      price: "$1,999",
      imgSrc: "/macbook_pro_bento.png",
      popular: false,
    },
  ];

  return (
    <div className="w-full min-h-screen py-10">
      <div className="apple-nav-container">
        {}
        <section className="text-center mt-10 mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-3 block">MAC</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
            MacBook & Desktop
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto">
            Supercharged by Apple silicon. Designed to make your creativity boundaryless.
          </p>
        </section>

        {}
        <section className="apple-hero apple-hero-white rounded-3xl p-10 md:p-20 mb-20 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-md">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-2 block">NEW RELEASE</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">MacBook Neo</h2>
            <p className="text-gray-500 mb-6 text-lg">
              Combining ultra-thin glassmorphic style with unbelievable battery efficiency and processing performance.
            </p>
            <div className="flex gap-4 flex-wrap">
              <AddToCartButton
                productId="macbook-neo"
                name="MacBook Neo"
                price="$1,099"
                category="Mac"
                icon="/macbook_neo_hero.png"
              />
              <Link href="/store" className="apple-btn-secondary">Learn specs ↗</Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center h-[320px] relative">
            <Image src="/macbook_neo_hero.png" alt="MacBook Neo" fill className="object-contain" />
          </div>
        </section>

        {}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight text-center">Which Mac is right for you?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {lineup.map((mac) => (
              <div
                key={mac.name}
                className={`apple-card-panel ${mac.popular ? "popular-card" : ""} rounded-3xl p-8 flex flex-col justify-between`}
              >
                <div>
                  {mac.popular && (
                    <span className="text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 px-3 py-1 rounded-full mb-4 inline-block">
                      POPULAR CHOICE
                    </span>
                  )}
                  <div className="w-full h-40 relative mb-6 rounded-2xl overflow-hidden bg-zinc-100/50 dark:bg-zinc-800/10 flex items-center justify-center p-4">
                    <Image src={mac.imgSrc} alt={mac.name} fill className="object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 mt-2">{mac.name}</h3>
                  <p className="text-sm text-gray-500 mb-6">{mac.tagline}</p>

                  <ul className="space-y-3 mb-8">
                    {mac.specs.map((spec, index) => (
                      <li key={index} className="text-xs font-medium flex items-center gap-2">
                        <span className="text-blue-500">✓</span> {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-lg font-bold mb-4">From {mac.price}</div>
                  <div className="flex flex-col gap-2">
                    <AddToCartButton
                      productId={mac.id}
                      name={mac.name}
                      price={mac.price}
                      category="Mac"
                      icon={mac.imgSrc}
                      className="w-full justify-center"
                    />
                    <Link href="/support" className="text-xs text-blue-500 text-center hover:underline">
                      View full specs
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
