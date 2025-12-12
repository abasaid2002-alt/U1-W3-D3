// selezione degli elementi dal DOM
const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// funzione che crea un nuovo <li> completo (testo + bottone elimina)
const createTaskElement = function (text) {
  // <li>
  const li = document.createElement("li");
  li.className = "task-item";

  // <span> con il testo del task
  const span = document.createElement("span");
  span.className = "task-text";
  span.innerText = text;

  // bottone elimina
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.innerText = "✖";

  // clic sul testo del task → segna come completato / non completato
  span.onclick = function () {
    span.classList.toggle("completed");
  };

  // clic sul bottone elimina → rimuove l'intero <li>
  deleteBtn.onclick = function () {
    li.remove();
  };

  // montiamo il li: [ span | bottone ]
  li.appendChild(span);
  li.appendChild(deleteBtn);

  return li;
};

// funzione che legge il valore dell'input e aggiunge un nuovo task alla lista
const addTask = function () {
  const text = input.value.trim();

  if (text === "") {
    // niente testo → non aggiungo nulla
    return;
  }

  const newTask = createTaskElement(text);
  taskList.appendChild(newTask);

  // reset input
  input.value = "";
  input.focus();
};

// click sul bottone "Aggiungi"
addBtn.addEventListener("click", addTask);

// premi Enter dentro l’input → aggiungi il task
input.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});
