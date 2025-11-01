document.addEventListener("DOMContentLoaded", function () {
  const todoForm = document.querySelector(".todoForm");
  const todoInput = document.querySelector(".todoInput");
  const submitBtn = document.querySelector(".submitTodo");
  const todoList = document.querySelector(".todoList");

  todoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const todoText = todoInput.value.trim();
    if (todoText.length) {
      addTodo(todoText);
      todoInput.value = ""; // reset to initial value
    } else {
      alert("Enter a valid todo");
    }
    console.log(todoText);
  });

  function addTodo(todoText) {
    const li = document.createElement("li");
    const editBtn = document.createElement("button");
    const removeBtn = document.createElement("button");
    li.innerHTML = `<span>${todoText}</span>`;
    editBtn.innerText = "🖊️";
    removeBtn.innerText = "✖️";

    li.appendChild(editBtn);
    li.appendChild(removeBtn);
    //add to list
    todoList.appendChild(li);
  }
});
