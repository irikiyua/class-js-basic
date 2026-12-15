// practice02
console.log('practice02 ready');


const countdownDisplay = document.getElementById('countdown-display')
const countdownBtn = document.getElementById('countdown-btn')
let count = 5;
let countdownId = null;

countdownBtn.addEventListener('click', () => {
    if (countdownId !== null) {
        return;
    }

    countdownId = setInterval(() => {
        count--;
        countdownDisplay.textContent = count;
    }, 1000);

    if (count === 0) {
        clearInterval(countdownId)
        countdownDisplay.textContent = 0;
    }
})
