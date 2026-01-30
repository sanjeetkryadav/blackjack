let cards = []; // array  - ordered list of items
let sum = 0;
let isAlive = false;
let hasBlackJack = false;
let msg = '';
let messageEl = document.getElementById('message-el');
let cardsEl = document.getElementById('cards-el');
let sumEl = document.getElementById('sum-el');

let player = {
    name: 'Sky',
    chips: 145
};
let playerEl = document.getElementById('player-el');
playerEl.textContent = player.name + ': $ ' + player.chips;
function getRandomCard() {
    let randomNumber = Math.floor(Math.random() * 13) + 1;
    if (randomNumber > 10) {
        return 10;
    } else if (randomNumber === 1) {
        return 11;
    }
    return randomNumber;
}

function startGame() {
    isAlive = true;
    let firstcard = getRandomCard();
    let secondCard = getRandomCard();
    cards = [firstcard, secondCard];
    sum = firstcard + secondCard;
    renderGame();
}
function renderGame() {
    cardsEl.textContent = 'Cards: ';
    for (let count = 0; count < cards.length; count++) {
        cardsEl.textContent += cards[count] + ' ';
    }
    sumEl.textContent = 'Sum: ' + sum;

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
    if(isAlive && hasBlackJack === false){

        let card = getRandomCard();
    
        sum += card;
        cards.push(card);
        renderGame();
    }
}
