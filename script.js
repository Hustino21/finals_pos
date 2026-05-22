// Modal functions
function showModal(title, content) {
    const overlay = document.getElementById('modal-overlay');
    const titleEl = document.getElementById('modal-title');
    const bodyEl = document.getElementById('modal-body');
    
    titleEl.textContent = title;
    bodyEl.innerHTML = content;
    
    overlay.classList.remove('hidden');
}

function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.add('hidden');
}

// Array to store our ordered items
let cart = [];

function addToOrder(itemName, itemPrice) {
    // Get the quantity from the specific input field (removing spaces for the ID)
    const sanitizedId = itemName.replace(/\s+/g, '');
    const qtyInput = document.getElementById(`qty-${sanitizedId}`);
    const quantity = parseInt(qtyInput.value);

    // Validate quantity
    if (isNaN(quantity) || quantity <= 0) {
        showModal("Error", "Please enter a valid quantity.");
        return;
    }

    // Check if the item already exists in the cart
    const existingItem = cart.find(item => item.name === itemName);

    if (existingItem) {
        // If it exists, just increase the quantity
        existingItem.quantity += quantity;
    } else {
        // If it's new, push it to the cart array
        cart.push({
            name: itemName,
            price: itemPrice,
            quantity: quantity
        });
    }

    // Reset the input back to 1 after adding
    qtyInput.value = 1;

    // Update the right-side interface
    updateCartUI();
}

function updateCartUI() {
    const orderList = document.getElementById('order-list');
    const totalAmountSpan = document.getElementById('total-amount');
    
    // Clear the current list
    orderList.innerHTML = '';
    
    let total = 0;

    // Loop through the cart and build the HTML for each item
    cart.forEach(item => {
        total += item.price * item.quantity;

        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <h4>${item.name}</h4>
            <span class="qty">Qty: ${item.quantity}</span>
        `;
        orderList.appendChild(cartItemDiv);
    });

    // Update the total display
    totalAmountSpan.textContent = total;
}

function processPayment() {
    const paymentInput = document.getElementById('payment-input');
    const payment = parseFloat(paymentInput.value);
    
    // Calculate current total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Validations
    if (cart.length === 0) {
        showModal("Error", "Your cart is empty!");
        return;
    }

    if (isNaN(payment)) {
        showModal("Payment Error", "Please enter a payment amount.");
        return;
    }

    if (payment < total) {
        showModal("Payment Error", `Insufficient funds. You need ${total - payment} PHP more.`);
    } else {
        const change = payment - total;
        
        // Build receipt 
        let receiptHTML = `<div style="margin-bottom: 20px; font-weight: 500; color: #111;">Payment successful!</div>`;
        receiptHTML += `<div>`;
        cart.forEach(item => {
            receiptHTML += `<div class="receipt-item"><span>${item.quantity}x ${item.name}</span> <span>${item.price * item.quantity} PHP</span></div>`;
        });
        receiptHTML += `</div>`;
        receiptHTML += `<div class="receipt-total"><span>Total</span> <span>${total} PHP</span></div>`;
        receiptHTML += `<div class="receipt-change"><span>Cash</span> <span>${payment} PHP</span></div>`;
        receiptHTML += `<div class="receipt-change"><span>Change</span> <span>${change} PHP</span></div>`;
        
        showModal("Receipt", receiptHTML);
        
        // Clear cart after successful payment
        cart = [];
        paymentInput.value = '';
        updateCartUI();
    }
}

// Search filter functionality
function filterMenu() {
    const input = document.getElementById('search-input');
    const filter = input.value.toLowerCase();
    const cards = document.querySelectorAll('.menu-grid .card');

    cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        if (title.includes(filter)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}