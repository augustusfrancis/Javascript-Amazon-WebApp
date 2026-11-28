import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
// import '../data/cart-class.js';  // to run everything
// import '../data/backend-practise.js';
import { loadProducts, loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";

async function loadPage() {
    try { // error handling

        // throw 'error'; => manually creating an error in syncronously
        
        await loadProductsFetch();

        const value = await new Promise((resolve, reject) => {
            loadCart(() => {
                // reject('error'); => manually creating an error in asyncronously
                resolve();
            });
        });

    } catch (error) {
        console.log('unexpected error. Please try again later.');
    }

    renderOrderSummary();

    renderPaymentSummary();
}

loadPage();

/* // with promise method 2
Promise.all([ // run all the promise all at once 
    loadProductsFetch(),
    
    new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    })

]).then(() => {
    renderOrderSummary();

    renderPaymentSummary();
}); */

/* // with promise method 1
new Promise((resolve) => { // run all the promise one by one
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


/*loadProducts(() => {   // without promise

    loadCart(() => {
        renderOrderSummary();

        renderPaymentSummary();
    });
});*/