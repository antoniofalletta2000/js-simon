//selezioniamo gli elementi dal DOM che ci interessano
const instructionsEl = document.getElementById("instructions")

const number1El = document.getElementById("number_1")
const number2El = document.getElementById("number_2")
const number3El = document.getElementById("number_3")
const number4El = document.getElementById("number_4")
const number5El = document.getElementById("number_5")

const countdownEl = document.getElementById("countdown")

const formEl = document.getElementById("answers-form")
const inputEl = document.querySelectorAll(".form-control")
const buttonEl = document.querySelector(".btn")
const messageEl = document.getElementById("message")

//generiamo dei random numbers i quali verranno trascritti nel markup
number1El.innerText = Math.floor(Math.random() * 50) + 1
number2El.innerText = Math.floor(Math.random() * 50) + 1
number3El.innerText = Math.floor(Math.random() * 50) + 1
number4El.innerText = Math.floor(Math.random() * 50) + 1
number5El.innerText = Math.floor(Math.random() * 50) + 1

//creiamo una variabile con valore 30 (essendo uncountdown di 30 secondi)
let countdown = 30
//trascriviamo sul markap il decremento della variabile countdown
countdownEl.innerText = countdown--
//apriamo una variabile intervalId(che ci serve per stoppare il countdown) e la proprietà setInterval
const intervalId = setInterval(function () {
    //SE il valore della variabile countdown è uguale a 0
    if (countdown === 0) {
        //l'intervallo si blocca (il countdown si blocca)
        clearInterval(intervalId)
        //comparirà questa scritta che sovrascriverà l'originale
        instructionsEl.innerHTML="Consiglio: non ricordarti solo il numero, ma anche la sua posizione😉"
        //si aggiungerà la classe d-none ai seguenti elementi
        countdownEl.classList.add("d-none")
        number1El.classList.add("d-none")
        number2El.classList.add("d-none")
        number3El.classList.add("d-none")
        number4El.classList.add("d-none")
        number5El.classList.add("d-none")
        //verrà rimossa la classe d-none al seguente elemento
        formEl.classList.remove("d-none")
    } 
    //ALTRIMENTI
    else {
        //continuerà a comparire la variabile countdown
        countdownEl.innerText = countdown;
    }
    //che si decrementa di 1
    countdown--
    console.log(countdown);
}, /*ogni 1000 millisecondi (1 sec) */ 1000)

//creiamo un evento click al bottone
buttonEl.addEventListener("click", (e) => {
    e.preventDefault()
    //creiamo un array formato dai random numbers creati in precedenza
    const randomNumbers = [number1El.innerText, number2El.innerText, number3El.innerText, number4El.innerText, number5El.innerText]
    //creiamo un altro array vuoto in cui andremo a pushargli dentro i numeri correttamente indovinati
    let rightNumbers = []
    //apriamo un ciclo for che ci permetterà di confrontare i numeri selezionati dall'user negli input con i random numbers
    for (let i = 0; i < inputEl.length; i++) {
        const inputValue = inputEl[i].value
        //SE il numero dell'user, e la sua esatta posizione, è uguale al numero randomico 
        if (inputValue === randomNumbers[i]) {
            //verrà pushato all'interno dell'array rightNumbers
            rightNumbers.push(inputValue)
        }
    }
    //SE l'array rightNumbers presenta degli index (numeri indovinati)
    if (rightNumbers.length > 0) {
        messageEl.innerText = `Hai indovinato 🎉 ${rightNumbers.length} numeri: ${rightNumbers.join(", ")}`
        messageEl.classList.remove("text-danger")
        messageEl.classList.add("text-success")
    } 
    //ALTRIMENTI
    else {
        messageEl.innerText = "oh no... Riprova!"
         messageEl.classList.remove("text-success")
        messageEl.classList.add("text-danger")
    }
})




