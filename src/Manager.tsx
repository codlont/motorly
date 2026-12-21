import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CarFront, Check, ChevronDown,
  CircleHelp, Command, Download, Eye, Filter, Gauge, Globe2, LayoutDashboard,
  LogOut, Menu, MessageSquare, MoreHorizontal, Plus, Search, Settings, ShieldCheck,
  SlidersHorizontal, Sparkles, TrendingUp, Truck, Upload, X
} from "lucide-react";
import "./manager.css";

type Vehicle = {
  id: number; year: number; make: string; model: string; trim: string;
  price: number; mileage: string; status: "Available" | "Reserved" | "Sold";
  condition: "New" | "Pre-owned"; image: string;
};

const starterVehicles: Vehicle[] = [
  { id: 1, year: 2025, make: "Porsche", model: "911 Carrera GTS", trim: "PDK · Sport Chrono", price: 168900, mileage: "1,240 mi", status: "Available", condition: "Pre-owned", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=500&q=80" },
  { id: 2, year: 2025, make: "Mercedes-Benz", model: "AMG GT 55", trim: "4MATIC+", price: 142500, mileage: "New", status: "Available", condition: "New", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=500&q=80" },
  { id: 3, year: 2024, make: "BMW", model: "M4 Competition", trim: "xDrive", price: 89400, mileage: "5,810 mi", status: "Reserved", condition: "Pre-owned", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=500&q=80" },
  { id: 4, year: 2025, make: "Range Rover", model: "Sport Dynamic SE", trim: "P400", price: 119900, mileage: "New", status: "Available", condition: "New", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=500&q=80" },
];

const inquiries = [
  { name: "Alex Morgan", email: "alex.morgan@example.com", vehicle: "2025 Porsche 911 Carrera GTS", type: "Vehicle enquiry", time: "18 min ago", status: "New" },
  { name: "Olivia Chen", email: "olivia.chen@example.com", vehicle: "2025 Mercedes-Benz AMG GT 55", type: "Shipping quote · Japan", time: "1 hr ago", status: "New" },
  { name: "Daniel Brooks", email: "daniel.brooks@example.com", vehicle: "2024 BMW M4 Competition", type: "Test drive request", time: "Yesterday", status: "In progress" },
];

const formatMoney = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);

function Manager() {
  const [section, setSection] = useState("Overview");
  const [vehicles, setVehicles] = useState(starterVehicles);
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Vehicle | null>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState({ year: "2025", make: "", model: "", trim: "", price: "", mileage: "", condition: "Pre-owned", status: "Available", image: "" });

  const filtered = useMemo(() => vehicles.filter((v) => `${v.year} ${v.make} ${v.model} ${v.trim}`.toLowerCase().includes(query.toLowerCase())), [vehicles, query]);
  const available = vehicles.filter((v) => v.status === "Available").length;
  const totalValue = vehicles.filter((v) => v.status !== "Sold").reduce((sum, v) => sum + v.price, 0);

  const openNew = () => {
    setEditing(null);
    setForm({ year: "2025", make: "", model: "", trim: "", price: "", mileage: "", condition: "Pre-owned", status: "Available", image: "" });
    setShowForm(true);
  };
  const openEdit = (vehicle: Vehicle) => {
    setEditing(vehicle);
    setForm({ year: String(vehicle.year), make: vehicle.make, model: vehicle.model, trim: vehicle.trim, price: String(vehicle.price), mileage: vehicle.mileage, condition: vehicle.condition, status: vehicle.status, image: vehicle.image });
    setShowForm(true);
  };
  const saveVehicle = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const item: Vehicle = { id: editing?.id ?? Date.now(), year: Number(form.year), make: form.make.trim(), model: form.model.trim(), trim: form.trim.trim(), price: Number(form.price), mileage: form.mileage.trim() || "Not specified", condition: form.condition as Vehicle["condition"], status: form.status as Vehicle["status"], image: form.image.trim() || "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=500&q=80" };
    setVehicles((current) => editing ? current.map((v) => v.id === editing.id ? item : v) : [item, ...current]);
    setShowForm(false);
    setNotice(editing ? "Vehicle details updated" : "Vehicle added to this dashboard");
    window.setTimeout(() => setNotice(""), 2600);
  };
  const removeVehicle = (id: number) => {
    if (window.confirm("Remove this vehicle from the current dashboard list?")) setVehicles((current) => current.filter((v) => v.id !== id));
  };

  const navItems = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Inventory", icon: CarFront, count: vehicles.length },
    { label: "Enquiries", icon: MessageSquare, count: inquiries.length },
    { label: "Shipping requests", icon: Truck },
  ];

  return <div className="manager-shell">
    <aside className={mobileNav ? "manager-sidebar mobile-open" : "manager-sidebar"}>
      <div className="manager-brand"><a href="/" className="manager-wordmark">motorly<span>®</span></a><span className="manager-label">OWNER DASHBOARD PREVIEW</span></div>
      <div className="manager-workspace"><span className="workspace-avatar">M</span><span><strong>Motorly California</strong><small>Owner workspace</small></span><ChevronDown size={15} /></div>
      <div className="manager-nav-label">WORKSPACE</div>
      <nav>{navItems.map(({ label, icon: Icon, count }) => <button key={label} className={section === label ? "manager-nav-item selected" : "manager-nav-item"} onClick={() => { setSection(label); setMobileNav(false); }}><Icon size={18} /><span>{label}</span>{count !== undefined && <small>{count}</small>}</button>)}</nav>
      <div className="manager-nav-label manager-nav-spaced">PREFERENCES</div>
      <nav><button className="manager-nav-item" onClick={() => setNotice("Settings will be connected in a later release")}><Settings size={18}/><span>Settings</span></button><button className="manager-nav-item" onClick={() => setNotice("Help centre is coming soon")}><CircleHelp size={18}/><span>Help centre</span></button></nav>
      <div className="sidebar-bottom"><div className="secure-note"><ShieldCheck size={17}/><span><strong>Dashboard preview</strong><small>Authentication not connected</small></span></div><a href="/" className="back-store"><ArrowDownRight size={16}/> View storefront</a></div>
    </aside>

    <div className="manager-main">
      <header className="manager-topbar"><button className="manager-mobile-menu" onClick={() => setMobileNav(!mobileNav)}><Menu/></button><div className="breadcrumbs">Motorly <span>/</span> <strong>{section}</strong></div><div className="topbar-right"><span className="live-indicator"><i/> Storefront overview</span><button className="manager-bell" onClick={() => setNotice("You're all caught up")}><Bell size={18}/><i/></button><span className="owner-avatar">M</span></div></header>
      <main className="manager-content">
        <div className="manager-page-heading"><div><div className="manager-kicker">MONDAY, DECEMBER 21, 2026 <span>·</span> CALIFORNIA, USA</div><h1>{section === "Overview" ? "Good to see you." : section}</h1><p>{section === "Overview" ? "Here's what's happening with your dealership." : section === "Inventory" ? "Manage the vehicles available in your Motorly collection." : section === "Enquiries" ? "Keep track of customer questions and requests." : "Review international and domestic delivery enquiries."}</p></div>{section === "Inventory" && <button className="manager-primary" onClick={openNew}><Plus size={17}/> Add a vehicle</button>}</div>

        {section === "Overview" && <>
          <div className="manager-stat-grid">
            <div className="manager-stat-card"><div className="stat-top"><span>Total vehicles</span><CarFront size={18}/></div><strong>{vehicles.length}</strong><small><span className="stat-positive"><ArrowUpRight size={13}/> Inventory</span> currently listed</small></div>
            <div className="manager-stat-card"><div className="stat-top"><span>Available</span><Check size={18}/></div><strong>{available}</strong><small>Ready for customer enquiries</small></div>
            <div className="manager-stat-card"><div className="stat-top"><span>Inventory value</span><TrendingUp size={18}/></div><strong>{formatMoney(totalValue)}</strong><small>Based on current asking prices</small></div>
            <div className="manager-stat-card"><div className="stat-top"><span>Open enquiries</span><MessageSquare size={18}/></div><strong>{inquiries.length}</strong><small><span className="stat-positive">2 new</span> in this sample inbox</small></div>
          </div>
          <div className="manager-overview-grid">
            <section className="manager-panel inventory-panel"><div className="panel-heading"><div><h2>Recent inventory</h2><p>Your latest vehicle listings</p></div><button onClick={() => setSection("Inventory")}>Manage inventory <ArrowUpRight size={14}/></button></div><div className="manager-table-wrap"><table className="manager-table"><thead><tr><th>VEHICLE</th><th>PRICE</th><th>STATUS</th><th></th></tr></thead><tbody>{vehicles.slice(0,4).map((v) => <tr key={v.id}><td><div className="table-vehicle"><img src={v.image} alt=""/><span><strong>{v.year} {v.make}</strong><small>{v.model}</small></span></div></td><td className="table-price">{formatMoney(v.price)}</td><td><span className={`status-pill ${v.status.toLowerCase()}`}>{v.status}</span></td><td><button className="table-more" onClick={() => openEdit(v)}><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table></div></section>
            <section className="manager-panel activity-panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>Latest customer interactions</p></div><Activity size={18}/></div>{inquiries.map((item, i) => <div className="activity-row" key={item.email}><span className={`activity-avatar avatar-${i}`}>{item.name.split(" ").map((n) => n[0]).join("")}</span><span className="activity-copy"><strong>{item.name}</strong><small>{item.type}</small><small>{item.time}</small></span>{item.status === "New" && <i className="activity-unread"/>}</div>)}</section>
          </div>
          <div className="manager-note"><Sparkles size={17}/><span><strong>Your workspace is ready for setup.</strong> Connect a database and image storage before adding real stock or customer records.</span></div>
        </>}

        {section === "Inventory" && <section className="manager-panel full-panel"><div className="inventory-controls"><label className="manager-search"><Search size={17}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search vehicles by make or model"/></label><button className="manager-filter" onClick={() => setQuery("")}><Filter size={16}/> Clear search</button><span className="result-count">{filtered.length} vehicles</span></div><div className="manager-table-wrap"><table className="manager-table inventory-full-table"><thead><tr><th>VEHICLE</th><th>CONDITION</th><th>MILEAGE</th><th>PRICE</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{filtered.map((v) => <tr key={v.id}><td><div className="table-vehicle"><img src={v.image} alt=""/><span><strong>{v.year} {v.make}</strong><small>{v.model} · {v.trim}</small></span></div></td><td>{v.condition}</td><td>{v.mileage}</td><td className="table-price">{formatMoney(v.price)}</td><td><span className={`status-pill ${v.status.toLowerCase()}`}>{v.status}</span></td><td><div className="row-actions"><button onClick={() => openEdit(v)}>Edit</button><button onClick={() => removeVehicle(v.id)} aria-label="Remove vehicle"><X size={15}/></button></div></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="manager-empty">No vehicles found. Try another search or add a vehicle.</div>}</div></section>}

        {(section === "Enquiries" || section === "Shipping requests") && <section className="manager-panel full-panel"><div className="panel-heading"><div><h2>{section === "Enquiries" ? "Customer enquiries" : "Shipping enquiries"}</h2><p>Sample records to preview the management workflow.</p></div><button className="manager-filter"><Download size={15}/> Export</button></div><div className="inquiry-list">{inquiries.filter((item) => section === "Enquiries" || item.type.toLowerCase().includes("shipping")).map((item) => <article className="inquiry-card" key={item.email}><div className="inquiry-avatar">{item.name.split(" ").map((n) => n[0]).join("")}</div><div className="inquiry-info"><strong>{item.name}</strong><span>{item.email}</span><p>{item.type} · {item.vehicle}</p></div><div className="inquiry-end"><span className={item.status === "New" ? "status-pill reserved" : "status-pill available"}>{item.status}</span><small>{item.time}</small></div></article>)}</div></section>}
      </main>
    </div>

    {showForm && <div className="manager-modal-backdrop" onClick={() => setShowForm(false)}><div className="vehicle-form-modal" onClick={(e) => e.stopPropagation()}><div className="form-modal-heading"><div><span className="manager-kicker">MOTORLY INVENTORY</span><h2>{editing ? "Edit vehicle" : "Add a vehicle"}</h2><p>Enter the vehicle details shown on your storefront.</p></div><button onClick={() => setShowForm(false)}><X/></button></div><form onSubmit={saveVehicle}><div className="form-grid"><label>Year<input required type="number" min="1900" max="2035" value={form.year} onChange={(e) => setForm({...form, year:e.target.value})}/></label><label>Make<input required value={form.make} onChange={(e) => setForm({...form, make:e.target.value})} placeholder="e.g. Porsche"/></label><label>Model<input required value={form.model} onChange={(e) => setForm({...form, model:e.target.value})} placeholder="e.g. 911 Carrera"/></label><label>Trim / version<input value={form.trim} onChange={(e) => setForm({...form, trim:e.target.value})} placeholder="e.g. GTS PDK"/></label><label>Asking price (USD)<input required type="number" min="0" value={form.price} onChange={(e) => setForm({...form, price:e.target.value})} placeholder="168900"/></label><label>Mileage<input value={form.mileage} onChange={(e) => setForm({...form, mileage:e.target.value})} placeholder="e.g. 1,240 mi or New"/></label><label>Condition<select value={form.condition} onChange={(e) => setForm({...form, condition:e.target.value})}><option>New</option><option>Pre-owned</option></select></label><label>Availability<select value={form.status} onChange={(e) => setForm({...form, status:e.target.value})}><option>Available</option><option>Reserved</option><option>Sold</option></select></label><label className="form-span">Main photo URL<input value={form.image} onChange={(e) => setForm({...form, image:e.target.value})} placeholder="Paste an image URL (storage upload coming next)"/></label></div><div className="form-modal-footer"><span>All prices are in USD.</span><button type="button" className="manager-filter" onClick={() => setShowForm(false)}>Cancel</button><button type="submit" className="manager-primary"><Check size={16}/> {editing ? "Save changes" : "Add vehicle"}</button></div></form></div></div>}
    {notice && <div className="manager-toast"><Check size={16}/>{notice}</div>}
  </div>;
}

export default Manager;
