"use client";
import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "../components/AddToCartButton";

export default function VisionPage() {
  return (
    <div className="w-full min-h-screen py-10 bg-black text-white">
      <div className="apple-nav-container">
        {}
        <section className="text-center mt-16 mb-24">
          <span className="text-xs font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent uppercase tracking-widest mb-3 block">SPATIAL COMPUTING IS HERE</span>
          <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-4 bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
            Vision Pro
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            Welcome to the era of spatial computing. Apple Vision Pro seamlessly blends digital content with your physical space.
          </p>
        </section>

        {}
        <section className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-10 md:p-14 flex flex-col md:flex-row gap-8 justify-between items-center" style={{ minHeight: "480px" }}>
              <div className="flex-1 flex flex-col justify-between h-full">
                <div>
                  <span className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-2 block">INFINITE CANVAS</span>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Your apps live in your space.</h2>
                  <p className="text-zinc-400 text-base max-w-md leading-relaxed">
                    With VisionOS, you have an infinite canvas that transforms how you use the apps you love. Arrange them anywhere and scale them to the perfect size.
                  </p>
                </div>
                <div className="flex gap-4 pt-6 flex-wrap">
                  <AddToCartButton productId="apple-vision-pro" name="Apple Vision Pro" price="$3,499" category="Vision" icon="/vision_pro_hero.png" />
                  <Link href="/support" className="text-sm text-purple-400 hover:underline flex items-center gap-1">
                    Book a demo appointment ↗
                  </Link>
                </div>
              </div>
              <div className="w-full md:w-[300px] h-[260px] relative flex items-center justify-center">
                <Image src="/vision_pro_hero.png" alt="Apple Vision Pro Headset" fill className="object-contain hover:scale-105 transition-transform duration-500" />
              </div>
            </div>

            <div className="bg-gradient-to-b from-purple-950/20 to-zinc-950 border border-purple-500/20 rounded-3xl p-10 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-pink-400 uppercase tracking-widest mb-2 block">HARDWARE</span>
                <h3 className="text-2xl font-bold mb-4">Unbelievable Display Tech</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  Dual-micro-OLED displays pack 23 million pixels across two screens — more than a 4K TV for each eye — for breathtaking clarity.
                </p>
              </div>
              <div className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                23M Pixels
              </div>
            </div>
          </div>
        </section>

        {}
        <section className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight text-center bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">Designed by Apple. Built for immersion.</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 hover:border-purple-500/20 transition-all duration-300">
              <h3 className="text-xl font-bold mb-2">EyeSight</h3>
              <p className="text-sm text-zinc-400">
                A beautiful external display reveals your eyes to people around you, keeping you connected to those nearby while using Vision Pro.
              </p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 hover:border-pink-500/20 transition-all duration-300">
              <h3 className="text-xl font-bold mb-2">Spatial Audio</h3>
              <p className="text-sm text-zinc-400">
                Dual-driver audio pods positioned close to your ears deliver rich Spatial Audio that blends seamlessly with real-world sounds.
              </p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 hover:border-purple-500/20 transition-all duration-300">
              <h3 className="text-xl font-bold mb-2">Dual-Chip Performance</h3>
              <p className="text-sm text-zinc-400">
                A powerful M2 chip runs VisionOS and processes graphics while a brand-new R1 chip processes camera, sensor, and microphone inputs for lag-free streaming.
              </p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 hover:border-pink-500/20 transition-all duration-300">
              <h3 className="text-xl font-bold mb-2">Eye & Hand Tracking</h3>
              <p className="text-sm text-zinc-400">
                Control Vision Pro using just your eyes, hands, and voice. Simply look at an element, tap your fingers to select, and speak to type.
              </p>
            </div>
          </div>
        </section>

        {}
        <section className="text-center py-10 bg-zinc-900/20 border border-zinc-800/80 rounded-3xl p-8 max-w-xl mx-auto mb-10">
          <h3 className="text-2xl font-bold mb-2">Apple Vision Pro</h3>
          <p className="text-zinc-500 mb-6 text-sm">Financing options available at checkout.</p>
          <div className="text-3xl font-extrabold mb-6">$3,499</div>
          <AddToCartButton productId="apple-vision-pro" name="Apple Vision Pro" price="$3,499" category="Vision" icon="/vision_pro_hero.png" className="px-10" />
        </section>
      </div>
    </div>
  );
}
