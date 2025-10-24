document.getElementById('expense-form').addEventListener('submit', handleSubmit);

let editId = null; // To keep track of the expense being edited

function handleSubmit(e) {
  e.preventDefault();

  const description = document.getElementById('description').value;
  const amount = document.getElementById('amount').value;
  const category = document.getElementById('category').value;

  if (editId) {
    // If editing an existing expense
    updateExpense(editId, description, amount, category);
    editId = null;
    document.getElementById('add-btn').textContent = 'Add Expense';
  } else {
    // Add new expense
    const expense = { id: Date.now(), description, amount, category };
    addExpenseToTable(expense);
    saveToLocalStorage(expense);
  }

  document.getElementById('expense-form').reset();
}

function addExpenseToTable(expense) {
  const list = document.getElementById('expense-list');
  const row = document.createElement('tr');
  row.setAttribute('data-id', expense.id);

  row.innerHTML = `
    <td>${expense.description}</td>
    <td>${expense.amount}</td>
    <td>${expense.category}</td>
    <td>
      <button class="btn btn-warning btn-sm me-1" onclick="editExpense(${expense.id})">Edit Expense</button>
      <button class="btn btn-danger btn-sm" onclick="deleteExpense(${expense.id}, this)">Delete Expense</button>
    </td>
  `;
  list.appendChild(row);
}

function editExpense(id) {
  const row = document.querySelector(`tr[data-id='${id}']`);
  const desc = row.children[0].textContent;
  const amt = row.children[1].textContent;
  const cat = row.children[2].textContent;

  // Fill the form with current values
  document.getElementById('description').value = desc;
  document.getElementById('amount').value = amt;
  document.getElementById('category').value = cat;

  // Change button text to "Update"
  document.getElementById('add-btn').textContent = 'Update';

  editId = id;
}

function updateExpense(id, description, amount, category) {
  const row = document.querySelector(`tr[data-id='${id}']`);
  row.children[0].textContent = description;
  row.children[1].textContent = amount;
  row.children[2].textContent = category;

  // Update in localStorage
  let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
  expenses = expenses.map(exp => exp.id === id ? { ...exp, description, amount, category } : exp);
  localStorage.setItem('expenses', JSON.stringify(expenses));
}

function deleteExpense(id, btn) {
  btn.closest('tr').remove();

  // Remove from localStorage
  let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
  expenses = expenses.filter(exp => exp.id !== id);
  localStorage.setItem('expenses', JSON.stringify(expenses));
}

function saveToLocalStorage(expense) {
  let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
  expenses.push(expense);
  localStorage.setItem('expenses', JSON.stringify(expenses));
}
