import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Bell, Check, ChevronDown, ClipboardList, Clock3,
  FileCheck2, FileText, Globe2, Headset, IndianRupee, LayoutDashboard,
  LogIn, Menu, MessageCircle, Plus, Search, ShieldCheck, Sparkles, UploadCloud,
  UserRound, Wallet, X, Download, RefreshCw, Star, LogOut, Languages
} from "lucide-react";
import { supabase, isSupabaseConfigured } from "./lib/supabase";
import { services } from "./data/services";

const shopName = "Shree Krupa Setu Kendra";
const waNumber = import.meta.env.VITE_SHOP_WHATSAPP || "";
const phone = import.meta.env.VITE_SHOP_PHONE || "";
const initialForm = { customer_name: "", mobile: "", service_id: "", message: "" };

const translations = {
  en: {
    home: "Home", services: "Services", track: "Track request", login: "Customer login",
    heroTag: "YOUR TRUSTED DIGITAL SERVICE PARTNER", heroTitle: "Government services, made simpler.",
    heroText: "Submit your service request online, check required documents and stay updated at every step.",
    explore: "Explore services", trackBtn: "Track application", popular: "Popular services",
    popularText: "Choose a service to see its document checklist before applying.",
    how: "How it works", howText: "A simple, transparent process from request to completion.",
    step1: "Choose a service", step2: "Check documents", step3: "Submit request", step4: "Track progress",
    documents: "Required documents", apply: "Request this service", checklistNote: "Illustrative checklist. Final requirements are set by the relevant government authority and may change.",
    requestTitle: "Submit a service request", name: "Full name", mobile: "Mobile number",
    selectService: "Select service", message: "Additional instructions (optional)", files: "Upload documents",
    submit: "Submit request", requestSuccess: "Request submitted", requestId: "Your request ID",
    trackTitle: "Track your request", trackPlaceholder: "Enter your request ID",
    search: "Search", status: "Status", pending: "Pending", processing: "Processing",
    completed: "Completed", rejected: "Needs attention", admin: "Owner dashboard",
    adminLogin: "Owner login", email: "Email address", password: "Password",
    signIn: "Sign in", logout: "Log out", total: "Total requests", today: "Received today",
    unpaid: "Pending payment", revenue: "Payments received", requests: "Recent requests",
    all: "All", paid: "Paid", unpaidLabel: "Unpaid", amount: "Amount (₹)",
    paymentStatus: "Payment status", update: "Update", customer: "Customer",
    service: "Service", date: "Date", feedback: "Share your feedback",
    rating: "Rating", comment: "Your feedback", sendFeedback: "Send feedback",
    contact: "Need help? Talk to us", footer: "Digital assistance with care and transparency.",
    noRequests: "No requests found.", setup: "Connect Supabase to activate live submissions and admin tools.",
    adminOnly: "Admin access is restricted to the shop owner.", dashboard: "Dashboard",
    documentsTab: "Documents", markPaid: "Mark paid", save: "Save changes",
    serviceList: "Browse all services", uploadHint: "PDF, JPG or PNG. Maximum 5 MB per file.",
    category: "Category", viewChecklist: "View document list", newRequest: "New request",
    menu: "Menu", secure: "Your documents are stored privately."
  },
  mr: {
    home: "मुख्यपृष्ठ", services: "सेवा", track: "अर्ज ट्रॅक करा", login: "ग्राहक लॉगिन",
    heroTag: "तुमचे विश्वासार्ह डिजिटल सेवा केंद्र", heroTitle: "शासकीय सेवा आता अधिक सोप्या.",
    heroText: "ऑनलाइन सेवा विनंती पाठवा, आवश्यक कागदपत्रांची यादी पहा आणि प्रत्येक टप्प्याची माहिती मिळवा.",
    explore: "सेवा पहा", trackBtn: "अर्जाची स्थिती", popular: "लोकप्रिय सेवा",
    popularText: "अर्ज करण्यापूर्वी सेवेची आवश्यक कागदपत्रे पहा.",
    how: "प्रक्रिया कशी चालते", howText: "विनंतीपासून काम पूर्ण होईपर्यंत सोपी प्रक्रिया.",
    step1: "सेवा निवडा", step2: "कागदपत्रे पहा", step3: "विनंती पाठवा", step4: "स्थिती तपासा",
    documents: "आवश्यक कागदपत्रे", apply: "या सेवेसाठी विनंती करा", checklistNote: "ही प्राथमिक यादी आहे. अंतिम कागदपत्रे संबंधित शासकीय विभाग ठरवतो व ती बदलू शकतात.",
    requestTitle: "सेवा विनंती पाठवा", name: "पूर्ण नाव", mobile: "मोबाईल क्रमांक",
    selectService: "सेवा निवडा", message: "अतिरिक्त माहिती (ऐच्छिक)", files: "कागदपत्रे अपलोड करा",
    submit: "विनंती पाठवा", requestSuccess: "विनंती पाठवली", requestId: "तुमचा विनंती क्रमांक",
    trackTitle: "विनंती ट्रॅक करा", trackPlaceholder: "विनंती क्रमांक टाका",
    search: "शोधा", status: "स्थिती", pending: "प्रलंबित", processing: "प्रक्रियेत",
    completed: "पूर्ण", rejected: "लक्ष देणे आवश्यक", admin: "मालक डॅशबोर्ड",
    adminLogin: "मालक लॉगिन", email: "ईमेल", password: "पासवर्ड",
    signIn: "लॉगिन करा", logout: "लॉगआउट", total: "एकूण विनंत्या", today: "आज प्राप्त",
    unpaid: "प्रलंबित पेमेंट", revenue: "प्राप्त पेमेंट", requests: "अलीकडील विनंत्या",
    all: "सर्व", paid: "भरले", unpaidLabel: "बाकी", amount: "रक्कम (₹)",
    paymentStatus: "पेमेंट स्थिती", update: "अपडेट", customer: "ग्राहक",
    service: "सेवा", date: "दिनांक", feedback: "तुमचा अभिप्राय द्या",
    rating: "रेटिंग", comment: "तुमचा अभिप्राय", sendFeedback: "अभिप्राय पाठवा",
    contact: "मदत हवी आहे? संपर्क करा", footer: "विश्वासाने आणि पारदर्शकतेने डिजिटल सहाय्य.",
    noRequests: "विनंत्या आढळल्या नाहीत.", setup: "ऑनलाइन विनंत्या व डॅशबोर्ड सुरू करण्यासाठी Supabase जोडा.",
    adminOnly: "मालकासाठी राखीव प्रवेश.", dashboard: "डॅशबोर्ड",
    documentsTab: "कागदपत्रे", markPaid: "पेमेंट भरले", save: "बदल जतन करा",
    serviceList: "सर्व सेवा पहा", uploadHint: "PDF, JPG किंवा PNG. प्रत्येक फाइल कमाल 5 MB.",
    category: "विभाग", viewChecklist: "कागदपत्रांची यादी पहा", newRequest: "नवीन विनंती",
    menu: "मेनू", secure: "तुमची कागदपत्रे खाजगी स्वरूपात साठवली जातात."
  }
};

const statusLabel = (status, t) => ({
  pending: t.pending, processing: t.processing, completed: t.completed, rejected: t.rejected
}[status] || status || t.pending);

function App() {
  const [lang, setLang] = useState("en");
  const [page, setPage] = useState("home");
  const [selectedService, setSelectedService] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [files, setFiles] = useState([]);
  const [trackingId, setTrackingId] = useState("");
  const [tracked, setTracked] = useState(null);
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [auth, setAuth] = useState({ email: "", password: "", name: "", mobile: "" });
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [adminFilter, setAdminFilter] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [feedback, setFeedback] = useState({ rating: 5, comment: "" });
  const [mobileMenu, setMobileMenu] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user || null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user || null));
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !user) { setIsAdmin(false); return; }
    supabase.from("profiles").select("role").eq("id", user.id).maybeSingle()
      .then(({ data }) => setIsAdmin(data?.role === "admin"));
  }, [user]);

  useEffect(() => {
    if (user && isAdmin && page === "admin") loadRequests();
  }, [user, isAdmin, page]);

  const serviceById = (id) => services.find((s) => s.id === id);
  const visibleRequests = useMemo(() => requests.filter((r) => {
    const matchesStatus = adminFilter === "all" || r.status === adminFilter;
    const q = searchText.toLowerCase();
    return matchesStatus && (!q || `${r.request_code} ${r.customer_name} ${r.mobile}`.toLowerCase().includes(q));
  }), [requests, adminFilter, searchText]);

  async function loadRequests() {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase.from("service_requests").select("*, request_documents(*)").order("created_at", { ascending: false });
    if (error) setNotice(error.message); else setRequests(data || []);
    setLoading(false);
  }

  function go(target) {
    setPage(target);
    setMobileMenu(false);
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openService(service) {
    setSelectedService(service);
    setForm((old) => ({ ...old, service_id: service.id }));
    go("service");
  }

  async function submitRequest(e) {
    e.preventDefault();
    if (!supabase) return setNotice(t.setup);
    if (!user) return setNotice(lang === "mr" ? "कृपया आधी ग्राहक म्हणून नोंदणी / लॉगिन करा." : "Please register or log in before submitting a request.");
    if (files.some((f) => f.size > 5 * 1024 * 1024)) return setNotice("Each file must be 5 MB or smaller.");
    setLoading(true); setNotice("");
    const code = `SKSK-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const { data: request, error } = await supabase.from("service_requests").insert({
      request_code: code, customer_id: user.id, customer_name: form.customer_name,
      mobile: form.mobile, service_id: form.service_id, message: form.message,
      status: "pending", amount: 0, payment_status: "unpaid"
    }).select().single();
    if (error) { setNotice(error.message); setLoading(false); return; }
    for (const file of files) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const path = `${user.id}/${request.id}/${Date.now()}-${safeName}`;
      const { error: uploadError } = await supabase.storage.from("customer-documents").upload(path, file, { upsert: false });
      if (uploadError) { setNotice(`Request created, but file upload failed: ${uploadError.message}`); continue; }
      const { error: rowError } = await supabase.from("request_documents").insert({
        request_id: request.id, customer_id: user.id, file_name: file.name, storage_path: path
      });
      if (rowError) setNotice(`Request created, but document record failed: ${rowError.message}`);
    }
    setTracked({ ...request, request_documents: [] });
    setFiles([]); setForm(initialForm); setLoading(false); go("success");
  }

  async function trackRequest(e) {
    e.preventDefault();
    if (!supabase) return setNotice(t.setup);
    setLoading(true); setTracked(null); setNotice("");
    const { data, error } = await supabase.from("service_requests").select("request_code,service_id,status,created_at,updated_at,amount,payment_status,customer_name").eq("request_code", trackingId.trim().toUpperCase()).maybeSingle();
    if (error || !data) setNotice(lang === "mr" ? "विनंती क्रमांक सापडला नाही." : "No request found. Check the request ID.");
    else setTracked(data);
    setLoading(false);
  }

  async function signIn(e) {
    e.preventDefault();
    if (!supabase) return setNotice(t.setup);
    setLoading(true); setNotice("");
    let result;
    if (authMode === "register") {
      result = await supabase.auth.signUp({ email: auth.email, password: auth.password, options: { data: { full_name: auth.name, mobile: auth.mobile } } });
    } else result = await supabase.auth.signInWithPassword({ email: auth.email, password: auth.password });
    if (result.error) setNotice(result.error.message);
    else {
      setNotice(authMode === "register" ? "Account created. Check your email if confirmation is enabled, then log in." : "Signed in successfully.");
      if (authMode === "login") setPage(page === "admin-login" ? "admin" : "home");
    }
    setLoading(false);
  }

  async function updateRequest(id, patch) {
    const { error } = await supabase.from("service_requests").update(patch).eq("id", id);
    if (error) setNotice(error.message); else { setNotice("Request updated."); loadRequests(); }
  }

  async function getDocumentUrl(path) {
    const { data, error } = await supabase.storage.from("customer-documents").createSignedUrl(path, 60);
    if (error) setNotice(error.message); else window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  }

  async function sendFeedback(e) {
    e.preventDefault();
    if (!supabase || !user) return setNotice("Please log in to send feedback.");
    const { error } = await supabase.from("feedback").insert({ customer_id: user.id, rating: feedback.rating, comment: feedback.comment });
    setNotice(error ? error.message : "Thank you for your feedback!");
    if (!error) setFeedback({ rating: 5, comment: "" });
  }

  async function logout() {
    if (supabase) await supabase.auth.signOut();
    setIsAdmin(false); setRequests([]); go("home");
  }

  const whatsappUrl = waNumber && !waNumber.includes("X")
    ? `https://wa.me/${waNumber}?text=${encodeURIComponent("Hello Shree Krupa Setu Kendra, I need help with an online service.")}`
    : null;

  return (
    <div className="app-shell">
      <div className="top-strip"><div className="container strip-inner"><span><ShieldCheck size={14}/> Trusted local digital assistance</span><span className="strip-right"><span>Mon–Sat · Please confirm shop timings</span><span className="strip-dot">•</span><span>English / मराठी</span></span></div></div>
      <header className="header">
        <div className="container nav-wrap">
          <button className="brand" onClick={() => go("home")} aria-label="Go home">
            <span className="brand-mark"><LandmarkIcon /></span>
            <span className="brand-copy"><b>SHREE KRUPA</b><small>SETU KENDRA</small></span>
          </button>
          <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
            <button className={page === "home" ? "nav-link active" : "nav-link"} onClick={() => go("home")}>{t.home}</button>
            <button className="nav-link" onClick={() => go("services")}>{t.services}</button>
            <button className="nav-link" onClick={() => go("track")}>{t.track}</button>
            {user && isAdmin && <button className="nav-link" onClick={() => go("admin")}>{t.admin}</button>}
          </nav>
          <div className="nav-actions">
            <button className="language-toggle" onClick={() => setLang(lang === "en" ? "mr" : "en")}><Languages size={16}/>{lang === "en" ? "मराठी" : "English"}</button>
            {user ? <button className="btn btn-dark btn-small" onClick={logout}><LogOut size={15}/>{t.logout}</button> : <button className="btn btn-dark btn-small" onClick={() => go("auth")}><UserRound size={15}/>{t.login}</button>}
            <button className="mobile-menu" onClick={() => setMobileMenu(!mobileMenu)}><Menu/></button>
          </div>
        </div>
      </header>

      {notice && <div className="container"><div className="notice"><span>{notice}</span><button onClick={() => setNotice("")}><X size={16}/></button></div></div>}

      {page === "home" && <>
        <main>
          <section className="hero">
            <div className="hero-orb orb-one"></div><div className="hero-orb orb-two"></div>
            <div className="container hero-grid">
              <div className="hero-copy">
                <div className="eyebrow"><span className="eyebrow-line"></span>{t.heroTag}</div>
                <h1>{t.heroTitle.split(" ").slice(0, -1).join(" ")} <em>{t.heroTitle.split(" ").slice(-1)}</em></h1>
                <p>{t.heroText}</p>
                <div className="hero-buttons"><button className="btn btn-gold" onClick={() => go("services")}>{t.explore}<ArrowRight size={17}/></button><button className="btn btn-outline-light" onClick={() => go("track")}><ClipboardList size={17}/>{t.trackBtn}</button></div>
                <div className="hero-proof"><span><BadgeCheck size={16}/> Clear process</span><span><ShieldCheck size={16}/> Private document handling</span></div>
              </div>
              <div className="hero-visual">
                <div className="hero-card-main">
                  <div className="hero-card-top"><span className="mini-icon"><FileCheck2 size={20}/></span><span className="live-pill"><i></i> SERVICE PORTAL</span></div>
                  <div className="hero-card-title">Your applications,<br/><strong>in one place.</strong></div>
                  <div className="progress-row"><span>Request journey</span><b>Simple & clear</b></div>
                  <div className="progress-track"><span></span></div>
                  <div className="journey-list"><span><i className="journey-check"><Check size={12}/></i> Request received</span><span><i></i> Document verification</span><span><i></i> Work completed</span></div>
                </div>
                <div className="floating-note"><span className="float-icon"><FileText size={18}/></span><span><b>Document checklist</b><small>Know what to prepare</small></span><Check size={17} className="float-check"/></div>
                <div className="hero-seal"><ShieldCheck size={24}/><b>SEVA</b><small>WITH CARE</small></div>
              </div>
            </div>
            <div className="hero-bottom container"><span>LOCAL SUPPORT</span><span className="hero-bottom-line"></span><span>ONLINE REQUESTS</span><span className="hero-bottom-line"></span><span>STATUS UPDATES</span></div>
          </section>
          <section className="trust-row"><div className="container trust-grid"><div><FileCheck2/><span><b>Service guidance</b><small>Know the process before applying</small></span></div><div><UploadCloud/><span><b>Document submission</b><small>Send files securely online</small></span></div><div><ClipboardList/><span><b>Request tracking</b><small>Stay informed on progress</small></span></div><div><Headset/><span><b>Personal assistance</b><small>Local support when you need it</small></span></div></div></section>
          <section className="section container" id="services">
            <div className="section-heading"><div><div className="eyebrow eyebrow-dark">OUR DIGITAL SERVICES</div><h2>{t.popular}</h2><p>{t.popularText}</p></div><button className="text-link" onClick={() => go("services")}>{t.serviceList}<ArrowRight size={16}/></button></div>
            <div className="service-grid">{services.slice(0, 6).map((s, i) => <ServiceCard key={s.id} service={s} lang={lang} onClick={() => openService(s)} index={i}/>)}</div>
          </section>
          <section className="process-section"><div className="container"><div className="section-heading centered"><div><div className="eyebrow eyebrow-dark">A SIMPLE PROCESS</div><h2>{t.how}</h2><p>{t.howText}</p></div></div><div className="steps-grid">{[t.step1,t.step2,t.step3,t.step4].map((x,i)=><div className="step" key={x}><div className="step-number">0{i+1}</div><div className="step-line"></div><b>{x}</b><small>{["Browse available services","Prepare the listed documents","Send your details and files","Use your request ID"][i]}</small></div>)}</div></div></section>
          <section className="cta-section container"><div className="cta-card"><div><span className="cta-kicker">NEED A LITTLE HELP?</span><h2>Let's get your work started.</h2><p>Choose a service or contact the centre for guidance.</p></div><div className="cta-actions"><button className="btn btn-gold" onClick={() => go("services")}>{t.explore}<ArrowRight size={16}/></button>{whatsappUrl ? <a className="btn btn-outline-light" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp us</a> : <button className="btn btn-outline-light" onClick={() => go("contact")}><MessageCircle size={16}/> Contact us</button>}</div></div></section>
        </main>
      </>}

      {page === "services" && <main className="page-main container"><PageTitle eyebrow="SERVICE DIRECTORY" title="Explore our services" subtitle="Select a service to review its document checklist and submit a request."/><div className="service-grid">{services.map((s,i)=><ServiceCard key={s.id} service={s} lang={lang} onClick={() => openService(s)} index={i}/>)}</div></main>}

      {page === "service" && selectedService && <main className="page-main container"><button className="back-link" onClick={() => go("services")}>← {t.services}</button><div className="detail-layout"><section className="detail-main"><div className="detail-icon"><FileText size={28}/></div><div className="eyebrow eyebrow-dark">{selectedService.category}</div><h1>{lang === "mr" ? selectedService.mr : selectedService.name}</h1><p className="lead">{lang === "mr" ? selectedService.mrDescription : selectedService.description}</p><div className="checklist-card"><div className="checklist-head"><div><span className="eyebrow eyebrow-dark">BEFORE YOU APPLY</span><h2>{t.documents}</h2></div><span className="doc-count">{selectedService.documents.length} items</span></div><ul className="document-list">{selectedService.documents.map((d,i)=><li key={d}><span className="doc-check"><Check size={14}/></span><span>{lang === "mr" ? (selectedService.documentsMr?.[i] || d) : d}</span></li>)}</ul><div className="checklist-note"><ShieldCheck size={17}/><span>{lang === "mr" ? t.checklistNote : `${selectedService.note} ${t.checklistNote}`}</span></div></div><button className="btn btn-dark" onClick={() => { setForm({...initialForm,service_id:selectedService.id}); go("apply"); }}>{t.apply}<ArrowRight size={17}/></button></section><aside className="detail-aside"><div className="aside-card"><Sparkles size={22}/><h3>Need assistance?</h3><p>Contact the centre if you are unsure which service or documents apply to your case.</p>{whatsappUrl ? <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-whatsapp"><MessageCircle size={16}/> WhatsApp</a> : <p className="muted">Add the shop WhatsApp number in your .env file to enable chat.</p>}</div><div className="privacy-note"><LockIcon/><span><b>Private document handling</b><small>{t.secure}</small></span></div></aside></div></main>}

      {page === "apply" && <main className="page-main container narrow"><PageTitle eyebrow="ONLINE SERVICE REQUEST" title={t.requestTitle} subtitle="Enter your details and attach only the documents needed for your selected service."/><form className="panel form-panel" onSubmit={submitRequest}><div className="form-grid"><label>{t.name}<input required value={form.customer_name} onChange={e=>setForm({...form,customer_name:e.target.value})} placeholder="Enter your full name"/></label><label>{t.mobile}<input required pattern="[6-9][0-9]{9}" maxLength="10" value={form.mobile} onChange={e=>setForm({...form,mobile:e.target.value})} placeholder="10-digit mobile number"/></label><label className="full">{t.selectService}<select required value={form.service_id} onChange={e=>{setForm({...form,service_id:e.target.value});setSelectedService(serviceById(e.target.value));}}><option value="">Choose a service</option>{services.map(s=><option value={s.id} key={s.id}>{lang==="mr"?s.mr:s.name}</option>)}</select></label></div>{form.service_id && <div className="inline-checklist"><b>{t.documents}</b><ul>{serviceById(form.service_id)?.documents.map((d,i)=><li key={d}>{lang === "mr" ? (serviceById(form.service_id)?.documentsMr?.[i] || d) : d}</li>)}</ul><small>{t.checklistNote}</small></div>}<label>{t.message}<textarea rows="3" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us any details that may help..."/></label><label className="upload-box"><UploadCloud size={25}/><b>{t.files}</b><span>{t.uploadHint}</span><input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={e=>setFiles(Array.from(e.target.files || []))}/>{files.length>0&&<small>{files.map(f=>f.name).join(" · ")}</small>}</label><p className="muted tiny">{t.secure} Do not upload OTPs, passwords or documents not required for your service.</p><button className="btn btn-dark btn-full" disabled={loading}>{loading?"Submitting...":t.submit}<ArrowRight size={17}/></button>{!user&&<p className="form-footnote">You must <button type="button" className="inline-button" onClick={()=>go("auth")}>register or log in</button> before submitting.</p>}</form></main>}

      {page === "success" && <main className="page-main container narrow"><div className="success-card"><div className="success-icon"><Check size={30}/></div><div className="eyebrow eyebrow-dark">REQUEST RECEIVED</div><h1>{t.requestSuccess}</h1><p>Your service request has been recorded. Keep this ID to check progress.</p><div className="request-code"><small>{t.requestId}</small><b>{tracked?.request_code}</b></div><button className="btn btn-dark" onClick={()=>{setTrackingId(tracked?.request_code||"");go("track");}}>Track this request<ArrowRight size={16}/></button></div></main>}

      {page === "track" && <main className="page-main container narrow"><PageTitle eyebrow="APPLICATION STATUS" title={t.trackTitle} subtitle="Enter the request ID shared after submission."/><form className="track-form" onSubmit={trackRequest}><input required value={trackingId} onChange={e=>setTrackingId(e.target.value)} placeholder={t.trackPlaceholder}/><button className="btn btn-dark" disabled={loading}>{t.search}<Search size={16}/></button></form>{tracked&&<div className="panel tracked-card"><div className="tracked-top"><div><small>REQUEST ID</small><h3>{tracked.request_code}</h3></div><StatusPill status={tracked.status} t={t}/></div><div className="tracked-info"><div><small>{t.service}</small><b>{serviceById(tracked.service_id)?.[lang==="mr"?"mr":"name"]||tracked.service_id}</b></div><div><small>{t.date}</small><b>{new Date(tracked.created_at).toLocaleDateString()}</b></div><div><small>{t.amount}</small><b>₹{tracked.amount||0}</b></div><div><small>{t.paymentStatus}</small><b>{tracked.payment_status}</b></div></div><div className="timeline"><span className="timeline-dot done"></span><div><b>Request submitted</b><small>{new Date(tracked.created_at).toLocaleString()}</small></div><span className={`timeline-dot ${["processing","completed"].includes(tracked.status)?"done":""}`}></span><div><b>Processing</b><small>{tracked.status==="pending"?"Waiting for review":"Status updated"}</small></div><span className={`timeline-dot ${tracked.status==="completed"?"done":""}`}></span><div><b>Completed</b><small>{tracked.status==="completed"?"Your request is marked complete":"Awaiting completion"}</small></div></div></div>}</main>}

      {page === "auth" && <main className="page-main container narrow"><div className="auth-card"><div className="auth-symbol"><UserRound size={25}/></div><div className="eyebrow eyebrow-dark">CUSTOMER PORTAL</div><h1>{authMode==="login"?"Welcome back":"Create your account"}</h1><p>Sign in to submit service requests and manage your applications.</p><form onSubmit={signIn} className="auth-form">{authMode==="register"&&<><label>Full name<input required value={auth.name} onChange={e=>setAuth({...auth,name:e.target.value})}/></label><label>Mobile number<input required pattern="[6-9][0-9]{9}" maxLength="10" value={auth.mobile} onChange={e=>setAuth({...auth,mobile:e.target.value})}/></label></>}<label>{t.email}<input required type="email" value={auth.email} onChange={e=>setAuth({...auth,email:e.target.value})}/></label><label>{t.password}<input required type="password" minLength="8" value={auth.password} onChange={e=>setAuth({...auth,password:e.target.value})}/></label><button className="btn btn-dark btn-full" disabled={loading}>{loading?"Please wait...":authMode==="login"?t.signIn:"Create account"}<ArrowRight size={16}/></button></form><button className="inline-button auth-switch" onClick={()=>setAuthMode(authMode==="login"?"register":"login")}>{authMode==="login"?"New customer? Create an account":"Already registered? Sign in"}</button></div></main>}

      {page === "admin-login" && <main className="page-main container narrow"><div className="auth-card"><div className="auth-symbol"><ShieldCheck size={25}/></div><div className="eyebrow eyebrow-dark">RESTRICTED AREA</div><h1>{t.adminLogin}</h1><p>Only the authorised shop owner can access customer requests and documents.</p><form onSubmit={signIn} className="auth-form"><label>{t.email}<input type="email" required value={auth.email} onChange={e=>setAuth({...auth,email:e.target.value})}/></label><label>{t.password}<input type="password" required value={auth.password} onChange={e=>setAuth({...auth,password:e.target.value})}/></label><button className="btn btn-dark btn-full">{t.signIn}<LogIn size={16}/></button></form></div></main>}

      {page === "admin" && <main className="page-main container"><div className="admin-heading"><div><div className="eyebrow eyebrow-dark">SHOP MANAGEMENT</div><h1>{t.admin}</h1><p>Manage service requests, documents and payment records.</p></div><button className="btn btn-outline-dark" onClick={loadRequests}><RefreshCw size={16}/> Refresh</button></div>{!user||!isAdmin?<div className="panel access-panel"><ShieldCheck size={30}/><h2>{t.adminOnly}</h2><p>Sign in with the owner account. The owner role must be enabled in Supabase by the project administrator.</p><button className="btn btn-dark" onClick={()=>go("admin-login")}>{t.adminLogin}</button></div>:<><div className="stats-grid"><Stat icon={<ClipboardList/>} label={t.total} value={requests.length}/><Stat icon={<Clock3/>} label={t.today} value={requests.filter(r=>new Date(r.created_at).toDateString()===new Date().toDateString()).length}/><Stat icon={<Wallet/>} label={t.unpaid} value={requests.filter(r=>r.payment_status!=="paid").length}/><Stat icon={<IndianRupee/>} label={t.revenue} value={`₹${requests.filter(r=>r.payment_status==="paid").reduce((a,r)=>a+Number(r.amount||0),0)}`}/></div><div className="panel admin-table-panel"><div className="table-toolbar"><div><h2>{t.requests}</h2><p>Review and update customer applications.</p></div><div className="table-tools"><div className="search-box"><Search size={16}/><input value={searchText} onChange={e=>setSearchText(e.target.value)} placeholder="Search request / customer"/></div><select value={adminFilter} onChange={e=>setAdminFilter(e.target.value)}><option value="all">All statuses</option><option value="pending">Pending</option><option value="processing">Processing</option><option value="completed">Completed</option><option value="rejected">Needs attention</option></select></div></div>{loading?<p>Loading requests...</p>:visibleRequests.length===0?<div className="empty-state"><ClipboardList size={28}/><p>{t.noRequests}</p></div>:<div className="request-list">{visibleRequests.map(r=><div className="request-row" key={r.id}><div className="request-primary"><small>{r.request_code}</small><b>{r.customer_name}</b><span>{serviceById(r.service_id)?.name||r.service_id} · {r.mobile}</span><div className="doc-links">{(r.request_documents||[]).map(d=><button key={d.id} onClick={()=>getDocumentUrl(d.storage_path)}><Download size={13}/>{d.file_name}</button>)}</div></div><div className="request-controls"><StatusPill status={r.status} t={t}/><select value={r.status} onChange={e=>updateRequest(r.id,{status:e.target.value})}><option value="pending">Pending</option><option value="processing">Processing</option><option value="completed">Completed</option><option value="rejected">Needs attention</option></select><input aria-label="Amount" type="number" min="0" value={r.amount??0} onChange={e=>setRequests(old=>old.map(x=>x.id===r.id?{...x,amount:e.target.value}:x))} onBlur={e=>updateRequest(r.id,{amount:Number(e.target.value)})}/><select value={r.payment_status} onChange={e=>updateRequest(r.id,{payment_status:e.target.value})}><option value="unpaid">Unpaid</option><option value="partial">Partial</option><option value="paid">Paid</option></select></div></div>)}</div>}</div><div className="admin-bottom-grid"><div className="panel report-panel"><h3><ChartIcon/> Daily report</h3><p>Requests received today</p><strong>{requests.filter(r=>new Date(r.created_at).toDateString()===new Date().toDateString()).length}</strong><small>Payments marked paid: ₹{requests.filter(r=>r.payment_status==="paid"&&new Date(r.updated_at).toDateString()===new Date().toDateString()).reduce((a,r)=>a+Number(r.amount||0),0)}</small></div><div className="panel report-panel"><h3><Star size={18}/> Customer feedback</h3><p>Feedback is stored securely in the database. A feedback viewing panel can be added in the next iteration.</p></div></div></>}</main>}

      {page === "contact" && <main className="page-main container narrow"><PageTitle eyebrow="GET IN TOUCH" title={t.contact} subtitle="For service availability, charges and document questions, contact the shop directly."/><div className="panel contact-panel"><MessageCircle size={28}/><h2>{shopName}</h2><p>Phone: {phone || "Add shop phone number in .env"}</p>{whatsappUrl&&<a className="btn btn-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">Chat on WhatsApp</a>}</div></main>}

      <section className="feedback-band"><div className="container feedback-inner"><div><div className="eyebrow">YOUR VOICE MATTERS</div><h2>{t.feedback}</h2><p>Help us improve our service experience.</p></div><form className="feedback-form" onSubmit={sendFeedback}><div className="rating-select"><span>{t.rating}</span><select value={feedback.rating} onChange={e=>setFeedback({...feedback,rating:Number(e.target.value)})}>{[5,4,3,2,1].map(n=><option key={n} value={n}>{n} / 5</option>)}</select></div><input value={feedback.comment} onChange={e=>setFeedback({...feedback,comment:e.target.value})} placeholder={t.comment}/><button className="btn btn-gold">{t.sendFeedback}</button></form></div></section>

      <footer className="footer"><div className="container footer-main"><div className="footer-brand"><span className="brand-mark"><LandmarkIcon/></span><div><b>SHREE KRUPA SETU KENDRA</b><p>{t.footer}</p></div></div><div className="footer-links"><button onClick={()=>go("services")}>{t.services}</button><button onClick={()=>go("track")}>{t.track}</button><button onClick={()=>go("contact")}>Contact</button><button onClick={()=>go("admin-login")}>Owner login</button></div><div className="footer-contact"><small>CONTACT THE CENTRE</small><b>{phone || "Shop phone number"}</b></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Shree Krupa Setu Kendra</span><span>Government applications are processed on official portals. This website is an independent assistance service.</span></div></footer>
      {whatsappUrl&&<a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={23}/></a>}
    </div>
  );
}

function LandmarkIcon(){return <span className="landmark-symbol">श्री</span>}
function LockIcon(){return <ShieldCheck size={19}/>}
function ChartIcon(){return <span className="chart-icon">▥</span>}
function PageTitle({eyebrow,title,subtitle}){return <div className="page-title"><div className="eyebrow eyebrow-dark">{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>}
function ServiceCard({service,lang,onClick,index}){return <button className="service-card" onClick={onClick}><div className={`service-card-icon icon-${index%6}`}><FileText size={21}/></div><div className="service-card-meta"><span>{service.category}</span><span className="service-arrow"><ArrowRight size={16}/></span></div><h3>{lang==="mr"?service.mr:service.name}</h3><p>{lang==="mr"?service.mrDescription:service.description}</p><div className="service-card-bottom"><span><ClipboardList size={14}/> {service.documents.length} document items</span><b>View checklist</b></div></button>}
function StatusPill({status,t}){return <span className={`status-pill ${status||"pending"}`}><i></i>{statusLabel(status,t)}</span>}
function Stat({icon,label,value}){return <div className="stat-card"><span className="stat-icon">{icon}</span><div><small>{label}</small><b>{value}</b></div></div>}

export default App;
