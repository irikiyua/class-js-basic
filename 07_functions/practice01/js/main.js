// 07_関数の定義と活用

// 関数宣言
function showWelcome() {
    console.log('いらっしゃいませ');
}
showWelcome();

// 関数式
const greet = function () {
    console.log('こんにちは')
}
greet();

// アロー関数（関数式）
// 現在の主流
const showGreet = () => {
    console.log('またこんにちは')
}
showGreet();


const printLog = () => {
    console.log('-- システムチェック開始 ---');
    console.log('異常はありませんでした。')
}

printLog();
printLog();


const cartDisplay = document.getElementById('cart-display');
const addCartBtn = document.getElementById('add-cart-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');

let itemCount = 0;

const clearCart = () => {
    itemCount = 0;
    cartDisplay.textContent = 'カートに商品はありません（0点）'
    cartDisplay.classList.remove('has-item');
}

clearCart();

addCartBtn.addEventListener('click', () => {
    itemCount++;
    cartDisplay.textContent = `現在カートに${itemCount}点の商品が入っています`;
    cartDisplay.classList.add('has-item');
})

// どっちの書き方でもいい  下の書き方の方が間違えにくいのでいいかも
// clearCartBtn.addEventListener('click', clearCart);
clearCartBtn.addEventListener('click', () => {
    clearCart();
})

// userName = 'ゲスト'  ゲストが初期値になる
// 何個でも引数を作れる
const greetUser = (userName = 'ゲスト', count = 0) => {
    console.log(`こんにちは、${userName}さん。${count}回目の訪問です。`)
}

greetUser('入木', 1);


const orderDrink = (drink = 'コカコーラ', size = 'M') => {
    console.log(`注文：${drink}（${size}サイズ）`);
}

orderDrink('アイスコーヒー', 'L');
// 初期値を出したい場合は何も書かない
orderDrink('オレンジジュース');

// 右の引数だけ変えたい時でも最初の引数は書かないといけない
// 買える数が多いものを先に書く  （HTMLでやったのと同じ）
orderDrink('コカコーラ', 'S');

const alertBanner = document.getElementById('alert-banner');
const successBtn = document.getElementById('success-btn');
const warningBtn = document.getElementById('warning-btn');
const errorBtn = document.getElementById('error-btn');

const updateBanner = (message, typeClass) => {
    alertBanner.classList.remove('is-success', 'is-warning', 'is-error');
    alertBanner.textContent = message;
    alertBanner.classList.add(typeClass);
}

successBtn.addEventListener('click', () => {
    updateBanner('データの保存が完了しました。', 'is-success');
})
warningBtn.addEventListener('click', () => {
    updateBanner('ストレージの残り容量が少なくなっています。', 'is-warning');
})
errorBtn.addEventListener('click', () => {
    updateBanner('通信エラーが発生しました。再試行してください。', 'is-error');
})

const addNumbers = (a, b) => {
    const sum = a + b;
    return sum;
};

console.log(addNumbers(10, 20));

// const floor = (a) => {
//     const num = aを小数点を切り捨てる;
//     return num;
// }

const buyTicket = (age) => {
    if (age < 18) {
        console.log('未成年お断り')
        return;
    }

    for (let i = 0; i < 10; i++) {
        let num = i;
    }

    console.log('先に進んでください');
    num = 100;
}

buyTicket(20);


const calcTaxPrice = (price) => {
    const taxed = Math.floor(price * 1.1);
    return taxed;
}

console.log(calcTaxPrice(500));

// 身長と体重を渡したらBMI値を計算して返す
const calcBMI = (height, weight) => {
    const heightBMI = height / 100;
    const BMI = weight / (heightBMI * heightBMI)
    return BMI;
}

console.log(calcBMI(175, 60))

const priceResult = document.getElementById('price-result');
const coffeeBtn = document.getElementById('coffee-btn');
const lunchBtn = document.getElementById('lunch-btn');

coffeeBtn.addEventListener('click', () => {
    const calcTaxPrice = (price) => {
        const taxed = Math.floor(price * 1.1);
        return taxed;
    }

    priceResult.textContent = `ブレンドコーヒー：税込 ${calcTaxPrice(500)}円`;
})

lunchBtn.addEventListener('click', () => {
    const calcTaxPrice = (price) => {
        const taxed = Math.floor(price * 1.1);
        return taxed;
    }

    priceResult.textContent = `ランチセット：税込 ${calcTaxPrice(1200)}円`;
})

// これだけでできる
// // ブレンドコーヒー（500円）ボタン
// coffeeBtn.addEventListener('click', () => {
//     const total = calcTaxPrice(500);
//     priceResult.textContent = `ブレンドコーヒー：税込 ${total}円`;
// });

// // ランチセット（1,200円）ボタン
// lunchBtn.addEventListener('click', () => {
//     const total = calcTaxPrice(1200);
//     priceResult.textContent = `ランチセット：税込 ${total}円`;
// });
