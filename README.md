# Urban Retreat – sito vetrina

Sito statico (HTML, CSS, JavaScript) della casa vacanze **Urban Retreat** a Palermo, in italiano, inglese, ebraico e arabo. Non richiede build né server.

## Pagine

| File | Contenuto |
|---|---|
| `index.html` | Home: presentazione, punti di forza, anteprima foto, servizi extra, posizione |
| `casa.html` | Ambienti, dotazioni, servizi extra a pagamento, informazioni utili |
| `galleria.html` | Galleria foto con visualizzazione a schermo intero |
| `posizione.html` | Mappa, distanze, come arrivare |
| `contatti.html` | Modulo che prepara la richiesta su WhatsApp o via email |

## Come modificare

- **Testi in italiano**: direttamente nei file `.html`.
- **Traduzioni**: inglese in `assets/js/i18n.js`, ebraico in `assets/js/i18n-he.js`, arabo in `assets/js/i18n-ar.js` (stessa chiave dell'attributo `data-i18n`). Ebraico e arabo vengono mostrati da destra a sinistra.
- **Foto**: sostituire i file in `assets/img/` mantenendo lo stesso nome (`hero.jpg`, `soggiorno.jpg`, `cucina.jpg`, `camera-1.jpg` … `palermo.jpg`). Consigliato: JPG orizzontali, circa 1600 px di larghezza, sotto i 300 KB.
- **Email e WhatsApp**: in `assets/js/main.js` (`CONTACT`) e nei link `mailto:` / `wa.me` delle pagine.
- **Mappa**: in `posizione.html` l'iframe OpenStreetMap è centrato su Via Villa Rosato 5 (`marker=38.16004,13.33107`).
- **CIN**: sostituire `IT082053XXXXXXXXXX` nel footer di tutte le pagine con il Codice Identificativo Nazionale della struttura (obbligatorio negli annunci).

Da verificare prima della pubblicazione: orari di check-in/out, regole della casa e tempi di percorrenza indicati in `casa.html` e `posizione.html`.

## Anteprima in locale

Aprire `index.html` nel browser, oppure:

```
python -m http.server 8000
```

e visitare http://localhost:8000.

## Pubblicazione su GitHub Pages

1. Fare push del repository su GitHub.
2. Su GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, cartella `/ (root)`.
3. Dopo un paio di minuti il sito è online su `https://<utente>.github.io/<repository>/`.

## Dominio personalizzato (in futuro)

1. Acquistare il dominio (es. `urbanretreatpalermo.it`) da un registrar.
2. Su GitHub: **Settings → Pages → Custom domain**, inserire il dominio (GitHub crea il file `CNAME`).
3. Presso il registrar configurare i DNS:
   - record `A` per il dominio principale verso `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`;
   - record `CNAME` per `www` verso `<utente>.github.io`.
4. Attivare **Enforce HTTPS** quando disponibile.
