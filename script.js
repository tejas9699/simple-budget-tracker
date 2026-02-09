const balance = document.getElementById('balance');
const list = document.getElementById('list');
const form = document.getElementById('budget-form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// 1. Array to store transactions
// Load data from localStorage or start with empty array
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function addTransaction(e) {
    e.preventDefault();

    const transaction = {
        id: Date.now(), // Unique ID using timestamp
        text: text.value,
        amount: +amount.value
    };

    transactions.push(transaction);
    updateLocalStorage(); // Save to browser memory
    updateUI();
    
    text.value = '';
    amount.value = '';
}

// Call updateUI on page load to show saved data
updateUI();
    // Clear inputs
    text.value = '';
    amount.value = '';

  

    updateLocalStorage(); // Update the saved data
    updateUI();           // Refresh the screen



// 3. Update the list and balance
function updateUI() {
    list.innerHTML = '';
    
    let total = 0;

    transactions.forEach(transaction => {
        const type = transaction.amount > 0 ? 'plus' : 'minus';
        const item = document.createElement('li');

        item.classList.add(type);
       item.innerHTML = `
    ${transaction.text} 
    <div>
        <span>${transaction.amount}</span>
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    </div>
`;
        
        list.appendChild(item);
        total += transaction.amount;
    });

    balance.innerText = `₹${total.toFixed(2)}`;
}

form.addEventListener('submit', addTransaction);

function removeTransaction(id) {
    // 1. Filter out the ID that was clicked
    transactions = transactions.filter(t => t.id !== id);

    // 2. Save the new list to LocalStorage (so it stays deleted)
    localStorage.setItem('transactions', JSON.stringify(transactions));

    // 3. Refresh the UI to show the item is gone
    updateUI();
}
