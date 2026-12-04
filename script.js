
// if(!firstName.trim() || !)
// itemNames = JSON.parse(localStorage.getItem("myItem"))
// quantities=JSON.parse(localStorage.getItem("myQuantities"))
// totals=localStorage.getItem("myTotal",JSON.stringify(totals))
// localStorage.getItem("myPrices",JSON.stringify(prices))



let budget = Number(localStorage.getItem('budget')) || 0;
let itemNames = JSON.parse(localStorage.getItem('itemNames')) || [];
let quantities = JSON.parse(localStorage.getItem('quantities')) || [];
let prices = JSON.parse(localStorage.getItem('prices')) || [];
let totals = JSON.parse(localStorage.getItem('totals')) || [];
let startedAt = localStorage.getItem('startedAt') || '';
let budgetHistory = JSON.parse(localStorage.getItem('budgetHistory')) || [];
let selectedAction = '';
let selectedIndex = -1;


// Set budget

const showMessage = (message, color) => {
    let notification = document.getElementById('notification');

    notification.innerHTML = message;
    notification.style.backgroundColor = color;
    notification.style.display = 'block';
    notification.style.animation = 'slideDown 0.5s ease';

    setTimeout(() => {
        notification.style.animation = 'slideUp 0.5s ease forwards';
    }, 4000);

    setTimeout(() => {
        notification.style.display = 'none';
    }, 4500);
}

function showConfirmation(message, action) {
    selectedAction = action;

    document.getElementById('confirmation-message').innerHTML = message;

    document.getElementById('confirmation-modal').style.display = 'flex';
}

function cancelAction() {
    document.getElementById('confirmation-modal').style.display = 'none';

    selectedAction = '';
}

function confirmAction() {
    document.getElementById('confirmation-modal').style.display = 'none';

    if (selectedAction == 'endBudget') {
        endBudget();
    } else if (selectedAction == 'setBudget') {
        setBudget();
    } else if (selectedAction == 'addItem') {
        addItem();
    } else if (selectedAction == 'clearAll') {
    if (itemNames.length == 0) {
        showMessage('Your shopping list is empty', 'red');
    } else {
        clearAll();
        showMessage('All shopping items cleared successfully', 'green');
    }
    } else if (selectedAction == 'resetBudget') {
    resetBudget();
} else if (selectedAction == 'deleteHistory') {
    deleteHistory();
}

    selectedAction = '';
}

function setBudget() {
    let userBudget = Number(document.getElementById('budget-input').value);

    if (budget > 0) {
        showMessage('You already have an active budget', 'red');
    } else if (userBudget <= 0) {
        showMessage('Please enter a valid budget', 'red');
    } else {
        budget = userBudget;
        localStorage.setItem('budget', budget);
        startedAt = new Date().toLocaleString('en-GB');

        localStorage.setItem('startedAt', startedAt);

        showMessage('Budget set successfully', 'green');

        document.getElementById('budget-date').innerHTML =
    '🕒 Started: ' + startedAt;

        console.log(startedAt);


        document.getElementById('total-budget').innerHTML = '₦' + budget.toLocaleString('en-NG');

        let totalSpent = 0;

        for (let index = 0; index < totals.length; index++) {
            totalSpent += totals[index];
        }

        


        let balance = budget - totalSpent;

        document.getElementById('remaining-balance').innerHTML = '₦' + balance.toLocaleString('en-NG');

        let percentage = (totalSpent / budget) * 100;

        document.getElementById('budget-percentage').innerHTML = Math.round(percentage) + '%';

        document.getElementById('budget-progress').style.width = percentage + '%';

        document.getElementById('budget-input').value = '';
    }

}
        const resetBudget = () => {
        if (budget > 0) {
        showMessage('Please end your active budget first', 'red');
        } else {
        showMessage('You have no active budget to reset', 'red');
    }
}

// Add market items

function addItem() {
    let itemName = document.getElementById('item-name').value;
    let quantity = Number(document.getElementById('item-quantity').value);
    let price = Number(document.getElementById('item-price').value);

    if (itemName.trim() == '' || quantity <= 0 || price <= 0) {
        showMessage('Please fill all fields correctly', 'red');
    } else {
        let total = quantity * price;

        itemNames.push(itemName);
        quantities.push(quantity);
        prices.push(price);
        totals.push(total);

        localStorage.setItem('itemNames', JSON.stringify(itemNames));
        localStorage.setItem('quantities', JSON.stringify(quantities));
        localStorage.setItem('prices', JSON.stringify(prices));
        localStorage.setItem('totals', JSON.stringify(totals));

        document.getElementById('display').innerHTML = '';

        for (let index = 0; index < itemNames.length; index++) {
            document.getElementById('display').innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${itemNames[index]}</td>
                    <td>${quantities[index]}</td>
                    <td>₦${prices[index].toLocaleString('en-NG')}</td>
                    <td>₦${totals[index].toLocaleString('en-NG')}</td>
                    <td>
                        <button class="delete-button" onclick="deleteItem(${index})">Delete</button>
                    </td>
                </tr>
            `;
        }

        let totalSpent = 0;

        for (let index = 0; index < totals.length; index++) {
            totalSpent += totals[index];
        }

        document.getElementById('total-spent').innerHTML = '₦' + totalSpent.toLocaleString('en-NG');

        document.getElementById('shopping-total').innerHTML = '₦' + totalSpent.toLocaleString('en-NG');

        let balance = budget - totalSpent;

        document.getElementById('remaining-balance').innerHTML = '₦' + balance.toLocaleString('en-NG');

        document.getElementById('item-count').innerHTML = itemNames.length + ' items';

        if (budget > 0) {
            let percentage = (totalSpent / budget) * 100;

            document.getElementById('budget-percentage').innerHTML = Math.round(percentage) + '%';

            document.getElementById('budget-progress').style.width = percentage + '%';
        }

        document.getElementById('item-name').value = '';
        document.getElementById('item-quantity').value = '';
        document.getElementById('item-price').value = '';
    }

}


// Delete individual items

function deleteItem(index) {
    itemNames.splice(index, 1);
    quantities.splice(index, 1);
    prices.splice(index, 1);
    totals.splice(index, 1);
localStorage.setItem("itemNames",JSON.stringify(itemNames))
localStorage.setItem("quantities",JSON.stringify(quantities))
localStorage.setItem("prices",JSON.stringify(prices))
localStorage.setItem("totals",JSON.stringify(totals))


    document.getElementById('display').innerHTML = '';

    for (let index = 0; index < itemNames.length; index++) {
        document.getElementById('display').innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${itemNames[index]}</td>
                <td>${quantities[index]}</td>
                <td>₦${prices[index].toLocaleString('en-NG')}</td>
                <td>₦${totals[index].toLocaleString('en-NG')}</td>
                <td>
                    <button class="delete-button" onclick="deleteItem(${index})">Delete</button>
                </td>
            </tr>
        `;
    }

    let totalSpent = 0;

    for (let index = 0; index < totals.length; index++) {
        totalSpent += totals[index];
    }

    document.getElementById('total-spent').innerHTML = '₦' + totalSpent.toLocaleString('en-NG');

    document.getElementById('shopping-total').innerHTML = '₦' + totalSpent.toLocaleString('en-NG');

    let balance = budget - totalSpent;
    
    document.getElementById('remaining-balance').innerHTML = '₦' + balance.toLocaleString('en-NG');
    
    document.getElementById('item-count').innerHTML = itemNames.length + ' items';


    if (budget > 0) {
        let percentage = (totalSpent / budget) * 100;

        document.getElementById('budget-percentage').innerHTML = Math.round(percentage) + '%';

        document.getElementById('budget-progress').style.width = percentage + '%';
    }

    if (itemNames.length == 0) {
        document.getElementById('display').innerHTML = '<tr><td colspan="6" class="empty-list">Your shopping list is empty.</td></tr>';
    }
    
}


// Clear all items

function clearAll() {
    itemNames.splice(0, itemNames.length);
    quantities.splice(0, quantities.length);
    prices.splice(0, prices.length);
    totals.splice(0, totals.length);

    localStorage.setItem("itemNames",JSON.stringify(itemNames))
    localStorage.setItem("quantities",JSON.stringify(quantities))
    localStorage.setItem("prices",JSON.stringify(prices))
    localStorage.setItem("totals",JSON.stringify(totals))


    document.getElementById('display').innerHTML = '<tr><td colspan="6" class="empty-list">Your shopping list is empty.</td></tr>';

    document.getElementById('item-count').innerHTML = '0 items';

    document.getElementById('total-spent').innerHTML = '₦0';

    document.getElementById('shopping-total').innerHTML = '₦0';

    document.getElementById('remaining-balance').innerHTML = '₦' + budget.toLocaleString('en-NG');

    document.getElementById('budget-percentage').innerHTML = '0%';

    document.getElementById('budget-progress').style.width = '0%';
}

const endBudget = () => {
    if (budget <= 0) {
        showMessage('You have no active budget', 'red');
    } else {
        let totalSpent = 0;

        for (let index = 0; index < totals.length; index++) {
            totalSpent += totals[index];
        }

        let endedAt = new Date().toLocaleString('en-GB');

        let completedBudget = {
            budget: budget,
            totalSpent: totalSpent,
            balance: budget - totalSpent,
            startedAt: startedAt,
            endedAt: endedAt,
            itemNames: itemNames.slice(),
            quantities: quantities.slice(),
            prices: prices.slice(),
            totals: totals.slice()
        };

        budgetHistory.push(completedBudget);

        localStorage.setItem('budgetHistory', JSON.stringify(budgetHistory));

        console.log(budgetHistory);

        budget = 0;
        startedAt = '';

        localStorage.removeItem('budget');
        localStorage.removeItem('startedAt');

        clearAll();
        displayItems();
        displayHistory();

        showMessage('Budget ended successfully', 'green');
    }
}


function displayItems() {

    

    if (budget > 0 && startedAt != '') {
        document.getElementById('budget-date').innerHTML =
    '🕒 Started: ' + startedAt;
    } else {
        document.getElementById('budget-date').innerHTML = '';
    }
    document.getElementById('display').innerHTML = '';

    for (let index = 0; index < itemNames.length; index++) {
        document.getElementById('display').innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${itemNames[index]}</td>
                <td>${quantities[index]}</td>
                <td>₦${prices[index].toLocaleString('en-NG')}</td>
                <td>₦${totals[index].toLocaleString('en-NG')}</td>
                <td>
                    <button class="delete-button" onclick="deleteItem(${index})">Delete</button>
                </td>
            </tr>
        `;
    }

    let totalSpent = 0;

    for (let index = 0; index < totals.length; index++) {
        totalSpent += totals[index];
    }

    document.getElementById('total-budget').innerHTML = '₦' + budget.toLocaleString('en-NG');
    document.getElementById('total-spent').innerHTML = '₦' + totalSpent.toLocaleString('en-NG');
    document.getElementById('shopping-total').innerHTML = '₦' + totalSpent.toLocaleString('en-NG');
    document.getElementById('remaining-balance').innerHTML = '₦' + (budget - totalSpent).toLocaleString('en-NG');
    document.getElementById('item-count').innerHTML = itemNames.length + ' items';

    let percentage = 0;

    if (budget > 0) {
        percentage = (totalSpent / budget) * 100;
    }

    document.getElementById('budget-percentage').innerHTML = Math.round(percentage) + '%';
    document.getElementById('budget-progress').style.width = Math.min(percentage, 100) + '%';

    if (itemNames.length == 0) {
        document.getElementById('display').innerHTML = '<tr><td colspan="6" class="empty-list">Your shopping list is empty.</td></tr>';
    }
}


function displayHistory() {
    document.getElementById('history-display').innerHTML = '';

    document.getElementById('history-count').innerHTML =
        budgetHistory.length + ' completed budgets';

    for (let index = 0; index < budgetHistory.length; index++) {

        let history = budgetHistory[index];

        document.getElementById('history-display').innerHTML += `
            <div class="history-card">

                <div class="section-heading">
                    <h2>₦${history.budget.toLocaleString('en-NG')}</h2>
                    <span class="completed-status">Completed</span>
                </div>

                <p>Total spent: ₦${history.totalSpent.toLocaleString('en-NG')}</p>

                <p>Balance: ₦${history.balance.toLocaleString('en-NG')}</p>

                <div class="history-dates">
                    <p>🕒 Started: ${history.startedAt}</p>
                    <p>🏁 Ended: ${history.endedAt}</p>
                </div>

                <button class="delete-button"
                    onclick="confirmDeleteHistory(${index})">
                    Delete History
                </button>

            </div>
                `;
    }

    if (budgetHistory.length == 0) {
        document.getElementById('history-display').innerHTML =
            '<p class="empty-history">No completed budgets yet.</p>';
    }
}

function confirmDeleteHistory(index) {
    selectedIndex = index;

    showConfirmation(
        'Are you sure you want to delete this budget history?',
        'deleteHistory'
    );
}

function deleteHistory() {
    budgetHistory.splice(selectedIndex, 1);

    localStorage.setItem('budgetHistory', JSON.stringify(budgetHistory));

    displayHistory();

    showMessage('Budget history deleted successfully', 'green');
}

// displayItems();


displayItems();
displayHistory();