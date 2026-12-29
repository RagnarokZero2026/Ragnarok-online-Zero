// Spendenknopf für alle Seiten: setzt sich selbst rechts in die obere Leiste (.pages).
// Neue Seite: nur <script src="donate.js" defer></script> in den <head> einfügen.
(() => {
  const TEXT = {
    de: ["Spenden", "Seite unterstützen", "Dir gefällt die Seite? Eine Spende ist freiwillig und ohne Gegenleistung. Danke!", "QR-Code mit der PayPal-App scannen:", "Schließen"],
    en: ["Donate", "Support this site", "Enjoying the site? Donations are voluntary and nothing is given in return. Thank you!", "Scan the QR code with the PayPal app:", "Close"],
    tr: ["Bağış", "Siteyi destekle", "Siteyi beğendin mi? Bağışlar gönüllüdür ve karşılığında bir şey verilmez. Teşekkürler!", "QR kodunu PayPal uygulamasıyla tara:", "Kapat"],
    fr: ["Faire un don", "Soutenir le site", "Le site te plaît ? Les dons sont volontaires et sans contrepartie. Merci !", "Scanne le QR code avec l'application PayPal :", "Fermer"],
    it: ["Dona", "Sostieni il sito", "Ti piace il sito? Le donazioni sono volontarie e senza nulla in cambio. Grazie!", "Scansiona il codice QR con l'app PayPal:", "Chiudi"],
  };
  const bar = document.querySelector(".pages");
  if (!bar) return;
  document.head.insertAdjacentHTML("beforeend", `<style>
  #donateBtn { position: sticky; right: 0; margin-left: auto; align-self: center; flex-shrink: 0; padding: 5px 12px; white-space: nowrap; background: #ffc439; border-color: #ffc439; color: #111; font-weight: 600; }
  #donateBtn:hover { background: #ffd366; }
  @media (max-width: 520px) { #donateBtn { padding: 5px 9px; } #donateBtn span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } }
  #donateDlg { background: var(--panel); color: var(--text); border: 1px solid var(--border); border-radius: 10px; padding: 20px; width: min(340px, calc(100vw - 32px)); text-align: center; }
  #donateDlg::backdrop { background: #000a; }
  #donateDlg h2 { margin: 0 0 8px; font-size: 18px; }
  #donateDlg p { margin: 8px 0; font-size: 14px; }
  #donateDlg img { display: block; width: 200px; height: 200px; margin: 12px auto; background: #fff; border-radius: 8px; }
  #donateDlg button { margin-top: 10px; }
</style>`);
  bar.insertAdjacentHTML("beforeend", `<button id="donateBtn">💛 <span data-d="0"></span></button>`);
  document.body.insertAdjacentHTML("beforeend", `<dialog id="donateDlg" aria-labelledby="donateTitle">
  <h2 id="donateTitle" data-d="1"></h2><p data-d="2"></p><p data-d="3"></p>
  <img src="paypal-qr.png" alt="PayPal QR-Code" loading="lazy"><button id="donateClose" data-d="4"></button></dialog>`);
  const dlg = document.getElementById("donateDlg");
  document.getElementById("donateBtn").onclick = () => dlg.showModal();
  document.getElementById("donateClose").onclick = () => dlg.close();
  dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
  // Sprache folgt <html lang="…">, auch beim Umschalten
  const show = () => { const t = TEXT[document.documentElement.lang] || TEXT.en; document.querySelectorAll("[data-d]").forEach(el => { el.textContent = t[el.dataset.d]; }); };
  new MutationObserver(show).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  show();
})();
