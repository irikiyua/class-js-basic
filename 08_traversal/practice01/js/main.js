// 08_DOMトラバーサルとイベント委譲
console.log('practice01 ready');

const memoBtn = document.querySelectorAll('.memo-btn');

for (let i = 0; i < memoBtn.length; i++) {
    memoBtn[i].addEventListener('click', () => {
        memoBtn[i].parentElement.classList.toggle('is-active')
        memoBtn[i].nextElementSibling.classList.toggle('is-visible')
    })

}

const faqQuestion = document.querySelectorAll('.faq-question')

for (let i = 0; i < faqQuestion.length; i++) {
    faqQuestion[i].addEventListener('click', () => {

        /*closest('')・・・このクラス名がついている親要素ということ
divがたくさん合って、何階層にもなっている時に、親要素を指定しようとするとparentElementでは難しい
その場合はclosestを使う
           */
        faqQuestion[i].closest('.faq-item').classList.toggle('is-open')
    })

}
