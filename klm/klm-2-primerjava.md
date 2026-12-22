# KLM ocena 2: Primerjava ponudb

**Avtor:** Adrijan Šeruga (@fritz-abc)  
**Testni scenarij:** [TS-02 – Primerjava ponudb](../testni-scenariji/scenarij-2-primerjava.md)

## Predpostavke

- Merjenje se začne, ko je začetna stran odprta in ima uporabnik roko na miški.
- Uporabnik pozna stran in ne dela napak.
- Klik je pritisk in spust gumba, torej 2 B = 0,2 s.
- Do primerjave zadošča en pritisk tipke Page Down.
- **M** štejemo pred vsako novo odločitvijo in pri pregledu rezultata. Pri koraku 4 ga ni, ker uporabnik samo nadaljuje isto opravilo iz koraka 3.
- **R** štejemo samo pri nalaganju strani Ponudbe. Tabela se po kliku na kljukico osveži v približno 0,001 s, zato je tam R = 0.

## Ocena po korakih

| Korak | Opis | Operatorji | Čas |
|---|---|---|---|
| 1 | Klik na **Ponudbe** v meniju | M + P + 2 B + R | 1,35 + 1,10 + 0,20 + 0,32 = **2,97 s** |
| 2 | Premik do primerjave s tipko **Page Down** | M + H + K + H | 1,35 + 0,40 + 0,28 + 0,40 = **2,43 s** |
| 3 | Odstranitev kljukice **Santorini** | M + P + 2 B | 1,35 + 1,10 + 0,20 = **2,65 s** |
| 4 | Odstranitev kljukice **Tokio** | P + 2 B | 1,10 + 0,20 = **1,30 s** |
| 5 | Pregled tabele | M | **1,35 s** |
| 6 | Odstranitev kljukice **Barcelona** | M + P + 2 B | 1,35 + 1,10 + 0,20 = **2,65 s** |
| 7 | Pregled opozorila | M | **1,35 s** |
| | **Skupaj** | 6 M + 4 P + 8 B + 2 H + 1 K + R | **14,70 s** |

## Skupni predvideni čas

- Brez odziva sistema: **14,38 s**
- Izmerjeni odziv sistema (R): **0,32 s**
- Skupaj: **14,70 s**

R je čas od klika do naložene strani (DOMContentLoaded) ob prvem obisku objavljene strani, izmerjen 22. 12. 2026 z eno meritvijo. Ob ponovnem obisku se stran naloži iz predpomnilnika v približno 0,01 s, zato teh meritev nismo upoštevali.

## Komentar

Največ časa vzame odstranjevanje kljukic (koraki 3, 4 in 6): 6,60 s oziroma približno 46 % časa brez R. Med operatorji ima največji delež miselna priprava, 6 × 1,35 s = 8,10 s.

**Predlog izboljšave:** razdelek *Primerjava ponudb* bi postavili na vrh strani, pred počitniške pakete. Uporabniku se potem ne bi bilo treba pomikati navzdol, zato bi odpadel korak 2. Čas bi se skrajšal za 2,43 s, s 14,70 s na 12,27 s (približno 17 %).
