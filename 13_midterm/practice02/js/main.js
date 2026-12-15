// 13_中間総合演習（後半）
console.log('practice02 ready');

// ==================================================
// 【課題6】今日のランチ抽選（単元6：Mathオブジェクト）
// ==================================================
const lunchBtn = document.getElementById('lunch-btn');
const lunchResult = document.getElementById('lunch-result');

const lunchMenus = ['カレーライス', '醤油ラーメン', 'ハンバーグ定食', 'サーモン丼', 'パスタ'];



lunchBtn.addEventListener('click', () => {
    const randomLunch = Math.floor(Math.random() * lunchMenus.length);
    console.log(randomLunch)
    lunchResult.textContent = lunchMenus[randomLunch];
})


// ==================================================
// 【課題7】連続重複なしのテーマカラー切替（単元6：while文）
// ==================================================
const themeName = document.getElementById('theme-name')
const themeBtn = document.getElementById('theme-btn')
const themeBox = document.getElementById('theme-box')
const themeClasses = ['theme-blue', 'theme-green', 'theme-pink', 'theme-dark'];
const themeLabels = ['オーシャンブルー', 'フォレストグリーン', 'サクラピンク', 'ナイトダーク'];


let oldIndex = -1;
let newIndex = Math.floor(Math.random() * themeLabels.length)
for (let i = 0; i < themeLabels.length; i++) {
    themeBox.classList.remove(themeClasses[newIndex]);
}

themeBtn.addEventListener('click', () => {
    themeBox.classList.remove(themeClasses[newIndex])

    while (oldIndex === newIndex) {
        newIndex = Math.floor(Math.random() * themeLabels.length);
    }

    themeName.textContent = `現在のテーマ：${themeLabels[newIndex]}`;
    themeBox.classList.add(themeClasses[newIndex])


    oldIndex = newIndex;

})


// ==================================================
// 【課題8】二度と当たらない景品ガチャ（単元6：splice）
// ==================================================
const gachaResult = document.getElementById('gacha-result')
const gachaRemaining = document.getElementById('gacha-remaining')
const gachaBtn = document.getElementById('gacha-btn')

const prizes = [
    '特賞：ワイヤレスヘッドホン',
    '1等：ギフト券 3,000円分',
    '2等：オリジナルマグカップ',
    '3等：ロゴステッカー'
];



gachaBtn.addEventListener('click', () => {
    const randomGacha = Math.floor(Math.random() * prizes.length);



    gachaResult.textContent = prizes[randomGacha]
    gachaRemaining.textContent = `残りの景品：${prizes.length - 1}個`
    prizes.splice(randomGacha, 1)

    console.log(prizes)

    console.log(prizes.length)
    if (prizes.length === 0) {
        gachaRemaining.textContent = 'すべての景品が終了しました'
        gachaBtn.setAttribute('disabled', 'true')
    }


})
// ==================================================
// 【課題9】セール割引シミュレーター（単元7：引数とreturn）
// ==================================================
const discountResult = document.getElementById('discount-result');
const itemABtn = document.getElementById('item-a-btn');
const itemBBtn = document.getElementById('item-b-btn');

const prices = (price, off) => {

    const calcPrice = Math.floor(price - (price * (off / 100)))
    return calcPrice;
}

itemABtn.addEventListener('click', () => {
    const aPrice = prices(10000, 20)
    discountResult.textContent = `割引価格後：${aPrice}円`
})
console.log(prices)

itemBBtn.addEventListener('click', () => {
    const bPrice = prices(15000, 30)
    discountResult.textContent = `割引価格後：${bPrice}円`
})



// ==================================================
// 【課題10】映画チケット料金シミュレーター（単元7：総合）
// ==================================================

const ticketTypeBtns = document.querySelectorAll('.ticket-type-btn')
const lateShowBtn = document.getElementById('late-show-btn');
const ticketMinus = document.getElementById('ticket-minus')
const ticketCount = document.getElementById('ticket-count');
const ticketPlus = document.getElementById('ticket-plus');
const ticketTotal = document.getElementById('ticket-total');

const priceArray = [1800, 1500, 1000];

const offPrice = (price) => {
    const calc = Math.floor(price - (price * (20 / 100)))
    return calc;
}

let lateShow = false

for (let i = 0; i < ticketTypeBtns.length; i++) {


    ticketTypeBtns[i].addEventListener('click', () => {
        ticketTotal.textContent = `合計：${priceArray[i]}円`;
        ticketTypeBtns[i].classList.add('is-active')
    })

    for (let j = 0; j < ticketTypeBtns.length; j++) {
        ticketTypeBtns[j].classList.remove('is-active')
    }

}


lateShowBtn.addEventListener('click', () => {
    if (lateShow === false) {
        lateShow = true;
    } else {

    }
})
