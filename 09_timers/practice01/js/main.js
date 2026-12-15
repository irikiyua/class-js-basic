setTimeout(() => {
    console.log('3秒');
}, 3000)

const copyBtn = document.getElementById('copy-btn');
let copyTimerId = null;

copyBtn.addEventListener('click', () => {

    // 連打しても動作が変にならないようになる
    if (copyTimerId !== null) {

        // 予約した setTimeout をキャンセルする
        clearTimeout(copyTimerId);
    }

    // １秒後
    // タイマーが動作している間はnullじゃなくなる
    copyTimerId = setTimeout(() => {
        copyBtn.textContent = 'URLをコピー';
        copyBtn.classList.remove('is-copied')
        copyTimerId = null;
    }, 2000);

    copyBtn.textContent = 'コピーしました';
    copyBtn.classList.add('is-copied')
})



const counterDisplay = document.getElementById('counter-display')
const counterStartBtn = document.getElementById('counter-start-btn')
let count = 0;
let counterTimerId = null;

counterStartBtn.addEventListener('click', () => {
    if (counterTimerId !== null) {

        // 実行中の setInterval を停止する
        clearInterval(counterTimerId)
        // return;
    }


    // １秒ごと
    counterTimerId = setInterval(() => {
        console.log('set')
        count += 1 //count++
        counterDisplay.textContent = `現在のカウント：${count}`
    }, 1000)
})

const timerId = setInterval(() => {
    console.log('実行')
}, 1000);

console.log(timerId)
clearInterval(timerId)


const toast = document.getElementById('toast')
const saveBtn = document.getElementById('save-btn')
let toastTimerId = null;

saveBtn.addEventListener('click', () => {
    if (toastTimerId !== null) {
        clearTimeout(toastTimerId)
    }
    toast.classList.add('is-visible')

    toastTimerId = setTimeout(() => {
        toast.classList.remove('is-visible')
        toastTimerId = null;
    }, 3000);
})

const timerDisplay = document.getElementById('timer-display')
const startBtn = document.getElementById('start-btn')
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');
let stopwatchId = null;
let stopWatchCount = 0;

startBtn.addEventListener('click', () => {
    if (stopwatchId !== null) {
        return
    }

    stopwatchId = setInterval(() => {
        stopWatchCount++;
        timerDisplay.textContent = stopWatchCount;

    }, 1000);


})

stopBtn.addEventListener('click', () => {
    if (stopWatchCount !== null) {
        clearInterval(stopwatchId);
        stopwatchId = null
    }
})

resetBtn.addEventListener('click', () => {
    if (stopwatchId !== null) {
        stopwatchId = null;
        clearInterval(stopwatchId);
    }

    stopWatchCount = 0;
    timerDisplay.textContent = 0;
})
