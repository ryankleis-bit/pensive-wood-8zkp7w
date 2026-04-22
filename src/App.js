import { useState, useMemo } from "react";

const CATEGORIES = ["All", "Plumbing", "Electrical", "HVAC", "Roofing", "Landscaping", "General Construction", "Painting", "Flooring", "Carpentry"];

const INITIAL_CONTRACTORS = [
  {
    id: 1, name: "Rivera & Sons Plumbing", category: "Plumbing",
    location: "Santa Ana, CA", phone: "(714) 555-0192", email: "rivera@example.com",
    description: "Family-owned plumbing business with 20+ years serving Orange County.",
    reviews: [
      { id: 1, author: "Maria T.", rating: 5, date: "2025-03-12", text: "Showed up on time, fixed our leak quickly and cleanly. Highly recommend!" },
      { id: 2, author: "James K.", rating: 4, date: "2025-01-08", text: "Great work on our bathroom remodel. Very professional." }
    ]
  },
  {
    id: 2, name: "Bright Spark Electric", category: "Electrical",
    location: "Anaheim, CA", phone: "(714) 555-0348", email: "brightSpark@example.com",
    description: "Licensed electricians for residential and commercial projects.",
    reviews: [
      { id: 1, author: "Sandra L.", rating: 5, date: "2025-04-01", text: "Panel upgrade was done in one day. Clean, safe, and fairly priced." },
      { id: 2, author: "Tom R.", rating: 3, date: "2024-12-20", text: "Good work but scheduling took a while." }
    ]
  },
  {
    id: 3, name: "Cool Breeze HVAC", category: "HVAC",
    location: "Garden Grove, CA", phone: "(714) 555-0521", email: "coolbreeze@example.com",
    description: "AC installation, repair, and maintenance. Servicing SoCal for 15 years.",
    reviews: [
      { id: 1, author: "Olivia M.", rating: 5, date: "2025-02-14", text: "Our AC died in August — they came same day and had it running in hours. Lifesavers!" }
    ]
  },
  {
    id: 4, name: "Peak Roofing Co.", category: "Roofing",
    location: "Irvine, CA", phone: "(949) 555-0774", email: "peakroofing@example.com",
    description: "Full roof replacements, repairs, and inspections. Licensed & insured.",
    reviews: [
      { id: 1, author: "David H.", rating: 4, date: "2025-03-28", text: "Replaced our entire roof on budget. Good communication throughout." },
      { id: 2, author: "Priya S.", rating: 5, date: "2025-01-15", text: "Leak fixed fast. Would hire again without hesitation." }
    ]
  },
  {
    id: 5, name: "GreenThumb Landscaping", category: "Landscaping",
    location: "Tustin, CA", phone: "(714) 555-0943", email: "greenthumb@example.com",
    description: "Drought-tolerant landscapes, lawn care, and hardscaping.",
    reviews: [
      { id: 1, author: "Cynthia B.", rating: 5, date: "2025-04-10", text: "Transformed our backyard into something stunning. True artists." }
    ]
  }
];

const StarRating = ({ value, onChange, size = 20 }) => (
  <div style={{ display: "flex", gap: 2 }}>
    {[1,2,3,4,5].map(s => (
      <span key={s}
        onClick={() => onChange && onChange(s)}
        style={{
          fontSize: size, cursor: onChange ? "pointer" : "default",
          color: s <= value ? "#f59e0b" : "#d1d5db",
          transition: "color 0.15s"
        }}>★</span>
    ))}
  </div>
);

const avgRating = (reviews) => reviews.length === 0 ? 0 : reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;

const Badge = ({ label }) => (
  <span style={{
    background: "#ecfdf5", color: "#065f46", fontSize: 11, fontWeight: 700,
    padding: "2px 10px", borderRadius: 99, letterSpacing: "0.05em",
    textTransform: "uppercase", fontFamily: "inherit"
  }}>{label}</span>
);

export default function App() {
  const [view, setView] = useState("browse"); // browse | detail | admin
  const [contractors, setContractors] = useState(INITIAL_CONTRACTORS);
  const [selectedId, setSelectedId] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [reviewForm, setReviewForm] = useState({ author: "", rating: 5, text: "" });
  const [adminForm, setAdminForm] = useState({ name: "", category: "Plumbing", location: "", phone: "", email: "", description: "" });
  const [adminTab, setAdminTab] = useState("add"); // add | manage
  const [editId, setEditId] = useState(null);

  const filtered = useMemo(() => contractors.filter(c => {
    const matchCat = categoryFilter === "All" || c.category === categoryFilter;
    const q = search.toLowerCase();
    const matchSearch = !q || c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q) || c.location.toLowerCase().includes(q);
    return matchCat && matchSearch;
  }), [contractors, categoryFilter, search]);

  const selected = contractors.find(c => c.id === selectedId);

  const submitReview = () => {
    if (!reviewForm.author.trim() || !reviewForm.text.trim()) return;
    setContractors(prev => prev.map(c => c.id === selectedId ? {
      ...c,
      reviews: [...c.reviews, { id: Date.now(), ...reviewForm, date: new Date().toISOString().slice(0,10) }]
    } : c));
    setReviewForm({ author: "", rating: 5, text: "" });
  };

  const submitAdmin = () => {
    if (!adminForm.name.trim()) return;
    if (editId) {
      setContractors(prev => prev.map(c => c.id === editId ? { ...c, ...adminForm } : c));
      setEditId(null);
    } else {
      setContractors(prev => [...prev, { ...adminForm, id: Date.now(), reviews: [] }]);
    }
    setAdminForm({ name: "", category: "Plumbing", location: "", phone: "", email: "", description: "" });
  };

  const deleteContractor = (id) => setContractors(prev => prev.filter(c => c.id !== id));
  const startEdit = (c) => { setAdminForm({ name: c.name, category: c.category, location: c.location, phone: c.phone, email: c.email, description: c.description }); setEditId(c.id); setAdminTab("add"); };

  const styles = {
    app: { fontFamily: "'Georgia', serif", minHeight: "100vh", background: "#f8f7f4", color: "#1c1917" },
    header: {
      background: "#1c1917", color: "#fef3c7", padding: "0 32px",
      display: "flex", alignItems: "center", justifyContent: "space-between", height: 64,
      boxShadow: "0 2px 12px rgba(0,0,0,0.18)"
    },
    logo: { fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", fontFamily: "'Georgia', serif" },
    logoSpan: { color: "#fbbf24" },
    nav: { display: "flex", gap: 8 },
    navBtn: (active) => ({
      background: active ? "#fbbf24" : "transparent",
      color: active ? "#1c1917" : "#fef3c7",
      border: "1.5px solid " + (active ? "#fbbf24" : "rgba(255,255,255,0.2)"),
      borderRadius: 8, padding: "7px 18px", cursor: "pointer",
      fontFamily: "inherit", fontSize: 14, fontWeight: 600, transition: "all 0.15s"
    }),
    main: { maxWidth: 1100, margin: "0 auto", padding: "32px 20px" },
    searchBar: {
      display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap", alignItems: "center"
    },
    input: {
      padding: "10px 16px", borderRadius: 10, border: "1.5px solid #e7e5e4",
      background: "#fff", fontSize: 15, fontFamily: "inherit", outline: "none",
      transition: "border 0.15s"
    },
    catPills: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 },
    pill: (active) => ({
      padding: "6px 16px", borderRadius: 99, border: "1.5px solid " + (active ? "#1c1917" : "#d6d3d1"),
      background: active ? "#1c1917" : "#fff", color: active ? "#fef3c7" : "#57534e",
      cursor: "pointer", fontSize: 13, fontWeight: 600, fontFamily: "inherit", transition: "all 0.15s"
    }),
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 22 },
    card: {
      background: "#fff", borderRadius: 16, padding: "22px 24px",
      boxShadow: "0 1px 4px rgba(0,0,0,0.07)", border: "1px solid #e7e5e4",
      cursor: "pointer", transition: "box-shadow 0.15s, transform 0.15s"
    },
    cardName: { fontSize: 18, fontWeight: 700, marginBottom: 4, color: "#1c1917" },
    cardMeta: { fontSize: 13, color: "#78716c", marginBottom: 10 },
    detailBack: {
      background: "none", border: "none", cursor: "pointer", color: "#78716c",
      fontSize: 14, fontFamily: "inherit", padding: "0 0 18px", display: "flex", alignItems: "center", gap: 6
    },
    detailCard: { background: "#fff", borderRadius: 20, padding: "32px 36px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", marginBottom: 24 },
    sectionTitle: { fontSize: 18, fontWeight: 700, marginBottom: 16, color: "#1c1917", borderBottom: "2px solid #f0ede8", paddingBottom: 8 },
    reviewCard: { background: "#fafaf9", borderRadius: 12, padding: "14px 18px", marginBottom: 12, border: "1px solid #e7e5e4" },
    adminCard: { background: "#fff", borderRadius: 20, padding: "28px 32px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1px solid #e7e5e4", marginBottom: 22 },
    label: { display: "block", fontSize: 13, fontWeight: 600, color: "#57534e", marginBottom: 5 },
    fieldInput: {
      width: "100%", padding: "10px 14px", borderRadius: 10, border: "1.5px solid #e7e5e4",
      fontSize: 14, fontFamily: "inherit", background: "#fafaf9", boxSizing: "border-box", outline: "none"
    },
    btn: (variant = "primary") => ({
      background: variant === "primary" ? "#1c1917" : variant === "danger" ? "#fee2e2" : "#f3f4f6",
      color: variant === "primary" ? "#fef3c7" : variant === "danger" ? "#dc2626" : "#374151",
      border: "none", borderRadius: 10, padding: "10px 22px", fontSize: 14,
      fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "opacity 0.15s"
    }),
    tabRow: { display: "flex", gap: 0, marginBottom: 24, borderBottom: "2px solid #e7e5e4" },
    tab: (active) => ({
      background: "none", border: "none", cursor: "pointer", fontFamily: "inherit",
      fontSize: 15, fontWeight: 700, padding: "10px 24px",
      color: active ? "#1c1917" : "#a8a29e",
      borderBottom: active ? "3px solid #fbbf24" : "3px solid transparent",
      marginBottom: -2, transition: "all 0.15s"
    }),
  };

  if (view === "detail" && selected) {
    const avg = avgRating(selected.reviews);
    return (
      <div style={styles.app}>
        <header style={styles.header}>
          <div style={styles.logo}>Contractor<span style={styles.logoSpan}>Hub</span></div>
          <nav style={styles.nav}>
            <button style={styles.navBtn(false)} onClick={() => { setView("browse"); setSelectedId(null); }}>Browse</button>
            <button style={styles.navBtn(false)} onClick={() => setView("admin")}>Admin</button>
          </nav>
        </header>
        <div style={styles.main}>
          <button style={styles.detailBack} onClick={() => { setView("browse"); setSelectedId(null); }}>
            ← Back to results
          </button>
          <div style={styles.detailCard}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>{selected.name}</div>
                <Badge label={selected.category} />
              </div>
              <div style={{ textAlign: "right" }}>
                <StarRating value={Math.round(avg)} size={24} />
                <div style={{ fontSize: 13, color: "#78716c", marginTop: 3 }}>{avg.toFixed(1)} · {selected.reviews.length} review{selected.reviews.length !== 1 ? "s" : ""}</div>
              </div>
            </div>
            <div style={{ color: "#57534e", marginBottom: 18, lineHeight: 1.6 }}>{selected.description}</div>
            <div style={{ display: "flex", gap: 28, flexWrap: "wrap", fontSize: 14, color: "#78716c" }}>
              <span>📍 {selected.location}</span>
              {selected.phone && <span>📞 {selected.phone}</span>}
              {selected.email && <span>✉️ {selected.email}</span>}
            </div>
          </div>

          <div style={styles.detailCard}>
            <div style={styles.sectionTitle}>Reviews ({selected.reviews.length})</div>
            {selected.reviews.length === 0 && <div style={{ color: "#a8a29e", fontStyle: "italic" }}>No reviews yet. Be the first!</div>}
            {selected.reviews.map(r => (
              <div key={r.id} style={styles.reviewCard}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{r.author}</span>
                  <span style={{ fontSize: 12, color: "#a8a29e" }}>{r.date}</span>
                </div>
                <StarRating value={r.rating} size={16} />
                <div style={{ fontSize: 14, color: "#44403c", marginTop: 6, lineHeight: 1.5 }}>{r.text}</div>
              </div>
            ))}

            <div style={{ marginTop: 28 }}>
              <div style={styles.sectionTitle}>Leave a Review</div>
              <div style={{ marginBottom: 12 }}>
                <label style={styles.label}>Your Name</label>
                <input style={styles.fieldInput} value={reviewForm.author} onChange={e => setReviewForm(p => ({...p, author: e.target.value}))} placeholder="e.g. Jane D." />
              </div>
              <div style={{ marginBottom: 12 }}>
                <label style={styles.label}>Rating</label>
                <StarRating value={reviewForm.rating} onChange={v => setReviewForm(p => ({...p, rating: v}))} size={28} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={styles.label}>Your Review</label>
                <textarea style={{...styles.fieldInput, minHeight: 80, resize: "vertical"}} value={reviewForm.text} onChange={e => setReviewForm(p => ({...p, text: e.target.value}))} placeholder="Share your experience..." />
              </div>
              <button style={styles.btn("primary")} onClick={submitReview}>Submit Review</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === "admin") {
    return (
      <div style={styles.app}>
        <header style={styles.header}>
          <div style={styles.logo}>Contractor<span style={styles.logoSpan}>Hub</span></div>
          <nav style={styles.nav}>
            <button style={styles.navBtn(false)} onClick={() => setView("browse")}>Browse</button>
            <button style={styles.navBtn(true)} onClick={() => setView("admin")}>Admin</button>
          </nav>
        </header>
        <div style={styles.main}>
          <h2 style={{ fontSize: 26, fontWeight: 700, marginBottom: 24, color: "#1c1917" }}>Admin Panel</h2>
          <div style={styles.tabRow}>
            <button style={styles.tab(adminTab === "add")} onClick={() => { setAdminTab("add"); setEditId(null); setAdminForm({ name: "", category: "Plumbing", location: "", phone: "", email: "", description: "" }); }}>
              {editId ? "✏️ Edit Contractor" : "＋ Add Contractor"}
            </button>
            <button style={styles.tab(adminTab === "manage")} onClick={() => setAdminTab("manage")}>Manage Contractors</button>
          </div>

          {adminTab === "add" && (
            <div style={styles.adminCard}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>{editId ? "Edit Contractor" : "Add New Contractor"}</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                {[["name","Business Name"],["location","Location"],["phone","Phone"],["email","Email"]].map(([k,l]) => (
                  <div key={k}>
                    <label style={styles.label}>{l}</label>
                    <input style={styles.fieldInput} value={adminForm[k]} onChange={e => setAdminForm(p => ({...p, [k]: e.target.value}))} placeholder={l} />
                  </div>
                ))}
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={styles.label}>Category</label>
                <select style={styles.fieldInput} value={adminForm.category} onChange={e => setAdminForm(p => ({...p, category: e.target.value}))}>
                  {CATEGORIES.filter(c => c !== "All").map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={styles.label}>Description</label>
                <textarea style={{...styles.fieldInput, minHeight: 80, resize: "vertical"}} value={adminForm.description} onChange={e => setAdminForm(p => ({...p, description: e.target.value}))} placeholder="Brief description of services..." />
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <button style={styles.btn("primary")} onClick={submitAdmin}>{editId ? "Save Changes" : "Add Contractor"}</button>
                {editId && <button style={styles.btn("secondary")} onClick={() => { setEditId(null); setAdminForm({ name: "", category: "Plumbing", location: "", phone: "", email: "", description: "" }); }}>Cancel</button>}
              </div>
            </div>
          )}

          {adminTab === "manage" && (
            <div>
              {contractors.length === 0 && <div style={{ color: "#a8a29e", fontStyle: "italic" }}>No contractors yet.</div>}
              {contractors.map(c => (
                <div key={c.id} style={{ ...styles.adminCard, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>{c.name}</div>
                    <div style={{ fontSize: 13, color: "#78716c" }}>{c.category} · {c.location} · {c.reviews.length} review{c.reviews.length !== 1 ? "s" : ""}</div>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button style={styles.btn("secondary")} onClick={() => { startEdit(c); setAdminTab("add"); }}>Edit</button>
                    <button style={styles.btn("danger")} onClick={() => deleteContractor(c.id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div style={styles.logo}>Contractor<span style={styles.logoSpan}>Hub</span></div>
        <nav style={styles.nav}>
          <button style={styles.navBtn(true)} onClick={() => setView("browse")}>Browse</button>
          <button style={styles.navBtn(false)} onClick={() => setView("admin")}>Admin</button>
        </nav>
      </header>
      <div style={styles.main}>
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 30, fontWeight: 700, marginBottom: 6 }}>Find a Trusted Contractor</h1>
          <p style={{ color: "#78716c", fontSize: 16 }}>Browse vetted professionals, read real reviews, and hire with confidence.</p>
        </div>

        <div style={styles.searchBar}>
          <input
            style={{ ...styles.input, flex: 1, minWidth: 220 }}
            placeholder="Search by name, trade, or city..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <span style={{ color: "#a8a29e", fontSize: 14 }}>{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>
        </div>

        <div style={styles.catPills}>
          {CATEGORIES.map(cat => (
            <button key={cat} style={styles.pill(categoryFilter === cat)} onClick={() => setCategoryFilter(cat)}>{cat}</button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#a8a29e" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <div style={{ fontSize: 18, fontWeight: 600 }}>No contractors found</div>
            <div style={{ fontSize: 14, marginTop: 6 }}>Try a different search or category</div>
          </div>
        )}

        <div style={styles.grid}>
          {filtered.map(c => {
            const avg = avgRating(c.reviews);
            return (
              <div key={c.id} style={styles.card}
                onClick={() => { setSelectedId(c.id); setView("detail"); }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 6px 24px rgba(0,0,0,0.13)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.07)"; e.currentTarget.style.transform = "none"; }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <Badge label={c.category} />
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{ color: "#f59e0b", fontSize: 16 }}>★</span>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>{avg > 0 ? avg.toFixed(1) : "–"}</span>
                    <span style={{ fontSize: 12, color: "#a8a29e" }}>({c.reviews.length})</span>
                  </div>
                </div>
                <div style={styles.cardName}>{c.name}</div>
                <div style={styles.cardMeta}>📍 {c.location}</div>
                <div style={{ fontSize: 13, color: "#57534e", lineHeight: 1.5, marginBottom: 14 }}>
                  {c.description.length > 90 ? c.description.slice(0, 90) + "…" : c.description}
                </div>
                <div style={{ fontSize: 13, color: "#1c1917", fontWeight: 600 }}>View Profile →</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
