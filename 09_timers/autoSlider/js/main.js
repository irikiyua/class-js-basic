const sliderStatus = document.getElementById('slider-status')
const slideImg = document.getElementById('slide-img');
const slideTag = document.getElementById('slide-tag');
const slideTitle = document.getElementById('slide-title');

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const dotBtns = document.querySelectorAll('.dot-btn')

let slideTimeId = null;
let slideIndex = 0;

const slideImages = [
    'https://picsum.photos/id/1015/800/420',
    'https://picsum.photos/id/1018/800/420',
    'https://picsum.photos/id/1036/800/420',
    'https://picsum.photos/id/1043/800/420'
];

const slideTags = ['FJORD', 'HIGHLAND', 'GLACIER', 'ALPS'];

const slideTitles = [
    '静寂に包まれる北欧のフィヨルド',
    '霧が流れるスコットランドの大自然',
    'どこまでも広がる白銀の雪原',
    '夕陽に染まる険しいアルプスの稜線'
];


const startSlide = () => {
    if (slideTimeId !== null) {
        return;
    }

    sliderStatus.textContent = '自動再生中（３秒間隔）'
    sliderStatus.classList.remove('is-paused')

    slideTimeId = setInterval(() => {
        slideIndex++;
        if (slideIndex >= slideImages.length) {
            slideIndex = 0;
        }
        slideImg.setAttribute('src', slideImages[slideIndex])
        slideTag.textContent = slideTags[slideIndex]
        slideTitle.textContent = slideTitles[slideIndex]

        for (let l = 0; l < dotBtns.length; l++) {
            dotBtns[l].classList.remove('is-active')

        }

        dotBtns[slideIndex].classList.add('is-active')



    }, 3000);

}

const stopSlide = () => {
    if (slideTimeId !== null) {
        clearInterval(slideTimeId)
        slideTimeId = null;
    }
    sliderStatus.textContent = '一時停止中'
    sliderStatus.classList.add('is-paused')

}

const next = () => {
    slideIndex++;

    if (slideIndex >= slideImages.length) {
        slideIndex = 0;
    }

    slideImg.setAttribute('src', slideImages[slideIndex])
    slideTag.textContent = slideTags[slideIndex]
    slideTitle.textContent = slideTitles[slideIndex]
}

const prev = () => {
    slideIndex--;

    if (slideIndex < 0) {
        slideIndex = slideImages.length - 1;
    }

    slideImg.setAttribute('src', slideImages[slideIndex])
    slideTag.textContent = slideTags[slideIndex]
    slideTitle.textContent = slideTitles[slideIndex]
}


startSlide();

slideImg.addEventListener('mouseleave', (e) => {
    startSlide();

})

slideImg.addEventListener('mouseenter', (e) => {
    stopSlide();

})

nextBtn.addEventListener('click', (e) => {
    next();
})

prevBtn.addEventListener('click', (e) => {
    prev();
})

for (let i = 0; i < dotBtns.length; i++) {
    dotBtns[i].addEventListener('click', () => {
        slideImg.setAttribute('src', slideImages[i])
        slideTag.textContent = slideTags[i]
        slideTitle.textContent = slideTitles[i]

        for (let l = 0; l < dotBtns.length; l++) {
            dotBtns[l].classList.remove('is-active')

        }

        dotBtns[i].classList.add('is-active')
    })



}
