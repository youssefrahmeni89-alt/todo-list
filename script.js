const input = document.getElementById('input-text');
const list = document.getElementById('todo-list');

const addbtn = document.getElementById('add-btn');

//const handleEventChange = function (event) {
    //const userInput = event.target.value;

   // const p = document.createElement('p');
    //p.textContent = userInput;

    //list.appendChild(p);
//}
//input.addEventListener('input', handleEventChange);

addbtn.addEventListener('click', function() {
    if (input.value) {
       // const p = document.createElement('p');
       // p.textContent = input.value;

      //  p.className = "todo";
      //  list.appendChild(p);
       // input.value = '';
    const todo = document.createElement('div');
    const leftSide = document.createElement('div');

    const span = document.createElement('span');
    span.textcontent = input.value;

    const checbox = document.createElement('input');
    checbox.type = 'checkbox';

    leftSide.appendChild(checbox);
    leftSide.appendChild(span);

    const deletebtn = document.createElement('button');
    deletebtn.textContent = 'Delete';

    todo.appendChild(leftSide);
    todo.appendChild(deletebtn);

    list.appendChild(todo);
}
});































const input = document.getElementById("input-text");
const list = document.getElementById("todo-list");
const addBtn = document.getElementById("add-btn");

// const handleEventChange = function (event) {
//   const userInput = event.target.value;

//   const p = document.createElement("p"); // <p></p>
//   p.textContent = userInput;

//   list.appendChild(p);
// };
// input.addEventListener("input", handleEventChange);

addBtn.addEventListener("click", function () {
  if (input.value) {
    const todo = document.createElement("div");
    const leftSide = document.createElement("div");

    todo.className = "todo"
    leftSide.className = "leftSide"

    const span = document.createElement("span");
    span.textContent = input.value;

    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";

    leftSide.appendChild(checkBox);
    leftSide.appendChild(span);


    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className= "delete-btn"

    todo.appendChild(leftSide);
    todo.appendChild(deleteBtn);

    list.appendChild(todo);
  }
});















