"use strict";
const todoTask = document.querySelector("#todo_task");
const todoContainer = document.querySelector(".todo_container");
const taskDoneContainer = document.querySelector(".taskDone_container");
const dateBox = document.querySelector(".date");
const numberOfDoneTask_container = document.querySelector(".number_of_done_task");
const numberOfTodoTask_container = document.querySelector(".number_of_todo_task");
const numberOfTask_container = document.querySelector(".number_of_task");

const todoArr = [];

// Definere konstanter som bruges til at vise antallet af opgaver
let numberOfDoneTask;
let numberOfTodoTask;
let numberOfTask;

// Når siden er loaded kalder den funktionen siteLoaded
document.addEventListener("DOMContentLoaded", siteLoaded);

function siteLoaded() {
  // viser datoen på min side
  const date = new Date();
  const day = date.getDate();
  const year = date.getFullYear();
  const month = date.toLocaleString("da-DK", { month: "long" });
  dateBox.textContent = `${day} ${month} ${year}`;

  // Sætter eventlistener på mit input felt
  todoTask.value = "";
  todoTask.addEventListener("focusout", submitTask);
  todoTask.addEventListener("keydown", function (evt) {
    if (evt.key === "Enter") {
      todoTask.blur;
      submitTask(evt);
    }
  });
}

// Laver et object med den indtastede data, og kalder funktionen displayTask
function submitTask(evt) {
  if (evt.target.value) {
    const todoObj = { text: evt.target.value, done: false, id: self.crypto.randomUUID(), amount: 1 };
    // tjekker om der er et tal i stregen
    const userInput = evt.target.value.split(" ");
    userInput.forEach((word) => {
      if (!isNaN(word)) {
        console.log("tegn", word);
        todoObj.amount = word;
      }
    });
    todoArr.push(todoObj);
    displayTask();
    evt.target.value = "";
  }
}
// Laver li-elementer og input felt til mine lister
function displayTask() {
  todoContainer.innerHTML = "";
  taskDoneContainer.innerHTML = "";

  todoArr.forEach((task) => {
    const li = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = task.text;
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = task.id;
    checkbox.checked = task.done;
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "x";
    deleteBtn.id = task.id;
    deleteBtn.addEventListener("click", deleteTask);
    checkbox.addEventListener("change", checkTask);
    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(deleteBtn);

    if (task.done === false) {
      todoContainer.appendChild(li);
    } else {
      taskDoneContainer.appendChild(li);
    }
  });

  findNumberOf();
  createNewInput();
}
// Sætter opgaven til done
function checkTask(evt) {
  const taskId = evt.target.id;
  todoArr.forEach((task) => {
    if (taskId === task.id) {
      task.done = evt.target.checked;
    }
  });
  // Der går lidt tid på før opgaverne bliver vist
  setTimeout(() => {
    displayTask();
  }, 300);
}
// Fjerner opgaven fra Array
function deleteTask(evt) {
  const taskId = evt.target.id;
  todoArr.forEach((task, i) => {
    if (taskId === task.id) {
      todoArr.splice(i, 1);
      displayTask();
    }
  });
}
// Tæller og viser antallet opgaver
function findNumberOf() {
  numberOfDoneTask = 0;
  numberOfTodoTask = 0;
  todoArr.forEach((task) => {
    if (!task.done) {
      numberOfTodoTask++;
    } else {
      numberOfDoneTask++;
    }
  });
  numberOfDoneTask_container.textContent = numberOfDoneTask;
  numberOfTodoTask_container.textContent = numberOfTodoTask;
  numberOfTask = todoArr.length;
  numberOfTask_container.textContent = numberOfTask;
}
// Laver et nyt inputfelt
function createNewInput() {
  const liInput = document.createElement("li");
  const inputCheckbox = document.createElement("input");
  inputCheckbox.type = "checkbox";
  const input = document.createElement("input");
  input.placeholder = "Tilføj en opgave…";
  liInput.appendChild(inputCheckbox);
  liInput.appendChild(input);
  todoContainer.appendChild(liInput);
  input.addEventListener("focusout", submitTask);
  input.addEventListener("keydown", (evt) => {
    if (evt.key === "Enter") {
      input.blur();
      todoTask.value = input.value;
      submitTask(evt);
    }
  });
}
