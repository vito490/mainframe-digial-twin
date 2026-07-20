# IBM Z — Mainframe Digital Twin

Prototipo web interattivo che visualizza il mainframe IBM Z come protagonista 3D, con dati SCRT, motori, LPARs e consumi energetici.

## Struttura del progetto

```
src/
├── data/
│   └── sites.js          ← tutti i dati mock (MSU, engines, LPARs, power)
├── components/
│   ├── MainframeModel.jsx/css   ← cabinet 3D CSS con zone cliccabili
│   ├── SiteSelector.jsx/css     ← tab Milano / Roma
│   ├── SiteLink.jsx/css         ← connettore GDPS tra i siti
│   └── DetailDrawer.jsx/css     ← pannello espandibile per ogni zona
├── styles/
│   └── global.css
├── App.jsx / App.module.css
└── main.jsx
```

## Avvio in locale

```bash
npm install
npm run dev
```

Apri `http://localhost:5173`

## Build per produzione

```bash
npm run build
```

Genera la cartella `dist/` con file statici ottimizzati.

---

## Deploy su Vercel (consigliato — gratuito)

1. Vai su [vercel.com](https://vercel.com) e crea un account (gratuito)
2. Clicca **Add New → Project**
3. Importa la repo da GitHub oppure fai **drag & drop della cartella `dist/`**
4. Framework preset: **Vite** (rilevato automaticamente)
5. Clicca **Deploy** → ottieni un link pubblico in ~30 secondi

Alternativa: **Netlify**
1. Vai su [netlify.com/drop](https://app.netlify.com/drop)
2. Trascina la cartella `dist/` nella pagina
3. Link pubblico generato immediatamente — nessun account richiesto

---

## Come aggiungere dati reali

Sostituisci i valori in `src/data/sites.js` con una chiamata API:

```js
// Esempio: fetch da z/OSMF o SCRT API
const res = await fetch('/api/scrt/milan');
const scrtData = await res.json();
```

I componenti React consumano i dati tramite props — nessuna modifica al markup necessaria.

## Prossimi passi

- [ ] Integrazione SCRT API reale
- [ ] Feed live MSU da OMEGAMON / RMF
- [ ] Vista trend su 12 mesi da dati storici
- [ ] Pannello watsonx AI Insights
- [ ] Export PDF per executive summary
