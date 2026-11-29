export let cart = JSON.parse(localStorage.getItem('cart'));
if (!cart) {
    cart = [];

}

export function calculateCartQuantity(cart) {
    let cartQuantity = 0;
    cart.forEach((cartItem) =>{
        cartQuantity += cartItem.quantity;
    });
    return cartQuantity;
}

function saveToStorage () {
    localStorage.setItem('cart', JSON.stringify(cart));
}

export function updateQuantity(productId, newQuantity) {
    cart.forEach((cartItem) => {
        if (cartItem.productId === productId) {
            cartItem.quantity = newQuantity; // ← Actually changes the cart
        }
    });

    saveToStorage(); // Save the updated cart to localStorage
}

export function addToCart (productId) {
    let matchingItem;

    // Get the selected quantity
    const quantity = Number(document.querySelector(`.js-quantity-selector-${productId} select`).value);

    cart.forEach((cartItem) => {
        if (productId === cartItem.productId) {
            matchingItem = cartItem;
        }
    });

    if (matchingItem) {
        matchingItem.quantity += quantity;
    } else {
        cart.push({
            productId, // productId: productId,
            quantity, //quantity: quantity
            deliveryOptionId: '1'
        });
    }

    saveToStorage();
}


export function removeFromCart (productId) {
    const newCart = [];

    cart.forEach((cartItem) => {
        if (cartItem.productId !== productId) {
            newCart.push(cartItem);
        }
    });

    cart = newCart;

    saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
    let matchingItem;

    cart.forEach((cartItem) => {
        if (productId === cartItem.productId) {
            matchingItem = cartItem;
        }
    });

    matchingItem.deliveryOptionId = deliveryOptionId;

    saveToStorage();
}

// for loading cart from backend using GET
export function loadCart(func) { // the parameter is a function
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () =>{
    func();
  });

  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}

// async/await version using Fetch API
export async function loadCartFetch() {
  try {
    const response = await fetch('https://supersimplebackend.dev/cart');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to load cart:', error);
    return null;
  }
}
