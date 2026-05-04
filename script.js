let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editIndex = -1;

const form = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const amount = document.getElementById("amount").value;
    const category = document.getElementById("category").value;

    const expense = { title, amount: Number(amount), category };

    if (editIndex === -1) {
        expenses.push(expense);
    } else {
        expenses[editIndex] = expense;
        editIndex = -1;
    }

    localStorage.setItem("expenses", JSON.stringify(expenses));
    form.reset();
    displayExpenses();
});

function displayExpenses() {
    expenseList.innerHTML = "";
    let total = 0;

    expenses.forEach((exp, index) => {
        total += exp.amount;

        expenseList.innerHTML += `
            <tr>
                <td>${exp.title}</td>
                <td>₹ ${exp.amount}</td>
                <td>${exp.category}</td>
                <td>
                    <button class="edit" onclick="editExpense(${index})">Edit</button>
                    <button class="delete" onclick="deleteExpense(${index})">Delete</button>
                </td>
            </tr>
        `;
    });

    totalAmount.textContent = total;
}

function editExpense(index) {
    const exp = expenses[index];
    document.getElementById("title").value = exp.title;
    document.getElementById("amount").value = exp.amount;
    document.getElementById("category").value = exp.category;

    editIndex = index;
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();
}

displayExpenses();