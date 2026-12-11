const randomnumber=parseInt(Math.random()*100 +1);

const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessfeild');
const guesssolt = document.querySelector('.guesses');
const remaining = document.querySelector('.lastresult');
const loworhi = document.querySelector('.loworhi');
const startover = document.querySelector('.result');

const p = document.createElement('p');

let prevguess = [];
let numguess = 1;
let playgame = true;

if (playgame) {
    submit.addEventListener('click', function(e) {
        e.preventDefault();
        const guess = parseInt(userInput.value);
        validateguess(guess);
    });
}

function validateguess(guess) {
    if (isNaN(guess)) {
        alert('please enter a valid number');
    } else if (guess < 1) {
        alert('please enter a number higher than 0');
    } else if (guess > 100) {
        alert('please enter a number less than 100');
    } else {
        prevguess.push(guess);
        displayguess(guess);

        if (guess === randomnumber) {
            displaymassage('you guessed it right');
            endgame();
        } else if (numguess === 11) {
            displaymassage(`game over. Random number was ${randomnumber}`);
            endgame();
        } else if (guess < randomnumber) {
            displaymassage('number is too low');
        } else {
            displaymassage('number is too high');
        }
    }
}

function displayguess(guess) {
    userInput.value = '';
    guesssolt.innerHTML = `${prevguess.join(', ')}`;
    numguess++;
    remaining.innerHTML = `${11 - numguess}`;
}

function displaymassage(massage) {
    loworhi.innerHTML = `<h2>${massage}</h2>`;
}

function endgame() {
    userInput.value = '';
    userInput.setAttribute('disabled', '');
    submit.setAttribute('disabled', '');
    p.classList.add('button');
    p.innerHTML = '<h2 id="newGame">Start new Game</h2>';
    startover.appendChild(p);
    playgame = false;
    newGame();
}

function newGame() {
    const newGameButton = document.querySelector('#newGame');
    newGameButton.addEventListener('click', function () {
        prevguess = [];
        numguess = 1;
        guesssolt.innerHTML = '';
        remaining.innerHTML = `${11 - numguess} `;
        userInput.removeAttribute('disabled');
        submit.removeAttribute('disabled');
        startover.removeChild(p);
        playgame = true;
    });
}