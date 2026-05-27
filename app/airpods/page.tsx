"use client";
import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "../components/AddToCartButton";

export default function AirpodsPage() {
  const models = [
    {
      id: "airpods-pro-3",
      name: "AirPods Pro 3",
      tagline: "Intelligent noise cancellation. Refined acoustics.",
      specs: [
        "Up to 2x more Active Noise Cancellation",
        "Adaptive Audio & Conversation Awareness",
        "Personalized Spatial Audio with dynamic head tracking",
        "Up to 6 hours listening time on a single charge",
      ],
      price: "$249",
      imgSrc: "/airpods_pro_hero.png",
      popular: true,
      bgClass: "bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800",
    },
    {
      id: "airpods-max-2",
      name: "AirPods Max 2",
      tagline: "The ultimate over-ear listening experience.",
      specs: [
        "High-fidelity audio with custom-built driver",
        "Active Noise Cancellation & Transparency mode",
        "Stunning design with breathable knit mesh canopy",
        "Up to 20 hours listening time on a single charge",
      ],
      price: "$549",
      imgSrc: "/airpods max 2.png",
      popular: false,
      bgClass: "bg-zinc-100 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800",
    },
    {
      id: "airpods-4",
      name: "AirPods 4",
      tagline: "Iconic design. Now with Active Noise Cancellation options.",
      specs: [
        "Open-ear fit with total sound acoustics",
        "Available with or without Active Noise Cancellation",
        "Force sensor for simple music and call control",
        "Up to 30 hours of listening time with charging case",
      ],
      price: "$129",
      imgSrc: "/airpods.png",
      popular: false,
      bgClass: "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800",
    },
  ];

  return (
    <div className="w-full min-h-screen py-10">
      <div className="apple-nav-container">
        {}
        <section className="text-center mt-10 mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-500 mb-3 block">AIRPODS</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
            AirPods
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto">
            Wireless. Effortless. Magical. Immerse yourself in rich, high-fidelity sound.
          </p>
        </section>

        {}
        <section className="apple-hero apple-hero-white rounded-3xl p-10 md:p-20 mb-20 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-md">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-500 mb-2 block">AUDIO PIONEER</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">AirPods Pro 3</h2>
            <p className="text-gray-500 mb-6 text-lg">
              Powered by the cutting-edge H3 chip. Experience noise cancellation so advanced, it computes acoustics up to 48,000 times per second to neutralize unwanted sounds.
            </p>
            <div className="flex gap-4 flex-wrap">
              <AddToCartButton
                productId="airpods-pro-3"
                name="AirPods Pro 3"
                price="$249"
                category="AirPods"
                icon="🎧"
              />
              <Link href="/store" className="apple-btn-secondary">Learn adaptive audio ↗</Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center h-[320px] relative">
            <Image src="/airpods_pro_hero.png" alt="AirPods Pro 3 Case" fill className="object-contain" />
          </div>
        </section>

        {}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight text-center">Which AirPods fit your ears?</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {models.map((model) => (
              <div
                key={model.name}
                className="apple-card-panel rounded-3xl p-8 flex flex-col justify-between"
              >
                <div>
                  {model.popular && (
                    <span className="text-xs font-bold bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400 px-3 py-1 rounded-full mb-4 inline-block">
                      RECOMMENDED PRO
                    </span>
                  )}
                  <div className="w-full h-56 relative mb-6 rounded-2xl overflow-hidden bg-zinc-100/50 dark:bg-zinc-800/10 flex items-center justify-center p-4">
                    <Image src={model.imgSrc} alt={model.name} fill className="object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 mt-2">{model.name}</h3>
                  <p className="text-sm text-gray-500 mb-8">{model.tagline}</p>

                  <ul className="space-y-4 mb-8">
                    {model.specs.map((spec, i) => (
                      <li key={i} className="text-xs font-semibold flex items-center gap-2">
                        <span className="text-cyan-500">✓</span> {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-xl font-bold mb-4">{model.price}</div>
                  <div className="flex flex-col gap-2">
                    <AddToCartButton
                      productId={model.id}
                      name={model.name}
                      price={model.price}
                      category="AirPods"
                      icon={model.imgSrc}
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
