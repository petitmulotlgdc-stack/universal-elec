// ─── STRIPE CHECKOUT FLOW (UI only) ─────────────────────────────────────
const IconC = window.Icon;
const { useState: useStateC, useEffect: useEffectC } = React;

function StripeCheckout({ open, onClose, items, total, tva, onSuccess }) {
  const [step, setStep] = useStateC("form"); // form | processing | success | error
  const [card, setCard] = useStateC("");
  const [exp, setExp] = useStateC("");
  const [cvc, setCvc] = useStateC("");
  const [name, setName] = useStateC("");
  const [emailC, setEmailC] = useStateC("");
  const [zip, setZip] = useStateC("97630");
  const [orderId, setOrderId] = useStateC("");

  useEffectC(() => {
    if (open) {
      setStep("form"); setCard(""); setExp(""); setCvc(""); setName(""); setEmailC(""); setZip("97630");
    }
  }, [open]);

  const formatCard = (v) => v.replace(/\s/g, "").replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExp = (v) => {
    const c = v.replace(/\D/g, "").slice(0, 4);
    if (c.length < 3) return c;
    return c.slice(0, 2) + " / " + c.slice(2);
  };

  const ttc = total + tva;

  const submit = (e) => {
    e.preventDefault();
    setStep("processing");
    setTimeout(() => {
      // Decline test card 4000 0000 0000 0002
      const num = card.replace(/\s/g, "");
      if (num === "4000000000000002") {
        setStep("error");
      } else {
        setOrderId("UE-" + Date.now().toString().slice(-8));
        setStep("success");
      }
    }, 2200);
  };

  const cardBrand = useMemo(() => {
    const n = card.replace(/\s/g, "");
    if (n.startsWith("4")) return "visa";
    if (n.startsWith("5") || n.startsWith("2")) return "mc";
    if (n.startsWith("3")) return "amex";
    return null;
  }, [card]);

  if (!open) return null;

  return (
    <>
      <div className="backdrop open" onClick={step === "form" || step === "error" ? onClose : null} />
      <div className="modal-shell open" style={{ width: "min(960px, 96vw)", maxHeight: "94vh", overflow: "hidden", display: "grid", gridTemplateColumns: step === "success" ? "1fr" : "1fr 1.05fr" }}>
        {/* Left: Order summary */}
        {step !== "success" && (
          <div style={{ background: "var(--navy)", color: "var(--paper)", padding: "32px 32px 28px", overflow: "hidden", position: "relative" }}>
            <div className="glow-orange" style={{ width: 320, height: 320, top: -120, left: -100 }} />
            <div style={{ position: "relative" }}>
              <button onClick={() => { onClose(); }} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, color: "rgba(248,247,244,0.7)", marginBottom: 28 }}>
                <Icon name="arrow-right" size={14} style={{ transform: "rotate(180deg)" }}/> Retour à Universal Elec
              </button>
              <div className="kicker kicker-light" style={{ marginBottom: 14 }}>Paiement sécurisé</div>
              <div style={{ fontSize: 14, color: "rgba(248,247,244,0.7)" }}>Payer Universal Elec SARL</div>
              <div className="serif tnum" style={{ fontSize: 44, fontWeight: 300, letterSpacing: "-0.025em", marginTop: 6 }}>
                {ttc.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
              </div>

              <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 14, paddingTop: 24, borderTop: "1px solid rgba(248,247,244,0.14)" }}>
                {items.slice(0, 4).map((it) => {
                  const price = it.stockState === "rupture-fournisseur" ? it.price * (1 + it.supplierMarkup / 100) : it.price;
                  return (
                    <div key={it.id} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      <div style={{ width: 44, height: 44, borderRadius: 8, background: `linear-gradient(135deg, ${it.swatch[0]}, ${it.swatch[1]})`, flexShrink: 0, position: "relative" }}>
                        <span style={{ position: "absolute", top: -6, right: -6, width: 22, height: 22, borderRadius: 999, background: "var(--orange)", color: "#fff", fontSize: 11, fontWeight: 600, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{it.qty}</span>
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.name}</div>
                        <div style={{ fontSize: 11, color: "rgba(248,247,244,0.55)", fontFamily: "var(--mono)" }}>{it.ref}</div>
                      </div>
                      <div className="tnum" style={{ fontSize: 13, fontWeight: 500 }}>
                        {(price * it.qty).toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                      </div>
                    </div>
                  );
                })}
                {items.length > 4 && <div style={{ fontSize: 12, color: "rgba(248,247,244,0.5)" }}>+ {items.length - 4} autre(s) article(s)</div>}
              </div>

              <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid rgba(248,247,244,0.14)", display: "flex", flexDirection: "column", gap: 8, fontSize: 13 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "rgba(248,247,244,0.6)" }}>Sous-total HT</span>
                  <span className="tnum">{total.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "rgba(248,247,244,0.6)" }}>TVA Mayotte (8,5%)</span>
                  <span className="tnum">{tva.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "rgba(248,247,244,0.6)" }}>Livraison Mayotte</span>
                  <span style={{ color: "var(--orange-bright)" }}>Offerte</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 12, borderTop: "1px dashed rgba(248,247,244,0.16)", marginTop: 6 }}>
                  <span style={{ fontWeight: 500 }}>Total à payer</span>
                  <span className="serif tnum" style={{ fontSize: 22, fontWeight: 400 }}>
                    {ttc.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                  </span>
                </div>
              </div>

              <div style={{ marginTop: 28, display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: "rgba(248,247,244,0.5)" }}>
                <Icon name="lock" size={13}/> Connexion chiffrée TLS 1.3
              </div>
            </div>
          </div>
        )}

        {/* Right: form / states */}
        <div style={{ background: "#fff", padding: "32px 36px", display: "flex", flexDirection: "column", overflowY: "auto" }}>
          {step === "form" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <Icon name="stripe" size={48}/>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--concrete)", padding: "5px 11px", background: "var(--paper-2)", borderRadius: 999 }}>
                  <Icon name="lock" size={12}/> SSL · 256 bits
                </div>
              </div>

              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: "-0.012em" }}>Informations de paiement</h3>
              <p style={{ marginTop: 6, marginBottom: 22, fontSize: 13.5, color: "var(--concrete)" }}>Acceptés : Visa, Mastercard, Amex · Règlement immédiat.</p>

              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div className="field">
                  <label>Adresse e-mail</label>
                  <input className="stripe-field" type="email" value={emailC} onChange={(e) => setEmailC(e.target.value)} placeholder="vous@exemple.yt" required />
                </div>

                <div className="field">
                  <label>Informations de carte</label>
                  <div style={{ position: "relative" }}>
                    <input className="stripe-field" value={card} onChange={(e) => setCard(formatCard(e.target.value))} placeholder="1234 1234 1234 1234" required style={{ borderRadius: "6px 6px 0 0", paddingRight: 90 }} />
                    <div style={{ position: "absolute", right: 12, top: 12, display: "flex", gap: 4 }}>
                      <span style={{ width: 28, height: 18, borderRadius: 3, background: cardBrand === "visa" ? "#1A1F71" : "#E5E7ED", color: "#fff", fontSize: 8, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center", letterSpacing: 0.5 }}>VISA</span>
                      <span style={{ width: 28, height: 18, borderRadius: 3, background: cardBrand === "mc" ? "#fff" : "#E5E7ED", border: cardBrand === "mc" ? "1px solid #ccc" : "none", display: "inline-flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                        <span style={{ width: 9, height: 9, borderRadius: 999, background: "#EB001B", marginRight: -3 }}/>
                        <span style={{ width: 9, height: 9, borderRadius: 999, background: "#F79E1B", opacity: 0.85 }}/>
                      </span>
                      <span style={{ width: 28, height: 18, borderRadius: 3, background: cardBrand === "amex" ? "#006FCF" : "#E5E7ED", color: "#fff", fontSize: 7, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center", letterSpacing: 0.4 }}>AMEX</span>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderTop: "none" }}>
                    <input className="stripe-field" value={exp} onChange={(e) => setExp(formatExp(e.target.value))} placeholder="MM / AA" required style={{ borderRadius: "0 0 0 6px", borderTop: "none", borderRight: "none" }} />
                    <input className="stripe-field" value={cvc} onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="CVC" required style={{ borderRadius: "0 0 6px 0", borderTop: "none" }} />
                  </div>
                </div>

                <div className="field">
                  <label>Nom du titulaire</label>
                  <input className="stripe-field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Comme indiqué sur la carte" required />
                </div>

                <div className="field">
                  <label>Pays / région</label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 120px", gap: 0 }}>
                    <select className="stripe-field" defaultValue="YT" style={{ borderRadius: "6px 0 0 6px", borderRight: "none" }}>
                      <option value="YT">France · Mayotte</option>
                      <option>France métropole</option>
                      <option>La Réunion</option>
                    </select>
                    <input className="stripe-field" value={zip} onChange={(e) => setZip(e.target.value)} placeholder="Code postal" required style={{ borderRadius: "0 6px 6px 0" }} />
                  </div>
                </div>

                <label style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 12.5, color: "var(--concrete)", marginTop: 4 }}>
                  <input type="checkbox" defaultChecked style={{ marginTop: 3 }}/>
                  <span>Enregistrer ces informations en toute sécurité pour mes prochains paiements (recommandé).</span>
                </label>

                <button type="submit" className="btn btn-primary" style={{ justifyContent: "center", padding: 14, marginTop: 8 }}>
                  <Icon name="lock" size={15}/> Payer {ttc.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} €
                </button>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 6, fontSize: 11.5, color: "var(--concrete)" }}>
                  Propulsé par <Icon name="stripe" size={36}/> · Conforme PCI DSS niveau 1
                </div>
              </form>
            </>
          )}

          {step === "processing" && (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "60px 20px", textAlign: "center" }}>
              <div style={{ width: 64, height: 64, borderRadius: 999, background: "rgba(99,91,255,0.1)", border: "3px solid rgba(99,91,255,0.2)", borderTopColor: "#635BFF", animation: "spin 0.8s linear infinite" }}/>
              <h3 style={{ marginTop: 28, marginBottom: 8, fontSize: 22, fontWeight: 500, letterSpacing: "-0.015em" }}>Validation du paiement</h3>
              <p style={{ margin: 0, fontSize: 14, color: "var(--concrete)", maxWidth: 320, lineHeight: 1.5 }}>
                Vérification 3-D Secure auprès de votre banque… Ne rafraîchissez pas la page.
              </p>
              <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 8, alignItems: "center", fontSize: 12, color: "var(--concrete)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Icon name="check" size={14} color="var(--green)"/> Connexion sécurisée</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Icon name="check" size={14} color="var(--green)"/> Carte authentifiée</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, opacity: 0.5 }}><span className="spinner" style={{ borderColor: "rgba(99,91,255,0.3)", borderTopColor: "#635BFF", width: 12, height: 12, borderWidth: 1.5 }}/> Confirmation banque…</div>
              </div>
            </div>
          )}

          {step === "error" && (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "20px", textAlign: "center" }}>
              <div style={{ width: 64, height: 64, borderRadius: 999, background: "rgba(214,59,43,0.10)", display: "inline-flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
                <Icon name="x" size={32} color="var(--red)"/>
              </div>
              <h3 style={{ marginTop: 24, marginBottom: 8, fontSize: 22, fontWeight: 500 }}>Paiement refusé</h3>
              <p style={{ margin: "0 auto", fontSize: 14, color: "var(--concrete)", maxWidth: 360, lineHeight: 1.5 }}>
                Votre banque a refusé la transaction (code <span className="mono" style={{ color: "var(--red)" }}>card_declined</span>). Vérifiez votre solde, votre plafond ou essayez une autre carte.
              </p>
              <div style={{ marginTop: 24, padding: 16, background: "var(--paper-2)", borderRadius: 10, fontSize: 12.5, color: "var(--concrete)", textAlign: "left" }}>
                <strong style={{ color: "var(--navy)" }}>Que faire ?</strong><br/>
                · Contactez votre banque pour autoriser la transaction.<br/>
                · Réessayez avec une autre carte bancaire.<br/>
                · Choisissez un règlement par virement (sur devis).
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 24, justifyContent: "center" }}>
                <button onClick={onClose} className="btn btn-outline">Annuler</button>
                <button onClick={() => setStep("form")} className="btn btn-primary">Réessayer le paiement</button>
              </div>
            </div>
          )}

          {step === "success" && (
            <div style={{ padding: "60px 36px", textAlign: "center", maxWidth: 560, margin: "0 auto" }}>
              <div style={{ width: 76, height: 76, borderRadius: 999, background: "var(--green)", display: "inline-flex", alignItems: "center", justifyContent: "center", margin: "0 auto", boxShadow: "0 16px 32px -8px rgba(31,154,92,0.5)" }}>
                <Icon name="check" size={42} color="#fff" stroke={3}/>
              </div>
              <h2 className="serif" style={{ marginTop: 24, marginBottom: 10, fontSize: 38, fontWeight: 300, letterSpacing: "-0.025em" }}>
                Votre commande est <em style={{ color: "var(--orange)", fontStyle: "italic" }}>confirmée</em> ✓
              </h2>
              <p style={{ margin: "0 auto", fontSize: 15.5, color: "var(--concrete)", lineHeight: 1.55, maxWidth: 460 }}>
                Un reçu détaillé vient de vous être envoyé. Notre équipe vous contacte sous 24 h ouvrées pour planifier le retrait ou la livraison à Mayotte.
              </p>

              <div className="card" style={{ marginTop: 32, padding: 22, textAlign: "left", background: "var(--paper-2)", borderColor: "var(--paper-3)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--concrete)", fontFamily: "var(--mono)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Numéro de commande</div>
                    <div className="serif" style={{ fontSize: 22, fontWeight: 400, marginTop: 2 }}>{orderId}</div>
                  </div>
                  <span className="tag tag-stock">Payée</span>
                </div>
                <hr className="dotted-rule" />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 14 }}>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--concrete)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Montant</div>
                    <div className="tnum" style={{ fontSize: 16, fontWeight: 500, marginTop: 3 }}>{ttc.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} € TTC</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--concrete)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Articles</div>
                    <div style={{ fontSize: 16, fontWeight: 500, marginTop: 3 }}>{items.reduce((a,i)=>a+i.qty,0)} unité(s)</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--concrete)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Retrait estimé</div>
                    <div style={{ fontSize: 14, fontWeight: 500, marginTop: 3 }}>Sous 24 h · Angoidra</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--concrete)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Confirmation</div>
                    <div style={{ fontSize: 14, fontWeight: 500, marginTop: 3, color: "var(--green)" }}>E-mail envoyé</div>
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, marginTop: 24, justifyContent: "center" }}>
                <button onClick={() => { onSuccess(orderId); onClose(); }} className="btn btn-primary">Continuer mes achats</button>
                <button className="btn btn-outline">Télécharger la facture</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

window.StripeCheckout = StripeCheckout;
