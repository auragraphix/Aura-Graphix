export default function AuraGraphixWebsite() {
  const demos = [
    {
      title: 'Travel Company Poster',
      desc: 'Creative travel posters that inspire people to explore the world.',
      img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop'
    },
    {
      title: 'Food & Cooking Poster',
      desc: 'Make your food brand look irresistible with premium visuals.',
      img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop'
    },
    {
      title: 'Business Branding',
      desc: 'Modern business ads, banners, and social media promotions.',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop'
    },
  ];

  const services = [
    'Poster Design',
    'Logo Design',
    'Social Media Ads',
    'Banner Design',
    'Business Cards',
    'Menu Design',
    'Event Posters',
    'Branding Packs'
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      <section className="relative overflow-hidden bg-gradient-to-br from-black via-purple-950 to-black">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_#9333ea,_transparent_40%)]"></div>
        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-5xl md:text-7xl font-black leading-tight">
                AURA <span className="text-purple-500">GRAPHIX</span>
              </h1>
              <p className="mt-6 text-xl text-gray-300 leading-relaxed">
                Creative Designs That Speak ✨
              </p>
              <p className="mt-4 text-gray-400 text-lg">
                Professional poster designs, branding, and social media creatives starting from just ₹9.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <button className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-2xl font-bold shadow-2xl">
                  DM NOW 🚀
                </button>
                <button className="border border-purple-500 px-6 py-3 rounded-2xl font-bold">
                  Explore Designs
                </button>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-1 rounded-3xl shadow-2xl">
              <div className="bg-black rounded-3xl p-8">
                <div className="text-center">
                  <h2 className="text-4xl font-black text-yellow-400">STARTING FROM</h2>
                  <div className="text-8xl font-black mt-4">₹9</div>
                  <p className="mt-4 text-gray-300">Affordable • Creative • Professional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black">OUR SERVICES 🎨</h2>
          <p className="text-gray-400 mt-3">Everything your brand needs to stand out.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <div key={index} className="bg-zinc-900 border border-purple-800 rounded-2xl p-6 hover:scale-105 transition-all shadow-lg">
              <div className="text-3xl mb-4">✨</div>
              <h3 className="font-bold text-lg">{service}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-zinc-950 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black">DESIGN DEMOS 🔥</h2>
            <p className="text-gray-400 mt-3">Creative sample works from Aura Graphix.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {demos.map((demo, index) => (
              <div key={index} className="bg-black border border-purple-900 rounded-3xl overflow-hidden shadow-2xl hover:-translate-y-2 transition-all">
                <img src={demo.img} alt={demo.title} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="text-2xl font-black">{demo.title}</h3>
                  <p className="text-gray-400 mt-3">{demo.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black">PROMOTIONAL CAPTIONS 📱</h2>
          <p className="text-gray-400 mt-3">Ready-to-use social media captions.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-zinc-900 rounded-3xl p-8 border border-purple-900">
            <p className="text-lg leading-relaxed text-gray-300">
              Your business deserves designs that stand out! Professional posters, logos, and social media creatives starting from just ₹9 only!
            </p>
          </div>
          <div className="bg-zinc-900 rounded-3xl p-8 border border-purple-900">
            <p className="text-lg leading-relaxed text-gray-300">
              Creative designs. Fast delivery. Premium quality. DM Aura Graphix today and make your brand unforgettable!
            </p>
          </div>
        </div>
      </section>

      <section className="bg-zinc-950 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-12">TERMS & CONDITIONS 📜</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-black rounded-3xl p-8 border border-purple-900">
              <h3 className="text-2xl font-bold text-purple-400 mb-4">Order & Payment</h3>
              <ul className="space-y-3 text-gray-300">
                <li>Orders confirmed after advance payment.</li>
                <li>Small projects below ₹99 require full payment.</li>
                <li>Final files shared after complete payment.</li>
                <li>Fast delivery depends on project complexity.</li>
              </ul>
            </div>
            <div className="bg-black rounded-3xl p-8 border border-purple-900">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">Policies</h3>
              <ul className="space-y-3 text-gray-300">
                <li>Minor revisions included.</li>
                <li>Payments are non-refundable after work starts.</li>
                <li>Respectful communication expected.</li>
                <li>Aura Graphix can showcase completed work.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-purple-900 to-black rounded-3xl p-10 border border-purple-700 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-4xl font-black">PAYMENT POLICY</h2>
              <p className="text-gray-300 mt-4 text-lg leading-relaxed">
                We believe in transparency, trust, and quality service.
              </p>
              <div className="mt-8 space-y-4 text-gray-300">
                <p>Secure Payments</p>
                <p>UPI Accepted</p>
                <p>Fast Confirmation</p>
                <p>Trusted Service</p>
              </div>
            </div>
            <div className="bg-black rounded-3xl p-8 text-center border border-purple-700">
              <div className="w-52 h-52 mx-auto bg-white rounded-2xl flex items-center justify-center text-black font-bold">
                QR CODE
              </div>
              <p className="mt-6 text-2xl font-black text-yellow-400">
                8017145795@fam
              </p>
              <p className="text-gray-400 mt-2">Scan & Pay Securely</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black border-t border-purple-900 py-10 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 items-center">
          <div>
            <h3 className="text-3xl font-black">
              AURA <span className="text-purple-500">GRAPHIX</span>
            </h3>
            <p className="text-gray-400 mt-3">Where Creativity Meets Impact</p>
          </div>
          <div>
            <p className="text-gray-300">📞 8017145795</p>
            <p className="text-gray-300 mt-2">💬 9748969987</p>
            <p className="text-gray-300 mt-2">📧 auragraphix.official777@gmail.com</p>
          </div>
          <div className="text-right">
            <button className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-2xl font-bold shadow-lg">
              Contact Aura Graphix
            </button>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 right-4 bg-purple-600 text-white px-4 py-2 rounded-2xl shadow-2xl text-sm font-bold">
        Ready for Portfolio Launch
      </div>
    </div>
  );
}
