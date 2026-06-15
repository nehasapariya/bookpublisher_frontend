const TEAM = [
  { name: 'Sarah Mitchell', role: 'CEO & Co-Founder', avatar: 'SM', bio: 'Former publishing executive with 15+ years in the industry.' },
  { name: 'David Chen', role: 'CTO', avatar: 'DC', bio: 'Full-stack engineer passionate about building scalable platforms.' },
  { name: 'Priya Sharma', role: 'Head of Author Relations', avatar: 'PS', bio: 'Dedicated to empowering authors to reach global audiences.' },
  { name: 'Marcus Johnson', role: 'Head of Vendor Partnerships', avatar: 'MJ', bio: 'Connecting vendors with the right publishing opportunities.' },
];

const VALUES = [
  { icon: '📖', title: 'Author First', desc: 'We put authors at the center of everything we build.' },
  { icon: '🌍', title: 'Global Reach', desc: 'Distribute your work to readers across 150+ countries.' },
  { icon: '🔒', title: 'Transparent', desc: 'Fair royalties, clear contracts, no hidden fees.' },
  { icon: '🚀', title: 'Innovation', desc: 'Constantly evolving tools to make publishing effortless.' },
];

export default function About() {
  return (
    <div className="text-white">
      {/* Hero */}
      <section className="bg-slate-950 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-indigo-400">BookPublisher</span></h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We're on a mission to democratize publishing — giving every author the tools, reach, and support they deserve.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Our Story</h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              Founded in 2020, BookPublisher was born from a simple frustration: the traditional publishing world was too slow, too gatekept, and too expensive for independent authors.
            </p>
            <p className="text-slate-400 leading-relaxed mb-4">
              We built a platform where authors can publish directly, vendors can distribute efficiently, and readers can discover their next favorite book — all in one place.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Today, we serve over 3,400 authors, 500 vendors, and nearly 100,000 readers worldwide.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <div className="text-2xl mb-3">{v.icon}</div>
                <h3 className="text-white font-semibold text-sm mb-1">{v.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-white">Meet the Team</h2>
            <p className="text-slate-400 text-sm mt-2">The people building the future of publishing</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((m) => (
              <div key={m.name} className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center hover:border-indigo-500/40 transition">
                <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                  {m.avatar}
                </div>
                <h3 className="text-white font-semibold">{m.name}</h3>
                <p className="text-indigo-400 text-xs mt-1 mb-3">{m.role}</p>
                <p className="text-slate-400 text-xs leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
