// pages.jsx - retry
const IconP = window.Icon;

function HomePage({ setRoute }) {
  return (
    <div className="route-fade">
      <section style={{ position: "relative", overflow: "hidden", borderBottom: "1px solid var(--line)" }}>
        <div className="glow-orange" style={{ width: 700, height: 700, top: -250, right: -200, opacity: 0.4 }}/>
        <div style={{ position: "relative", maxWidth: 1380, margin: "0 auto", padding: "72px 28px 100px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.45fr 1fr", gap: 60, alignItems: "end" }}>
            <div>
              <div className="kicker rise rise-1">Mayotte · 976 · Depuis 2014</div>
              <h1 className="h-display rise rise-2" style={{ marginTop: 28 }}>
                L'installation<br/>technique<br/><em>qui tient.</em>
              </h1>
              <p className="lead rise rise-3" style={{ marginTop: 30, color: "var(--navy-soft)", maxWidth: 540 }}>
                Universal Elec conçoit et réalise vos installations électriques, vos réseaux fluides et votre plomberie — pour les chantiers résidentiels, industriels et BTP. Une équipe locale, des habilitations à jour, une seule signature.
              </p>
              <div className="rise rise-4" style={{ marginTop: 38, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                <button onClick={() => setRoute("contact")} className="btn btn-primary btn-lg">
                  Demander un devis <span className="arrow"><Icon name="arrow-right" size={16}/></span>
                </button>
                <button onClick={() => setRoute("boutique")} className="btn btn-ghost btn-lg">
                  Voir la boutique <Icon name="arrow-up-right" size={15}/>
                </button>
              </div>
              <div style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28, paddingTop: 28, borderTop: "1px solid var(--line)" }} className="rise rise-4">
                {STATS.map((s) => (
                  <div key={s.l}>
                    <div className="serif tnum" style={{ fontSize: 38, fontWeight: 400, letterSpacing: "-0.025em", lineHeight: 1 }}>
                      {s.n}<span style={{ color: "var(--orange)", fontSize: 22 }}>{s.u}</span>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--concrete)", marginTop: 8, lineHeight: 1.4 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rise rise-3" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="card" style={{ padding: 22, borderRadius: 18, background: "var(--paper-2)", borderColor: "var(--paper-3)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <div className="kicker">Carte d'identité</div>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--concrete)" }}>SIRET · {COMPANY.siret}</span>
                </div>
                <div className="serif" style={{ fontSize: 26, fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.05 }}>Universal Elec</div>
                <div style={{ fontSize: 13, color: "var(--concrete)", marginTop: 6 }}>{COMPANY.tagline}</div>
                <hr className="dotted-rule" style={{ margin: "16px 0" }}/>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <Icon name="pin" size={15} color="var(--orange)" style={{ marginTop: 1 }}/>
                    <span>Quartier M'tsagani · Rue Fassigny<br/>Angoidra 97630, Mayotte</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Icon name="phone" size={15} color="var(--orange)"/>
                    <a href={`tel:${COMPANY.phone.replace(/\s/g,"")}`} style={{ color: "var(--navy)", fontWeight: 500 }}>{COMPANY.phoneDisplay}</a>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Icon name="clock" size={15} color="var(--orange)"/>
                    <span>Lun-Ven · 07:30-12:00 · 14:00-17:00</span>
                  </div>
                </div>
              </div>
              <div className="card" style={{ padding: 22, borderRadius: 18, background: "var(--navy)", color: "var(--paper)", borderColor: "var(--navy)", position: "relative", overflow: "hidden" }}>
                <div className="glow-orange" style={{ width: 240, height: 240, bottom: -100, right: -80 }}/>
                <div style={{ position: "relative" }}>
                  <div className="kicker kicker-light" style={{ marginBottom: 12 }}>Astreinte 24/7</div>
                  <div className="serif" style={{ fontSize: 26, fontWeight: 300, letterSpacing: "-0.02em", lineHeight: 1.05 }}>Une coupure ? Une fuite ?</div>
                  <p style={{ marginTop: 8, fontSize: 13, color: "rgba(248,247,244,0.7)", lineHeight: 1.5 }}>Intervention sous 90 minutes sur tout Mayotte.</p>
                  <a href={`tel:${COMPANY.phone.replace(/\s/g,"")}`} className="btn btn-primary btn-sm" style={{ marginTop: 14 }}>
                    <Icon name="phone" size={14}/> Appeler maintenant
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ background: "var(--navy)", color: "var(--paper)", overflow: "hidden", padding: "16px 0" }}>
          <div className="marquee-track">
            {Array(2).fill(0).map((_, k) => (
              <div key={k} style={{ display: "flex", gap: 56, fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 22, fontWeight: 300, paddingRight: 56, letterSpacing: "-0.01em" }}>
                {["Qualifelec E2-C2-V2", "✦", "Garantie décennale", "✦", "Marchés publics & privés", "✦", "Devis sous 48 h", "✦", "Astreinte 24/7", "✦", "Mayotte 976", "✦"].map((t, i) => (
                  <span key={i} style={{ color: t === "✦" ? "var(--orange-bright)" : "var(--paper)" }}>{t}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1380, margin: "0 auto", padding: "120px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 80, alignItems: "end", marginBottom: 60 }}>
          <div className="kicker">01 — Trois métiers, une équipe</div>
          <h2 className="h1" style={{ margin: 0 }}>Du tableau électrique au chauffe-eau solaire — <em>une signature unique</em>, sans sous-traitance déguisée.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr 1fr", gap: 16 }}>
          {SERVICES.map((s, i) => (
            <button key={s.id} onClick={() => setRoute(s.id)} className="svc-card"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
              style={{
                textAlign: "left", padding: 32,
                background: i === 1 ? "var(--navy)" : "var(--paper-2)",
                color: i === 1 ? "var(--paper)" : "var(--navy)",
                border: i === 1 ? "1px solid var(--navy)" : "1px solid var(--line)",
                display: "flex", flexDirection: "column", gap: 24, minHeight: i === 1 ? 480 : 440,
                marginTop: i === 1 ? 0 : (i === 2 ? 32 : 16),
              }}>
              <span className="reveal"/>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: i === 1 ? "rgba(255,107,43,0.15)" : "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", border: i === 1 ? "1px solid rgba(255,107,43,0.3)" : "1px solid var(--line)" }}>
                  <Icon name={s.icon} size={26} color={i === 1 ? "var(--orange-bright)" : "var(--orange)"} stroke={1.6}/>
                </div>
                <span style={{ fontFamily: "var(--mono)", fontSize: 11, opacity: 0.6, letterSpacing: "0.06em" }}>0{i+1} / 03</span>
              </div>
              <div style={{ marginTop: "auto" }}>
                <div className="serif" style={{ fontSize: 36, fontWeight: 300, letterSpacing: "-0.025em", lineHeight: 1 }}>{s.short}</div>
                <p style={{ marginTop: 10, fontSize: 14, lineHeight: 1.55, opacity: 0.78 }}>{s.sub}</p>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 18, borderTop: i === 1 ? "1px solid rgba(248,247,244,0.16)" : "1px solid var(--line)" }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>Voir les prestations</span>
                <Icon name="arrow-up-right" size={20}/>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section style={{ background: "var(--navy)", color: "var(--paper)", position: "relative", overflow: "hidden" }}>
        <div className="glow-orange" style={{ width: 600, height: 600, top: -200, left: -200, opacity: 0.3 }}/>
        <div style={{ position: "relative", maxWidth: 1380, margin: "0 auto", padding: "120px 28px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 80, alignItems: "end", marginBottom: 64 }}>
            <div className="kicker kicker-light">02 — Notre méthode</div>
            <h2 className="h1" style={{ margin: 0, color: "var(--paper)" }}>De la visite technique à la <em>réception sans réserve</em>, sans rupture de chaîne.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {PROCESS.map((p, i) => (
              <div key={p.n} style={{ padding: 24, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(248,247,244,0.1)", borderRadius: 18, marginTop: i % 2 === 1 ? 28 : 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,107,43,0.16)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name={p.icon} size={20} color="var(--orange-bright)"/>
                  </div>
                  <span className="serif" style={{ fontSize: 32, fontWeight: 300, color: "var(--orange-bright)", letterSpacing: "-0.02em", lineHeight: 1 }}>{p.n}</span>
                </div>
                <h3 className="h3" style={{ margin: 0, color: "var(--paper)" }}>{p.t}</h3>
                <p style={{ marginTop: 8, fontSize: 13.5, lineHeight: 1.55, color: "rgba(248,247,244,0.7)" }}>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1380, margin: "0 auto", padding: "120px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 80, alignItems: "end", marginBottom: 60 }}>
          <div className="kicker">03 — Références</div>
          <h2 className="h1" style={{ margin: 0 }}>Marchés publics, BTP, hôtellerie, industrie. <em>Ils nous ont confié leur chantier.</em></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {TESTIMONIALS.map((t, i) => (
            <article key={i} className="card" style={{ padding: 28, borderRadius: 22, background: i === 1 ? "var(--orange)" : "#fff", color: i === 1 ? "#fff" : "var(--navy)", border: i === 1 ? "1px solid var(--orange)" : "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 18, minHeight: 280, marginTop: i === 1 ? -20 : 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span className="serif" style={{ fontSize: 60, lineHeight: 0.6, fontWeight: 300, color: i === 1 ? "rgba(255,255,255,0.6)" : "var(--orange)" }}>"</span>
                <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, opacity: 0.7, letterSpacing: "0.05em" }}>{t.code}</span>
              </div>
              <p style={{ flex: 1, fontSize: 16, lineHeight: 1.5, fontWeight: 400, margin: 0 }}>{t.q}</p>
              <div style={{ paddingTop: 16, borderTop: i === 1 ? "1px solid rgba(255,255,255,0.3)" : "1px solid var(--line)" }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{t.who}</div>
                <div style={{ fontSize: 12, opacity: 0.7, marginTop: 3 }}>{t.role}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function ServicePage({ id, setRoute }) {
  const s = SERVICES.find((x) => x.id === id);
  if (!s) return null;
  const [form, setForm] = useState({ nom: "", tel: "", email: "", type: "Résidentiel", surface: "", desc: "", date: "" });
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <div className="route-fade">
      <section style={{ background: "var(--navy)", color: "var(--paper)", position: "relative", overflow: "hidden" }}>
        <div className="glow-orange" style={{ width: 700, height: 700, top: -250, right: -200, opacity: 0.5 }}/>
        <div style={{ position: "relative", maxWidth: 1380, margin: "0 auto", padding: "60px 28px 100px" }}>
          <div style={{ display: "flex", gap: 12, fontSize: 13, color: "rgba(248,247,244,0.55)", marginBottom: 36 }}>
            <button onClick={() => setRoute("home")}>Accueil</button>
            <span>/</span>
            <span style={{ color: "var(--paper)" }}>{s.short}</span>
            <span style={{ marginLeft: "auto", fontFamily: "var(--mono)" }}>S—{s.code}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 60, alignItems: "end" }}>
            <div>
              <div style={{ width: 72, height: 72, borderRadius: 18, background: "rgba(255,107,43,0.16)", border: "1px solid rgba(255,107,43,0.3)", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 28 }}>
                <Icon name={s.icon} size={32} color="var(--orange-bright)"/>
              </div>
              <h1 className="h-display" style={{ color: "var(--paper)" }}>{s.title}</h1>
              <p className="lead-light" style={{ marginTop: 24, maxWidth: 720 }}>{s.intro}</p>
              <div style={{ marginTop: 32, display: "flex", flexWrap: "wrap", gap: 8 }}>
                {s.keypoints.map((k) => (
                  <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "7px 14px", borderRadius: 999, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(248,247,244,0.16)", fontSize: 12.5 }}>
                    <Icon name="check" size={13} color="var(--orange-bright)"/> {k}
                  </span>
                ))}
              </div>
            </div>
            <div className="card" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(248,247,244,0.16)", padding: 28, color: "var(--paper)", borderRadius: 22 }}>
              <div className="serif" style={{ fontSize: 88, fontWeight: 300, letterSpacing: "-0.04em", color: "var(--orange-bright)", lineHeight: 0.9 }}>{s.stat.n}</div>
              <p style={{ marginTop: 14, fontSize: 14, color: "rgba(248,247,244,0.7)" }}>{s.stat.l}</p>
            </div>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1380, margin: "0 auto", padding: "100px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 80, alignItems: "end", marginBottom: 56 }}>
          <div className="kicker">01 — Prestations</div>
          <h2 className="h1" style={{ margin: 0 }}>Six prestations clés <em>livrées clé en main.</em></h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {s.prestations.map((p) => (
            <div key={p.n} className="card card-hover" style={{ padding: 28, borderRadius: 22, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span className="serif" style={{ fontSize: 32, fontWeight: 300, color: "var(--orange)", letterSpacing: "-0.02em" }}>{p.n}</span>
                <span style={{ width: 8, height: 8, background: "var(--orange)", borderRadius: 999 }}/>
              </div>
              <h3 className="h3" style={{ margin: 0 }}>{p.t}</h3>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--concrete)", lineHeight: 1.55 }}>{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "var(--paper-2)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1380, margin: "0 auto", padding: "100px 28px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 64 }}>
            <div>
              <div className="kicker">02 — Demande de devis en ligne</div>
              <h2 className="h1" style={{ marginTop: 18 }}>Devis<br/><em>{s.short}.</em></h2>
              <p className="lead" style={{ marginTop: 18, color: "var(--navy-soft)", maxWidth: 460 }}>Décrivez votre projet en quelques champs. Réponse chiffrée poste par poste sous 48 h ouvrées.</p>
              <ul style={{ marginTop: 28, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
                {[["Étude technique", "Visite gratuite sur site"],["Devis détaillé", "Postes, fournitures, main-d'œuvre, TVA"],["Sans engagement", "Validité du devis 30 jours"]].map(([t,d]) => (
                  <li key={t} style={{ display: "flex", gap: 14 }}>
                    <span style={{ width: 32, height: 32, borderRadius: 999, background: "var(--orange)", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon name="check" size={14}/>
                    </span>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 14.5 }}>{t}</div>
                      <div style={{ fontSize: 12.5, color: "var(--concrete)", marginTop: 2 }}>{d}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <form onSubmit={submit} className="card" style={{ background: "#fff", padding: 36, borderRadius: 22, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 12, borderBottom: "1px solid var(--line)" }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--concrete)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Formulaire · S{s.code}-DEV</div>
                <div style={{ fontSize: 11, color: "var(--concrete)" }}>{new Date().toLocaleDateString("fr-FR")}</div>
              </div>
              {sent ? (
                <div style={{ padding: "60px 12px", textAlign: "center" }}>
                  <div style={{ width: 64, height: 64, borderRadius: 999, background: "var(--green)", display: "inline-flex", alignItems: "center", justifyContent: "center", margin: "0 auto", boxShadow: "0 16px 32px -8px rgba(31,154,92,0.4)" }}>
                    <Icon name="check" size={30} color="#fff" stroke={3}/>
                  </div>
                  <h3 className="serif" style={{ marginTop: 22, marginBottom: 10, fontSize: 28, fontWeight: 300 }}>Demande enregistrée</h3>
                  <p style={{ color: "var(--concrete)", fontSize: 14 }}>Référence <span className="mono" style={{ color: "var(--navy)" }}>UE-{Date.now().toString().slice(-6)}</span>. Réponse sous 48 h.</p>
                  <button type="button" onClick={() => { setSent(false); setForm({ nom:"", tel:"", email:"", type:"Résidentiel", surface:"", desc:"", date:"" }); }} className="btn btn-outline" style={{ marginTop: 20 }}>Nouvelle demande</button>
                </div>
              ) : (
                <>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    <div className="field"><label>Nom & Prénom *</label><input required value={form.nom} onChange={(e) => setForm({...form, nom: e.target.value})} placeholder="M./Mme"/></div>
                    <div className="field"><label>Téléphone *</label><input required value={form.tel} onChange={(e) => setForm({...form, tel: e.target.value})} placeholder="+262 …"/></div>
                  </div>
                  <div className="field"><label>Adresse e-mail</label><input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder="vous@exemple.yt"/></div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    <div className="field">
                      <label>Type de projet</label>
                      <select value={form.type} onChange={(e) => setForm({...form, type: e.target.value})}>
                        <option>Résidentiel</option><option>Industriel</option><option>BTP / Marché public</option><option>Tertiaire / ERP</option>
                      </select>
                    </div>
                    <div className="field"><label>Surface ou volume</label><input value={form.surface} onChange={(e) => setForm({...form, surface: e.target.value})} placeholder="ex. 120 m²"/></div>
                  </div>
                  <div className="field"><label>Date prévisionnelle de démarrage</label><input type="date" value={form.date} onChange={(e) => setForm({...form, date: e.target.value})}/></div>
                  <div className="field"><label>Décrivez votre besoin *</label><textarea required value={form.desc} onChange={(e) => setForm({...form, desc: e.target.value})} placeholder={`Précisez le contexte ${s.short.toLowerCase()}, contraintes, délais...`}/></div>
                  <label style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 12, color: "var(--concrete)" }}>
                    <input type="checkbox" required style={{ marginTop: 3 }}/>
                    <span>J'accepte que mes données soient utilisées pour traiter ma demande.</span>
                  </label>
                  <button type="submit" className="btn btn-primary" style={{ justifyContent: "center", padding: 16 }}>
                    Envoyer ma demande de devis <span className="arrow"><Icon name="arrow-right" size={15}/></span>
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1380, margin: "0 auto", padding: "80px 28px" }}>
        <div className="kicker" style={{ marginBottom: 24 }}>03 — Voir aussi</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
          {SERVICES.filter((x) => x.id !== id).map((other) => (
            <button key={other.id} onClick={() => setRoute(other.id)} className="card card-hover" style={{ padding: 28, borderRadius: 22, textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
              <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: "var(--paper-2)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={other.icon} size={24} color="var(--orange)"/>
                </div>
                <div>
                  <div className="serif" style={{ fontSize: 26, fontWeight: 400, letterSpacing: "-0.02em" }}>{other.short}</div>
                  <div style={{ fontSize: 13, color: "var(--concrete)", marginTop: 4 }}>{other.sub}</div>
                </div>
              </div>
              <Icon name="arrow-up-right" size={22} color="var(--navy)"/>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function ShopPage({ onAdd }) {
  const [cat, setCat] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [sort, setSort] = useState("featured");
  const [view, setView] = useState(null);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let arr = PRODUCTS.slice();
    if (cat !== "all") arr = arr.filter((p) => p.cat === cat);
    if (stockFilter === "in") arr = arr.filter((p) => p.stockState === "stock");
    if (stockFilter === "out") arr = arr.filter((p) => p.stockState !== "stock");
    if (search) arr = arr.filter((p) => (p.name + p.ref + p.brand).toLowerCase().includes(search.toLowerCase()));
    if (sort === "price-asc") arr.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") arr.sort((a, b) => b.price - a.price);
    return arr;
  }, [cat, stockFilter, sort, search]);

  return (
    <div className="route-fade">
      <section style={{ borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1380, margin: "0 auto", padding: "60px 28px 40px" }}>
          <div className="kicker">Boutique en ligne · catalogue Mayotte</div>
          <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 48, alignItems: "end", marginTop: 22 }}>
            <h1 className="h-display">Boutique <em>pro & particulier.</em></h1>
            <div style={{ paddingLeft: 24, borderLeft: "3px solid var(--orange)" }}>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "var(--navy-soft)" }}>Matériel électrique, plomberie, fluides industriels et outillage. Livraison Mayotte ou retrait à Angoidra. Tarifs HT — TVA Mayotte 8,5%.</p>
              <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <span className="tag tag-stock">En stock</span>
                <span className="tag tag-fournisseur">Stock fournisseur</span>
                <span className="tag tag-rupture">Rupture</span>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ position: "relative", flex: 1, minWidth: 240 }}>
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher : référence, nom, marque…" className="input" style={{ paddingLeft: 44, borderRadius: 999 }}/>
                <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "var(--concrete)" }}><Icon name="search" size={16}/></span>
              </div>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="input" style={{ width: "auto", borderRadius: 999, paddingLeft: 18, paddingRight: 14 }}>
                <option value="featured">Mis en avant</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
              </select>
            </div>
            <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
              {CATEGORIES.map((c) => (
                <button key={c.id} onClick={() => setCat(c.id)} className={`pill ${cat === c.id ? "active" : ""}`}>{c.label}</button>
              ))}
              <span style={{ width: 1, alignSelf: "stretch", background: "var(--line)", margin: "0 6px" }}/>
              {[{ id: "all", l: "Toutes dispo." },{ id: "in", l: "En stock seulement" },{ id: "out", l: "Précommande / fournisseur" }].map((f) => (
                <button key={f.id} onClick={() => setStockFilter(f.id)} className={`pill ${stockFilter === f.id ? "active" : ""}`}>{f.l}</button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1380, margin: "0 auto", padding: "40px 28px 80px" }}>
        <div style={{ marginBottom: 24, fontSize: 12, color: "var(--concrete)" }}>{filtered.length} référence{filtered.length > 1 ? "s" : ""} · Mis à jour {new Date().toLocaleDateString("fr-FR")}</div>
        {filtered.length === 0 ? (
          <div style={{ padding: "80px 0", textAlign: "center", color: "var(--concrete)" }}>
            <Icon name="search" size={42} color="var(--concrete-2)"/>
            <p style={{ marginTop: 12 }}>Aucun produit ne correspond aux filtres.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {filtered.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} onView={setView}/>)}
          </div>
        )}
      </section>

      <section style={{ background: "var(--navy)", color: "var(--paper)", position: "relative", overflow: "hidden" }}>
        <div className="glow-orange" style={{ width: 500, height: 500, bottom: -200, right: -100, opacity: 0.4 }}/>
        <div style={{ position: "relative", maxWidth: 1380, margin: "0 auto", padding: "100px 28px", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <div className="kicker kicker-light">Comment ça marche</div>
            <h2 className="h1" style={{ marginTop: 18, color: "var(--paper)" }}>Rupture en boutique ? <em style={{ color: "var(--orange-bright)" }}>Bascule automatique</em> sur le stock fournisseur.</h2>
            <p className="lead-light" style={{ marginTop: 18, maxWidth: 560 }}>Quand un produit n'est plus dans notre dépôt d'Angoidra, il est affiché au tarif fournisseur métropole avec une majoration claire. Vous voyez le prix final et la date de livraison estimée — sans surprise.</p>
          </div>
          <ol style={{ padding: 0, margin: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
            {[["A","Vous voyez « Stock fournisseur »","Le produit est indiqué avec la majoration en %"],["B","Nous validons sous 24 h","Confirmation du prix, du délai, et de la disponibilité"],["C","Livraison sous 7 à 14 j ouvrés","Acheminement par fret aérien ou maritime depuis la métropole"]].map(([k,t,d]) => (
              <li key={k} style={{ display: "flex", gap: 18, padding: 20, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(248,247,244,0.12)", borderRadius: 14 }}>
                <span className="serif" style={{ fontSize: 36, fontWeight: 300, color: "var(--orange-bright)", lineHeight: 0.9, width: 36 }}>{k}</span>
                <div>
                  <div style={{ fontWeight: 500 }}>{t}</div>
                  <div style={{ fontSize: 12.5, color: "rgba(248,247,244,0.6)", marginTop: 3 }}>{d}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {view && <ProductModal p={view} onClose={() => setView(null)} onAdd={onAdd}/>}
    </div>
  );
}

function ProductModal({ p, onClose, onAdd }) {
  const finalPrice = p.stockState === "rupture-fournisseur" ? p.price * (1 + p.supplierMarkup / 100) : p.price;
  const [qty, setQty] = useState(1);
  const disabled = p.stockState === "rupture";

  return (
    <>
      <div className="backdrop open" onClick={onClose}/>
      <div className="modal-shell open" style={{ width: "min(880px, 92vw)", maxHeight: "88vh", overflowY: "auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <div style={{ aspectRatio: "1", background: `linear-gradient(135deg, ${p.swatch[0]}, ${p.swatch[1]})`, position: "relative", borderRadius: "22px 0 0 22px" }}>
            <span className="mono" style={{ position: "absolute", top: 16, left: 16, background: "rgba(248,247,244,0.95)", padding: "5px 11px", fontSize: 11, borderRadius: 999 }}>{p.ref}</span>
          </div>
          <div style={{ padding: 32, display: "flex", flexDirection: "column", gap: 14, position: "relative" }}>
            <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, width: 36, height: 36, borderRadius: 999, border: "1px solid var(--line)", background: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center" }}><Icon name="x" size={15}/></button>
            <div style={{ fontSize: 11.5, color: "var(--concrete)", fontFamily: "var(--mono)", letterSpacing: "0.06em", textTransform: "uppercase" }}>{p.brand}</div>
            <h2 className="serif" style={{ fontSize: 28, margin: 0, fontWeight: 400, lineHeight: 1.1, letterSpacing: "-0.02em" }}>{p.name}</h2>
            <div><StockBadge p={p}/></div>
            <p style={{ fontSize: 14, color: "var(--navy-soft)", lineHeight: 1.55, margin: 0 }}>{p.blurb}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 0", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
              <Icon name="truck" size={15} color="var(--concrete)"/>
              <span style={{ fontSize: 13 }}>{p.delay}</span>
            </div>
            {p.stockState === "rupture-fournisseur" && (
              <div style={{ padding: 12, background: "rgba(193,139,23,0.08)", border: "1px solid rgba(193,139,23,0.3)", borderRadius: 10, fontSize: 12.5, lineHeight: 1.5 }}>
                <strong>Tarif fournisseur appliqué.</strong> Majoration de +{p.supplierMarkup}% liée à l'approvisionnement métropole.
              </div>
            )}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: "auto", paddingTop: 14 }}>
              <div>
                <div className="serif tnum" style={{ fontSize: 38, fontWeight: 400, letterSpacing: "-0.025em" }}>{finalPrice.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €</div>
                <div style={{ fontSize: 11, color: "var(--concrete)" }}>HT · TVA 8,5%</div>
              </div>
              <div className="qty">
                <button onClick={() => setQty(Math.max(1, qty - 1))}><Icon name="minus" size={12}/></button>
                <div className="val">{qty}</div>
                <button onClick={() => setQty(qty + 1)}><Icon name="plus" size={12}/></button>
              </div>
            </div>
            <button disabled={disabled} onClick={() => { for (let i = 0; i < qty; i++) onAdd(p); onClose(); }} className="btn btn-primary" style={{ justifyContent: "center", padding: 16, opacity: disabled ? 0.4 : 1 }}>
              {disabled ? "Indisponible" : <>Ajouter {qty} au panier <span className="arrow"><Icon name="arrow-right" size={15}/></span></>}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ nom: "", tel: "", email: "", service: "Électricité", msg: "" });
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <div className="route-fade">
      <section style={{ borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 1380, margin: "0 auto", padding: "60px 28px 40px" }}>
          <div className="kicker">04 — Contact & devis</div>
          <h1 className="h-display" style={{ marginTop: 22 }}>Parlons de<br/>votre <em>chantier.</em></h1>
        </div>
      </section>
      <section style={{ maxWidth: 1380, margin: "0 auto", padding: "60px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 48 }}>
          <form onSubmit={submit} className="card" style={{ padding: 36, borderRadius: 22, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 14, borderBottom: "1px solid var(--line)" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--concrete)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Devis gratuit · UE-CONTACT</div>
              <div style={{ fontSize: 11, color: "var(--concrete)" }}>Réponse sous 48 h</div>
            </div>
            {sent ? (
              <div style={{ padding: "60px 12px", textAlign: "center" }}>
                <div style={{ width: 64, height: 64, borderRadius: 999, background: "var(--green)", display: "inline-flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                  <Icon name="check" size={30} color="#fff" stroke={3}/>
                </div>
                <h3 className="serif" style={{ marginTop: 22, fontSize: 28, fontWeight: 300 }}>Message envoyé</h3>
                <p style={{ color: "var(--concrete)", fontSize: 14 }}>Nous vous recontactons sous 48 h ouvrées.</p>
                <button type="button" onClick={() => setSent(false)} className="btn btn-outline" style={{ marginTop: 20 }}>Nouveau message</button>
              </div>
            ) : (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div className="field"><label>Nom & Prénom *</label><input required value={form.nom} onChange={(e) => setForm({...form, nom: e.target.value})}/></div>
                  <div className="field"><label>Téléphone *</label><input required value={form.tel} onChange={(e) => setForm({...form, tel: e.target.value})} placeholder="+262 …"/></div>
                </div>
                <div className="field"><label>E-mail</label><input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}/></div>
                <div className="field">
                  <label>Service concerné</label>
                  <select value={form.service} onChange={(e) => setForm({...form, service: e.target.value})}>
                    <option>Électricité</option><option>Réseaux & Fluides</option><option>Plomberie</option>
                    <option>Boutique / Commande</option><option>Marché public / Appel d'offres</option>
                  </select>
                </div>
                <div className="field"><label>Votre message *</label><textarea required value={form.msg} onChange={(e) => setForm({...form, msg: e.target.value})} placeholder="Décrivez votre projet, vos contraintes, vos délais..."/></div>
                <label style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 12, color: "var(--concrete)" }}>
                  <input type="checkbox" required style={{ marginTop: 3 }}/>
                  <span>J'accepte que mes données soient utilisées pour traiter ma demande.</span>
                </label>
                <button type="submit" className="btn btn-primary" style={{ justifyContent: "center", padding: 16 }}>Envoyer mon message <span className="arrow"><Icon name="arrow-right" size={15}/></span></button>
              </>
            )}
          </form>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="card" style={{ background: "var(--navy)", color: "var(--paper)", border: "1px solid var(--navy)", padding: 28, borderRadius: 22, position: "relative", overflow: "hidden" }}>
              <div className="glow-orange" style={{ width: 240, height: 240, bottom: -100, right: -80 }}/>
              <div style={{ position: "relative" }}>
                <div className="kicker kicker-light">Coordonnées</div>
                <h3 className="serif" style={{ margin: "12px 0 0", fontSize: 24, fontWeight: 400 }}>{COMPANY.name}</h3>
                <p style={{ marginTop: 8, fontSize: 14, lineHeight: 1.55, color: "rgba(248,247,244,0.78)" }}>Quartier M'tsagani · Rue Fassigny<br/>Angoidra 97630, Mayotte</p>
                <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(248,247,244,0.18)" }}>
                  <a href={`tel:${COMPANY.phone.replace(/\s/g,"")}`} className="serif" style={{ fontSize: 22, color: "var(--orange-bright)", display: "inline-flex", alignItems: "center", gap: 10 }}>
                    <Icon name="phone" size={18}/> {COMPANY.phoneDisplay}
                  </a>
                  <div style={{ marginTop: 10 }}>
                    <a href={`mailto:${COMPANY.email}`} style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 13.5 }}>
                      <Icon name="mail" size={15}/> {COMPANY.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="card" style={{ padding: 28, borderRadius: 22 }}>
              <div className="kicker">Horaires</div>
              <ul style={{ listStyle: "none", margin: "14px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                {COMPANY.hours.map((h) => (
                  <li key={h.d} style={{ display: "flex", justifyContent: "space-between", paddingBottom: 10, borderBottom: "1px dashed var(--line)", fontSize: 13.5 }}>
                    <span style={{ fontWeight: 500 }}>{h.d}</span>
                    <span style={{ color: h.h === "Fermé" ? "var(--red)" : "var(--navy)" }}>{h.h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { HomePage, ServicePage, ShopPage, ContactPage, ProductModal });
