let budget = Number(localStorage.getItem('budget')) || 0;
let itemNames = JSON.parse(localStorage.getItem('itemNames')) || [];
let quantities = JSON.parse(localStorage.getItem('quantities')) || [];
let prices = JSON.parse(localStorage.getItem('prices')) || [];
let totals = JSON.parse(localStorage.getItem('totals')) || [];


// itemNames = JSON.parse(localStorage.getItem("myItem"))
// quantities=JSON.parse(localStorage.getItem("myQuantities"))
// totals=localStorage.getItem("myTotal",JSON.stringify(totals))
// localStorage.getItem("myPrices",JSON.stringify(prices))

// Set budget

function setBudget() {
    let userBudget = Number(document.getElementById('budget-input').value);

    if (budget > 0) {
        alert('You already have an active budget');
    } else if (userBudget <= 0) {
        alert('Please enter a valid budget');
    } else {
        budget = userBudget;
        localStorage.setItem('budget', budget);


        document.getElementById('total-budget').innerHTML = '₦' + budget;

        let totalSpent = 0;

        for (let index = 0; index < totals.length; index++) {
            totalSpent += totals[index];
        }

        let balance = budget - totalSpent;

        document.getElementById('remaining-balance').innerHTML = '₦' + balance;

        let percentage = (totalSpent / budget) * 100;

        document.getElementById('budget-percentage').innerHTML = Math.round(percentage) + '%';

        document.getElementById('budget-progress').style.width = percentage + '%';

        document.getElementById('budget-input').value = '';
    }
}


// Add market items

function addItem() {
    let itemName = document.getElementById('item-name').value;
    let quantity = Number(document.getElementById('item-quantity').value);
    let price = Number(document.getElementById('item-price').value);

    if (itemName.trim() == '' || quantity <= 0 || price <= 0) {
        alert('Please fill all fields correctly');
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
                    <td>₦${prices[index]}</td>
                    <td>₦${totals[index]}</td>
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

        document.getElementById('total-spent').innerHTML = '₦' + totalSpent;

        document.getElementById('shopping-total').innerHTML = '₦' + totalSpent;

        let balance = budget - totalSpent;

        document.getElementById('remaining-balance').innerHTML = '₦' + balance;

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
                <td>₦${prices[index]}</td>
                <td>₦${totals[index]}</td>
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

    document.getElementById('total-spent').innerHTML = '₦' + totalSpent;

    document.getElementById('shopping-total').innerHTML = '₦' + totalSpent;

    let balance = budget - totalSpent;
    
    document.getElementById('remaining-balance').innerHTML = '₦' + balance;
    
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

    document.getElementById('total-spent').innerHTML = '₦0.00';

    document.getElementById('shopping-total').innerHTML = '₦0.00';

    document.getElementById('remaining-balance').innerHTML = '₦' + budget;

    document.getElementById('budget-percentage').innerHTML = '0%';

    document.getElementById('budget-progress').style.width = '0%';
}


function displayItems() {
    document.getElementById('display').innerHTML = '';

    for (let index = 0; index < itemNames.length; index++) {
        document.getElementById('display').innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${itemNames[index]}</td>
                <td>${quantities[index]}</td>
                <td>₦${prices[index]}</td>
                <td>₦${totals[index]}</td>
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

    document.getElementById('total-budget').innerHTML = '₦' + budget;
    document.getElementById('total-spent').innerHTML = '₦' + totalSpent;
    document.getElementById('shopping-total').innerHTML = '₦' + totalSpent;
    document.getElementById('remaining-balance').innerHTML = '₦' + (budget - totalSpent);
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

// displayItems();


displayItems();