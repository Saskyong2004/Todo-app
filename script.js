const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let task = input.value.trim();

    // Form Validation
    if (task === "") {
        alert("Enter a task!");
        return;
    }

    let li = document.createElement("li");

    // Task text
    let span = document.createElement("span");
    span.textContent = task;

    // ✔ Complete button
    let doneBtn = document.createElement("button");
    doneBtn.textContent = "✔";

    doneBtn.addEventListener("click", function() {
        span.classList.toggle("completed"); // mark complete
    });

    // ❌ Delete button
    let delBtn = document.createElement("button");
    delBtn.textContent = "X";

    delBtn.addEventListener("click", function() {
        li.remove(); // delete task
    });

    li.appendChild(span);
    li.appendChild(doneBtn);
    li.appendChild(delBtn);

    list.appendChild(li);

    input.value = "";
});