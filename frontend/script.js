
const API_URL = "http://127.0.0.1:8000";

const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const totalAmountSpan = document.getElementById("total-amount");


async function loadExpenses() {
    const response = await fetch(`${API_URL}/expenses`);
    const expenses = await response.json();

    expenseList.innerHTML = "";

    expenses.forEach(exp => {
        const li = document.createElement("li");
        li.textContent = `#${exp[0]} | ${exp[1]} - ₹${exp[2]} (${exp[3]}) on ${exp[4]} `;

        // Create a Delete button for each item
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.onclick = () => deleteExpense(exp[0]);

        li.appendChild(delBtn);
        expenseList.appendChild(li);
    });


    const totalRes = await fetch(`${API_URL}/expenses/total_expense`);
    const totalData = await totalRes.json();
    totalAmountSpan.textContent = totalData.total_expense;
}


form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const newExpense = {
        id: Number(document.getElementById("exp_id").value),
        title: document.getElementById("exp_title").value,
        amount: Number(document.getElementById("exp_amount").value),
        category: document.getElementById("category").value,
        expense_date: document.getElementById("date").value
    };


    await fetch(`${API_URL}/expenses`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json" 
        },
        body: JSON.stringify(newExpense)
    });

    form.reset();    
    loadExpenses();  
});


async function deleteExpense(id) {
    await fetch(`${API_URL}/expenses/${id}`, {
        method: "DELETE"
    });
    loadExpenses(); 
}


loadExpenses();