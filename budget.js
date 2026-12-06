const transactions = [
    {
        id: 1,
        title: "Monthly Freelance Retainer",
        amount: 1200,
        type: "income",
        category: "Work & Freelance"
    },
    {
        id: 2,
        title: "Grocery Market",
        amount: 145.5,
        type: "expense",
        category: "Food & Dining"
    },
    {
        id: 3,
        title: "Fiber Internet Subscription",
        amount: 65,
        type: "expense",
        category: "Utilities & Bills"
    }
];

let selectedType = "expense";

const form = document.getElementById("transaction-form");
const descInput = document.getElementById("desc-input");
const amountInput = document.getElementById("amount-input");
const categorySelect = document.getElementById("category-select");
const transactionList = document.getElementById("transaction-list");

const incomeEl = document.getElementById("total-income");
const expenseEl = document.getElementById("total-expense");
const balanceEl = document.getElementById("net-balance");
const countEl = document.getElementById("trans-count");

function formatMoney(amount) {
    return "$" + amount.toFixed(2);
}

function renderTransactions() {
    let totalIncome = 0;
    let totalExpense = 0;

    transactionList.textContent = "";

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }

        const item = document.createElement("div");
        item.className = "transaction-item";

        const title = document.createElement("span");
        title.textContent = transaction.title;

        const category = document.createElement("span");
        category.textContent = transaction.category;

        const amount = document.createElement("span");
        amount.textContent = formatMoney(transaction.amount);
        amount.className = transaction.type;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("data-id", transaction.id);

        item.appendChild(title);
        item.appendChild(category);
        item.appendChild(amount);
        item.appendChild(deleteButton);

        transactionList.appendChild(item);
    });

    const balance = totalIncome - totalExpense;

    incomeEl.textContent = formatMoney(totalIncome);
    expenseEl.textContent = formatMoney(totalExpense);
    balanceEl.textContent = formatMoney(balance);
    countEl.textContent = transactions.length + " Records";

    if (balance > 0) {
        balanceEl.style.color = "green";
    } else if (balance < 0) {
        balanceEl.style.color = "red";
    } else {
        balanceEl.style.color = "gray";
    }
}

document.querySelectorAll(".type-btn").forEach(function(button) {
    button.addEventListener("click", function() {
        selectedType = button.getAttribute("data-type");
    });
});

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = descInput.value.trim();
    const amount = Number(amountInput.value);
    const category = categorySelect.value;

    if (title === "") {
        alert("Please enter a description.");
        return;
    }

    if (isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    const newTransaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: selectedType,
        category: category
    };

    transactions.push(newTransaction);

    form.reset();
    renderTransactions();
});

transactionList.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (button && button.hasAttribute("data-id")) {
        const id = Number(button.getAttribute("data-id"));

        const index = transactions.findIndex(function(transaction) {
            return transaction.id === id;
        });if (index !== -1) {
            transactions.splice(index, 1);
            renderTransactions();
        }
    }
});

renderTransactions();