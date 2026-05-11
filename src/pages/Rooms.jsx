function Rooms() {
  return (
    <section className="pt-32 pb-20 px-5 md:px-10 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-6xl text-amber-400 mb-14 text-center">
          Luxury Rooms
        </h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((room) => (
            <div
              key={room}
              className="bg-zinc-900 rounded-3xl overflow-hidden hover:scale-[1.02] transition"
            >
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
                alt=""
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <h2 className="text-2xl md:text-3xl text-white mb-3">
                  Presidential Suite
                </h2>

                <p className="text-gray-400 mb-5">
                  Spacious elegance with luxury interiors and premium facilities.
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-amber-400 text-xl">
                    ₹24,999/night
                  </span>

                  <button className="bg-amber-400 text-black px-5 py-2 rounded-full">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Rooms;