import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
// import '../data/cart-class.js';  // to run everything
// import '../data/backend-practise.js';
import { loadProducts } from "../data/products.js";

loadProducts(() => {
    
    renderOrderSummary();

    renderPaymentSummary();
});