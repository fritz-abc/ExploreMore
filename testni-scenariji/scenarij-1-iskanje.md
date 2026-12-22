# Testni scenarij 1: Iskanje ponudbe in ogled podrobnosti

**Avtor:** Mitja (@mitja12345)  
**ID testa:** TS-01

## Namen
Preverimo, ali uporabnik lahko ponudbe filtrira po ceni, jih razvrsti, poišče destinacijo in odpre njene podrobnosti.

## Predpogoji
- Repozitorij je prenesen (glej [README](../README.md)).
- Datoteka `html-css/index.html` je odprta v brskalniku (Chrome, Edge ali Firefox).
- JavaScript je omogočen, okno brskalnika je povečano čez cel zaslon.
- Prijava in dodatni testni podatki niso potrebni (ponudbe so v `html-css/js/ponudbe.js`).

## Koraki
1. V zgornji navigaciji kliknite **Destinacije**. Prikažejo se 4 ponudbe.
2. Na levi pri **Cenovni razpon** izberite **500 € – 1.000 €**.
3. Kliknite **Uporabi filtre**. Ostaneta 2 ponudbi.
4. Pri **Razvrsti po** izberite **cena (najnižja najprej)**. Prva je Barcelona, druga Santorini.
5. Kliknite v polje **Iskanje destinacije ...** in vpišite `san`. Ostane samo Santorini.
6. Na kartici Santorinija kliknite **Podrobnosti →**.

## Pričakovani rezultat
Odpre se stran z naslovom **Grčija – Santorini | 7-dnevno potovanje**. V obrazcu za rezervacijo je izpisana cena **od 690 € / osebo**.
