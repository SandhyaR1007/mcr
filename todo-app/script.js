document.addEventListener("DOMContentLoaded", function () {
  const todoForm = document.querySelector(".todoForm");
  const todoInput = document.querySelector(".todoInput");
  const todoBtn = document.querySelector(".submitBtn");
  const todoList = document.querySelector(".todoList");

  let editMode = false,
    editElement = null;

  todoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const todoText = todoInput.value.trim();
    if (todoText.length) {
      if (editMode) {
        editElement.firstChild.textContent = todoText;
        editMode = false;
        editElement = null;
        todoBtn.innerText = "Add Todo";
      } else {
        addTodo(todoText);
      }
      todoInput.value = ""; // reset to initial value
    } else {
      alert("Enter a valid todo");
    }
  });

  todoList.addEventListener("click", function (event) {
    const target = event.target;
    if (target.tagName === "BUTTON") {
      const todoItem = target.parentNode; // the li element
      if (target.innerText === "✖️") {
        todoItem.remove();
      } else {
        editMode = true;
        editElement = todoItem;
        todoBtn.innerText = "Edit Todo";
        todoInput.value = todoItem.firstChild.textContent;
        todoInput.focus();
      }
    }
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
