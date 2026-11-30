
const gadgetTitle = document.getElementById('gadget-title');
const gadgetPrice = document.getElementById('gadget-price');
const openDetailBtn = document.getElementById('open-detail-btn');

const detailModal = document.getElementById('detail-modal');
const modalOverlay = document.getElementById('modal-overlay');
const closeIconBtn = document.getElementById('close-icon-btn');
const closeModalBtn = document.getElementById('close-modal-btn');

const modalGadgetTitle = document.getElementById('modal-gadget-title');
const modalGadgetDesc = document.getElementById('modal-gadget-desc');


// ガジェットデータの配列と状態変数
const gadgetTitles = ['ワイヤレスイヤホン', 'スマートウォッチ', 'モバイルバッテリー'];
const gadgetPrices = ['12,800円', '24,500円', '4,980円'];
const gadgetDescs = [
    'ノイズキャンセリング機能を搭載し、最大24時間再生可能なコンパクトモデルです。',
    '毎日の歩数や睡眠を自動で記録し、通知も手元で確認できる軽量モデルです。',
    'スマートフォンを約3回フル充電できる大容量と急速充電に対応しています。'
];

const openModal = () => {
    detailModal.classList.add('is-open');
}

const closeModal = () => {
    detailModal.classList.remove('is-open');
}

// 動的にボタンを生成する
const tabGroup = document.querySelector('.tab-group');
let tabGroupInner = '';

for (let i = 0; i < gadgetTitles.length; i++) {
    tabGroupInner += `<button type = "button" class = "gadget-btn">${gadgetTitles[i]}</button>`
}

// 動的に生成する場合生成した後に読み込まないと見つからないというエラーになる
const gadgetBtns = document.querySelectorAll('.gadget-btn');



const btnClick = (index) => {
    gadgetTitle.textContent = gadgetTitles[index];
    gadgetPrice.textContent = gadgetPrices[index];

    for (let j = 0; j < gadgetBtns.length; j++) {
        gadgetBtns[j].classList.remove('is-active')
    }
    gadgetBtns[index].classList.add('is-active');

    modalGadgetTitle.textContent = gadgetTitles[index];
    modalGadgetDesc.textContent = gadgetDescs[index];

}

btnClick(0);

for (let i = 0; i < gadgetBtns.length; i++) {
    gadgetBtns[i].addEventListener('click', () => {
        btnClick(i);
    })
}

openDetailBtn.addEventListener('click', () => {
    openModal();
})

modalOverlay.addEventListener('click', () => {
    closeModal();
})

closeIconBtn.addEventListener('click', () => {
    closeModal();
})

closeModalBtn.addEventListener('click', () => {
    closeModal();
})
