const BASE_URL = "http://localhost:4000/todos";

// ============================================
// DOM 요소
// ============================================
const todoListEl = document.getElementById("todo-list");
const todoFormEl = document.getElementById("todo-form");
const todoInputEl = document.getElementById("todo-input");

// ============================================
// 화면 그리기 (이미 완성됨 — 수정할 필요 없음)
// ============================================
function renderTodos(todos) {
  todoListEl.innerHTML = "";

  todos.forEach(function (todo) {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.completed ? " completed" : "");

    const titleSpan = document.createElement("span");
    titleSpan.className = "title";
    titleSpan.textContent = todo.title;

    const toggleBtn = document.createElement("button");
    toggleBtn.className = "btn-toggle";
    toggleBtn.textContent = todo.completed ? "완료됨" : "미완료";
    toggleBtn.addEventListener("click", function () {
      toggleTodo(todo.id, todo.completed);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "삭제";
    deleteBtn.addEventListener("click", function () {
      deleteTodo(todo.id);
    });

    li.appendChild(titleSpan);
    li.appendChild(toggleBtn);
    li.appendChild(deleteBtn);
    todoListEl.appendChild(li);
  });
}

// ============================================
// 아래 4개의 함수를 완성하세요.
// 각 함수가 어떤 역할을 하는지는 함수 이름과
// renderTodos, 이벤트 연결 코드를 참고하세요.
// ============================================

// 할 일 목록 불러오기
async function getTodos() {
  const res = await fetch("http://localhost:4000/todos");
  const newTodo = await res.json();
  console.log("할 일 목록:", newTodo);
  return newTodo;
}
getTodos();
// 새 할 일 추가하기
// 완료 후 getTodos()를 호출해서 화면을 갱신하세요.
async function addTodo(title) {
  const res = await fetch(`http://localhost:4000/todos${title}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(title),
  });
  const newTodo = await res.json();
  console.log("새로운 할 일:", newTodo);
  return newTodo;
}
addTodo();
// 할 일 완료 토글하기
// 완료 후 getTodos()를 호출해서 화면을 갱신하세요.
async function toggleTodo(id, completed) {
  const res = await fetch(`http://localhost:4000/todos${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(completed),
  });
  const newTodo = await res.json();
  console.log(newTodo);
  return newTodo;
}
toggleTodo();

// 할 일 삭제하기
// 완료 후 getTodos()를 호출해서 화면을 갱신하세요.
async function deleteTodo(id) {
  const res = await fetch(`http://localhost:4000/todos${id}`, {
    method: "DELETE",
  });
  const newTodo = await res.json();
  console.log(newTodo);
  return newTodo;
}
deleteTodo();

// ============================================
// 이벤트 연결 (이미 완성됨 — 수정할 필요 없음)
// ============================================
todoFormEl.addEventListener("submit", function (e) {
  e.preventDefault();
  const title = todoInputEl.value.trim();
  if (title) {
    addTodo(title);
    todoInputEl.value = "";
  }
});

// 페이지 로드 시 할 일 목록 불러오기
getTodos();
