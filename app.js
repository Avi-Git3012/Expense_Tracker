const form = document.getElementById("form");
const list = document.getElementById("list");
const total = document.getElementById("total");
const salaryInput = document.getElementById("salary");
const savings = document.getElementById("savings");

salaryInput.value = localStorage.getItem("salary") || "";

salaryInput.addEventListener("input", function () {
  localStorage.setItem("salary", salaryInput.value);
  render();
});

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
function save() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}
function render() {
    save();
  list.innerHTML = "";
  let sum = 0;

  expenses.forEach(function (expense) {
    const li = document.createElement("li");
    li.textContent = expense.name + " - ₹" + expense.amount + " ";

    const button = document.createElement("button");
    button.textContent = "Delete";
    button.addEventListener("click", function () {
      expenses = expenses.filter(function (e) {
        return e.id !== expense.id;
      });
      render();
    });

    li.appendChild(button);
    list.appendChild(li);
    sum += expense.amount;
  });

  total.textContent = sum;
    const salary = Number(salaryInput.value);
  if (salary <= 0) {
    savings.textContent = "";
  } else if (sum > salary) {
    savings.textContent = "Overspent by ₹" + (sum - salary);
  } else {
    const percent = ((salary - sum) / salary * 100).toFixed(1);
    savings.textContent = "Saved ₹" + (salary - sum) + " (" + percent + "%)";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  expenses.push({
    id: Date.now(),
    name: document.getElementById("name").value,
    amount: Number(document.getElementById("amount").value)
  });

  render();
  form.reset();
});
render();