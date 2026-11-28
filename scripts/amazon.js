import {cart, addToCart, calculateCartQuantity} from '../data/cart.js'; // import * as cartModule from '../data/cart.js'; to get all. call it using cartModule.addToCart();
import {products, loadProducts, loadProductsFetch} from '../data/products.js';
import { formatCurrency } from './utils/money.js'; 

loadProducts(renderProductsGrid);

function renderProductsGrid() {

    let productsHTML='';

    products.forEach((product) => {
        productsHTML += `
            <div class="product-container">
                <div class="product-image-container">
                <img class="product-image"
                    src="${product.image}">
                </div>

                <div class="product-name limit-text-to-2-lines">
                ${product.name}
                </div>

                <div class="product-rating-container">
                <img class="product-rating-stars"
                    src="${product.getStarsUrl()}">
                <div class="product-rating-count link-primary">
                    ${product.rating.count}
                </div>
                </div>

                <div class="product-price">
                ${product.getPrice()} 
                </div>

                <div class="product-quantity-container js-quantity-selector-${product.id}">
                <select>
                    <option selected value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                </select>
                </div>

                ${product.extraInfoHTML()} 

                <div class="product-spacer"></div>

                <div class="added-to-cart js-added-to-cart-${product.id}">
                <img src="images/icons/checkmark.png">
                Added
                </div>

                <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${product.id}">
                Add to Cart
                </button>
            </div>`;
    });

    document.querySelector('.js-product-grid').innerHTML = productsHTML;

    function updateCartQuantity () {
        
        const cartQuantity = calculateCartQuantity(cart);

        document.querySelector('.js-cart-quantity').innerHTML = cartQuantity;
    }

    updateCartQuantity();

    // Object to store timeout IDs for each product
    const addedMessageTimeouts = {};

    document.querySelectorAll('.js-add-to-cart').forEach((button) => {
        button.addEventListener('click', () => {
            const { productId } = button.dataset; // Destructured from => const productId = button.dataset.productId;

            addToCart(productId);

            updateCartQuantity();

            const addedMessage = document.querySelector(`.js-added-to-cart-${productId}`);
            addedMessage.classList.add('add-to-cart');

            // Clear the previous timeout for this product if it exists
            if (addedMessageTimeouts[productId]) {
                clearTimeout(addedMessageTimeouts[productId]);
            }

            // Set a new timeout and store its ID
            addedMessageTimeouts[productId] = setTimeout(() => {
                addedMessage.classList.remove('add-to-cart');
            }, 2000);

        });
    });
}