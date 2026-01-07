// ==================== FOOD MENU DATA ====================

// Array of food items available in our restaurant
const menuItems = [
    { id: 1, name: 'Margherita Pizza', price: 299, icon: '🍕' },
    { id: 2, name: 'Cheese Burger', price: 199, icon: '🍔' },
    { id: 3, name: 'French Fries', price: 99, icon: '🍟' },
    { id: 4, name: 'Chicken Biryani', price: 249, icon: '🍛' },
    { id: 5, name: 'Pasta Carbonara', price: 229, icon: '🍝' },
    { id: 6, name: 'Caesar Salad', price: 149, icon: '🥗' },
    { id: 7, name: 'Chocolate Shake', price: 129, icon: '🥤' },
    { id: 8, name: 'Ice Cream Sundae', price: 119, icon: '🍨' },
    { id: 9, name: 'Sushi Platter', price: 399, icon: '🍣' },
    { id: 10, name: 'Tacos', price: 179, icon: '🌮' },
    { id: 11, name: 'Donuts', price: 89, icon: '🍩' },
    { id: 12, name: 'Hot Dog', price: 139, icon: '🌭' }
];

// ==================== UTILITY FUNCTIONS ====================

/**
 * Get cart data from localStorage
 * Returns an empty array if no cart exists
 */
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

/**
 * Save cart data to localStorage
 * @param {Array} cart - Array of cart items
 */
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge(); // Update cart count badge
}

/**
 * Update the cart count badge in navigation
 * Shows total number of items in cart
 */
function updateCartBadge() {
    const cart = getCart();
    // Calculate total quantity of all items
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Update badge if element exists on current page
    const cartBadge = document.getElementById('cartCount');
    if (cartBadge) {
        cartBadge.textContent = totalItems;
    }
}

/**
 * Check if user is logged in
 * Redirects to login page if not logged in
 */
function checkLogin() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'index.html';
    }
}

/**
 * Logout function
 * Clears login status and redirects to login page
 */
function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = 'index.html';
}

// ==================== LOGIN PAGE ====================

// Check if we're on the login page
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    // Handle login form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent form from refreshing page
        
        // Get username and password values
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Simple validation: just check if both fields have values
        if (username && password) {
            // Set login status in localStorage
            localStorage.setItem('isLoggedIn', 'true');
            
            // Redirect to menu page
            window.location.href = 'menu.html';
        } else {
            alert('Please enter username and password');
        }
    });
}

// ==================== MENU PAGE ====================

// Check if we're on the menu page
const menuGrid = document.getElementById('menuGrid');
if (menuGrid) {
    // Check if user is logged in
    checkLogin();
    
    // Update cart badge on page load
    updateCartBadge();
    
    /**
     * Display all menu items on the page
     */
    function displayMenuItems() {
        // Clear existing content
        menuGrid.innerHTML = '';
        
        // Loop through each menu item and create HTML
        menuItems.forEach(item => {
            const menuCard = document.createElement('div');
            menuCard.className = 'menu-item';
            menuCard.innerHTML = `
                <div class="item-icon">${item.icon}</div>
                <h3 class="item-name">${item.name}</h3>
                <p class="item-price">₹${item.price}</p>
                <button onclick="addToCart(${item.id})" class="btn btn-cart">
                    Add to Cart
                </button>
            `;
            menuGrid.appendChild(menuCard);
        });
    }
    
    // Display menu items when page loads
    displayMenuItems();
}

/**
 * Add item to cart
 * @param {number} itemId - ID of the item to add
 */
function addToCart(itemId) {
    // Find the item in menuItems array
    const item = menuItems.find(i => i.id === itemId);
    
    if (!item) return;
    
    // Get current cart
    const cart = getCart();
    
    // Check if item already exists in cart
    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        // If item exists, increase quantity
        existingItem.quantity += 1;
    } else {
        // If item is new, add it with quantity 1
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            icon: item.icon,
            quantity: 1
        });
    }
    
    // Save updated cart
    saveCart(cart);
    
    // Show confirmation message
    alert(`${item.name} added to cart!`);
}

// ==================== CART PAGE ====================

// Check if we're on the cart page
const cartContainer = document.getElementById('cartContainer');
if (cartContainer) {
    // Check if user is logged in
    checkLogin();
    
    // Update cart badge on page load
    updateCartBadge();
    
    /**
     * Display all cart items on the page
     */
    function displayCart() {
        const cart = getCart();
        const emptyCart = document.getElementById('emptyCart');
        const cartSummary = document.getElementById('cartSummary');
        
        // If cart is empty, show empty message
        if (cart.length === 0) {
            cartContainer.innerHTML = '';
            emptyCart.style.display = 'block';
            cartSummary.style.display = 'none';
            return;
        }
        
        // Hide empty message and show cart
        emptyCart.style.display = 'none';
        cartSummary.style.display = 'block';
        
        // Create cart items HTML
        let cartHTML = '<div class="cart-items">';
        
        cart.forEach(item => {
            cartHTML += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <div class="cart-item-icon">${item.icon}</div>
                        <div>
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">₹${item.price} each</div>
                        </div>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                            <span class="quantity-display">${item.quantity}</span>
                            <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                        </div>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            `;
        });
        
        cartHTML += '</div>';
        cartContainer.innerHTML = cartHTML;
        
        // Update cart summary
        updateCartSummary(cart);
    }
    
    /**
     * Update cart summary (total items and price)
     * @param {Array} cart - Array of cart items
     */
    function updateCartSummary(cart) {
        // Calculate total items
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        // Calculate total price
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        // Update summary display
        document.getElementById('totalItems').textContent = totalItems;
        document.getElementById('totalPrice').textContent = `₹${totalPrice}`;
    }
    
    // Display cart when page loads
    displayCart();
}

/**
 * Increase quantity of an item in cart
 * @param {number} itemId - ID of the item
 */
function increaseQuantity(itemId) {
    const cart = getCart();
    const item = cart.find(i => i.id === itemId);
    
    if (item) {
        item.quantity += 1;
        saveCart(cart);
        
        // Refresh cart display if on cart page
        if (cartContainer) {
            displayCart();
        }
    }
}

/**
 * Decrease quantity of an item in cart
 * If quantity becomes 0, remove item from cart
 * @param {number} itemId - ID of the item
 */
function decreaseQuantity(itemId) {
    const cart = getCart();
    const item = cart.find(i => i.id === itemId);
    
    if (item) {
        item.quantity -= 1;
        
        // If quantity is 0 or less, remove item
        if (item.quantity <= 0) {
            removeFromCart(itemId);
            return;
        }
        
        saveCart(cart);
        
        // Refresh cart display if on cart page
        if (cartContainer) {
            displayCart();
        }
    }
}

/**
 * Remove item completely from cart
 * @param {number} itemId - ID of the item to remove
 */
function removeFromCart(itemId) {
    let cart = getCart();
    
    // Filter out the item to be removed
    cart = cart.filter(item => item.id !== itemId);
    
    saveCart(cart);
    
    // Refresh cart display if on cart page
    if (cartContainer) {
        displayCart();
    }
}

/**
 * Place order function
 * Clears cart and shows success message
 */
function placeOrder() {
    const cart = getCart();
    
    // Check if cart is empty
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Calculate total price for confirmation
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Show confirmation dialog
    const confirmed = confirm(`Order Total: ₹${totalPrice}\n\nConfirm Cash on Delivery order?`);
    
    if (confirmed) {
        // Clear the cart
        localStorage.removeItem('cart');
        updateCartBadge();
        
        // Show success message
        alert('Order placed successfully! 🎉\n\nYour food will be delivered soon.\nPay cash on delivery.');
        
        // Refresh cart display
        displayCart();
    }
}
