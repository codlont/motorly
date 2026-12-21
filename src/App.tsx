import { useMemo, useRef, useState } from "react";
import {
  ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Globe2, Heart, Menu,
  Search, ShieldCheck, SlidersHorizontal, Truck, X
} from "lucide-react";

type Vehicle = {
  id: number;
  year: number;
  make: string;
  model: string;
  trim: string;
  price: number;
  mileage: string;
  type: "New" | "Pre-owned";
  category: string;
  image: string;
  tag?: string;
};

const vehicles: Vehicle[] = [
  { id: 1, year: 2025, make: "Porsche", model: "911 Carrera", trim: "Carrera GTS · PDK", price: 168900, mileage: "1,240 mi", type: "Pre-owned", category: "Coupe", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85", tag: "JUST ARRIVED" },
  { id: 2, year: 2025, make: "Mercedes-Benz", model: "AMG GT", trim: "AMG GT 55 · 4MATIC+", price: 142500, mileage: "New", type: "New", category: "Coupe", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85", tag: "NEW ARRIVAL" },
  { id: 3, year: 2024, make: "BMW", model: "M4 Competition", trim: "Competition xDrive", price: 89400, mileage: "5,810 mi", type: "Pre-owned", category: "Coupe", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85" },
  { id: 4, year: 2025, make: "Range Rover", model: "Sport", trim: "Dynamic SE · P400", price: 119900, mileage: "New", type: "New", category: "SUV", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85" },
  { id: 5, year: 2023, make: "Audi", model: "RS  e-tron GT", trim: " quattro", price: 103800, mileage: "8,420 mi", type: "Pre-owned", category: "Electric", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85", tag: "LOW MILEAGE" },
  { id: 6, year: 2024, make: "Lexus", model: "LC 500", trim: "Inspiration Series", price: 101500, mileage: "3,190 mi", type: "Pre-owned", category: "Coupe", image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1200&q=85" },
];

const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All vehicles");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [shippingOpen, setShippingOpen] = useState(false);
  const [toast, setToast] = useState("");
  const featuredTrack = useRef<HTMLDivElement>(null);
  const slideFeatured = (direction: number) => featuredTrack.current?.scrollBy({ left: direction * (featuredTrack.current.clientWidth * 0.72), behavior: "smooth" });

  const filteredVehicles = useMemo(() => vehicles.filter((car) => {
    const matchesFilter = activeFilter === "All vehicles" || car.type === activeFilter || car.category === activeFilter;
    const haystack = `${car.year} ${car.make} ${car.model} ${car.trim}`.toLowerCase();
    return matchesFilter && haystack.includes(search.toLowerCase());
  }), [activeFilter, search]);

  const toggleSaved = (id: number) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2800);
  };

  return (
    <div className="site-shell">
      <div className="announcement"><span>CALIFORNIA, USA</span><span className="announcement-dot" /> <span>EXCEPTIONAL CARS. A MORE PERSONAL EXPERIENCE.</span><button onClick={() => setShippingOpen(true)}>Worldwide shipping enquiries <ArrowUpRight size={13} /></button></div>
      <header className="header">
        <a className="wordmark" href="#" aria-label="Motorly home">motorly<span>®</span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a className="nav-active" href="#inventory" onClick={() => setMenuOpen(false)}>Inventory</a>
          <a href="#arrivals" onClick={() => setMenuOpen(false)}>New arrivals</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>The Motorly difference</a>
          <a href="#shipping" onClick={() => { setMenuOpen(false); setShippingOpen(true); }}>Shipping</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button saved-head" aria-label="Saved vehicles" onClick={() => showToast(saved.length ? `${saved.length} vehicle(s) saved` : "Your saved list is empty")}><Heart size={18} /><span>{saved.length || ""}</span></button>
          <a className="contact-link" href="#contact">Talk to our team <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> THE DRIVE, RECONSIDERED</div>
            <h1>Find the car<br />that feels <em>like you.</em></h1>
            <p className="hero-description">A considered collection of exceptional new and pre-owned vehicles, selected with care in California.</p>
            <div className="hero-buttons"><a className="button button-dark" href="#inventory">Explore inventory <ArrowUpRight size={16} /></a><a className="text-button" href="#experience">Discover Motorly <ArrowRight size={16} /></a></div>
            <div className="hero-foot"><div className="hero-stat"><strong>CURATED</strong><span>Vehicles worth the drive</span></div><div className="hero-stat"><strong>PERSONAL</strong><span>People, not pressure</span></div></div>
          </div>
          <div className="hero-visual">
            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=90" alt="Porsche sports car on a mountain road" />
            <div className="hero-image-shade" />
            <div className="hero-image-caption"><span>01 / THE MOTORLY EDIT</span><span>CALIFORNIA · EST. 2025</span></div>
            <div className="hero-image-card"><span className="mini-label">A DIFFERENT KIND OF DEALERSHIP</span><strong>Good cars.<br />Good people.<br /><i>Good journeys.</i></strong><ArrowDownRight size={22} /></div>
          </div>
          <div className="hero-index">01 <span /> 04</div>
        </section>


        <section className="featured-section" id="arrivals">
          <div className="featured-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> THE MOTORLY SELECTION</div><h2>In the <em>spotlight.</em></h2><p>A closer look at a few cars worth getting excited about.</p></div>
            <div className="featured-controls"><span>01 — 0{vehicles.length}</span><button aria-label="Previous featured cars" onClick={() => slideFeatured(-1)}><ChevronLeft /></button><button aria-label="Next featured cars" onClick={() => slideFeatured(1)}><ChevronRight /></button></div>
          </div>
          <div className="featured-track" ref={featuredTrack}>
            {vehicles.map((car, index) => <article className="featured-card" key={car.id} onClick={() => setSelectedVehicle(car)}>
              <div className="featured-photo"><img src={car.image} alt={`${car.year} ${car.make} ${car.model}`} loading="lazy" /><span className="featured-number">0{index + 1}</span><button className={saved.includes(car.id) ? "featured-save is-saved" : "featured-save"} aria-label="Save vehicle" onClick={(event) => { event.stopPropagation(); toggleSaved(car.id); }}><Heart size={18} fill={saved.includes(car.id) ? "currentColor" : "none"} /></button><span className="featured-open"><ArrowUpRight size={20} /></span></div>
              <div className="featured-info"><div><span>{car.type.toUpperCase()} · {car.year}</span><h3>{car.make} <em>{car.model}</em></h3><p>{car.trim}</p></div><strong>{money(car.price)}</strong></div>
            </article>)}
          </div>
          <div className="featured-bottom"><span>SCROLL TO EXPLORE THE COLLECTION</span><div className="featured-progress"><i /></div><a href="#inventory">Explore all vehicles <ArrowUpRight size={15} /></a></div>
        </section>

        <section className="inventory-section" id="inventory">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> THE COLLECTION</div><h2>Find your <em>next drive.</em></h2></div>
            <a href="#all-inventory" className="view-all">View all inventory <ArrowUpRight size={16} /></a>
          </div>
          <div className="inventory-toolbar">
            <div className="filter-tabs">{["All vehicles", "New", "Pre-owned", "SUV", "Coupe"].map((filter) => <button key={filter} className={activeFilter === filter ? "filter-tab active" : "filter-tab"} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div>
            <label className="search-field"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search make or model" /><SlidersHorizontal size={16} /></label>
          </div>
          <div className="vehicle-grid" id="all-inventory">
            {filteredVehicles.slice(0, 4).map((car) => <article className="vehicle-card" key={car.id}>
              <div className="vehicle-image-wrap" onClick={() => setSelectedVehicle(car)} role="button" tabIndex={0} onKeyDown={(event) => event.key === "Enter" && setSelectedVehicle(car)}>
                <img src={car.image} alt={`${car.year} ${car.make} ${car.model}`} loading="lazy" />
                {car.tag && <span className="vehicle-tag">{car.tag}</span>}
                <button className={saved.includes(car.id) ? "save-button is-saved" : "save-button"} aria-label="Save vehicle" onClick={(event) => { event.stopPropagation(); toggleSaved(car.id); }}><Heart size={17} fill={saved.includes(car.id) ? "currentColor" : "none"} /></button>
                <span className="image-arrow"><ArrowUpRight size={17} /></span>
              </div>
              <div className="vehicle-meta"><span>{car.type.toUpperCase()}</span><span>{car.mileage}</span></div>
              <h3>{car.year} {car.make} {car.model}</h3>
              <p className="vehicle-trim">{car.trim}</p>
              <div className="vehicle-bottom"><strong>{money(car.price)}</strong><button onClick={() => setSelectedVehicle(car)}>View details <ArrowUpRight size={14} /></button></div>
            </article>)}
            {filteredVehicles.length === 0 && <div className="empty-state">No vehicles match that search. Try another make or model.</div>}
          </div>
          <div className="inventory-bottom"><span>Showing {Math.min(filteredVehicles.length, 4)} of {filteredVehicles.length} featured vehicles</span><a href="#contact">Looking for something specific? <ArrowRight size={14} /></a></div>
        </section>

        <section className="manifesto" id="experience">
          <div className="manifesto-image"><img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=85" alt="Premium car detail" loading="lazy" /><span>THE MOTORLY APPROACH / 001</span></div>
          <div className="manifesto-copy"><div className="eyebrow"><span className="eyebrow-line" /> MORE THAN A TRANSACTION</div><h2>Buying a car<br />should feel as<br /><em>good as driving it.</em></h2><p>We believe the right car is about more than a spec sheet. It is the feeling when you turn the key, the confidence in your choice, and the people who help you get there.</p><a className="text-button" href="#contact">Get to know us <ArrowRight size={16} /></a><div className="manifesto-mark">M<span>.</span></div></div>
        </section>

        <section className="service-strip" id="shipping">
          <div className="service-intro"><div className="eyebrow"><span className="eyebrow-line" /> FROM CALIFORNIA, OUTWARD</div><h2>Your next drive<br /><em>has no borders.</em></h2><p>Found the right car from overseas? Talk to our team about export arrangements and destination-specific shipping options.</p><button className="button button-dark" onClick={() => setShippingOpen(true)}>Ask about shipping <ArrowUpRight size={16} /></button></div>
          <div className="service-items"><div className="service-item"><span className="service-icon"><Globe2 /></span><div><strong>Worldwide enquiries</strong><p>Tell us where you are and we'll discuss possible arrangements.</p></div><ArrowUpRight size={17} /></div><div className="service-item"><span className="service-icon"><ShieldCheck /></span><div><strong>Clear information</strong><p>Transparent vehicle details and guidance on export considerations.</p></div><ArrowUpRight size={17} /></div><div className="service-item"><span className="service-icon"><Truck /></span><div><strong>Shipping conversations</strong><p>Request a tailored quote. Duties and import rules depend on destination.</p></div><ArrowUpRight size={17} /></div></div>
        </section>

        <section className="contact-band" id="contact"><div><div className="eyebrow"><span className="eyebrow-line" /> LET'S FIND YOURS</div><h2>Have a car in mind?</h2><p>Tell us what you're looking for. We'll take it from there.</p></div><a className="button button-light" href="mailto:hello@motorly.com?subject=Motorly%20vehicle%20enquiry">Talk to Motorly <ArrowUpRight size={16} /></a></section>
      </main>

      <footer className="footer"><a className="wordmark footer-mark" href="#">motorly<span>®</span></a><span>© 2026 MOTORLY. ALL RIGHTS RESERVED.</span><span>CALIFORNIA, USA</span><a href="#top">BACK TO TOP ↑</a></footer>

      {selectedVehicle && <div className="modal-backdrop" onClick={() => setSelectedVehicle(null)}><div className="vehicle-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedVehicle(null)}><X /></button><img src={selectedVehicle.image} alt={selectedVehicle.model} /><div className="modal-content"><span className="eyebrow">MOTORLY COLLECTION / {String(selectedVehicle.id).padStart(2, "0")}</span><h2>{selectedVehicle.year} {selectedVehicle.make} {selectedVehicle.model}</h2><p>{selectedVehicle.trim}</p><strong className="modal-price">{money(selectedVehicle.price)}</strong><div className="modal-specs"><span>{selectedVehicle.type}</span><span>{selectedVehicle.mileage}</span><span>{selectedVehicle.category}</span></div><p className="modal-note">Interested in this vehicle? Contact our California team for availability, a full specification sheet, additional photos or a shipping enquiry.</p><a className="button button-dark" href={`mailto:hello@motorly.com?subject=${encodeURIComponent(`Enquiry: ${selectedVehicle.year} ${selectedVehicle.make} ${selectedVehicle.model}`)}`}>Enquire about this vehicle <ArrowUpRight size={16} /></a></div></div></div>}

      {shippingOpen && <div className="modal-backdrop" onClick={() => setShippingOpen(false)}><div className="shipping-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setShippingOpen(false)}><X /></button><div className="eyebrow"><span className="eyebrow-line" /> MOTORLY WORLDWIDE</div><h2>Where would you<br /><em>like your car delivered?</em></h2><p>Send us your destination and the vehicle you're interested in. Our team can review possible export and shipping arrangements.</p><form onSubmit={(event) => { event.preventDefault(); const form = new FormData(event.currentTarget); const subject = encodeURIComponent("Motorly worldwide shipping enquiry"); const body = encodeURIComponent(`Name: ${form.get("name")}\nEmail: ${form.get("email")}\nDestination: ${form.get("destination")}\nVehicle: ${form.get("vehicle")}\nMessage: ${form.get("message")}`); window.location.href = `mailto:hello@motorly.com?subject=${subject}&body=${body}`; }}><input name="name" placeholder="Your name" required /><input name="email" type="email" placeholder="Email address" required /><input name="destination" placeholder="Country / destination" required /><input name="vehicle" placeholder="Vehicle of interest (optional)" /><textarea name="message" placeholder="Anything else we should know?" rows={3} /><button className="button button-dark" type="submit">Prepare enquiry <ArrowUpRight size={16} /></button><small>Submitting opens your email app. Shipping availability, costs and import requirements are confirmed individually.</small></form></div></div>}

      {toast && <div className="toast"><Check size={16} /> {toast}</div>}
    </div>
  );
}

export default App;