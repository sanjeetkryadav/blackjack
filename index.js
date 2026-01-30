let firstcard = getRandomCard();
let secondCard = getRandomCard();
let cards = [firstcard,secondCard] // array  - ordered list of items
let sum = firstcard + secondCard;

let isAlive = true;
let hasBlackJack = false;
let msg = "";
let messageEl = document.getElementById("message-el");
let cardsEl = document.getElementById("cards-el");
let sumEl = document.getElementById("sum-el");

function getRandomCard() {
    let randomNumber = Math.floor( Math.random() * 13 ) + 1;        
    return randomNumber;
}

function startGame() {
    renderGame();
}
function renderGame() {
    cardsEl.textContent = "Cards: ";
    for( let count = 0; count<cards.length; count++){
        cardsEl.textContent +=  cards[count] + " ";

    }
    sumEl.textContent = "Sum: " + sum;
    
    if (sum <= 20) {
        msg = 'Do you want to draw a new card?';
    } else if (sum === 21) {
        msg = "Wohoo! You've got Blackjack!";
        hasBlackJack = true;
    } else {
        msg = "You're out of the game!";
        isAlive = false;
    }

    messageEl.textContent = msg;
    
} 


function newCard() {
    let card = getRandomCard();
   
    sum += card;
    cards.push(card)
    renderGame();
} 