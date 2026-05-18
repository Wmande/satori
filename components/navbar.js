"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Home, MapPin, Users, DollarSign, Image as ImageIcon, Wifi, Car, UtensilsCrossed, Wind, Shield, Dumbbell, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const AMENITIES = [
  { label: "WiFi", icon: Wifi },
  { label: "Parking", icon: Car },
  { label: "Kitchen", icon: UtensilsCrossed },
  { label: "AC", icon: Wind },
  { label: "Security", icon: Shield },
  { label: "Gym", icon: Dumbbell },
];

const PROPERTY_TYPES = ["Apartment", "Studio", "Loft", "Villa", "Bungalow", "Townhouse"];

const NAIROBI_AREAS = [
  "Nairobi CBD", "Karen", "Westlands", "Kilimani", "Lavington",
  "Kileleshwa", "Parklands", "Gigiri", "Runda", "Muthaiga",
  "South B", "South C", "Langata", "Upperhill", "Ngong Road"
];

const STEPS = ["Basics", "Location", "Details", "Amenities", "Media"];

const EMPTY_FORM = {
  name: "", type: "", area: "", address: "",
  guests: "", bedrooms: "", bathrooms: "",
  price: "", minNights: "1", description: "",
  amenities: [], imageUrl: "", rules: "",
};

export default function Navbar({ onListingCreated }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));
  const toggleAmenity = (a) =>
    set("amenities", form.amenities.includes(a)
      ? form.amenities.filter((x) => x !== a)
      : [...form.amenities, a]);

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const open = () => { setModalOpen(true); setStep(0); setStatus("idle"); };
  const close = () => {
    if (status === "loading") return; // prevent close mid-submit
    setModalOpen(false);
    setTimeout(() => { setForm(EMPTY_FORM); setStatus("idle"); setErrorMsg(""); }, 300);
  };

  const handleSubmit = async () => {
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/listings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:        form.name,
          type:        form.type,
          area:        form.area,
          address:     form.address,
          guests:      Number(form.guests),
          bedrooms:    Number(form.bedrooms),
          bathrooms:   Number(form.bathrooms),
          price:       Number(form.price),
          min_nights:  Number(form.minNights) || 1,
          description: form.description,
          amenities:   form.amenities,
          image_url:   form.imageUrl,
          rules:       form.rules,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        const msg = data.errors?.[0]?.msg || data.error || "Something went wrong.";
        setErrorMsg(msg);
        setStatus("error");
        return;
      }

      setStatus("success");
      // Tell the parent page a new listing was created so it can refresh
      onListingCreated?.(data.listing);

      // Auto-close after showing success
      setTimeout(close, 1800);
    } catch (err) {
      setErrorMsg("Could not reach the server. Is the backend running?");
      setStatus("error");
    }
  };

  return (
    <>
      <header className="border-b border-white/10 bg-zinc-950/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <a href="#" className="text-lg font-black uppercase tracking-[0.25em] text-white">
                SARABI
              </a>
              <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Nairobi rental homes</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <nav className="hidden sm:flex items-center gap-6 text-sm uppercase tracking-[0.25em] text-zinc-300" />
              <button
                onClick={open}
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-zinc-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-300"
              >
                Create listing
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              className="relative w-full max-w-2xl rounded-[2rem] overflow-hidden bg-zinc-950 border border-white/10 shadow-2xl"
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 24 }}
              transition={{ type: "spring", damping: 24, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-8 pt-8 pb-6 border-b border-white/10">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-amber-400 mb-1">New listing</p>
                  <h2 className="text-2xl font-black uppercase tracking-tight text-white">
                    {status === "success" ? "Published!" : STEPS[step]}
                  </h2>
                </div>
                <button
                  onClick={close}
                  disabled={status === "loading"}
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-white/10 text-zinc-300 hover:bg-white/20 transition disabled:opacity-40"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Step pills */}
              <div className="flex gap-2 px-8 py-4">
                {STEPS.map((s, i) => (
                  <div key={s} className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    status === "success" ? "bg-amber-500" : i <= step ? "bg-amber-500" : "bg-white/10"
                  }`} />
                ))}
              </div>

              {/* ── Success state ── */}
              {status === "success" ? (
                <div className="px-8 pb-10 min-h-[320px] flex flex-col items-center justify-center gap-4 text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 14 }}>
                    <CheckCircle className="w-16 h-16 text-amber-500" />
                  </motion.div>
                  <p className="text-white text-xl font-bold">Listing published!</p>
                  <p className="text-zinc-400 text-sm">Your property is now live on Sarabi.</p>
                </div>
              ) : (

              /* ── Form body ── */
              <div className="px-8 pb-6 min-h-[320px]">
                {/* Error banner */}
                <AnimatePresence>
                  {status === "error" && (
                    <motion.div
                      className="mb-4 flex items-center gap-3 rounded-2xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400"
                      initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {errorMsg}
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}
                    className="space-y-5"
                  >
                    {/* Step 0 — Basics */}
                    {step === 0 && (
                      <>
                        <Field label="Listing name" icon={<Home className="w-4 h-4" />}>
                          <input className={inputCls} placeholder="e.g. Chikara Loft Suite" value={form.name} onChange={(e) => set("name", e.target.value)} />
                        </Field>
                        <Field label="Property type" icon={<Home className="w-4 h-4" />}>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {PROPERTY_TYPES.map((t) => (
                              <button key={t} type="button" onClick={() => set("type", t)}
                                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition border ${form.type === t ? "bg-amber-500 border-amber-500 text-zinc-950" : "bg-white/5 border-white/10 text-zinc-300 hover:border-white/30"}`}>
                                {t}
                              </button>
                            ))}
                          </div>
                        </Field>
                        <Field label="Short description">
                          <textarea className={`${inputCls} resize-none h-24`} placeholder="What makes this place special?" value={form.description} onChange={(e) => set("description", e.target.value)} />
                        </Field>
                      </>
                    )}

                    {/* Step 1 — Location */}
                    {step === 1 && (
                      <>
                        <Field label="Nairobi area" icon={<MapPin className="w-4 h-4" />}>
                          <select className={inputCls} value={form.area} onChange={(e) => set("area", e.target.value)}>
                            <option value="">Select area</option>
                            {NAIROBI_AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
                          </select>
                        </Field>
                        <Field label="Street / estate address" icon={<MapPin className="w-4 h-4" />}>
                          <input className={inputCls} placeholder="e.g. Riverside Drive, Apt 4B" value={form.address} onChange={(e) => set("address", e.target.value)} />
                        </Field>
                      </>
                    )}

                    {/* Step 2 — Details */}
                    {step === 2 && (
                      <>
                        <div className="grid grid-cols-3 gap-4">
                          <Field label="Guests" icon={<Users className="w-4 h-4" />}>
                            <input type="number" min="1" className={inputCls} placeholder="4" value={form.guests} onChange={(e) => set("guests", e.target.value)} />
                          </Field>
                          <Field label="Bedrooms">
                            <input type="number" min="0" className={inputCls} placeholder="2" value={form.bedrooms} onChange={(e) => set("bedrooms", e.target.value)} />
                          </Field>
                          <Field label="Bathrooms">
                            <input type="number" min="1" className={inputCls} placeholder="1" value={form.bathrooms} onChange={(e) => set("bathrooms", e.target.value)} />
                          </Field>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <Field label="Price / month (KSH)" icon={<DollarSign className="w-4 h-4" />}>
                            <input type="number" min="0" className={inputCls} placeholder="90000" value={form.price} onChange={(e) => set("price", e.target.value)} />
                          </Field>
                          <Field label="Min. nights stay">
                            <input type="number" min="1" className={inputCls} placeholder="1" value={form.minNights} onChange={(e) => set("minNights", e.target.value)} />
                          </Field>
                        </div>
                        <Field label="House rules (optional)">
                          <textarea className={`${inputCls} resize-none h-20`} placeholder="No smoking, no pets, quiet hours after 10pm…" value={form.rules} onChange={(e) => set("rules", e.target.value)} />
                        </Field>
                      </>
                    )}

                    {/* Step 3 — Amenities */}
                    {step === 3 && (
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-zinc-400 mb-4">Select all that apply</p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {AMENITIES.map(({ label, icon: Icon }) => {
                            const active = form.amenities.includes(label);
                            return (
                              <button key={label} type="button" onClick={() => toggleAmenity(label)}
                                className={`flex items-center gap-3 rounded-2xl border px-4 py-4 text-sm font-medium transition ${active ? "bg-amber-500/15 border-amber-500 text-amber-400" : "bg-white/5 border-white/10 text-zinc-300 hover:border-white/30"}`}>
                                <Icon className="w-4 h-4 shrink-0" />{label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Step 4 — Media */}
                    {step === 4 && (
                      <>
                        <Field label="Cover image URL" icon={<ImageIcon className="w-4 h-4" />}>
                          <input className={inputCls} placeholder="https://images.unsplash.com/..." value={form.imageUrl} onChange={(e) => set("imageUrl", e.target.value)} />
                        </Field>
                        {form.imageUrl && (
                          <motion.div className="relative h-52 rounded-2xl overflow-hidden bg-zinc-800" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
                            <img src={form.imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.target.style.display = "none")} />
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent" />
                            <span className="absolute bottom-4 left-4 text-xs uppercase tracking-[0.25em] text-white/70">Preview</span>
                          </motion.div>
                        )}
                        <p className="text-xs text-zinc-500 mt-2">Paste any direct image URL. Unsplash links work great.</p>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
              )}

              {/* Footer nav */}
              {status !== "success" && (
                <div className="flex items-center justify-between px-8 py-6 border-t border-white/10">
                  <button type="button" onClick={prev} disabled={step === 0 || status === "loading"}
                    className="rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] border border-white/20 text-zinc-300 hover:border-white/50 transition disabled:opacity-30 disabled:cursor-not-allowed">
                    Back
                  </button>
                  <span className="text-xs text-zinc-500 uppercase tracking-[0.3em]">{step + 1} / {STEPS.length}</span>
                  {step < STEPS.length - 1 ? (
                    <button type="button" onClick={next}
                      className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-zinc-950 hover:bg-amber-300 transition">
                      Continue
                    </button>
                  ) : (
                    <button type="button" onClick={handleSubmit} disabled={status === "loading"}
                      className="min-w-[160px] flex items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-zinc-950 hover:bg-amber-400 transition shadow-lg shadow-amber-500/30 disabled:opacity-60">
                      {status === "loading" ? (
                        <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</>
                      ) : "Publish listing"}
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const inputCls = "w-full rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-zinc-500 px-4 py-3 text-sm focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/30 transition";

function Field({ label, icon, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-zinc-400">
        {icon && <span className="text-amber-500">{icon}</span>}
        {label}
      </label>
      {children}
    </div>
  );
}