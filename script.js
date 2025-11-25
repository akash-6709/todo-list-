const input = document.getElementById("todo-input")

const addbtn = document.getElementById("ad-btn")
const list = document.getElementById("todo-list")


const saved = localStorage.getItem("todos");

const todo = saved ? JSON.parse(saved) : [];


// we are converting {json}=string-> array(modify)-> string 
//  Saves data to browser

function savedtodos() {
    localStorage.setItem('todos', JSON.stringify(todo));

}
//  create dom for a todo object  and append it to list





function createTodoNode(todo, index) {
    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;
        savedtodos();
    })
    const textspan = document.createElement("span");
    textspan.textContent = todo.text;
    textspan.style.margin = '0 8px';
    if (todo.completed) {
        textspan.style.textDecoration = todo.completed ? 'line-through' : " ";
    }


    // doubleclick event listner
    textspan.addEventListener('dblclick', () => {
        const newText = prompt("edit todo", todo.text);
        if (newText !== null) {
            todo.text = newText.trim()
            textspan.textContent = todo.text;
            savedtodos();
        }
    })
    // delete todo button

    const delbtn = document.createElement('button');
    delbtn.textContent = 'Delete';
    delbtn.addEventListener('click', () => {
        todo.splice(index, 1);
        render();
        savedtodos();
    })

    li.appendChild(checkbox);
    li.appendChild(textspan);
    li.appendChild(delbtn);
    return li

}

// render the whole todo listfrom todos arrays
// this will update entire display

function render() {
    list.innerHTML = '';

    // recreate each items
    todo.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node)

    });
}
function addTodo() {
    const text = input.value.trim();
    if (!text) {
        alert("please enter a todo!");
        return
    }

    todo.push({ text: text, completed: false });
    input.value = '';
    render();
    savedtodos();
}

addbtn.addEventListener("click", addTodo);

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});
render();
















