// ─── AUTH MODAL ──────────────────────────────────────────────────────────
const Icon = window.Icon;
const { useState: useStateA } = React;

function AuthModal({ open, onClose, onAuth }) {
  const [mode, setMode] = useStateA("login"); // "login" | "signup"
  const [email, setEmail] = useStateA("");
  const [pwd, setPwd] = useStateA("");
  const [name, setName] = useStateA("");
  const [loading, setLoading] = useStateA(false);

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAuth({ email, name: name || email.split("@")[0] });
    }, 900);
  };

  const google = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAuth({ email: "marie.abdou@gmail.com", name: "Marie Abdou", provider: "google" });
    }, 1100);
  };

  return (
    <>
      <div className={`backdrop ${open ? "open" : ""}`} onClick={onClose} />
      <div className={`modal-shell ${open ? "open" : ""}`} style={{ width: "min(440px, 92vw)", overflow: "hidden" }}>
        <div style={{ position: "relative", padding: "32px 32px 28px", background: "var(--navy)", color: "var(--paper)", overflow: "hidden" }}>
          <div className="glow-orange" style={{ width: 260, height: 260, top: -100, right: -80 }} />
          <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, width: 34, height: 34, borderRadius: 999, background: "rgba(255,255,255,0.08)", color: "var(--paper)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="x" size={15}/>
          </button>
          <div className="kicker kicker-light" style={{ marginBottom: 14, position: "relative" }}>{mode === "login" ? "Espace client" : "Nouveau compte"}</div>
          <h2 className="serif" style={{ margin: 0, fontSize: 36, fontWeight: 300, letterSpacing: "-0.025em", lineHeight: 1.05, position: "relative" }}>
            {mode === "login" ? <>Bon retour<br/><em style={{ color: "var(--orange-bright)", fontStyle: "italic" }}>parmi nous.</em></> : <>Créer<br/><em style={{ color: "var(--orange-bright)", fontStyle: "italic" }}>votre compte.</em></>}
          </h2>
          <p style={{ marginTop: 14, fontSize: 13.5, color: "rgba(248,247,244,0.7)", lineHeight: 1.5, position: "relative" }}>
            {mode === "login" ? "Retrouvez vos devis, vos commandes et vos chantiers en cours." : "Pour gérer vos devis, suivre vos commandes et accéder aux tarifs pro."}
          </p>
        </div>

        <div style={{ padding: "26px 32px 32px" }}>
          <button onClick={google} disabled={loading} className="btn" style={{ width: "100%", justifyContent: "center", border: "1px solid var(--line)", background: "#fff", color: "var(--navy)", padding: 13, borderRadius: 10, fontWeight: 500 }}>
            <Icon name="google" size={18}/> Continuer avec Google
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
            <hr style={{ flex: 1, border: "none", borderTop: "1px solid var(--line)" }} />
            <span style={{ fontSize: 11, color: "var(--concrete)", letterSpacing: "0.1em", textTransform: "uppercase" }}>ou par e-mail</span>
            <hr style={{ flex: 1, border: "none", borderTop: "1px solid var(--line)" }} />
          </div>

          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mode === "signup" && (
              <div className="field"><label>Nom complet</label><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jean Dupont" required /></div>
            )}
            <div className="field"><label>Adresse e-mail</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vous@exemple.yt" required /></div>
            <div className="field">
              <label>Mot de passe</label>
              <input type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="••••••••" required minLength={6} />
              {mode === "login" && <a href="#" style={{ fontSize: 12, color: "var(--orange)", marginTop: 4 }}>Mot de passe oublié ?</a>}
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ justifyContent: "center", padding: 14, marginTop: 4 }}>
              {loading ? <span className="spinner"/> : <>{mode === "login" ? "Se connecter" : "Créer mon compte"} <span className="arrow"><Icon name="arrow-right" size={15}/></span></>}
            </button>
          </form>

          <p style={{ marginTop: 20, fontSize: 13, color: "var(--concrete)", textAlign: "center" }}>
            {mode === "login" ? <>Pas encore de compte ? <button onClick={() => setMode("signup")} style={{ color: "var(--orange)", fontWeight: 500 }}>Créer un compte</button></> : <>Déjà inscrit ? <button onClick={() => setMode("login")} style={{ color: "var(--orange)", fontWeight: 500 }}>Se connecter</button></>}
          </p>

          <div style={{ marginTop: 20, padding: 14, background: "var(--paper-2)", borderRadius: 10, display: "flex", gap: 10, fontSize: 11.5, color: "var(--concrete)", lineHeight: 1.5 }}>
            <Icon name="shield" size={16} color="var(--green)"/>
            <span>Vos données sont chiffrées et conservées en France conformément au RGPD.</span>
          </div>
        </div>
      </div>
    </>
  );
}

function UserMenu({ open, user, onClose, onLogout }) {
  if (!user) return null;
  return (
    <>
      <div className={`backdrop ${open ? "open" : ""}`} onClick={onClose} style={{ background: "rgba(10,22,40,0.3)" }} />
      <div className={`modal-shell ${open ? "open" : ""}`} style={{ width: "min(380px, 92vw)", padding: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18, paddingBottom: 18, borderBottom: "1px solid var(--line)" }}>
          <span style={{ width: 48, height: 48, borderRadius: 999, background: "var(--navy)", color: "var(--paper)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 600 }}>
            {(user.email || "U").charAt(0).toUpperCase()}
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 500, fontSize: 15 }}>{user.name}</div>
            <div style={{ fontSize: 12.5, color: "var(--concrete)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.email}</div>
          </div>
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 4 }}>
          {[
            { i: "user", l: "Mon profil" },
            { i: "tag", l: "Mes devis" },
            { i: "cart", l: "Mes commandes" },
            { i: "shield", l: "Sécurité & RGPD" },
          ].map((m) => (
            <li key={m.l}>
              <button style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "11px 12px", borderRadius: 10, fontSize: 14, color: "var(--navy)" }} onMouseEnter={(e) => e.currentTarget.style.background = "var(--paper-2)"} onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                <Icon name={m.i} size={16} color="var(--concrete)"/> <span>{m.l}</span>
                <Icon name="arrow-right" size={14} color="var(--concrete)" style={{ marginLeft: "auto" }}/>
              </button>
            </li>
          ))}
        </ul>
        <button onClick={onLogout} className="btn btn-outline" style={{ width: "100%", justifyContent: "center", marginTop: 16 }}>
          Se déconnecter
        </button>
      </div>
    </>
  );
}

window.AuthModal = AuthModal;
window.UserMenu = UserMenu;
