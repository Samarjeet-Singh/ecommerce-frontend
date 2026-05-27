import Link from "next/link";

export default function EntertainmentPage() {
  const services = [
    {
      name: "Apple TV+",
      description: "Award-winning Apple Original movies and series.",
      detail: "Included in all Apple One bundles or individually.",
      icon: "🎬",
    },
    {
      name: "Apple Music",
      description: "Over 100 million songs, all ad-free. Dolby Atmos sound.",
      detail: "Lossless audio streaming and offline playback.",
      icon: "🎵",
    },
    {
      name: "Apple Arcade",
      description: "Get unlimited access to 200+ incredibly fun games.",
      detail: "No ads. No in-app purchases. Play across devices.",
      icon: "🎮",
    },
    {
      name: "Apple Fitness+",
      description: "From HIIT to Yoga. Workouts powered by Apple Watch.",
      detail: "New workouts and meditations added every week.",
      icon: "🏃‍♂️",
    },
  ];

  const bundles = [
    {
      name: "Individual",
      price: "$19.95/month",
      services: ["Apple TV+", "Apple Music", "Apple Arcade", "50GB iCloud+ storage"],
      popular: false,
    },
    {
      name: "Family",
      price: "$25.95/month",
      services: ["Apple TV+", "Apple Music", "Apple Arcade", "200GB iCloud+ storage", "Share with up to 5 family members"],
      popular: true,
    },
    {
      name: "Premier",
      price: "$37.95/month",
      services: [
        "Apple TV+",
        "Apple Music",
        "Apple Arcade",
        "Apple Fitness+",
        "Apple News+",
        "2TB iCloud+ storage",
        "Share with up to 5 family members",
      ],
      popular: false,
    },
  ];

  return (
    <div className="w-full min-h-screen py-10">
      <div className="apple-nav-container">
        {}
        <section className="text-center mt-10 mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-fuchsia-500 mb-3 block">ENTERTAINMENT</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
            Apple One
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto">
            All your favorite Apple subscriptions bundled together. Unbelievable entertainment, one simple price.
          </p>
        </section>

        {}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight text-center">Four groundbreaking services. One easy bundle.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((srv) => (
              <div
                key={srv.name}
                className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl p-8 hover:shadow-lg transition-all duration-300 flex items-start gap-6"
              >
                <div className="text-4xl">{srv.icon}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{srv.name}</h3>
                  <p className="text-sm text-gray-500 mb-4">{srv.description}</p>
                  <span className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-3 py-1 rounded-full font-medium">
                    {srv.detail}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight text-center">Choose the plan that is right for you.</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {bundles.map((bundle) => (
              <div
                key={bundle.name}
                className={`bg-white dark:bg-zinc-900 border ${
                  bundle.popular ? "border-fuchsia-500" : "border-gray-200 dark:border-zinc-800"
                } rounded-3xl p-8 flex flex-col justify-between hover:shadow-xl transition-all duration-300`}
              >
                <div>
                  {bundle.popular && (
                    <span className="text-xs font-bold bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/30 dark:text-fuchsia-400 px-3 py-1 rounded-full mb-4 inline-block">
                      MOST POPULAR
                    </span>
                  )}
                  <h3 className="text-2xl font-bold mb-2 mt-2">{bundle.name}</h3>
                  <div className="text-xl font-extrabold mb-6">{bundle.price}</div>

                  <ul className="space-y-4 mb-8">
                    {bundle.services.map((item, i) => (
                      <li key={i} className="text-xs font-semibold flex items-center gap-2">
                        <span className="text-fuchsia-500">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-2">
                  <Link
                    href="/store"
                    className={`text-center py-3 rounded-2xl font-semibold text-sm transition-all ${
                      bundle.popular
                        ? "bg-fuchsia-600 hover:bg-fuchsia-700 text-white"
                        : "bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200"
                    }`}
                  >
                    Try it free¹
                  </Link>
                  <span className="text-[10px] text-gray-500 text-center mt-2">1 month free trial, then renews monthly.</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
