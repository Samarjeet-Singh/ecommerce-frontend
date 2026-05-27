import Link from "next/link";
import Image from "next/image";

export default function Store() {
  const categories = [
    { name: "Mac", icon: "💻", href: "/mac" },
    { name: "iPad", icon: "📱", href: "/ipad" },
    { name: "iPhone", icon: "📲", href: "/iphone" },
    { name: "Watch", icon: "⌚", href: "/watch" },
    { name: "Vision", icon: "🥽", href: "/vision" },
    { name: "AirPods", icon: "🎧", href: "/airpods" },
    { name: "TV & Home", icon: "📺", href: "/tv-home" },
    { name: "Accessories", icon: "🔌", href: "/accessories" },
  ];

  const spotLights = [
    {
      title: "iPhone 16 Pro",
      desc: "Built for Apple Intelligence. Pure titanium design.",
      price: "From $999",
      bgClass: "apple-bg-black apple-text-white",
      btnClass: "apple-btn-primary",
      href: "/iphone",
    },
    {
      title: "MacBook Neo",
      desc: "Stunningly thin. Supercharged by M4.",
      price: "From $1099",
      bgClass: "apple-bg-light",
      btnClass: "apple-btn-secondary-blue",
      href: "/mac",
    },
    {
      title: "AirPods Pro 3",
      desc: "Intelligent noise cancellation. Refined acoustics.",
      price: "From $249",
      bgClass: "apple-bg-lightblue",
      btnClass: "apple-btn-primary",
      href: "/airpods",
    },
    {
      title: "Apple Vision Pro",
      desc: "Spatial computing is here. Enter the future.",
      price: "From $3499",
      bgClass: "apple-bg-white",
      btnClass: "apple-btn-secondary-blue",
      href: "/vision",
    },
  ];

  return (
    <div className="w-full min-h-screen py-10">
      <div className="apple-nav-container">
        {}
        <header className="mb-12 mt-6">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Store. <span className="text-gray-500 dark:text-gray-400">The best way to buy the products you love.</span>
          </h1>
        </header>

        {}
        <section className="mb-16">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="flex-shrink-0 flex flex-col items-center justify-center w-28 h-28 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl hover:scale-105 transition-all duration-300 shadow-sm"
              >
                <span className="text-3xl mb-2">{cat.icon}</span>
                <span className="text-xs font-medium text-gray-800 dark:text-gray-200">{cat.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">
            The latest. <span className="text-gray-500">Take a look at what’s new right now.</span>
          </h2>

          <div className="apple-bento-grid">
            {spotLights.map((spot, i) => (
              <div
                key={spot.title}
                className={`apple-bento-card rounded-3xl ${spot.bgClass} flex flex-col justify-between p-10 hover:shadow-xl transition-all duration-500`}
                style={{ height: "460px" }}
              >
                <div className="apple-bento-text text-left items-start p-0">
                  <span className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-2">NEW</span>
                  <h3 className="apple-bento-title text-left text-3xl md:text-4xl font-semibold mb-2">{spot.title}</h3>
                  <p className="apple-bento-subtitle text-left text-base opacity-80 mb-1">{spot.desc}</p>
                  <span className="text-sm font-semibold opacity-90">{spot.price}</span>
                </div>
                <div className="flex gap-4 pt-6">
                  <Link href={spot.href} className={spot.btnClass}>
                    Buy
                  </Link>
                  <Link href={spot.href} className="apple-btn-secondary" style={{ border: "none" }}>
                    Learn more ↗
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {}
        <section className="bg-white/40 dark:bg-zinc-900/40 backdrop-blur-xl border border-gray-200 dark:border-zinc-800 rounded-3xl p-8 md:p-12 mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl md:text-2xl font-semibold mb-2">Need shopping help?</h3>
            <p className="text-gray-500 dark:text-gray-400">Ask a Specialist or find answers to your questions.</p>
          </div>
          <Link href="/support" className="apple-btn-primary">
            Contact Support
          </Link>
        </section>
      </div>
    </div>
  );
}
