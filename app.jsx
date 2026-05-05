// ─── SPLASH SCREEN ───────────────────────────────────────────────────────
function SplashScreen({ onDone }) {
  const [phase, setPhase] = React.useState("in"); // in → hold → out

  React.useEffect(() => {
    const t1 = setTimeout(() => setPhase("out"), 1600);
    const t2 = setTimeout(() => onDone(), 2100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 999,
      background: "#1D2228",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      gap: 28,
      opacity: phase === "out" ? 0 : 1,
      transform: phase === "out" ? "translateY(-12px)" : "translateY(0)",
      transition: "opacity 0.5s cubic-bezier(.4,0,.2,1), transform 0.5s cubic-bezier(.4,0,.2,1)",
      pointerEvents: phase === "out" ? "none" : "auto",
    }}>
      {/* Logo / nom */}
      <div style={{ textAlign: "center", animation: "splashRise 0.6s cubic-bezier(.2,.7,.2,1) both" }}>
        <div style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 700,
          textTransform: "uppercase",
          fontSize: "clamp(36px, 7vw, 72px)",
          letterSpacing: "0.12em",
          color: "#fff",
          lineHeight: 1,
        }}>
          Universal<span style={{ color: "#FF6B2B" }}> Elec</span>
        </div>
        <div style={{
          fontFamily: "'Barlow', sans-serif",
          fontSize: 13,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.42)",
          marginTop: 10,
        }}>
          Électricité · Fluides · Plomberie
        </div>
      </div>

      {/* Barre de chargement */}
      <div style={{
        width: 180, height: 3,
        background: "rgba(255,255,255,0.10)",
        borderRadius: 99,
        overflow: "hidden",
        animation: "splashRise 0.6s 0.15s cubic-bezier(.2,.7,.2,1) both",
      }}>
        <div style={{
          height: "100%",
          background: "linear-gradient(90deg, #FF6B2B, #FF8049)",
          borderRadius: 99,
          animation: "barFill 1.2s 0.2s cubic-bezier(.4,0,.2,1) forwards",
          width: 0,
        }}/>
      </div>

      <style>{`
        @keyframes splashRise {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes barFill {
          from { width: 0; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}

// ─── APP ROOT ───────────────────────────────────────────────────────────
function App() {
  const [splashDone, setSplashDone] = React.useState(false);
  const [route, setRoute] = useState("home");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [route]);

  const showToast = (m) => {
    setToast(m);
    clearTimeout(window.__toastT);
    window.__toastT = setTimeout(() => setToast(""), 2400);
  };

  const addToCart = (p) => {
    setCart((c) => {
      const ex = c.find((it) => it.id === p.id);
      if (ex) return c.map((it) => it.id === p.id ? { ...it, qty: it.qty + 1 } : it);
      return [...c, { ...p, qty: 1 }];
    });
    showToast(`${p.name.slice(0, 42)} ajouté au panier`);
  };

  const removeFromCart = (id) => setCart((c) => c.filter((it) => it.id !== id));
  const updateQty = (id, delta) => setCart((c) => c.map((it) => it.id === id ? { ...it, qty: Math.max(1, it.qty + delta) } : it));

  const cartCount = cart.reduce((acc, it) => acc + it.qty, 0);
  const cartTotal = cart.reduce((acc, it) => {
    const price = it.stockState === "rupture-fournisseur" ? it.price * (1 + it.supplierMarkup / 100) : it.price;
    return acc + price * it.qty;
  }, 0);
  const cartTva = cartTotal * 0.085;

  let page;
  if (route === "home") page = <HomePage setRoute={setRoute}/>;
  else if (route === "boutique") page = <ShopPage onAdd={addToCart}/>;
  else if (route === "contact") page = <ContactPage/>;
  else if (window.UE_DATA.SERVICES.find((s) => s.id === route)) page = <ServicePage id={route} setRoute={setRoute}/>;
  else page = <HomePage setRoute={setRoute}/>;

  return (
    <div data-screen-label={`Route · ${route}`}>
      {!splashDone && <SplashScreen onDone={() => setSplashDone(true)}/>}
      <Header
        route={route} setRoute={setRoute}
        cartCount={cartCount}
        openCart={() => setCartOpen(true)}
        openAuth={() => setAuthOpen(true)}
        user={user}
        openUser={() => setUserOpen(true)}
      />
      <main key={route}>{page}</main>
      <Footer setRoute={setRoute} openAuth={() => setAuthOpen(true)}/>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onRemove={removeFromCart}
        onQty={updateQty}
        onCheckout={() => { setCartOpen(false); setTimeout(() => setCheckoutOpen(true), 200); }}
      />

      <window.AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuth={(u) => { setUser(u); setAuthOpen(false); showToast(`Bienvenue ${u.name}`); }}
      />

      <window.UserMenu
        open={userOpen}
        user={user}
        onClose={() => setUserOpen(false)}
        onLogout={() => { setUser(null); setUserOpen(false); showToast("Déconnexion réussie"); }}
      />

      <window.StripeCheckout
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={cart}
        total={cartTotal}
        tva={cartTva}
        onSuccess={() => { setCart([]); showToast("Commande confirmée — merci !"); }}
      />

      <Toast msg={toast}/>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
