const mainImg = document.getElementById('main-img');
const captionText = document.getElementById('caption-text');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const thumbImgs = document.querySelectorAll('.thumb-img');

console.log(captionText)

const currentIndex = 1;

for (let i = 0; i < thumbImgs.length; i++) {


    thumbImgs[i].addEventListener('click', () => {
        for (let j = 0; j < thumbImgs.length; j++) {
            thumbImgs[j].classList.remove('is-active');
        }
        thumbImgs[i].classList.add('is-active');

        const imgName = thumbImgs[i].getAttribute('alt');
        const imgUrl = thumbImgs[i].getAttribute('src');

        console.log(currentIndex)

        captionText.textContent = `${currentIndex + i}/４:${imgName}`

        mainImg.setAttribute('alt', imgName)
        mainImg.setAttribute('src', imgUrl)
    })

}
