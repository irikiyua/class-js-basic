let count = 0;
while (count < 3) {
    console.log(count);
    count++;
}

console.log('ループ終了')

let dice = 0;
while (dice !== 6) {
    dice = Math.floor(Math.random() * 6) + 1;
    console.log(`出た目：${dice}`);

};

// ６が出てからしか進まないので下に書いておけば６が出たらこの分が出るようになる
console.log('6が出たので終了しました。')



// const omikujiList = ['大吉', '中吉', '小吉', '吉', '凶'];


// const drawUntilBtn = document.getElementById('draw-until-btn');
// const drawLog = document.getElementById('draw-log');

// drawUntilBtn.addEventListener('click', () => {
//     let omikujiCount = -1;
//     let count = 0;
//     let logHtml = '';

//     while (omikujiCount !== 0) {
//         count++;
//         omikujiCount = Math.floor(Math.random() * omikujiList.length);
//         drawLog.textContent = (`${count}回目：${omikujiList[omikujiCount]}`)
//         logHtml += `${count}回目：${omikujiList[omikujiCount]}<br>`
//     }
// })

// logHtml += `${count}回目で大吉が出たので終了しました。`
// drawLog.innerHTML = logHtml;

const drawUntilBtn = document.getElementById('draw-until-btn');
const drawLog = document.getElementById('draw-log');

const omikujiItems = ['大吉', '中吉', '小吉', '吉', '凶'];

drawUntilBtn.addEventListener('click', () => {
    let count = 0;
    let resultIndex = -1; // 最初はどの運勢でもない状態にしておく
    let logHtml = '';

    // 出た運勢が 0（大吉）ではない間、ずっと繰り返す
    while (resultIndex !== 0) {
        count++;
        // 0〜4 のランダムな番号を引く
        resultIndex = Math.floor(Math.random() * omikujiItems.length);

        logHtml += `${count}回目：${omikujiItems[resultIndex]}<br>`;
    }

    logHtml += `<strong>見事、${count}回目で大吉が出ました。</strong>`;
    drawLog.innerHTML = logHtml;
});



const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const quoteBtn = document.getElementById('quote-btn');

// 名言リスト
const quotes = [
    'シンプルであることは、複雑であることよりもむずかしい。',
    '失敗したことがない人間というのは、新しいことに挑戦したことがない人間だ。',
    '今日できることを明日に延ばすな。',
    '情熱を持て。さもなければ、どんな簡単な仕事もやり遂げられない。'
];

// 発言者リスト
const authors = [
    'スティーブ・ジョブズ',
    'アルベルト・アインシュタイン',
    'ベンジャミン・フランクリン',
    'ラルフ・ウォルド・エマーソン'
];

let lastIndex = -1;

quoteBtn.addEventListener('click', () => {
    let newIndex = Math.floor(Math.random() * quotes.length);

    while (newIndex === lastIndex) {
        newIndex = Math.floor(Math.random() * quotes.length);
    }

    quoteText.textContent = `${quotes[newIndex]}`
    quoteAuthor.textContent = `${authors[newIndex]}`

    lastIndex = newIndex;
})
//

const fruits = ['りんご', 'ばなな', 'みかん'];
const removed = fruits.splice(2, 2);

console.log(fruits);
console.log(removed);


// 練習３
const members = ['佐藤さん', '鈴木さん', '高橋さん', '田中さん'];





const presenterResult = document.getElementById('presenter-result');
const remainingCount = document.getElementById('remaining-count');
const presenterBtn = document.getElementById('presenter-btn');

let presenCount = members.length;

presenterBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * members.length);

    // [0]は文字として出すためのもの　これがないと配列として出てきてしまう
    /*
    例えば、鈴木さんを取り出したら最初は['鈴木さん']と表示される
    そこからその配列のindex[0]ということなので鈴木さんが文字列として出る
    */
    const picked = members.splice(randomIndex, 1)[0];
    console.log(picked);
    presenterResult.textContent = picked;

    presenCount--;

    remainingCount.textContent = `残りの候補：${presenCount}人`

    if (presenCount === 0) {
        remainingCount.textContent = '全員の発表順が決まりました。お疲れ様でした。'

        presenterBtn.setAttribute('disabled', 'true');
    }

})
