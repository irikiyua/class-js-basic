// practice02
console.log('practice02 ready');

const fontSwitcher = document.getElementById('font-switcher')

// eはデフォルトで書いておく
fontSwitcher.addEventListener('click', (e) => {
    console.log(e)
    console.log(e.target);
    console.log(e.currentTarget)
});

fontSwitcher.addEventListener('click', (e) => {
    const targetBtn = e.target.closest('.font-btn');

    if (!targetBtn) {
        return
    }

    console.log('クリックされたボタン：', targetBtn)
})

// 今までの書き方
// const fontBtn = document.querySelectorAll('.font-btn')
// for (let i = 0; i < fontBtn.length; i++) {
//     fontBtn[i].addEventListener('click', () => { })
// }

const taskList = document.getElementById('task-list');
const taskInput = document.getElementById('task-input')
const addTaskBtn = document.getElementById('add-task-btn')

addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value;

    if (taskText === '') {
        return;
    }

    console.log(taskText);
})

taskList.addEventListener('click', (e) => {
    const doneBtn = e.target.closest('.done-btn');
    if (!doneBtn) {
        return;
    }

    console.log(doneBtn)
})
