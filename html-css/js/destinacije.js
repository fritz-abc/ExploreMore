/* ExploreMore – iskanje, filtriranje in razvrščanje ponudb */
(function () {
  const seznam = document.getElementById("seznam-ponudb");
  const stevec = document.getElementById("stevec");
  const prazno = document.getElementById("brez-rezultatov");
  const obrazec = document.getElementById("obrazec-filtri");
  const iskanje = document.getElementById("iskanje-vnos");
  const razvrsti = document.getElementById("razvrsti");

  /* Brez šumnikov in velikosti črk, da "grcija" najde "Grčija". */
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  const CENE = {
    do500: (c) => c <= 500,
    "500-1000": (c) => c > 500 && c <= 1000,
    nad1000: (c) => c > 1000
  };
  const TRAJANJA = {
    "3-5": (d) => d >= 3 && d <= 5,
    "6-8": (d) => d >= 6 && d <= 8,
    "9+": (d) => d >= 9
  };

  /* Izpolni izbirnik z vrednostmi iz podatkov. */
  function napolni(select, vrednosti) {
    vrednosti.forEach((v) => {
      const o = document.createElement("option");
      o.value = v;
      o.textContent = v;
      select.appendChild(o);
    });
  }
  const unikatne = (k) => [...new Set(PONUDBE.map((p) => p[k]))];
  napolni(document.getElementById("f-destinacija"), unikatne("drzava"));
  napolni(document.getElementById("f-vrsta"), unikatne("vrsta"));

  function kartica(p) {
    const clanek = document.createElement("article");
    clanek.className = "kartica ponudba";

    const slika = document.createElement("div");
    slika.className = "kartica-slika";
    const img = document.createElement("img");
    img.src = p.slika;
    img.alt = p.alt;
    img.loading = "lazy";
    slika.appendChild(img);

    const telo = document.createElement("div");
    telo.className = "kartica-telo";
    const h2 = document.createElement("h2");
    h2.textContent = p.drzava + " – " + p.mesto;
    const meta = document.createElement("span");
    meta.className = "meta";
    meta.textContent = p.dni + " dni | " + p.vrsta.toLowerCase();
    const cena = document.createElement("span");
    cena.className = "cena";
    cena.textContent = "od " + oblikujCeno(p.cena);
    const a = document.createElement("a");
    a.className = "gumb";
    a.href = "podrobnosti.html?id=" + encodeURIComponent(p.id);
    a.textContent = "Podrobnosti →";

    telo.append(h2, meta, cena, a);
    clanek.append(slika, telo);
    return clanek;
  }

  /* Filtri se uporabijo šele ob kliku na »Uporabi filtre«;
     do takrat velja zadnje uporabljeno stanje. */
  let uporabljeni = { dest: "", cena: "", vrsta: "", traj: "" };

  function preberiFiltre() {
    uporabljeni = {
      dest: document.getElementById("f-destinacija").value,
      cena: document.getElementById("f-cena").value,
      vrsta: document.getElementById("f-vrsta").value,
      traj: document.getElementById("f-trajanje").value
    };
  }

  function osvezi() {
    const q = norm(iskanje.value.trim());
    const { dest, cena, vrsta, traj } = uporabljeni;

    let rezultat = PONUDBE.filter((p) =>
      (!q || norm(p.mesto + " " + p.drzava).includes(q)) &&
      (!dest || p.drzava === dest) &&
      (!cena || CENE[cena](p.cena)) &&
      (!vrsta || p.vrsta === vrsta) &&
      (!traj || TRAJANJA[traj](p.dni))
    );

    if (razvrsti.value === "cena-nar") rezultat = rezultat.slice().sort((a, b) => a.cena - b.cena);
    if (razvrsti.value === "cena-pad") rezultat = rezultat.slice().sort((a, b) => b.cena - a.cena);

    seznam.replaceChildren(...rezultat.map(kartica));
    const n = rezultat.length;
    /* Slovenska sklanjatev: 1 ponudba, 2 ponudbi, 3-4 ponudbe, 0 in 5+ ponudb */
    const beseda = n % 100 === 1 ? "ponudba" : n % 100 === 2 ? "ponudbi" : (n % 100 === 3 || n % 100 === 4) ? "ponudbe" : "ponudb";
    stevec.textContent = "Rezultati iskanja: " + n + " " + beseda;
    prazno.hidden = n !== 0;
  }

  /* Vrednosti iz naslova (npr. iz iskalnika na začetni strani: ?kam=Rim). */
  const param = new URLSearchParams(location.search);
  if (param.get("kam")) iskanje.value = param.get("kam");

  iskanje.addEventListener("input", osvezi);
  obrazec.addEventListener("submit", (e) => { e.preventDefault(); preberiFiltre(); osvezi(); });
  razvrsti.addEventListener("change", osvezi);
  document.getElementById("ponastavi").addEventListener("click", () => {
    obrazec.reset();
    iskanje.value = "";
    razvrsti.value = "priljubljenost";
    preberiFiltre();
    osvezi();
  });

  if (location.hash === "#iskanje") iskanje.focus();
  osvezi();
})();
