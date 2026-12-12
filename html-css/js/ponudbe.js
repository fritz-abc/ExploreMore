/* ExploreMore – podatki o ponudbah (en vir podatkov za vse strani) */
const PONUDBE = [
  {
    id: "santorini",
    drzava: "Grčija",
    mesto: "Santorini",
    vrsta: "Počitnice",
    dni: 7,
    cena: 690,
    slika: "images/grcija-santorini.jpg",
    alt: "Bele hiše in modre kupole na pobočju Santorinija nad Egejskim morjem",
    izrezi: ["15% 55%", "48% 40%", "92% 72%"],
    kratko: "Beli zidovi, modro morje in sončni zahodi nad Egejskim morjem.",
    opis: "Teden dni na otoku, kjer se bele hiše ob kalderi spuščajo proti modremu morju. Potovanje združuje sproščene dneve ob morju, oglede otoških vasi in večere z razgledom na sončni zahod.",
    program: [
      "prihod, prevoz do nastanitve in sprehod po Firi.",
      "ogled Fire in sprehod ob robu kaldere.",
      "vas Oia in sončni zahod.",
      "izlet z ladjo do vulkanskega otočka Nea Kameni.",
      "prosti dan za plažo (Kamari, Perissa) ali kolesarjenje.",
      "degustacija vin in obisk arheološkega najdišča Akrotiri.",
      "zajtrk in prevoz na letališče."
    ],
    storitve: [
      "Povratni prevoz od letališča do nastanitve.",
      "6 nočitev z zajtrkom.",
      "Izlet z ladjo in degustacija vin.",
      "Slovensko govoreči vodnik ob ogledih."
    ],
    namestitev: "7 dni / 6 noči, namestitev v 3* ali 4* hotelu v Firi ali Oii (glede na termin). Letalska karta ni vključena.",
    termini: ["15. 5. – 21. 5. 2027", "12. 6. – 18. 6. 2027", "10. 7. – 16. 7. 2027", "4. 9. – 10. 9. 2027"]
  },
  {
    id: "rim",
    drzava: "Italija",
    mesto: "Rim",
    vrsta: "Mestni oddih",
    dni: 4,
    cena: 410,
    slika: "images/italija-rim.jpg",
    alt: "Kolosej v Rimu",
    izrezi: ["10% 40%", "50% 45%", "90% 40%"],
    kratko: "Večno mesto, odlična kulinarika in tisočletna zgodovina.",
    opis: "Kratek mestni oddih v prestolnici Italije. V štirih dneh obiščete najpomembnejše znamenitosti antičnega Rima, Vatikan in najlepše trge mesta ter poskusite pravo italijansko kuhinjo.",
    program: [
      "prihod, namestitev in večerni sprehod po četrti Trastevere.",
      "Kolosej, Forum Romanum in Palatin.",
      "Vatikanski muzeji, Sikstinska kapela in bazilika svetega Petra.",
      "Panteon, Trevijev vodnjak, Piazza Navona in odhod."
    ],
    storitve: [
      "3 nočitve z zajtrkom.",
      "Vstopnice za Kolosej in Vatikanske muzeje.",
      "Prevoz od letališča do nastanitve in nazaj.",
      "Slovensko govoreči vodnik ob ogledih."
    ],
    namestitev: "4 dni / 3 noči, namestitev v 3* hotelu v središču Rima. Letalska karta ni vključena.",
    termini: ["16. 4. – 19. 4. 2027", "14. 5. – 17. 5. 2027", "8. 10. – 11. 10. 2027"]
  },
  {
    id: "tokio",
    drzava: "Japonska",
    mesto: "Tokio",
    vrsta: "Kulturno potovanje",
    dni: 9,
    cena: 1490,
    slika: "images/japonska-tokio.jpg",
    alt: "Tokio z neonskimi lučmi ponoči",
    izrezi: ["10% 25%", "50% 35%", "55% 90%"],
    kratko: "Od neonskih ulic Tokia do tihih templjev in češnjevih cvetov.",
    opis: "Devet dni med sodobnim Tokiem in tradicionalnim Kjotom. Potovanje povezuje neonske četrti, templje, vrtove in japonsko kulinariko ter vožnjo s hitrim vlakom šinkansen.",
    program: [
      "prihod v Tokio in prevoz do nastanitve.",
      "Shibuya, Harajuku in svetišče Meiji.",
      "Asakusa, tempelj Senso-ji in četrt Akihabara.",
      "celodnevni izlet v Kamakuro.",
      "vožnja s šinkansenom v Kjoto.",
      "Fushimi Inari in Zlati paviljon Kinkaku-ji.",
      "Arashiyama in obisk mesta Nara.",
      "vrnitev v Tokio in prosti dan za nakupe.",
      "zajtrk in prevoz na letališče."
    ],
    storitve: [
      "8 nočitev z zajtrkom (Tokio in Kjoto).",
      "Vožnja s šinkansenom Tokio–Kjoto in nazaj.",
      "Prevoz od letališča do nastanitve in nazaj.",
      "Vodnik v angleščini ali slovenščini ob izbranih ogledih."
    ],
    namestitev: "9 dni / 8 noči, namestitev v 3* ali 4* hotelih v Tokiu in Kjotu. Letalska karta ni vključena.",
    termini: ["3. 4. – 11. 4. 2027", "9. 10. – 17. 10. 2027", "6. 11. – 14. 11. 2027"]
  },
  {
    id: "barcelona",
    drzava: "Španija",
    mesto: "Barcelona",
    vrsta: "Počitnice",
    dni: 6,
    cena: 550,
    slika: "images/spanija-barcelona.jpg",
    alt: "Sagrada Família v Barceloni",
    izrezi: ["45% 10%", "30% 55%", "90% 40%"],
    kratko: "Gaudíjeva arhitektura, plaže in živahne ulice ob Sredozemskem morju.",
    opis: "Šest dni v mestu, ki združuje arhitekturo, plažo in odlično hrano. Ogledate si Gaudíjeva dela, se sprehodite po gotski četrti in izkoristite tudi dan ob morju.",
    program: [
      "prihod, sprehod po La Ramblas in Gotski četrti.",
      "Sagrada Família in četrt Eixample.",
      "Park Güell in Casa Batlló.",
      "plaža Barceloneta in hrib Montjuïc.",
      "izlet v samostan Montserrat.",
      "zajtrk in prevoz na letališče."
    ],
    storitve: [
      "5 nočitev z zajtrkom.",
      "Vstopnica za Sagrada Família in Park Güell.",
      "Izlet v Montserrat.",
      "Prevoz od letališča do nastanitve in nazaj."
    ],
    namestitev: "6 dni / 5 noči, namestitev v 3* hotelu blizu središča Barcelone. Letalska karta ni vključena.",
    termini: ["21. 5. – 26. 5. 2027", "18. 6. – 23. 6. 2027", "17. 9. – 22. 9. 2027"]
  }
];

/* Oblikovanje cene: 1490 -> "1.490 €" */
function oblikujCeno(cena) {
  return cena.toLocaleString("de-DE") + " €";
}
