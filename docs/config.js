// ============================================================
//  SETĂRI PAGINĂ DE DONAȚIE — completați aici, apoi urcați pe GitHub
// ============================================================
window.DONATIE = {
  // Linkuri Stripe (Payment Links), ex: "https://buy.stripe.com/abc123..."
  //  - "10", "20", "50", "100": câte un link cu preț fix pentru fiecare sumă
  //  - "oricat": un link cu „Customers choose what to pay”, folosit pentru alte sume
  // Cât timp sunt toate goale, butonul „Donează” apare dezactivat.
  stripe: {
    "10": "https://donate.stripe.com/5kQeVe09PafF1BD9tnak001",
    "20": "https://donate.stripe.com/00w9AU9KpbjJeop9tnak002",
    "50": "https://donate.stripe.com/5kQ7sM09PdrR1BD6hbak003",
    "100": "https://donate.stripe.com/cNi4gA09P3Rh2FHeNHak004",
    "oricat": "https://donate.stripe.com/eVq7sM3m1gE33JL20Vak000"
  },

  // Limitele sumei, la fel ca în linkurile Stripe (minim / maxim, în lei)
  minim: 5,
  maxim: 40000,

  // Date pentru transfer bancar. Dacă IBAN-ul e gol, secțiunea nu apare.
  beneficiar: "Asociația Agnus Dei Ensemble",
  iban: "RO47BTRLRONCRT0DG6670701",     // cont în lei
  ibanEur: "RO91BTRLEURCRT0DG6670701",  // cont în euro
  banca: "Banca Transilvania",
  bic: "BTRLRO22",
  cif: "55448991"
};
