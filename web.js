(() => {
  const c = window.PERRI || {}, q = (s) => document.querySelectorAll(s);
  const ok = /^https:\/\/(discord\.gg|discord\.com)\//.test(c.discord || "");
  q("[data-discord]").forEach((a) => { if (ok) { a.href = c.discord; a.rel = "noopener"; a.target = "_blank"; } else a.hidden = true; });
  if (/^[^\s@<>]+@[^\s@<>]+$/.test(c.contacto || "")) q("[data-contacto]").forEach((s) => { const a = document.createElement("a"); a.href = "mailto:" + c.contacto; a.textContent = c.contacto; s.replaceChildren(a); });
  const repo = /^[\w.-]+\/[\w.-]+$/.test(c.github || "") ? c.github : "";
  q("[data-descarga]").forEach((a) => {
    if (repo) a.href = `https://github.com/${repo}/releases/latest/download/PerriLauncher-Setup.exe`;
    else { a.removeAttribute("href"); a.setAttribute("aria-disabled", "true"); a.textContent = "Disponible muy pronto"; }
  });
  // La versión y el tamaño salen de la última publicación de GitHub.
  const v = document.querySelector("[data-version]");
  if (repo && v) fetch(`https://api.github.com/repos/${repo}/releases/latest`).then((r) => r.ok ? r.json() : null).then((r) => {
    const f = r?.assets?.find((x) => x.name === "PerriLauncher-Setup.exe");
    if (f) v.textContent = `Beta ${r.tag_name.replace(/^v/, "")}, ${Math.round(f.size / 1e6)} MB. Windows 10 u 11 de 64 bits.`;
  }).catch(() => {});
  const t = [...q("[role=tab]")], p = document.getElementById("panel");
  const ver = (b, foco) => { t.forEach((x) => { const s = x === b; x.setAttribute("aria-selected", s); x.tabIndex = s ? 0 : -1; }); const i = p.querySelector("img"); i.src = b.dataset.img; i.alt = b.dataset.alt; p.setAttribute("aria-labelledby", b.id); if (foco) b.focus(); };
  t.forEach((b, i) => { b.onclick = () => ver(b); b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); ver(t[(i + d + t.length) % t.length], true); } }; });
})();
