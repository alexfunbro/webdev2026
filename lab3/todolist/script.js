const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = input.value.trim();
    if (!text) return;
    createTask(text);
    input.value = '';
})

function createTask(text) {
    const li=document.createElement("li");
    li.className='todo-item';

    const leftDiv=document.createElement("div");
    leftDiv.className='left';

    const checkBox=document.createElement("input");
    checkBox.type='checkbox';

    const span=document.createElement("span");
    span.innerContent=text;

    checkBox.addEventListener('change', () => {
        span.classList.toggle('done');
    });

    const deleteBtn=document.createElement("button");
    deleteBtn.className='delete-btn';
    deleteBtn.textContent='del';

    deleteBtn.addEventListener('click', () => {
        list.removeChild(li);
    })

    leftDiv.appendChild(checkBox);
    leftDiv.appendChild(span);

    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);

    list.appendChild(li);
}