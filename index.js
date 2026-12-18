const defaultItems = [
	"Сделать проектную работу",
	"Полить цветы",
	"Пройти туториал по Реакту",
	"Сделать фронт для своего проекта",
	"Прогуляться по улице в солнечный день",
	"Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const template = document.querySelector("#to-do__item-template");
const itemTemplate = template.content.querySelector(".to-do__item");

const items = loadTasks();

function loadTasks() {
	try {
		const savedTasks = localStorage.getItem("tasks");

		if (savedTasks) {
			const tasks = JSON.parse(savedTasks);

			if (Array.isArray(tasks) && tasks.every(
				(task) => typeof task === "string" && task.trim() !== ""
			)) {
				return tasks;
			}
		}
	} catch {
		return [...defaultItems];
	}

	return [...defaultItems];
}

function saveTasks() {
	localStorage.setItem("tasks", JSON.stringify(items));
}

function createItem(item, index) {
	const clone = itemTemplate.cloneNode(true);
	const textElement = clone.querySelector(".to-do__item-text");
	const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
	const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
	const editButton = clone.querySelector(".to-do__item-button_type_edit");

	textElement.textContent = item;

	deleteButton.addEventListener("click", () => {
		items.splice(index, 1);
		saveTasks();
		renderTasks();
	});

	duplicateButton.addEventListener("click", () => {
		items.unshift(items[index]);
		saveTasks();
		renderTasks();
	});

	editButton.addEventListener("click", () => {
		textElement.setAttribute("contenteditable", "true");
		textElement.focus();
	});

	textElement.addEventListener("keydown", (event) => {
		if (event.key === "Enter") {
			event.preventDefault();
			textElement.blur();
		}
	});

	textElement.addEventListener("blur", () => {
		textElement.setAttribute("contenteditable", "false");

		const newText = textElement.innerText
			.replace(/[\r\n]+/g, " ")
			.trim();

		if (newText !== "") {
			items[index] = newText;
			saveTasks();
		}

		textElement.textContent = items[index];
	});

	return clone;
}

function renderTasks() {
	listElement.replaceChildren();

	items.forEach((item, index) => {
		listElement.append(createItem(item, index));
	});
}

formElement.addEventListener("submit", (event) => {
	event.preventDefault();

	const item = inputElement.value.trim();

	if (item === "") {
		inputElement.setCustomValidity("Введите текст задачи");
		inputElement.reportValidity();
		return;
	}

	items.unshift(item);
	saveTasks();
	renderTasks();

	inputElement.value = "";
});

inputElement.addEventListener("input", () => {
	inputElement.setCustomValidity("");
});

renderTasks();