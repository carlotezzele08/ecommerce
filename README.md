# KIKKO · torrefazione artigianale

E-commerce di **KIKKO**, caffè specialty selezionato e tostato in piccoli lotti, solo su ordinazione.

Progetto di GPOI (classe 5ª Informatica) realizzato dall'agenzia **Crema** su commissione della
**Prof.ssa Valentina Villani** e di **Anna De Vincentiis**.

> In sviluppo: consegna prevista entro il 9 dicembre 2026.

## 1. Il brand

Settore del capitolato: **Torrefazione Artigianale & Specialty Coffee**.

- **Caffè 100% Arabica e miscele con Robusta**, con descrizione e note di gusto su ogni prodotto.
- **Accessori per l'estrazione** e **abbonamenti** per ricevere il caffè a casa con regolarità.
- **Macinatura su misura**: in grani, per moka, per espresso o per filtro.
- **Tostatura su ordinazione**, con curve dedicate a ogni origine per mantenere l'aroma fresco.
- **Spedizione** a 5,90 €, **gratuita sopra i 50 €**.

## 2. Funzionalità

| Funzionalità | Stato |
|---|---|
| Catalogo di 10 prodotti in 4 categorie, caricato da un file JSON | fatto |
| Filtro per categoria, ordinamento per prezzo, ricerca in tempo reale | fatto |
| Scheda prodotto con scelta della macinatura | fatto |
| Carrello con badge, quantità, subtotale, spedizione e totale, salvato in `localStorage` | fatto |
| Checkout con controllo dei campi (nome, email, indirizzo, CAP, pagamento) e conferma dell'ordine | fatto |
| Layout responsive con CSS Grid e Flexbox | fatto |

## 3. Stack

| Parte | Tecnologia |
|---|---|
| Struttura | HTML5 semantico (`header`, `main`, `section`, `aside`, `footer`) |
| Stile | CSS3 con Custom Properties, CSS Grid per il catalogo, Flexbox per header, filtri e carrello |
| Logica | JavaScript vanilla (ES6+), nessun framework né libreria |
| Dati | `sito/data/prodotti.json` letto con `fetch` |
| Salvataggio | `localStorage` del browser per il carrello |
| Strumenti | VS Code, Live Server, DevTools del browser, Git e GitHub |


## 4. Struttura delle cartelle

| Percorso | Contenuto |
|---|---|
| `sito/index.html` | pagina del sito |
| `sito/css/style.css` | foglio di stile |
| `sito/js/app.js` | catalogo, filtri, scheda prodotto, carrello e checkout |
| `sito/data/prodotti.json` | catalogo dei prodotti |
| `docs/verbali/` | verbali dei briefing (`verbale-1.md`, `verbale-2.md`, ...) |

## 5. Flusso di lavoro: GitHub Flow

Abbiamo scelto **GitHub Flow** invece di GitFlow: il progetto dura tre settimane, ha una sola versione da consegnare
e siamo in tre, quindi basta un ramo principale sempre funzionante e un ramo per ogni modifica. GitFlow, con i rami
`develop`, `release` e `hotfix`, serve a progetti con più versioni da mantenere.

### Regole
1. **`main` è protetto**: nessuno può fare push diretto, nemmeno l'amministratore del repository.
2. Ogni modifica parte dall'ultimo `main` e si fa su un **ramo dedicato** (`feat/`, `fix/`, `style/`, `docs/`).
3. Si lavora con **commit piccoli**, una cosa per commit, con il prefisso nel messaggio
   (esempio: `feat: filtro per categoria`, `fix: controllo del cap`, `docs: verbale 4`).
4. Si apre una **Pull Request** su GitHub (**Compare & pull request**) e si assegna il revisore.
5. Il revisore controlla le modifiche e **approva**: serve almeno 1 approvazione di un altro membro e,
   se arrivano nuovi commit, l'approvazione va rifatta. Le conversazioni aperte vanno risolte.
6. Carlo, come Git manager, fa il **merge con merge commit**; il ramo viene cancellato in automatico.
7. Tutti aggiornano il proprio `main` con `git pull`.

### Revisioni
| PR aperta da | Revisore |
|---|---|
| Giorgia | Carlo |
| Gabriele | Carlo |

## 6. Briefing

- **Frequenza**: un briefing di circa 10 minuti all'inizio di **ogni lezione di laboratorio**.
- **Contenuto**: cosa è stato fatto dall'ultimo incontro, cosa fa ciascuno fino al prossimo, problemi e blocchi.
- **Verbale**: per ogni briefing un membro, a turno, scrive il verbale in `docs/verbali/verbale-N.md` e lo carica
  con una Pull Request.
- **Date**: 17/11 (riunione di avvio), 24/11, 25/11, 30/11, 1/12. Le date successive si decidono nel briefing del 1/12.

## 7. Autori e ruoli

| Nome | GitHub | Ruolo |
|---|---|---|
| Carlo Tezzele | [carlotezzele08](https://github.com/carlotezzele08) | Responsabile di progetto, Git e QA |
| Gabriele Sirghi | [gabrielesirghi-prog](https://github.com/gabrielesirghi-prog) | Lead JavaScript Developer |
| Giorgia Di Serio | [M-A-R-L-A](https://github.com/M-A-R-L-A) | CSS Designer |

Committenti: Prof.ssa Valentina Villani ([valentinavillani03](https://github.com/valentinavillani03)) e Miriam Sutera.
