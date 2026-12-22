# Testni scenarij 2: Primerjava ponudb

| | |
|---|---|
| **ID testa** | TS-02 |
| **Naslov** | Primerjava ponudb |
| **Avtor** | Adrijan Šeruga (@fritz-abc) |
| **Funkcionalnost** | F07 – Primerjava ponudb |
| **Ocena KLM** | [klm-2-primerjava.md](../klm/klm-2-primerjava.md) |

## Namen

Preverjamo, ali tabela na strani **Ponudbe** prikaže samo izbrane ponudbe in ali se pokaže opozorilo, kadar uporabnik izbere manj kot dve ponudbi.

## Predpogoji

- Računalnik z brskalnikom (npr. Chrome, Edge ali Firefox), v katerem je omogočen JavaScript. Okno brskalnika je povečano čez cel zaslon.
- Odprta je začetna stran aplikacije, na enega od teh načinov:
  - na spletu: <https://fritz-abc.github.io/ExploreMore/>
  - lokalno: prenesi repozitorij in z dvoklikom odpri datoteko `html-css/index.html`
- Prijava in dodatni testni podatki niso potrebni. Aplikacija že vsebuje štiri ponudbe: Santorini, Rim, Tokio in Barcelona.

## Koraki

1. V meniju na vrhu strani klikni **Ponudbe**.
2. Pritisni tipko **Page Down** (po potrebi večkrat), dokler ne vidiš razdelka **Primerjava ponudb** in okvirja **Izberite ponudbe za primerjavo**. Vse štiri ponudbe so označene s kljukico.
3. Klikni potrditveno polje **Santorini**, da odstraniš kljukico.
4. Klikni potrditveno polje **Tokio**, da odstraniš kljukico.
5. Preglej tabelo pod potrditvenimi polji in jo primerjaj s pričakovanim rezultatom A.
6. Klikni potrditveno polje **Barcelona**, da odstraniš kljukico. Označen ostane samo Rim.
7. Preglej prostor pod potrditvenimi polji in ga primerjaj s pričakovanim rezultatom B.

## Pričakovani rezultat

**A – po koraku 4:** tabela ima samo dva stolpca s ponudbama, Santorini in Tokio pa nista več prikazana.

| Ponudba | Italija – Rim | Španija – Barcelona |
|---|---|---|
| Cena (na osebo) | od 410 € | od 550 € |
| Trajanje | 4 dni | 6 dni |
| Vrsta potovanja | Mestni oddih | Počitnice |
| Najbližji termin | 16. 4. – 19. 4. 2027 | 21. 5. – 26. 5. 2027 |

Tabela vsebuje tudi vrstici *Namestitev* in *Vključene storitve*.

**B – po koraku 6:** tabela ni več prikazana. Namesto nje se izpiše: »Izberite vsaj dve ponudbi za primerjavo.«

Test je uspešen, če se ujemata oba rezultata, A in B.

## Ponovitev testa

Osveži stran (tipka F5). Če kljukice niso spet pri vseh štirih ponudbah, jih označi ročno.
