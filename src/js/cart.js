const STRIPE_PUBLISHABLE_KEY = 'pk_test_51TbO8CDGmCFTDKevlrpkPkegdCSDikXopnNjx1VbDmjsW3PXumH5aVoEQdn8qDY5Rn8TncKaTNGHJQyxNI6jwUlf00Xb8d3VZ7';

let cart = JSON.parse(localStorage.getItem('blazek_cart')) || [];

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-icon').innerText = `Cart (${count})`;
    localStorage.setItem('blazek_cart', JSON.stringify(cart));
}

function addToCart(productId, name, price) {
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id: productId, name, price, quantity: 1 });
    }
    updateCartCount();
    alert(`${name} added to cart!`);
}

// Initial count
updateCartCount();