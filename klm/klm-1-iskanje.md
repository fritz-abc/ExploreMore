# KLM ocena: scenarij TS-01 (iskanje ponudbe)

**Avtor:** Mitja (@mitja12345)

Začetno stanje: začetna stran je odprta, roka je na miški. BB pomeni klik (0,2 s).

| Korak | Operatorji | Čas |
|---|---|---|
| 1. Klik na Destinacije | M P BB R | 2,97 s |
| 2. Izbira cenovnega razpona | M P BB P BB | 3,95 s |
| 3. Klik na Uporabi filtre | M P BB R | 2,97 s |
| 4. Izbira razvrščanja | M P BB P BB | 3,95 s |
| 5. Klik v iskalno polje in vpis `san` | M P BB H K K K | 3,89 s |
| 6. Klik na Podrobnosti | H M P BB R | 3,37 s |

**Skupni predvideni čas:** 21,10 s (20,14 s uporabnik + 0,96 s odziv sistema)

R je izmerjeni odziv sistema: 0,32 s (koraki 1, 3 in 6).

## Komentar
Največ časa vzameta izbiri v spustnih seznamih (koraka 2 in 4): skupaj 7,90 s, približno 39 % časa brez odziva sistema.

**Predlog izboljšave:** cenovni razpon naj bo prikazan kot gumbi, ki filter uporabijo takoj ob kliku. Koraka 2 in 3 (6,92 s) bi zamenjal en klik (2,97 s), kar prihrani 3,95 s.
