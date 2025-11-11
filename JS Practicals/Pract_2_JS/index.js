// index.js

document.addEventListener('DOMContentLoaded', () => {
    let cart = [];

    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalAmount = document.getElementById('cart-total-amount');

    // --- EVENT LISTENERS ---
    const productGrid = document.querySelector('.product-grid');
    productGrid.addEventListener('click', (event) => {
        if (event.target.classList.contains('add-to-cart')) {
            handleAddToCart(event.target);
        }
        if (event.target.classList.contains('buy-now')) {
            handleAddToCart(event.target);
            // The link's default behavior will handle the redirect
        }
    });
    
    // Listener for quantity changes and remove buttons
    cartItemsContainer.addEventListener('click', (event) => {
        const target = event.target;
        if (target.classList.contains('quantity-change')) {
            const { id, size, change } = target.dataset;
            changeQuantity(id, size, parseInt(change));
        }
        if (target.classList.contains('remove-item')) {
            const { id, size } = target.dataset;
            removeItem(id, size);
        }
    });

    // --- FUNCTIONS ---
    function handleAddToCart(button) {
        const card = button.closest('.product-card');
        const { id, name, price } = card.dataset;
        const size = card.querySelector('.size-select').value;

        const existingItem = cart.find(item => item.id === id && item.size === size);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ id, name, price: parseInt(price), size, quantity: 1 });
        }
        renderCart();
    }

    function changeQuantity(id, size, change) {
        const item = cart.find(i => i.id === id && i.size === size);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                removeItem(id, size);
            } else {
                renderCart();
            }
        }
    }

    function removeItem(id, size) {
        cart = cart.filter(item => !(item.id === id && item.size === size));
        renderCart();
    }
    
    function updateCartTotal() {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalAmount.textContent = `₹${total.toLocaleString('en-IN')}`;
    }

    function renderCart() {
        cartItemsContainer.innerHTML = ''; // Clear current cart view

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cart.forEach(item => {
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                cartItemElement.innerHTML = `
                    <div class="item-details">
                        <p>${item.name}</p>
                        <span>Size: ${item.size}</span>
                    </div>
                    <div class="item-quantity">
                        <button class="quantity-change" data-id="${item.id}" data-size="${item.size}" data-change="-1">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-change" data-id="${item.id}" data-size="${item.size}" data-change="1">+</button>
                    </div>
                    <div class="item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</div>
                    <button class="remove-item" data-id="${item.id}" data-size="${item.size}">&times;</button>
                `;
                cartItemsContainer.appendChild(cartItemElement);
            });
        }
        updateCartTotal();
    }
    
    // Initial render in case cart data is ever loaded from storage
    renderCart(); 
});