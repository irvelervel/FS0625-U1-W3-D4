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

// devo poter immagazzinare in una struttura dati infiniti appuntamenti per ogni giorno del calendario

// [
//   [], [], [], [], []
//   [], [], [], [], []
//   [], [], [], [], []
//   [], [], [], [], []
//   [], [], [], [], []
//   [], [], [], [], []
// ]

const appointments = []
console.log('APPOINTMENTS INIZIALMENTE', appointments)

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
// il passo successivo sarà CREARE le CELLE nel calendario; poiché quest'operazione dipende dal numero delle caselle da creare non
// abbiamo potuto farlo nella parte STATICA della pagina (html) abbiamo dovuto delegare JS
const createCellsInCalendar = function () {
  // dobbiamo creare un numero di celle pari al numero dei giorni del mese corrente
  // recuperiamo prima di tutto un riferimento alla parte di HTML che ospiterà le nostre celle
  const calendarSection = document.getElementById('calendar') // <section id="calendar"></section>
  const numberOfDays = numberOfDaysInCurrentMonth() // 31
  // dobbiamo creare una cella numberOfDays volte
  for (let i = 0; i < numberOfDays; i++) {
    // per es. 31 volte...
    // prima di tutto inserisco un "cassettino" nell'"armadio" appointments
    appointments.push([])

    const dayCell = document.createElement('div') // <div></div>
    dayCell.classList.add('day') // <div class="day"></div>
    const dayCellValue = document.createElement('h3') // <h3></h3>
    dayCellValue.textContent = i + 1 // dall'1 al 31 x dicembre
    // CHICCA: illuminiamo la cella corrispondente al giorno di oggi
    if (i + 1 === now.getDate()) {
      // comparo il valore della cella con il giorno di oggi
      // se questa cella rappresenterà il giorno di oggi, la coloro
      dayCellValue.classList.add('color-epic')
    }

    // prima di appendere la cella alla pagina, la arricchisco anche di un EVENT LISTENER
    // la renderò sensibile agli eventi di tipo "click"
    dayCellValue.addEventListener('click', function (e) {
      // questa funzione si attiverà ogni volta che cliccherò su una qualsiasi delle celle: proviamola!
      console.log('CLICCATA CELLA!', e)
      //   ora dovrei andare a recuperare un riferimento per quello span con scritto "Click on a day"
      const span = document.getElementById('newMeetingDay') // <span>Click on a day</span>
      // ...e dovrei riempirlo con lo stesso numero della cella su cui ho appena cliccato
      span.textContent = i + 1
    })

    // appendo alla cella l'h3
    dayCell.appendChild(dayCellValue) // <div class="day"> <h3>1</h3> </div>
    // appendo la cella al calendario
    calendarSection.appendChild(dayCell)
  }

  // UTILIZZANDO FOREACH
  // creo un array tipo [0, 1, 2, 3, 4 etc.]
  //   const arrayOfNumbers = Array.from(Array(numberOfDaysInCurrentMonth()).keys())
  //   console.log(arrayOfNumbers)
  //   arrayOfNumbers.forEach((n) => {
  //     // n è uno degli elementi dell'array alla volta (un numero da 0 a 30)
  //     const dayCell = document.createElement('div') // <div></div>
  //     dayCell.classList.add('day') // <div class="day"></div>
  //     const dayCellValue = document.createElement('h3') // <h3></h3>
  //     dayCellValue.textContent = n + 1 // dall'1 al 31 x dicembre
  //     // appendo alla cella l'h3
  //     dayCell.appendChild(dayCellValue) // <div class="day"> <h3>1</h3> </div>
  //     // appendo la cella al calendario
  //     calendarSection.appendChild(dayCell)
  //   })

  //   vediamo ora com'è appointments dopo la creazione delle celle
  console.log('APPOINTMENTS ALLA FINE', appointments)
}

createCellsInCalendar()

// assegniamo il comportamento all'invio del form, in modo da salvare nel "cassettino" corretto l'evento appena inserito
const eventForm = document.querySelector('form')
eventForm.addEventListener('submit', function (e) {
  // ogni evento che si scatena nel browser si porta dietro un oggetto, che tipicamente si chiama "e", "event"
  // questo oggetto evento trasporta molte informazioni riguardo a quello che si è appena scatenato ()
  //   come avete visto, ogni FORM html se inviato ha un comportamento "di default": aggiorna la pagina
  //   ogni volta che interagite con l'evento di submit di un form voi come PRIMA RIGA dovete ANNULLARE questo comportamento di default!
  e.preventDefault() // IMPEDISCE AL COMPORTAMENTO DI DEFAULT DEL FORM (il riavvio della pagina) DI VENIRE ESEGUITO!
  console.log('OGGETTO EVENTO', e)
  //   ora la pagina non si aggiornerà più e possiamo procedere al salvataggio nell'array appointments del nostro nuovo appuntamento
  //   raccogliamo i dati relativi all'appuntamento che abbiamo inserito e salviamoli nel cassetto giusto
  // giorno cliccato
  const day = document.getElementById('newMeetingDay').textContent // '25'
  const time = document.getElementById('newMeetingTime').value // quando avete dei campi <input /> il valore riempito si recupera con .value, es '12:00'
  const name = document.getElementById('newMeetingName').value // 'Pranzo di Natale'
  const appointmentToSave = time + ' - ' + name // '12:00 - Pranzo di Natale'
  //   vado a salvare l'appuntamento nel "cassettino" giusto: quello con indice day-1
  appointments[parseInt(day) - 1].push(appointmentToSave) // seleziono il cassettino con indice day-1 però dopo aver convertito day da stringa a number
  console.log('DOPO SALVATAGGIO', appointments)
})
