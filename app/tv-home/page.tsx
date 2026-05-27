import Link from "next/link";

export default function TvHome() {
  const products = [
    {
      name: "Apple TV 4K",
      tagline: "The ultimate cinematic experience. Powered by A15 Bionic.",
      specs: ["High Frame Rate HDR and Dolby Vision", "Dolby Atmos immersive audio support", "Siri Remote with USB-C connector", "Acts as a Thread border router & Matter smart home hub"],
      price: "$129",
      bgClass: "bg-zinc-100 dark:bg-zinc-950",
    },
    {
      name: "HomePod",
      tagline: "Pro-tier acoustics. Deep bass. Room-filling sound.",
      specs: ["High-excursion woofer & five beamforming tweeters", "Spatial Audio support for movies and music", "Siri intelligent assistant built-in", "Sound Recognition and Temperature/Humidity sensors"],
      price: "$299",
      bgClass: "bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800",
    },
    {
      name: "HomePod mini",
      tagline: "Compact size. Unbelievable punchy sound.",
      specs: ["Full-range driver and dual passive radiators", "Intercom system between rooms", "Siri voice-activated home assistant", "Available in five gorgeous, vibrant colors"],
      price: "$99",
      bgClass: "bg-blue-50/20 dark:bg-blue-950/10 border border-blue-500/10",
    },
  ];

  return (
    <div className="w-full min-h-screen py-10">
      <div className="apple-nav-container">
        {}
        <section className="text-center mt-10 mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-red-500 mb-3 block">TV & HOME</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
            Smart Home Essentials
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto">
            Upgrade your living space with powerful cinematic screens, deep rich acoustics, and Siri control.
          </p>
        </section>

        {}
        <section className="apple-hero apple-hero-white rounded-3xl p-10 md:p-20 mb-20 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-md">
            <span className="text-xs font-bold uppercase tracking-widest text-red-500 mb-2 block">CINEMATIC HUB</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Apple TV 4K</h2>
            <p className="text-gray-500 mb-6 text-lg">
              Combines the absolute best of TV with your favorite Apple devices and services. High Frame Rate HDR makes fast action look crisp and smooth.
            </p>
            <div className="flex gap-4">
              <Link href="/store" className="apple-btn-primary">Buy</Link>
              <Link href="/store" className="apple-btn-secondary">Learn more ↗</Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center">
            {}
            <div className="flex gap-6 items-end">
              <div className="w-36 h-12 bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl relative flex items-center justify-center">
                <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">tv 4K</span>
              </div>
              <div className="w-12 h-32 bg-zinc-200 dark:bg-zinc-800 rounded-2xl border border-zinc-300 dark:border-zinc-700 shadow-2xl flex flex-col items-center justify-between p-2">
                <div className="w-8 h-8 bg-zinc-400 dark:bg-zinc-900 rounded-full flex items-center justify-center"><div className="w-2 h-2 bg-zinc-600 dark:bg-zinc-700 rounded-full"></div></div>
                <div className="w-6 h-2 bg-zinc-400 dark:bg-zinc-900 rounded-full"></div>
                <div className="w-6 h-2 bg-zinc-400 dark:bg-zinc-900 rounded-full"></div>
              </div>
            </div>
          </div>
        </section>

        {}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight text-center">Cinematic picture. Immersive sound.</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {products.map((prod) => (
              <div
                key={prod.name}
                className={`${prod.bgClass} rounded-3xl p-8 hover:shadow-xl hover:scale-102 transition-all duration-300 flex flex-col justify-between`}
              >
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">{prod.name}</h3>
                  <p className="text-sm text-gray-500 mb-8">{prod.tagline}</p>

                  <ul className="space-y-4 mb-8">
                    {prod.specs.map((spec, i) => (
                      <li key={i} className="text-xs font-semibold flex items-center gap-2">
                        <span className="text-red-500">✓</span> {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-xl font-bold mb-4">{prod.price}</div>
                  <div className="flex flex-col gap-2">
                    <Link href="/store" className="apple-btn-primary text-center py-2 text-sm">
                      Buy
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
