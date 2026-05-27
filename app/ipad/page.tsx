"use client";
import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "../components/AddToCartButton";

export default function IpadPage() {
  const ipads = [
    {
      id: "ipad-pro",
      name: "iPad Pro",
      highlight: "Thinnest Apple product ever. Peak performance.",
      screen: "11\" or 13\" Ultra Retina XDR (Tandem OLED)",
      chip: "Apple M4 chip",
      pencil: "Compatible with Apple Pencil Pro",
      price: "$999",
      imgSrc: "/ipad_pro_m4_hero.png",
      popular: true,
      bgStyle: "bg-zinc-100 dark:bg-zinc-950",
    },
    {
      id: "ipad-air",
      name: "iPad Air",
      highlight: "Fresh design. Supercharged by M2.",
      screen: "11\" or 13\" Liquid Retina display",
      chip: "Apple M2 chip",
      pencil: "Compatible with Apple Pencil Pro",
      price: "$599",
      imgSrc: "/ipad_air_bento.png",
      popular: false,
      bgStyle: "bg-blue-50/50 dark:bg-blue-950/20",
    },
    {
      id: "ipad-standard",
      name: "iPad",
      highlight: "Colorfully versatile. Packed with essentials.",
      screen: "10.9\" Liquid Retina display",
      chip: "A14 Bionic chip",
      pencil: "Compatible with Apple Pencil (USB-C)",
      price: "$349",
      imgSrc: "/ipad_air_bento.png",
      popular: false,
      bgStyle: "bg-pink-50/50 dark:bg-pink-950/10",
    },
  ];

  return (
    <div className="w-full min-h-screen py-10">
      <div className="apple-nav-container">

        <section className="text-center mt-10 mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-3 block">IPAD</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
            iPad
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto">
            Touch, draw, write, and compute. Versatility has never looked or felt so thin.
          </p>
        </section>


        <section className="apple-hero apple-bg-black apple-text-white rounded-3xl p-10 md:p-20 mb-20 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-md">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2 block">THE NEXT LEVEL</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">iPad Pro</h2>
            <p className="text-zinc-400 mb-6 text-lg">
              Featuring a breakthrough Tandem OLED display, supercomputer M4 speeds, and mind-boggling thinness at only 5.1 mm.
            </p>
            <div className="flex gap-4 flex-wrap">
              <AddToCartButton productId="ipad-pro" name="iPad Pro" price="$999" category="iPad" icon="/ipad_pro_m4_hero.png" />
              <Link href="/store" className="apple-btn-secondary" style={{ color: "white", borderColor: "white" }}>Learn more</Link>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-center h-[340px] relative">
            <Image src="/ipad_pro_m4_hero.png" alt="iPad Pro M4" fill className="object-contain" />
          </div>
        </section>


        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight text-center">Which iPad fits your style?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ipads.map((ipad) => (
              <div
                key={ipad.name}
                className={`apple-card-panel ${ipad.popular ? "popular-card" : ""} rounded-3xl p-8 flex flex-col justify-between`}
              >
                <div>
                  <div className="w-full h-48 relative mb-6 rounded-2xl overflow-hidden bg-zinc-100/50 dark:bg-zinc-800/10 flex items-center justify-center p-4">
                    <Image src={ipad.imgSrc} alt={ipad.name} fill className="object-contain hover:scale-105 transition-transform duration-500" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">{ipad.name}</h3>
                  <p className="text-sm text-gray-500 mb-8">{ipad.highlight}</p>

                  <div className="space-y-4 mb-8">
                    <div>
                      <span className="text-xs text-gray-400 uppercase font-semibold">Display</span>
                      <p className="text-sm font-medium">{ipad.screen}</p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-400 uppercase font-semibold">Processor</span>
                      <p className="text-sm font-medium">{ipad.chip}</p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-400 uppercase font-semibold">Accessories</span>
                      <p className="text-sm font-medium">{ipad.pencil}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-xl font-bold mb-4">From {ipad.price}</div>
                  <div className="flex flex-col gap-2">
                    <AddToCartButton
                      productId={ipad.id}
                      name={ipad.name}
                      price={ipad.price}
                      category="iPad"
                      icon={ipad.imgSrc}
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
