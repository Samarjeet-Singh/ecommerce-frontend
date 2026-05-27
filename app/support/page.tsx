import Link from "next/link";

export default function SupportPage() {
  const commonTopics = [
    {
      title: "Forgot Apple ID Password",
      desc: "Reset your passcode or Apple ID account password immediately from any device.",
      action: "Reset Password",
      icon: "🔑",
    },
    {
      title: "Apple Repairs & Services",
      desc: "Check your local service options, schedule a Genius Bar appointment, or trace active mail-in repairs.",
      action: "Get Service",
      icon: "🔧",
    },
    {
      title: "Billing & Subscriptions",
      desc: "Track pending charges, update credit cards, cancel services, or view purchase histories.",
      action: "Manage Billing",
      icon: "💳",
    },
    {
      title: "Check Device Coverage",
      desc: "Enter your serial number to review AppleCare+ eligibility, remaining warranty, or contract states.",
      action: "Verify Coverage",
      icon: "🛡️",
    },
  ];

  return (
    <div className="w-full min-h-screen py-10">
      <div className="apple-nav-container">
        {}
        <section className="text-center mt-10 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-3 block">APPLE SUPPORT</span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Here to help.
          </h1>

          {}
          <div className="max-w-2xl mx-auto relative mt-8">
            <input
              type="text"
              placeholder="Search for topics, devices, or questions..."
              className="w-full px-6 py-4 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 shadow-sm text-sm"
              style={{ backgroundColor: "var(--apple-hero-white)" }}
            />
            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          </div>
        </section>

        {}
        <section className="mb-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-8">Common Solutions</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {commonTopics.map((topic) => (
              <div
                key={topic.title}
                className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                style={{ minHeight: "260px" }}
              >
                <div>
                  <div className="flex gap-4 items-center mb-4">
                    <span className="text-3xl">{topic.icon}</span>
                    <h3 className="text-xl font-bold">{topic.title}</h3>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
                    {topic.desc}
                  </p>
                </div>
                <div>
                  <Link href="#" className="text-sm font-semibold text-blue-500 hover:underline flex items-center gap-1">
                    {topic.action} ➔
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {}
        <section className="bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-3xl p-10 md:p-14 mb-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-2">Speak to a Support Specialist</h3>
            <p className="text-blue-100 max-w-xl text-sm leading-relaxed">
              Our specialists are ready to help you set up devices, recover accounts, or troubleshoot hardware. Get support via phone, chat, or email.
            </p>
          </div>
          <Link href="#" className="bg-white text-blue-600 hover:bg-zinc-100 font-semibold px-8 py-3 rounded-full transition-all text-sm border-none shadow-md">
            Get Support Now
          </Link>
        </section>
      </div>
    </div>
  );
}
