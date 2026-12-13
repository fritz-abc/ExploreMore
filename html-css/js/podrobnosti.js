/* ExploreMore – podrobnosti ponudbe (vsebina po ?id=...) */
(function () {
  const id = new URLSearchParams(location.search).get("id");
  const p = PONUDBE.find((x) => x.id === id);
  const vsebina = document.getElementById("vsebina-ponudbe");
  const napaka = document.getElementById("ponudba-ni");

  if (!p) {
    vsebina.hidden = true;
    napaka.hidden = false;
    document.title = "Ponudba ni najdena – ExploreMore";
    return;
  }

  const naslov = p.drzava + " – " + p.mesto;
  document.title = naslov + ", " + p.dni + "-dnevno potovanje – ExploreMore";
  document.querySelector('meta[name="description"]').setAttribute("content",
    p.dni + "-dnevno potovanje: " + p.mesto + ". Program, vključene storitve, namestitev in povpraševanje za rezervacijo.");

  const el = (i) => document.getElementById(i);
  el("naslov-ponudbe").textContent = naslov + " ";
  const pod = document.createElement("span");
  pod.className = "naslov-podnaslov";
  pod.textContent = "| " + p.dni + "-dnevno potovanje";
  el("naslov-ponudbe").appendChild(pod);
  el("drobtina-ponudba").textContent = "Podrobnosti ponudbe: " + p.mesto;

  /* Galerija: ena fotografija + trije izrezi iste slike. */
  const glavna = el("galerija-glavna").querySelector("img");
  glavna.src = p.slika;
  glavna.alt = p.alt;
  el("galerija-male").querySelectorAll("img").forEach((img, i) => {
    img.src = p.slika;
    img.alt = "Izrez fotografije: " + p.mesto;
    img.style.transformOrigin = p.izrezi[i];
  });

  el("opis-kratek").textContent = p.opis;

  const seznamiZ = (ul, vnosi, predpona) => {
    ul.replaceChildren(...vnosi.map((t, i) => {
      const li = document.createElement("li");
      if (predpona) {
        const s = document.createElement("strong");
        s.textContent = (i + 1) + ". dan: ";
        li.append(s, t);
      } else {
        li.textContent = t;
      }
      return li;
    }));
  };
  seznamiZ(el("program"), p.program, true);
  seznamiZ(el("storitve"), p.storitve, false);
  el("namestitev").textContent = p.namestitev;

  el("cena-ponudbe").textContent = "od " + oblikujCeno(p.cena) + " / osebo";
  el("ponudba-polje").value = naslov + " (" + p.dni + " dni)";

  const termin = el("termin");
  p.termini.forEach((t) => {
    const o = document.createElement("option");
    o.textContent = t;
    termin.appendChild(o);
  });
})();
