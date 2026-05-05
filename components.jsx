// ─── Reusable components ──────────────────────────────────────────────
const { useState, useEffect, useRef, useMemo } = React;
const { COMPANY, SERVICES, CATEGORIES, PRODUCTS, TESTIMONIALS, STATS, PROCESS } = window.UE_DATA;
const Icon = window.Icon;

// ─── Logo ──────────────────────────────────────────────────────────────
function Logo({ light = false }) {
  const fg = light ? "var(--paper)" : "var(--navy)";
  const accent = "var(--orange)";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
      <div style={{ position: "relative", width: 36, height: 36, background: fg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="22" height="22" viewBox="0 0 24 24"><path d="M14 2 L5 14 L11 14 L9 22 L19 9 L13 9 Z" fill={accent}/></svg>
      </div>
      <div style={{ lineHeight: 1.05 }}>
        <div style={{ fontSize: 15.5, fontWeight: 600, letterSpacing: "-0.01em", color: fg }}>
          Universal<span style={{ color: "var(--orange)" }}>·</span>Elec
        </div>
        <div style={{ fontSize: 10.5, fontFamily: "var(--mono)", color: light ? "rgba(248,247,244,0.55)" : "var(--concrete)", letterSpacing: "0.06em", marginTop: 2 }}>
          Mayotte · 976
        </div>
      </div>
    </div>
  );
}

// ─── Top utility bar ───────────────────────────────────────────────────
function UtilityBar() {
  return (
    <div style={{ background: "var(--navy)", color: "var(--paper)", fontSize: 12 }}>
      <div style={{ maxWidth: 1380, margin: "0 auto", padding: "9px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24 }}>
        <div style={{ display: "flex", gap: 22, alignItems: "center" }} className="md-hide">
          <span style={{ display: "inline-flex", alignItems: "center", gap: 7, color: "rgba(248,247,244,0.78)" }}>
            <span style={{ width: 6, height: 6, background: "var(--orange-bright)", borderRadius: 999, animation: "pulse 1.6s ease-in-out infinite" }} /> Astreinte 24/7
          </span>
          <span style={{ color: "rgba(248,247,244,0.45)" }}>·</span>
          <span style={{ color: "rgba(248,247,244,0.78)" }}>Devis chiffré sous 48 h</span>
          <span style={{ color: "rgba(248,247,244,0.45)" }}>·</span>
          <span style={{ color: "rgba(248,247,244,0.78)" }}>Qualifelec & garantie décennale</span>
        </div>
        <div style={{ display: "flex", gap: 22, alignItems: "center", marginLeft: "auto" }}>
          <a href={`tel:${COMPANY.phone.replace(/\s/g,"")}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--orange-bright)", fontWeight: 500 }}>
            <Icon name="phone" size={13} /> {COMPANY.phoneDisplay}
          </a>
          <span className="md-hide" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "rgba(248,247,244,0.78)" }}>
            <Icon name="mail" size={13} /> {COMPANY.email}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Header / Nav ──────────────────────────────────────────────────────
function Header({ route, setRoute, cartCount, openCart, openAuth, user, openUser }) {
  const links = [
    { id: "home", label: "Accueil" },
    { id: "electricite", label: "Électricité" },
    { id: "reseaux-fluides", label: "Réseaux & Fluides" },
    { id: "plomberie", label: "Plomberie" },
    { id: "boutique", label: "Boutique" },
    { id: "contact", label: "Contact" },
  ];
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(248,247,244,0.86)", backdropFilter: "blur(14px) saturate(160%)", WebkitBackdropFilter: "blur(14px) saturate(160%)", borderBottom: "1px solid rgba(225,221,210,0.8)" }}>
      <UtilityBar />
      <div style={{ maxWidth: 1380, margin: "0 auto", padding: "16px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <button onClick={() => setRoute("home")}><Logo /></button>
        <nav style={{ display: "flex", gap: 2, alignItems: "center" }} className="md-hide">
          {links.map((l) => (
            <button key={l.id} onClick={() => setRoute(l.id)} className={`nav-link ${route === l.id ? "active" : ""}`}>
              {l.label}
            </button>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {user ? (
            <button onClick={openUser} className="btn btn-ghost btn-sm" style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 28, height: 28, borderRadius: 999, background: "var(--navy)", color: "var(--paper)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600 }}>
                {(user.email || "U").charAt(0).toUpperCase()}
              </span>
              <span className="md-hide">Mon compte</span>
            </button>
          ) : (
            <button onClick={openAuth} className="btn btn-ghost btn-sm md-hide" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Icon name="user" size={16} /> Se connecter
            </button>
          )}
          <button onClick={openCart} className="btn btn-outline btn-sm" style={{ position: "relative", padding: "9px 14px" }}>
            <Icon name="cart" size={16} />
            <span className="md-hide">Panier</span>
            {cartCount > 0 && (
              <span style={{ background: "var(--orange)", color: "#fff", padding: "1px 7px", borderRadius: 999, fontSize: 11, fontWeight: 600, marginLeft: 4 }}>{cartCount}</span>
            )}
          </button>
          <button onClick={() => setRoute("contact")} className="btn btn-primary btn-sm md-hide">
            Devis gratuit <span className="arrow"><Icon name="arrow-right" size={14}/></span>
          </button>
        </div>
      </div>
    </header>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────
function Footer({ setRoute, openAuth }) {
  return (
    <footer style={{ background: "var(--navy)", color: "var(--paper)", marginTop: 100, position: "relative", overflow: "hidden" }}>
      <div className="glow-orange" style={{ width: 600, height: 600, top: -200, right: -200, opacity: 0.5 }} />
      <div style={{ position: "relative", maxWidth: 1380, margin: "0 auto", padding: "100px 28px 36px" }}>
        {/* Big CTA strip */}
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 56, alignItems: "end", paddingBottom: 80, borderBottom: "1px solid rgba(248,247,244,0.12)", marginBottom: 64 }}>
          <div>
            <span className="kicker kicker-light">Démarrer un projet</span>
            <h2 className="serif" style={{ marginTop: 18, fontSize: "clamp(40px, 6vw, 88px)", fontWeight: 300, lineHeight: 0.96, letterSpacing: "-0.03em" }}>
              Un chantier en vue ?<br/>
              <em style={{ color: "var(--orange)", fontStyle: "italic" }}>Parlons-en.</em>
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <button onClick={() => setRoute("contact")} className="btn btn-primary btn-lg" style={{ justifyContent: "space-between", width: "100%" }}>
              Demande de devis en ligne <span className="arrow"><Icon name="arrow-right" size={18}/></span>
            </button>
            <a href={`tel:${COMPANY.phone.replace(/\s/g,"")}`} className="btn btn-light-ghost btn-lg" style={{ justifyContent: "space-between", width: "100%" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}><Icon name="phone" size={18}/> {COMPANY.phoneDisplay}</span>
              <span className="arrow"><Icon name="arrow-up-right" size={18}/></span>
            </a>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: 48, marginBottom: 64 }}>
          <div>
            <Logo light />
            <p style={{ marginTop: 22, color: "rgba(248,247,244,0.65)", fontSize: 14.5, lineHeight: 1.6, maxWidth: 340 }}>
              Entreprise locale d'électricité, de réseaux fluides et de plomberie. Au service des particuliers, des industriels et des marchés publics de Mayotte depuis {COMPANY.founded}.
            </p>
            <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 6, fontSize: 12, color: "rgba(248,247,244,0.45)" }}>
              <span>SIRET · {COMPANY.siret}</span>
              <span>{COMPANY.rge}</span>
              <span>Garantie décennale · MMA Pro</span>
            </div>
          </div>

          <div>
            <h4 className="uc" style={{ fontSize: 11, color: "var(--orange-bright)", marginBottom: 18 }}>Adresse</h4>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: "rgba(248,247,244,0.85)" }}>
              Quartier M'tsagani<br/>Rue Fassigny<br/>Angoidra 97630, Mayotte
            </p>
            <p style={{ marginTop: 16, fontSize: 14 }}>
              <a href={`tel:${COMPANY.phone.replace(/\s/g,"")}`} style={{ color: "var(--orange-bright)", fontWeight: 500 }}>{COMPANY.phoneDisplay}</a><br/>
              <span style={{ color: "rgba(248,247,244,0.65)" }}>{COMPANY.email}</span>
            </p>
          </div>

          <div>
            <h4 className="uc" style={{ fontSize: 11, color: "var(--orange-bright)", marginBottom: 18 }}>Horaires</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12, fontSize: 13.5 }}>
              {COMPANY.hours.map((h) => (
                <li key={h.d} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  <span style={{ fontSize: 11, color: "rgba(248,247,244,0.45)" }}>{h.d}</span>
                  <span style={{ color: h.h === "Fermé" ? "var(--orange-bright)" : "var(--paper)" }}>{h.h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="uc" style={{ fontSize: 11, color: "var(--orange-bright)", marginBottom: 18 }}>Navigation</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 11, fontSize: 14 }}>
              {[["home","Accueil"],["electricite","Électricité"],["reseaux-fluides","Réseaux & Fluides"],["plomberie","Plomberie"],["boutique","Boutique"],["contact","Demande de devis"]].map(([id, label]) => (
                <li key={id}>
                  <button onClick={() => setRoute(id)} style={{ color: "rgba(248,247,244,0.78)" }}>{label}</button>
                </li>
              ))}
              <li><button onClick={openAuth} style={{ color: "rgba(248,247,244,0.78)" }}>Se connecter</button></li>
            </ul>
          </div>
        </div>

        <div style={{ paddingTop: 22, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16, fontSize: 12, color: "rgba(248,247,244,0.4)" }}>
          <span>© {new Date().getFullYear()} Universal Elec — Tous droits réservés</span>
          <div style={{ display: "flex", gap: 22 }}>
            <a href="#">Mentions légales</a>
            <a href="#">CGV</a>
            <a href="#">Politique de confidentialité</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Stock badge ───────────────────────────────────────────────────────
function StockBadge({ p }) {
  if (p.stockState === "stock") return <span className="tag tag-stock">En stock · {p.stockQty} u.</span>;
  if (p.stockState === "rupture-fournisseur") return <span className="tag tag-fournisseur">Stock fournisseur · +{p.supplierMarkup}%</span>;
  return <span className="tag tag-rupture">Rupture</span>;
}

// ─── Product Card ──────────────────────────────────────────────────────
function ProductCard({ p, onAdd, onView }) {
  const finalPrice = p.stockState === "rupture-fournisseur" ? p.price * (1 + p.supplierMarkup / 100) : p.price;
  const disabled = p.stockState === "rupture";

  return (
    <article className="product-card">
      <div className="img-wrap" onClick={() => onView(p)} style={{ cursor: "pointer" }}>
        <div className="layer" style={{ background: `linear-gradient(135deg, ${p.swatch[0]}, ${p.swatch[1]})` }} />
        <div className="layer" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' /%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' /%3E%3C/svg%3E\")", mixBlendMode: "overlay", opacity: 0.4, transition: "none" }} />
        <div style={{ position: "absolute", top: 12, left: 12, display: "flex", flexDirection: "column", gap: 6 }}>
          <span className="mono" style={{ background: "rgba(248,247,244,0.95)", color: "var(--navy)", padding: "4px 10px", borderRadius: 999, fontSize: 10.5, letterSpacing: "0.04em", fontWeight: 500 }}>
            {p.ref}
          </span>
        </div>
        <div style={{ position: "absolute", top: 12, right: 12 }}>
          <StockBadge p={p} />
        </div>
        <div style={{ position: "absolute", bottom: 12, left: 12, color: "rgba(255,255,255,0.7)", fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.06em" }}>
          {p.brand}
        </div>
      </div>

      <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        <h3 style={{ margin: 0, fontSize: 15.5, fontWeight: 500, lineHeight: 1.3, letterSpacing: "-0.01em", minHeight: 40 }}>
          {p.name}
        </h3>
        <p style={{ margin: 0, fontSize: 13, color: "var(--concrete)", lineHeight: 1.5, minHeight: 38 }}>
          {p.blurb}
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 0", borderTop: "1px solid var(--line)", marginTop: 4 }}>
          <Icon name="truck" size={14} color="var(--concrete)" />
          <span style={{ fontSize: 11.5, color: "var(--concrete)" }}>{p.delay}</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12, paddingTop: 4 }}>
          <div>
            {p.stockState === "rupture-fournisseur" && (
              <div style={{ fontSize: 10.5, color: "var(--amber)", fontFamily: "var(--mono)", marginBottom: 2, fontWeight: 500 }}>
                Tarif fournisseur (+{p.supplierMarkup}%)
              </div>
            )}
            <div className="serif tnum" style={{ fontSize: 28, fontWeight: 400, letterSpacing: "-0.02em", color: "var(--navy)" }}>
              {finalPrice.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
            </div>
            <div style={{ fontSize: 10.5, color: "var(--concrete)", marginTop: 1 }}>HT · TVA 8,5%</div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); if (!disabled) onAdd(p); }}
            disabled={disabled}
            className={disabled ? "btn btn-outline btn-sm" : "btn btn-dark btn-sm"}
            style={{ opacity: disabled ? 0.5 : 1, cursor: disabled ? "not-allowed" : "pointer", borderRadius: 999 }}
          >
            {disabled ? "Indisponible" : <>Ajouter <Icon name="plus" size={14}/></>}
          </button>
        </div>
      </div>
    </article>
  );
}

// ─── Cart drawer ───────────────────────────────────────────────────────
function CartDrawer({ open, onClose, items, onRemove, onQty, onCheckout }) {
  const total = items.reduce((acc, it) => {
    const price = it.stockState === "rupture-fournisseur" ? it.price * (1 + it.supplierMarkup / 100) : it.price;
    return acc + price * it.qty;
  }, 0);
  const tva = total * 0.085;

  return (
    <>
      <div className={`backdrop ${open ? "open" : ""}`} onClick={onClose} />
      <aside className={`drawer ${open ? "open" : ""}`}>
        <div style={{ padding: "22px 26px", borderBottom: "1px solid var(--line)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div className="kicker">Votre devis</div>
            <h3 className="serif" style={{ margin: "10px 0 0", fontSize: 28, fontWeight: 300, letterSpacing: "-0.02em" }}>
              Panier <em style={{ color: "var(--orange)", fontStyle: "italic" }}>· {items.length}</em>
            </h3>
          </div>
          <button onClick={onClose} aria-label="Fermer" style={{ width: 38, height: 38, border: "1px solid var(--line)", borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="x" size={16}/>
          </button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "18px 26px" }}>
          {items.length === 0 ? (
            <div style={{ padding: "60px 12px", textAlign: "center", color: "var(--concrete)" }}>
              <Icon name="cart" size={42} color="var(--concrete-2)" />
              <p style={{ marginTop: 14, fontSize: 14 }}>Votre panier est vide</p>
              <button onClick={onClose} className="btn btn-outline btn-sm" style={{ marginTop: 16 }}>Voir la boutique</button>
            </div>
          ) : (
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
              {items.map((it) => {
                const price = it.stockState === "rupture-fournisseur" ? it.price * (1 + it.supplierMarkup / 100) : it.price;
                return (
                  <li key={it.id} className="card" style={{ display: "flex", gap: 14, padding: 14, borderRadius: 14 }}>
                    <div style={{ width: 64, height: 64, flexShrink: 0, borderRadius: 10, background: `linear-gradient(135deg, ${it.swatch[0]}, ${it.swatch[1]})` }} />
                    <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
                      <div style={{ fontSize: 10.5, color: "var(--concrete)", fontFamily: "var(--mono)" }}>{it.ref}</div>
                      <div style={{ fontSize: 13.5, fontWeight: 500, lineHeight: 1.3 }}>{it.name}</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
                        <div className="qty" style={{ fontSize: 12 }}>
                          <button onClick={() => onQty(it.id, -1)}><Icon name="minus" size={12}/></button>
                          <div className="val">{it.qty}</div>
                          <button onClick={() => onQty(it.id, +1)}><Icon name="plus" size={12}/></button>
                        </div>
                        <div className="serif tnum" style={{ fontSize: 17, fontWeight: 400 }}>
                          {(price * it.qty).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
                        </div>
                      </div>
                      <button onClick={() => onRemove(it.id)} style={{ marginTop: 4, fontSize: 11.5, color: "var(--red)", textAlign: "left" }}>
                        Retirer
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div style={{ borderTop: "1px solid var(--line)", padding: "22px 26px", background: "var(--paper-2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13.5 }}>
              <span style={{ color: "var(--concrete)" }}>Sous-total HT</span>
              <span className="tnum">{total.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14, fontSize: 13.5 }}>
              <span style={{ color: "var(--concrete)" }}>TVA 8,5% · Mayotte</span>
              <span className="tnum">{tva.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €</span>
            </div>
            <hr className="dotted-rule" style={{ margin: "0 0 14px" }} />
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18, alignItems: "baseline" }}>
              <span style={{ fontSize: 14, fontWeight: 500 }}>Total TTC</span>
              <span className="serif tnum" style={{ fontSize: 30, fontWeight: 400, letterSpacing: "-0.02em" }}>
                {(total + tva).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
              </span>
            </div>
            <button onClick={onCheckout} className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: 16 }}>
              <Icon name="lock" size={15}/> Commander <span className="arrow"><Icon name="arrow-right" size={15}/></span>
            </button>
            <div style={{ marginTop: 12, display: "flex", justifyContent: "center", alignItems: "center", gap: 10, fontSize: 11, color: "var(--concrete)" }}>
              <Icon name="shield-check" size={13}/> Paiement sécurisé via <Icon name="stripe" size={36}/>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

// ─── Toast ─────────────────────────────────────────────────────────────
function Toast({ msg }) {
  return (
    <div className={`toast ${msg ? "show" : ""}`}>
      <span className="check"><Icon name="check" size={12}/></span>
      {msg}
    </div>
  );
}

Object.assign(window, { Logo, UtilityBar, Header, Footer, StockBadge, ProductCard, CartDrawer, Toast });
