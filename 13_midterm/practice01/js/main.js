// 13_中間総合演習（前半）
console.log('practice01 ready');

// ==================================================
// 【課題1】いいねボタンとカウント表示（単元1・2・3）
// ==================================================
const likeStatus = document.getElementById('like-status');
const likeBtn = document.getElementById('like-btn');

let count = 0;
likeBtn.addEventListener('click', () => {


    if (count === 0) {
        count = 1;
        likeStatus.textContent = `現在のいいね数：${count} 件`
        likeBtn.textContent = '♥ いいね済み'
        likeBtn.classList.add('is-liked');
    } else {
        count = 0;
        likeStatus.textContent = `現在のいいね数：${count} 件`
        likeBtn.textContent = '♡ いいねする'
        likeBtn.classList.remove('is-liked');
    }

})

// ==================================================
// 【課題2】ポイントに応じた会員ランク判定（単元4：if文）
// ==================================================
const pointDisplay = document.getElementById('point-display');
const rankBadge = document.getElementById('rank-badge');
const addPointBtn = document.getElementById('add-point-btn');
const resetPointBtn = document.getElementById('reset-point-btn');



let pointCount = 0;
addPointBtn.addEventListener('click', () => {
    pointCount += 15;

    pointDisplay.textContent = `現在のポイント：${pointCount}pt`

    if (pointCount >= 60) {
        rankBadge.textContent = 'ゴールド会員'
        rankBadge.classList.add('is-gold');
    } else if (pointCount >= 30) {
        rankBadge.textContent = 'シルバー会員'
        rankBadge.classList.add('is-silver');
    }
})

resetPointBtn.addEventListener('click', () => {
    pointCount = 0;
    pointDisplay.textContent = `現在のポイント：${pointCount}pt`
    rankBadge.textContent = 'ブロンズ会員'
    rankBadge.classList.remove('is-gold');
    rankBadge.classList.remove('is-silver');
})

// ==================================================
// 【課題3】パスワードの表示・非表示切替（単元4：属性操作）
// ==================================================
const togglePwBtn = document.getElementById('toggle-pw-btn');
const passwordInput = document.getElementById('password-input');

let newtype = "password";
console.log(newtype);

togglePwBtn.addEventListener('click', () => {

    if (newtype === "password") {
        passwordInput.setAttribute('type', 'text')
        newtype = "text";
        togglePwBtn.textContent = "隠す"
    } else {
        passwordInput.setAttribute('type', 'password')
        newtype = "password";
        togglePwBtn.textContent = "表示する"
    }
})

// ==================================================
// 【課題4】持ち物リストの追加・表示（単元5：配列とfor文）
// ==================================================
const addItemBtn = document.getElementById('add-item-btn');
const itemInput = document.getElementById('item-input');
const itemList = document.getElementById('item-list');

const items = []

addItemBtn.addEventListener('click', () => {
    items.push(itemInput.value);

    console.log(items)
    for (let i = 0; i < items.length; i++) {
        itemList.innerHTML = `<li>${items[i]}</li>`
    }

    console.log(itemList)

})




// ==================================================
// 【課題5】サイズ選択の排他制御（単元5：querySelectorAll）
// ==================================================
const sizeBtn = document.querySelectorAll('.size-btn');
const sizeResult = document.getElementById('size-result');

for (let i = 0; i < sizeBtn.length; i++) {

    sizeBtn[i].addEventListener('click', () => {
        sizeResult.textContent = `選択中のサイズ：${sizeBtn[i].textContent}`

        for (let j = 0; j < sizeBtn.length; j++) {
            sizeBtn[j].classList.remove('is-active');
        }

        sizeBtn[i].classList.add('is-active');
    })




}
