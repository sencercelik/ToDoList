const form = document.getElementById("toDoList");
const input = document.getElementById("todoInput");
const listUl = document.getElementById("listUl");
const clearAllBtn = document.getElementById("clearAllBtn");
let todos = [];

// Sayfa yüklendiğinde localStorage'dan verileri al
window.addEventListener("DOMContentLoaded", function(){
    const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];

    storedTodos.forEach(function(todoText){
        createTodoItem(todoText);
    });

    todos = storedTodos;
});

// Görev ekleme
form.addEventListener("submit", function(eventSubmit){  
    eventSubmit.preventDefault();
    
    const inputValue = input.value.trim();
    if(inputValue === ""){ // input value bos olursa listeye eklemiyor
        return;
    }

    todos.push(inputValue);
    localStorage.setItem("todos", JSON.stringify(todos));

    createTodoItem(inputValue);
    input.value = "";
});

// Görev oluşturma fonksiyonu
function createTodoItem(todoText){
    const li = document.createElement("li");
    li.textContent = todoText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "sil";

    li.addEventListener("click", function(){
        li.classList.toggle("completed");
    });

    deleteBtn.addEventListener("click", function(){
        li.remove();

        todos = todos.filter(function(todo){
            return todo !== todoText;
        });

        localStorage.setItem("todos", JSON.stringify(todos));
    });

    li.appendChild(deleteBtn);
    listUl.appendChild(li);
}

// Tüm görevleri temizle
clearAllBtn.addEventListener("click", function(){
    listUl.innerHTML = "";
    todos = [];
    localStorage.setItem("todos", JSON.stringify(todos));   
});
