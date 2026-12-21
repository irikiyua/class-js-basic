// practice02
console.log('practice02 ready');


const countdownDisplay = document.getElementById('countdown-display')
const countdownStatus = document.getElementById('countdown-status')
const countdownBtn = document.getElementById('countdown-btn')

let countdownId = null;

countdownBtn.addEventListener('click', () => {

    // 早期リターン
    if (countdownId !== null) {
        return;
    }

    count = 5;
    countdownStatus.textContent = '計測中・・・'
    countdownDisplay.classList.remove('is-finished')
    countdownDisplay.textContent = count;

    countdownId = setInterval(() => {
        count--;
        countdownDisplay.textContent = count;

        if (count === 0) {
            clearInterval(countdownId);
            countdownDisplay.textContent = 0;
            countdownStatus.textContent = '時間になりました'
            countdownDisplay.classList.add('is-finished')
            countdownId = null;
        }

    }, 1000);




})


const tickerText = document.getElementById('ticker-text');
const tickerBox = document.getElementById('ticker-box')
const hoverStatus = document.getElementById('hover-status')

let newsIndex = 0;
let tickerTimerId = null;

const newsList = [
    '【お知らせ】冬期講習の受付を開始しました。',
    '【メンテナンス】12月20日 深夜2:00〜4:00は停止します。',
    '【特集】Web制作に役立つJS基礎テクニック公開中。'
];

const startTicker = () => {
    if (tickerTimerId !== null) {
        return;
    }

    tickerTimerId = setInterval(() => {
        newsIndex++;
        if (newsIndex >= newsList.length) {
            newsIndex = 0;
        }
        tickerText.textContent = newsList[newsIndex];
    }, 2000);
};

tickerText.textContent = newsList[0];
startTicker();



const stopTicker = () => {
    if (tickerTimerId !== null) {
        clearInterval(tickerTimerId);
        tickerTimerId = null;
    }
};

tickerBox.addEventListener('mouseenter', () => {
    stopTicker();
    tickerBox.classList.add('is-paused');
    hoverStatus.textContent = '状態：一時停止中';
});

tickerBox.addEventListener('mouseleave', () => {
    startTicker();
    tickerBox.classList.remove('is-paused');
    hoverStatus.textContent = '状態：自動再生中（マウスを乗せると一時停止）';
});
