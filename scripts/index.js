// qui ci andrà tutta la logica del nostro calendario
console.log('FILE JS CARICATO!')

// il nostro primo obiettivo sarà RIEMPIRE il contenuto dell'h1 della pagina con il mese corrente
// HTML non può sapere in che mese ci troviamo, ma JS sì (perchè lo capisce dal browser che è installato su un OS)
// impariamo come JS gestisce le DATE

// VADO A COSTRUIRE UN ARRAY DI MESI
const months = [
  'GENNAIO', // 0
  'FEBBRAIO', // 1
  'MARZO', // 2
  'APRILE', // 3
  'MAGGIO', // 4
  'GIUGNO', // 5
  'LUGLIO', // 6
  'AGOSTO', // 7
  'SETTEMBRE', // 8
  'OTTOBRE', // 9
  'NOVEMBRE', // 10
  'DICEMBRE', // 11
]

const now = new Date() // questo crea in JS un "OGGETTO DATA" sull'ISTANTE CORRENTE
// new Date() impareremo in U2 essere una "funzione costruttore"
// now è un OGGETTO pieno di metodi e proprietà utili relativi al tempo e alla data
console.log('NOW', now)

const printCurrentMonth = function () {
  console.log(now.getMonth()) // a dicembre fa 11

  const currentMonth = months[now.getMonth()] // "DICEMBRE"
  console.log('IL MESE CORRENTE È', currentMonth)

  // ora dobbiamo andare a manipolare il DOM e inserire dentro l'h1 della pagina la stringa currentMonth
  const h1 = document.querySelector('h1') // <h1></h1>
  h1.textContent = currentMonth
}

printCurrentMonth()

// stampato il mese corrente nell'h1, ora è arrivato il momento di generare le CELLE del calendario
// il problema è che questo numero di celle è variabile e alle volte dipende pure dall'anno
// un ragionamento potrebbe essere questo: il numero dei giorni di un mese è pari al valore dell'ULTIMO GIORNO di quel mese

// ottimo! ...però purtroppo JS non fornisce un metodo nell'oggetto Date in grado di calcolarci automaticamente quale sia l'ULTIMO giorno di un mese :(
// però si potrebbe fare questo: a partire dalla data corrente (es. 15 dicembre) io calcolo il PRIMO GIORNO del mese successivo e sottraggo un giorno
// 15 dicembre -> aggiungo 1 al mese e prendo il giorno 1 -> 1 gennaio -> sottraggo 1 giorno -> 31 dicembre
// ... che equivarrebbe a dire: per calcolare l'ultimo giorno di dicembre -> 0 di gennaio
// calcoliamoci quante celle vanno create per il mese corrente:
const numberOfDaysInCurrentMonth = function () {
  const currentMonth = now.getMonth() // 11
  const currentYear = now.getFullYear() // 2025

  // ora cerco di creare la data del giorno PRECEDENTE al PRIMO del mese successivo
  const lastDayOfCurrentMonth = new Date(currentYear, currentMonth + 1, 0)
  console.log(lastDayOfCurrentMonth)
  //   da questa data appena creata (che rappresenta l'ultimo giorno del mese corrente)
  // io ora estrapolo il NUMERO DEL GIORNO (a dicembre vorrei 31)
  const numberOfDays = lastDayOfCurrentMonth.getDate() // 31
  console.log('NUMERO DI GIORNI DEL MESE CORRENTE', numberOfDays)
  return numberOfDays
}

// a questo punto dovrò semplicemente ripetere la creazione di una singola cella del calendario numberOfDaysInCurrentMonth() volte
