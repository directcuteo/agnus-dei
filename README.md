# Donații Agnus Dei Ensemble – Concert de Crăciun, 18 dec. 2026

## Ce e în folder
- `docs/` – pagina de donație (se publică pe internet exact așa cum e)
  - `config.js` – **aici se completează** linkurile Stripe, IBAN-urile și BIC-ul
  - `multumim.html` – pagina unde ajunge donatorul după plată
- `print/` – codul QR și cardul de tipărit
  - `card-qr.html` – card A5 (deschideți-l în Chrome → Print → „Save as PDF”, margini: None, cu „Background graphics” bifat)
  - `qr-donatie.svg` / `qr-donatie.png` – QR negru pe alb, pentru tipografie
  - `qr-donatie-auriu.png` – QR bleumarin pe crem, potrivit cu afișul
- `tools/make-qr.mjs` – regenerează codul QR pentru altă adresă

## Pași
1. **Stripe** (stripe.com → cont pentru asociație, cu CIF, IBAN și buletinul reprezentantului)
   - Faceți **5 Payment Links** (Stripe nu poate primi suma din pagină):
     - 4 cu preț fix, în RON: 10, 20, 50, 100 lei (produs „Donație 10 lei” etc.)
     - 1 cu „Customers choose what to pay” (minim ex. 5 lei), pentru orice altă sumă
   - La fiecare: After payment → „Don't show confirmation page” → redirect la `https://directcuteo.github.io/agnus-dei/multumim.html`
   - Apple Pay și Google Pay sunt active implicit (Settings → Payment methods). Nu trebuie configurat nimic în plus.
2. **Completați `docs/config.js`**: cele 5 linkuri în `stripe` (și `cif`, dacă vreți să apară). IBAN-urile și BIC-ul BT sunt deja completate.
3. **Publicați** folderul `docs/`: e publicat automat pe GitHub Pages la fiecare push.
4. **Regenerați QR-ul** pentru adresa finală:
   ```
   node tools/make-qr.mjs https://adresa-finala
   ```
5. Scanați QR-ul cu 2–3 telefoane (iPhone + Android) **înainte** de tipărire.
