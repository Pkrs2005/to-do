let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const storageKey = "tasks";
const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const itemTemplate = document.querySelector("#to-do__item-template");
const statusElement = document.querySelector(".to-do__status");

function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(storageKey);
    if (savedTasks === null) return items;
    const tasks = JSON.parse(savedTasks);
    if (Array.isArray(tasks) && tasks.every((task) => typeof task === "string")) {
      return tasks;
    }
    statusElement.textContent = "Сохранённый список повреждён. Загружены начальные задачи.";
  } catch {
    statusElement.textContent = "Не удалось прочитать сохранённые задачи.";
  }
  return items;
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];
  itemsNamesElements.forEach((textElement) => tasks.push(textElement.textContent));
  return tasks;
}

function saveTasks(tasks) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
    statusElement.textContent = "";
  } catch {
    statusElement.textContent = "Не удалось сохранить задачи. Проверьте доступ к хранилищу браузера.";
  }
}

function updateTasks() {
  items = getTasksFromDOM();
  saveTasks(items);
}

function createItem(item) {
  const clone = itemTemplate.content.querySelector(".to-do__item").cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");
  let previousText = item;
  textElement.textContent = item;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    updateTasks();
  });

  duplicateButton.addEventListener("click", () => {
    listElement.prepend(createItem(textElement.textContent));
    updateTasks();
  });

  editButton.addEventListener("click", () => {
    previousText = textElement.textContent;
    textElement.setAttribute("contenteditable", "true");
    textElement.focus();
  });

  textElement.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      textElement.blur();
    }
    if (event.key === "Escape") {
      textElement.textContent = previousText;
      textElement.blur();
    }
  });

  textElement.addEventListener("blur", () => {
    textElement.setAttribute("contenteditable", "false");
    textElement.textContent = textElement.textContent.trim() || previousText;
    updateTasks();
  });
  return clone;
}

function handleFormSubmit(event) {
  event.preventDefault();
  const item = inputElement.value.trim();
  if (!item) {
    inputElement.focus();
    return;
  }
  listElement.prepend(createItem(item));
  updateTasks();
  formElement.reset();
  inputElement.focus();
}

formElement.addEventListener("submit", handleFormSubmit);
items = loadTasks();
items.forEach((item) => listElement.append(createItem(item)));
