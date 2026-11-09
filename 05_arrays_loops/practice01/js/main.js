// [] 角かっこ、ブラケット
const fruits = ['りんご', 'ばなな', 'みかん'];
fruits[3] = 'いちご'
fruits.push('ぶどう');
console.log(fruits);

// 変数の値自体を変更するとエラーになる
// fruits = ['いちご']

// length  valueの場合文字数が出るけど、配列の場合は要素の数が出てくる
// 配列のインデックスは0から始まるので、もし配列の最後の要素を取り出したい場合はlength - 1すればいい
// console.log(fruits[fruits.length - 1]);

const steps = [
    'ようこそ！まずはアカウント登録を始めましょう。',
    'お名前とメールアドレスを入力してください。',
    '入力内容を確認し、利用規約に同意してください。',
    '登録が完了しました！サービスをお楽しみください🎉'
];
const stepMessage = document.getElementById('step-message');
const nextBtn = document.getElementById('next-btn');
const stepIndicator = document.getElementById('step-indicator');

let currentIndex = 0;

stepMessage.textContent = steps[currentIndex];

nextBtn.addEventListener('click', () => {
    currentIndex++;

    if (currentIndex >= steps.length) {
        currentIndex = 0;
    }

    stepMessage.textContent = steps[currentIndex];

    stepIndicator.textContent = `STEP  ${currentIndex + 1} / ${steps.length}`
})

const newStepInput = document.getElementById('new-step-input');
const addBtn = document.getElementById('add-btn');


addBtn.addEventListener('click', () => {
    if (newStepInput.value !== '') {
        steps.push(newStepInput.value);
        stepIndicator.textContent = `STEP  ${currentIndex + 1} / ${steps.length}`;

        newStepInput.value = '';
    }
})

const removeBtn = document.getElementById('remove-btn');

removeBtn.addEventListener('click', () => {
    steps.pop();
    stepIndicator.textContent = `STEP  ${currentIndex + 1} / ${steps.length}`;
})

for (let i = 0; i < 5; i++) {
    console.log(`${i}回目の処理です。`);
}

// 練習１
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i)
    }
}
// このやり方もある
// for (let i = 2; i <= 10; i += 2) {
//     console.log(i)
// }


// 練習２
let count = 0;

for (let i = 1; i <= 10; i++) {
    count = count + i
}
console.log(count);

for (let i = 0; i < fruits.length; i++) {
    console.log(`${i}番目：${fruits[i]}`)
}


const menus = ['ホーム', 'サービス紹介', '制作実績', '会社概要', 'お問い合わせ'];

let text = '';
const menuList = document.getElementById('menu-list')


for (let i = 0; i < menus.length; i++) {
    text += (`<li>${menus[i]}</li>`)

    // ※innerHTMLは()ではなく＝で書く
    menuList.innerHTML = text;
}

// let calendar = '';
// calendar += '<table>';
// for (let i = 1; i <= 31; i++) {
//     calendar += `<td>${i}日</td>`;
// }

// calendar += '<table>';
// menuList.innerHTML = calendar;
