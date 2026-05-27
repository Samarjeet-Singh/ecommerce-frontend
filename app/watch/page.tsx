"use client";
import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "../components/AddToCartButton";

export default function WatchPage() {
  const models = [
    {
      id: "apple-watch-series-11",
      name: "Apple Watch Series 11",
      highlight: "Thinnest design yet. Biggest screen ever.",
      features: ["Always-On Retina display", "ECG, Blood Oxygen & Temperature sensors", "Sleep Apnea notifications", "Up to 18 hours battery life"],
      price: "$399",
      imgSrc: "/apple_watch_bento.png",
      popular: true,
      bgClass: "bg-zinc-50 dark:bg-zinc-950",
    },
    {
      id: "apple-watch-ultra-3",
      name: "Apple Watch Ultra 3",
      highlight: "Rugged and ready. Peak titanium endurance.",
      features: ["Brightest display (3000 nits)", "Dual-frequency GPS & Depth gauge", "Siren and Action button", "Up to 36 hours normal battery life"],
      price: "$799",
      imgSrc: "/apple_watch_ultra_3_hero.png",
      popular: false,
      bgClass: "bg-orange-50/10 dark:bg-orange-950/10 border border-orange-500/20",
    },
    {
      id: "apple-watch-se",
      name: "Apple Watch SE",
      highlight: "Heavy on features. Light on price.",
      features: ["Retina display (up to 1000 nits)", "Heart rate & Cycle tracking", "High and low heart rate notifications", "Up to 18 hours battery life"],
      price: "$249",
      imgSrc: "/apple_watch_bento.png",
      popular: false,
      bgClass: "bg-zinc-100 dark:bg-zinc-900/50",
    },
  ];

  return (
    <div className="w-full min-h-screen py-10">
      <div className="apple-nav-container">
        {}
        <section className="text-center mt-10 mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-3 block">WATCH</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
            Apple Watch
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto">
            The ultimate device for a healthy life. Packed with metrics, connectivity, and style.
          </p>
        </section>

        {}
        <section className="apple-hero apple-bg-black apple-text-white rounded-3xl p-10 md:p-20 mb-20 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-md">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-400 mb-2 block">FOR ULTRA ATHLETES</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Watch Ultra 3</h2>
            <p className="text-zinc-400 mb-6 text-lg">
              Forged in aerospace-grade titanium with precision dual-frequency GPS, a built-in siren, and a custom programmable orange Action button.
            </p>
            <div className="flex gap-4 flex-wrap">
              <AddToCartButton productId="apple-watch-ultra-3" name="Apple Watch Ultra 3" price="$799" category="Watch" icon="/apple_watch_ultra_3_hero.png" />
              <Link href="/store" className="apple-btn-secondary" style={{ color: "white", borderColor: "white" }}>Explore straps</Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center h-[340px] relative">
            <Image src="/apple_watch_ultra_3_hero.png" alt="Apple Watch Ultra 3" fill className="object-contain" />
          </div>
        </section>

        {}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight text-center">Which Apple Watch is right for you?</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {models.map((watch) => (
              <div
                key={watch.name}
                className={`apple-card-panel ${watch.popular ? "popular-card" : ""} rounded-3xl p-8 flex flex-col justify-between`}
              >
                <div>
                  <div className="w-full h-48 relative mb-6 rounded-2xl overflow-hidden bg-zinc-100/50 dark:bg-zinc-800/10 flex items-center justify-center p-4">
                    <Image src={watch.imgSrc} alt={watch.name} fill className="object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">{watch.name}</h3>
                  <p className="text-sm text-gray-500 mb-8">{watch.highlight}</p>

                  <ul className="space-y-4 mb-8">
                    {watch.features.map((feat, i) => (
                      <li key={i} className="text-xs font-semibold flex items-center gap-2">
                        <span className="text-orange-500">●</span> {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-xl font-bold mb-4">From {watch.price}</div>
                  <div className="flex flex-col gap-2">
                    <AddToCartButton
                      productId={watch.id}
                      name={watch.name}
                      price={watch.price}
                      category="Watch"
                      icon={watch.imgSrc}
                      className="w-full justify-center"
                    />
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
