const form = document.getElementById("form");
const list = document.getElementById("list");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const amount = document.getElementById("amount").value;

  const li = document.createElement("li");
  li.textContent = name + " - ₹" + amount;
  list.appendChild(li);

  form.reset();
});