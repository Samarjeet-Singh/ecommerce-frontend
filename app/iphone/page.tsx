"use client";
import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "../components/AddToCartButton";

export default function IphonePage() {
  const models = [
    {
      id: "iphone-16-pro",
      name: "iPhone 16 Pro",
      tagline: "The ultimate iPhone. Titanium strength. Built for Apple Intelligence.",
      specs: [
        "Pro camera system with 48MP Fusion & 5x Telephoto",
        "A18 Pro chip with 16-core Neural Engine",
        "Camera Control for instant visual context",
        "Up to 29 hours video playback",
      ],
      price: "$999",
      imgSrc: "/iphone_16_pro_hero.png",
      bgClass: "bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800",
    },
    {
      id: "iphone-16",
      name: "iPhone 16",
      tagline: "A total powerhouse. Dynamic and colorful.",
      specs: [
        "Advanced dual-camera system (48MP Fusion & Ultra Wide)",
        "A18 chip with 5-core GPU",
        "Action button & Camera Control",
        "Up to 22 hours video playback",
      ],
      price: "$799",
      imgSrc: "/iphone_lineup.png",
      bgClass: "bg-pink-50/20 dark:bg-pink-950/10 border border-pink-100 dark:border-pink-900/30",
    },
    {
      id: "iphone-15",
      name: "iPhone 15",
      tagline: "Dynamic Island. Beautiful design. Incredible value.",
      specs: [
        "48MP Main camera with 2x Telephoto",
        "A16 Bionic chip",
        "Dynamic Island notification system",
        "USB-C compatible charging connector",
      ],
      price: "$699",
      imgSrc: "/iphone_lineup.png",
      bgClass: "bg-teal-50/20 dark:bg-teal-950/10 border border-teal-100 dark:border-teal-900/30",
    },
  ];

  return (
    <div className="w-full min-h-screen py-10">
      <div className="apple-nav-container">

        <section className="text-center mt-10 mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-3 block">IPHONE</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
            iPhone
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto">
            Stunning cameras. Titanium designs. Unrivaled speed. Explore the most personal devices ever.
          </p>
        </section>


        <section className="apple-hero apple-hero-white rounded-3xl p-10 md:p-20 mb-20 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-md">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-2 block">TITANIUM STRENGTH</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">iPhone 16 Pro</h2>
            <p className="text-gray-500 mb-6 text-lg">
              Crafted in grade 5 titanium with a microblasted finish. The thin borders allow for the largest iPhone displays ever.
            </p>
            <div className="flex gap-4 flex-wrap">
              <AddToCartButton
                productId="iphone-16-pro"
                name="iPhone 16 Pro"
                price="$999"
                category="iPhone"
                icon="/iphone_16_pro_hero.png"
              />
              <Link href="/store" className="apple-btn-secondary">Learn more ↗</Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center h-[360px] relative">
            <Image src="/iphone_16_pro_hero.png" alt="iPhone 16 Pro" fill className="object-contain" />
          </div>
        </section>


        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight text-center">Which iPhone is right for you?</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {models.map((model) => (
              <div
                key={model.name}
                className={`apple-card-panel ${model.popular ? "popular-card" : ""} rounded-3xl p-8 flex flex-col justify-between`}
              >
                <div>
                  <div className="w-full h-56 relative mb-6 rounded-2xl overflow-hidden bg-zinc-100/50 dark:bg-zinc-800/10 flex items-center justify-center p-4">
                    <Image src={model.imgSrc} alt={model.name} fill className="object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">{model.name}</h3>
                  <p className="text-sm text-gray-500 mb-8">{model.tagline}</p>

                  <ul className="space-y-4 mb-8">
                    {model.specs.map((spec, i) => (
                      <li key={i} className="text-xs font-semibold flex items-center gap-2">
                        <span className="text-indigo-500">✓</span> {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-xl font-bold mb-4">From {model.price}</div>
                  <div className="flex flex-col gap-2">
                    <AddToCartButton
                      productId={model.id}
                      name={model.name}
                      price={model.price}
                      category="iPhone"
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
