import Link from "next/link";

export default function AccessoriesPage() {
  const accessories = [
    {
      name: "iPhone FineWoven Case with MagSafe",
      category: "Cases & Protection",
      price: "$59.00",
      rating: "★ 4.2",
      icon: "💼",
    },
    {
      name: "Apple Pencil Pro",
      category: "Stylus & Drawing",
      price: "$129.00",
      rating: "★ 4.8",
      icon: "✏️",
    },
    {
      name: "MagSafe Charger (2m)",
      category: "Power & Cables",
      price: "$39.00",
      rating: "★ 4.5",
      icon: "⚡",
    },
    {
      name: "Sport Loop Band for Apple Watch",
      category: "Watch Bands",
      price: "$49.00",
      rating: "★ 4.6",
      icon: "⌚",
    },
    {
      name: "Magic Keyboard for iPad Pro 13\"",
      category: "Keyboards & Stands",
      price: "$349.00",
      rating: "★ 4.9",
      icon: "⌨️",
    },
    {
      name: "AirTag (4 Pack)",
      category: "Trackers",
      price: "$99.00",
      rating: "★ 4.7",
      icon: "🔘",
    },
  ];

  return (
    <div className="w-full min-h-screen py-10">
      <div className="apple-nav-container">

        <section className="text-center mt-10 mb-20">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-500 mb-3 block">ACCESSORIES</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
            Mix and Match
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto">
            Find the perfect companion to style and protect your favorite Apple devices.
          </p>
        </section>


        <section className="mb-20">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Featured Accessories</h2>
            <select className="apple-select">
              <option>All Products</option>
              <option>Cases & Protection</option>
              <option>Power & Cables</option>
              <option>Watch Bands</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {accessories.map((item) => (
              <div
                key={item.name}
                className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl p-8 hover:shadow-xl hover:scale-102 transition-all duration-300 flex flex-col justify-between"
                style={{ minHeight: "320px" }}
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-4xl">{item.icon}</span>
                    <span className="text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-500 px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                  <span className="text-xs font-medium text-yellow-500">{item.rating}</span>
                </div>

                <div className="mt-8 flex justify-between items-center">
                  <span className="text-lg font-bold">{item.price}</span>
                  <Link href="/store" className="apple-btn-primary py-2 px-6 text-xs">
                    Add to Bag
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
