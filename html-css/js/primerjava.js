/* ExploreMore – pregled paketov in primerjava ponudb (ponudbe.html) */
(function () {
  const paketi = document.getElementById("paketi-seznam");
  const izbira = document.getElementById("izbira-primerjave");
  const tabela = document.getElementById("tabela-primerjava");
  const opozorilo = document.getElementById("primerjava-opozorilo");

  const el = (tag, razred, besedilo) => {
    const e = document.createElement(tag);
    if (razred) e.className = razred;
    if (besedilo) e.textContent = besedilo;
    return e;
  };
  const naslov = (p) => p.drzava + " – " + p.mesto;
  const povezava = (p) => "podrobnosti.html?id=" + encodeURIComponent(p.id);

  /* ---- Počitniški paketi ---- */
  PONUDBE.forEach((p) => {
    const clanek = el("article", "kartica ponudba");
    const slika = el("div", "kartica-slika");
    const img = document.createElement("img");
    img.src = p.slika; img.alt = p.alt; img.loading = "lazy";
    slika.appendChild(img);

    const telo = el("div", "kartica-telo");
    const ul = el("ul", "kratek-seznam");
    p.storitve.slice(0, 3).forEach((s) => ul.appendChild(el("li", "", s)));
    const gumb = el("a", "gumb", "Podrobnosti →");
    gumb.href = povezava(p);
    telo.append(
      el("h3", "", naslov(p)),
      el("span", "meta", p.dni + " dni | " + p.vrsta.toLowerCase()),
      ul,
      el("span", "cena", "od " + oblikujCeno(p.cena)),
      gumb
    );
    clanek.append(slika, telo);
    paketi.appendChild(clanek);
  });

  /* ---- Izbira ponudb za primerjavo ---- */
  PONUDBE.forEach((p) => {
    const oznaka = el("label", "izbira");
    const cb = document.createElement("input");
    cb.type = "checkbox"; cb.value = p.id; cb.checked = true;
    oznaka.append(cb, " " + p.mesto);
    izbira.appendChild(oznaka);
  });

  const vrstice = [
    ["Cena (na osebo)", (p) => "od " + oblikujCeno(p.cena)],
    ["Trajanje", (p) => p.dni + " dni"],
    ["Vrsta potovanja", (p) => p.vrsta],
    ["Namestitev", (p) => p.namestitev],
    ["Vključene storitve", (p) => p.storitve],
    ["Najbližji termin", (p) => p.termini[0]]
  ];

  function narisi() {
    const ids = [...izbira.querySelectorAll("input:checked")].map((c) => c.value);
    const izbrane = PONUDBE.filter((p) => ids.includes(p.id));
    tabela.replaceChildren();
    opozorilo.hidden = izbrane.length >= 2;
    if (izbrane.length < 2) return;

    const thead = el("thead");
    const tr = el("tr");
    const prazno = el("th"); prazno.scope = "col"; prazno.textContent = "Ponudba";
    tr.appendChild(prazno);
    izbrane.forEach((p) => {
      const th = el("th"); th.scope = "col";
      const a = el("a", "", naslov(p)); a.href = povezava(p);
      th.appendChild(a); tr.appendChild(th);
    });
    thead.appendChild(tr);

    const tbody = el("tbody");
    vrstice.forEach(([ime, fn]) => {
      const r = el("tr");
      const th = el("th", "", ime); th.scope = "row";
      r.appendChild(th);
      izbrane.forEach((p) => {
        const td = el("td");
        const v = fn(p);
        if (Array.isArray(v)) {
          const ul = el("ul", "kratek-seznam");
          v.forEach((s) => ul.appendChild(el("li", "", s)));
          td.appendChild(ul);
        } else {
          td.textContent = v;
        }
        r.appendChild(td);
      });
      tbody.appendChild(r);
    });
    tabela.append(thead, tbody);
  }

  izbira.addEventListener("change", narisi);
  narisi();
})();
