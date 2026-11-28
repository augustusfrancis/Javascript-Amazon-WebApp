import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
// import '../data/cart-class.js';  // to run everything
// import '../data/backend-practise.js';
import { loadProducts } from "../data/products.js";
import { loadCart } from "../data/cart.js";

Promise.all([ // run all the promise all at once
    new Promise((resolve) => {
        loadProducts(() => {
            resolve('value1');
        });
    }),
    
    new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    })

]).then(() => {
    renderOrderSummary();

    renderPaymentSummary();
});

/*new Promise((resolve) => { // run all the promise one by one
    loadProducts(() => {
        resolve('value1');
    });

}).then((value) => {
    return new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    });

}).then(() => {
    renderOrderSummary();

    renderPaymentSummary();
});*/


/*loadProducts(() => {

    loadCart(() => {
        renderOrderSummary();

        renderPaymentSummary();
    });
});*/