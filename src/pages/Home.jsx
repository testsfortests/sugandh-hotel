import { motion } from "framer-motion";

function Home() {
  return (
    <>
      <section
        className="relative min-h-screen bg-cover bg-center flex items-center justify-center px-5"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center max-w-4xl"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-tight mb-6">
            Luxury Redefined
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8 px-2">
            Experience elegance beyond imagination
          </p>

          <button className="bg-amber-400 hover:bg-amber-300 transition px-6 md:px-8 py-3 md:py-4 text-black text-base md:text-lg rounded-full">
            Book Your Stay
          </button>
        </motion.div>
      </section>

      <section className="py-20 md:py-28 px-5 md:px-10 bg-black text-center">
        <h2 className="text-4xl md:text-5xl text-amber-400 mb-8">
          Welcome to LuxStay
        </h2>

        <p className="max-w-3xl mx-auto text-gray-300 text-base md:text-lg leading-8">
          Discover world-class hospitality, breathtaking suites,
          fine dining, and unmatched luxury crafted for unforgettable stays.
        </p>
      </section>

      <section className="py-20 px-5 md:px-10 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-zinc-900 rounded-3xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
                alt=""
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-3xl mb-4 text-white">
                  Premium Suite
                </h3>

                <p className="text-gray-400 mb-6">
                  Elegant interiors with premium comfort and breathtaking views.
                </p>

                <button className="bg-amber-400 text-black px-5 py-3 rounded-full">
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;