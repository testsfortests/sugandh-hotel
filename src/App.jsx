import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Phone,
  MapPin,
  Wifi,
  Car,
  Coffee,
  Star,
  MessageCircle,
} from "lucide-react";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  const navItems = [
    "home",
    "about",
    "rooms",
    "amenities",
    "gallery",
    "contact",
  ];

  const rooms = [
    {
      title: "Deluxe Room",
      price: "₹1,499",
      image:
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80",
    },
    {
      title: "Premium Room",
      price: "₹2,199",
      image:
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=900&q=80",
    },
    {
      title: "Family Suite",
      price: "₹3,499",
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=900&q=80",
    },
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&q=80",
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=900&q=80",
    "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?w=900&q=80",
  ];

  return (
    <>
      {/* GOOGLE FONT */}
      <style>
        {`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@300;400;500;600&display=swap');

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        body{
          font-family:'Inter',sans-serif;
          background:#0a0a0a;
          color:white;
          overflow-x:hidden;
        }

        html{
          scroll-behavior:smooth;
        }

        a{
          text-decoration:none;
          color:inherit;
        }

        img{
          width:100%;
          display:block;
          object-fit:cover;
        }

        .container{
          width:100%;
          max-width:1200px;
          margin:auto;
          padding:0 20px;
        }

        .gold{
          color:#d4af37;
        }

        .btn{
          display:inline-flex;
          align-items:center;
          gap:10px;
          background:#d4af37;
          color:black;
          padding:14px 28px;
          border:none;
          cursor:pointer;
          font-weight:600;
          transition:0.3s;
        }

        .btn:hover{
          background:#f2cf63;
        }

        .outline-btn{
          border:1px solid #d4af37;
          background:transparent;
          color:#d4af37;
        }

        .outline-btn:hover{
          background:#d4af37;
          color:black;
        }

        section{
          padding:90px 0;
        }

        h1,h2,h3{
          font-family:'Cormorant Garamond',serif;
        }

        /* NAVBAR */

        .navbar{
          position:fixed;
          top:0;
          left:0;
          width:100%;
          z-index:1000;
          background:rgba(0,0,0,0.8);
          backdrop-filter:blur(10px);
          border-bottom:1px solid rgba(255,255,255,0.06);
        }

        .nav-inner{
          height:75px;
          display:flex;
          align-items:center;
          justify-content:space-between;
        }

        .logo{
          font-size:30px;
          font-family:'Cormorant Garamond',serif;
          color:#d4af37;
          font-weight:600;
          letter-spacing:2px;
        }

        .nav-links{
          display:flex;
          gap:30px;
          align-items:center;
        }

        .nav-links a{
          font-size:14px;
          text-transform:uppercase;
          letter-spacing:2px;
          color:#bbb;
          transition:0.3s;
        }

        .nav-links a:hover,
        .nav-links .active{
          color:#d4af37;
        }

        .mobile-menu-btn{
          display:none;
          background:none;
          border:none;
          color:white;
          cursor:pointer;
        }

        /* HERO */

        .hero{
          min-height:100vh;
          background:
          linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.7)),
          url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&q=80');
          background-size:cover;
          background-position:center;
          display:flex;
          align-items:center;
          text-align:center;
        }

        .hero-content{
          width:100%;
        }

        .hero h1{
          font-size:clamp(55px,10vw,110px);
          line-height:0.95;
          margin-bottom:20px;
          font-weight:500;
        }

        .hero p{
          max-width:700px;
          margin:auto;
          color:#ddd;
          line-height:1.8;
          font-size:18px;
        }

        .hero-btns{
          display:flex;
          justify-content:center;
          gap:20px;
          flex-wrap:wrap;
          margin-top:40px;
        }

        /* ABOUT */

        .about-grid{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:60px;
          align-items:center;
        }

        .about-image img{
          height:600px;
        }

        .section-tag{
          color:#d4af37;
          letter-spacing:4px;
          text-transform:uppercase;
          font-size:12px;
          margin-bottom:14px;
        }

        .section-title{
          font-size:60px;
          line-height:1.1;
          margin-bottom:20px;
        }

        .section-text{
          color:#aaa;
          line-height:1.9;
          font-size:16px;
        }

        /* ROOMS */

        .room-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
          gap:30px;
          margin-top:50px;
        }

        .room-card{
          background:#111;
          overflow:hidden;
          transition:0.4s;
        }

        .room-card:hover{
          transform:translateY(-10px);
        }

        .room-card img{
          height:260px;
        }

        .room-content{
          padding:25px;
        }

        .room-title{
          font-size:36px;
          margin-bottom:10px;
        }

        .price{
          color:#d4af37;
          font-size:26px;
          margin-bottom:20px;
        }

        /* AMENITIES */

        .amenities-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
          gap:25px;
          margin-top:50px;
        }

        .amenity{
          background:#111;
          padding:35px 20px;
          text-align:center;
          border:1px solid rgba(255,255,255,0.05);
        }

        .amenity svg{
          color:#d4af37;
          margin-bottom:15px;
        }

        /* GALLERY */

        .gallery-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
          gap:20px;
          margin-top:50px;
        }

        .gallery-grid img{
          height:280px;
        }

        /* CONTACT */

        .contact-grid{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:50px;
        }

        .contact-box{
          background:#111;
          padding:35px;
        }

        .contact-item{
          display:flex;
          gap:15px;
          margin-bottom:25px;
          align-items:flex-start;
        }

        .contact-item svg{
          color:#d4af37;
          flex-shrink:0;
        }

        input,textarea{
          width:100%;
          background:#181818;
          border:1px solid rgba(255,255,255,0.08);
          padding:14px;
          color:white;
          margin-bottom:18px;
          outline:none;
        }

        textarea{
          resize:none;
          height:140px;
        }

        /* FOOTER */

        footer{
          background:#111;
          border-top:1px solid rgba(255,255,255,0.06);
          padding:30px 0;
          text-align:center;
          color:#777;
        }

        /* STICKY */

        .sticky-buttons{
          position:fixed;
          bottom:20px;
          right:20px;
          display:flex;
          flex-direction:column;
          gap:15px;
          z-index:999;
        }

        .sticky-btn{
          width:60px;
          height:60px;
          border-radius:50%;
          display:flex;
          align-items:center;
          justify-content:center;
          color:white;
          font-size:22px;
        }

        .whatsapp{
          background:#25D366;
        }

        .call{
          background:#d4af37;
          color:black;
        }

        /* MOBILE */

        @media(max-width:900px){

          .nav-links{
            position:fixed;
            top:75px;
            left:${menuOpen ? "0" : "-100%"};
            width:100%;
            height:calc(100vh - 75px);
            background:#0a0a0a;
            flex-direction:column;
            justify-content:center;
            transition:0.4s;
          }

          .mobile-menu-btn{
            display:block;
          }

          .about-grid,
          .contact-grid{
            grid-template-columns:1fr;
          }

          .about-image img{
            height:400px;
          }

          .section-title{
            font-size:42px;
          }

          .hero h1{
            font-size:65px;
          }

        }

        @media(max-width:600px){

          section{
            padding:70px 0;
          }

          .hero h1{
            font-size:48px;
          }

          .hero p{
            font-size:15px;
          }

          .hero-btns{
            flex-direction:column;
            align-items:center;
          }

          .btn{
            width:100%;
            justify-content:center;
          }

          .section-title{
            font-size:36px;
          }

          .room-title{
            font-size:30px;
          }

          .gallery-grid img{
            height:220px;
          }

        }
      `}
      </style>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="container nav-inner">
          <div className="logo">SUGANDH</div>

          <div className="nav-links">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={active === item ? "active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="container hero-content">
          <h1>
            Luxury Stay <br />
            <span className="gold">In Jaipur</span>
          </h1>

          <p>
            Experience luxury, comfort, and elegance at Hotel Sugandh Retreat
            near Jaipur Railway Station.
          </p>

          <div className="hero-btns">
            <a href="tel:9530210019" className="btn">
              <Phone size={18} />
              Call Now
            </a>

            <a
              href="https://wa.me/919530210019"
              target="_blank"
              className="btn outline-btn"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="container about-grid">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&q=80"
              alt=""
            />
          </div>

          <div>
            <div className="section-tag">About Us</div>

            <h2 className="section-title">
              Elegant Luxury <br />
              Hotel Experience
            </h2>

            <p className="section-text">
              Hotel Sugandh Retreat offers luxurious rooms, warm hospitality,
              modern amenities, and a prime location near Jaipur Railway
              Station.
              <br />
              <br />
              Perfect for family stays, business trips, and romantic getaways.
            </p>
          </div>
        </div>
      </section>

      {/* ROOMS */}
      <section id="rooms" style={{ background: "#111" }}>
        <div className="container">
          <div className="section-tag">Rooms</div>

          <h2 className="section-title">
            Luxury Rooms <br />
            & Suites
          </h2>

          <div className="room-grid">
            {rooms.map((room, index) => (
              <div className="room-card" key={index}>
                <img src={room.image} alt="" />

                <div className="room-content">
                  <h3 className="room-title">{room.title}</h3>

                  <div className="price">{room.price}/night</div>

                  <a href="tel:9530210019" className="btn">
                    Book Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section id="amenities">
        <div className="container">
          <div className="section-tag">Amenities</div>

          <h2 className="section-title">
            Comfort & <br />
            Convenience
          </h2>

          <div className="amenities-grid">
            <div className="amenity">
              <Wifi size={40} />
              <h3>Free WiFi</h3>
            </div>

            <div className="amenity">
              <Car size={40} />
              <h3>Parking</h3>
            </div>

            <div className="amenity">
              <Coffee size={40} />
              <h3>Restaurant</h3>
            </div>

            <div className="amenity">
              <Star size={40} />
              <h3>Luxury Rooms</h3>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" style={{ background: "#111" }}>
        <div className="container">
          <div className="section-tag">Gallery</div>

          <h2 className="section-title">
            Explore Our <br />
            Beautiful Hotel
          </h2>

          <div className="gallery-grid">
            {gallery.map((img, index) => (
              <img key={index} src={img} alt="" />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="container contact-grid">
          <div className="contact-box">
            <div className="section-tag">Contact</div>

            <h2 className="section-title">
              Book Your <br />
              Stay Today
            </h2>

            <div className="contact-item">
              <Phone size={22} />
              <div>
                <h4>Call Us</h4>
                <p>9530210019</p>
              </div>
            </div>

            <div className="contact-item">
              <MapPin size={22} />
              <div>
                <h4>Address</h4>
                <p>Near Jaipur Railway Station, Jaipur</p>
              </div>
            </div>
          </div>

          <div className="contact-box">
            <input type="text" placeholder="Your Name" />
            <input type="text" placeholder="Phone Number" />
            <textarea placeholder="Your Message"></textarea>

            <button className="btn" style={{ width: "100%" }}>
              Send Inquiry
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="container">
          © 2026 Hotel Sugandh Retreat · Jaipur Rajasthan
        </div>
      </footer>

      {/* STICKY BUTTONS */}
      <div className="sticky-buttons">
        <a
          href="https://wa.me/919530210019"
          target="_blank"
          className="sticky-btn whatsapp"
        >
          <MessageCircle size={26} />
        </a>

        <a href="tel:9530210019" className="sticky-btn call">
          <Phone size={26} />
        </a>
      </div>
    </>
  );
}