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
