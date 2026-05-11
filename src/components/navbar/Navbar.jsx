import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-5 flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl text-amber-400 font-semibold">
          LuxStay
        </h1>

        <div className="hidden md:flex gap-8 text-white">
          <Link to="/">Home</Link>
          <Link to="/rooms">Rooms</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black px-5 py-5 flex flex-col gap-5 text-white">
          <Link to="/" onClick={() => setOpen(false)}>
            Home
          </Link>

          <Link to="/rooms" onClick={() => setOpen(false)}>
            Rooms
          </Link>

          <Link to="/about" onClick={() => setOpen(false)}>
            About
          </Link>

          <Link to="/contact" onClick={() => setOpen(false)}>
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;