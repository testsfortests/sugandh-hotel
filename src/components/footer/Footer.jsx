function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-3xl text-amber-400 mb-4">
            LuxStay
          </h2>

          <p className="text-gray-400">
            Experience world-class luxury and unforgettable hospitality.
          </p>
        </div>

        <div>
          <h3 className="text-xl text-white mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>Home</li>
            <li>Rooms</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl text-white mb-4">
            Contact
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>luxstay@gmail.com</li>
            <li>+91 9876543210</li>
            <li>Mumbai, India</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-800 py-5 text-center text-gray-500 text-sm">
        © 2026 LuxStay Hotel. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;