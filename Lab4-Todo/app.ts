interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

let todos: Todo[] = [
    { id: 1, text: "See Lecture", completed: false },
    { id: 2, text: "Solve assignment", completed: false },
];
let filter: string = "all";
let editingId: number = 0;

const input = document.getElementById("new-todo") as HTMLInputElement;
const list = document.getElementById("list") as HTMLUListElement;
const count = document.getElementById("count") as HTMLSpanElement;

function addTodo(): void {
    if (input.value === "") return;
    todos.push({ id: Date.now(), text: input.value, completed: false });
    input.value = "";
    render();
}

function render(): void {
    list.innerHTML = "";

    let shown: Todo[] = todos;
    if (filter === "active") shown = todos.filter((t) => !t.completed);
    if (filter === "completed") shown = todos.filter((t) => t.completed);

    for (const todo of shown) {
        const li = document.createElement("li");
        if (todo.completed) li.className = "done";
        list.appendChild(li);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.onchange = () => {
            todo.completed = checkbox.checked;
            render();
        };
        li.appendChild(checkbox);

        if (todo.id === editingId) {
            const editBox = document.createElement("input");
            editBox.className = "edit-input";
            editBox.value = todo.text;
            editBox.onkeydown = (e) => {
                if (e.key === "Enter") {
                    todo.text = editBox.value;
                    editingId = 0;
                    render();
                }
            };
            li.appendChild(editBox);
            editBox.focus();
        } else {
            const label = document.createElement("span");
            label.textContent = todo.text;
            label.ondblclick = () => {
                editingId = todo.id;
                render();
            };
            li.appendChild(label);
        }

        const del = document.createElement("button");
        del.className = "delete";
        del.textContent = "🗑";
        del.onclick = () => {
            todos = todos.filter((t) => t !== todo);
            render();
        };
        li.appendChild(del);
    }

    const left = todos.filter((t) => !t.completed).length;
    count.textContent = left + " items left";
}

document.getElementById("add-btn")!.onclick = addTodo;

document.querySelectorAll<HTMLButtonElement>(".filter").forEach((button) => {
    button.onclick = () => {
        filter = button.dataset.filter!;
        document.querySelector(".filter.active")!.classList.remove("active");
        button.classList.add("active");
        render();
    };
});

document.getElementById("clear-completed")!.onclick = () => {
    todos = todos.filter((t) => !t.completed);
    render();
};

document.getElementById("clear-all")!.onclick = () => {
    todos = [];
    render();
};

render();
