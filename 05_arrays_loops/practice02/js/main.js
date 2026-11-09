const colorBtns = document.querySelectorAll('.color-btn');
const colorCodes = ['#e74c3c', '#27ae60', '#2980b9', '#8e44ad'];
const colorPreview = document.getElementById('color-preview')

console.log(colorBtns[0]);

// ※querySelectorAllで取った値はとった箱全体を指定して直接命令できない
// colorBtns.addEventListener('click,()') ❌

for (let i = 0; i < colorBtns.length; i++) {

    colorBtns[i].addEventListener('click', () => {
        for (let j = 0; j < colorBtns.length; j++) {
            colorBtns[j].classList.remove('is-active');
        }
        colorBtns[i].classList.add(`is-active`)

        colorPreview.textContent = colorBtns[i].textContent + colorCodes[i];
        colorPreview.style.backgroundColor = colorCodes[i];
        colorPreview.style.color = '#fff';

    })



}

/* a[href^="http"] の^=は〜から始まるという指定の仕方
   今回の場合httpから始まるという意味*/
const link = document.querySelectorAll('a[href^="http"]');
console.log(link);

for (let i = 0; i < link.length; i++) {
    link[i].setAttribute('target', '_blank');

    // セキュリティ対策
    link[i].setAttribute('rel', 'noopener noreferrer')
    link[i].textContent += '↗️'
}

const tabBtn = document.querySelectorAll('.tab-btn')
const tabPanel = document.querySelectorAll('.tab-panel')



for (let i = 0; i < tabBtn.length; i++) {
    tabBtn[i].addEventListener('click', () => {



        for (let j = 0; j < tabBtn.length; j++) {
            tabBtn[j].classList.remove('is-active');
            tabPanel[j].classList.remove('is-active');
        }

        tabBtn[i].classList.add('is-active');
        tabPanel[i].classList.add('is-active');

    })
}
