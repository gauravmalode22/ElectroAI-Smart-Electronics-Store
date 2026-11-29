
console.log("GadgetIQ JavaScript is working!");

// Create an empty shopping cart
const cart = [];

// Select the cart counter
const cartCount = document.querySelector("#cart-count");

// Select all Add to Cart buttons
const buttons = document.querySelectorAll(".add-to-cart");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Find the product card
        const productCard = button.parentElement;

        // Read product name
        const productName = productCard.querySelector("h3").textContent;

        // Read product price
        const productPrice = productCard.querySelector(".price").textContent;

        // Create a product object
        const product = {
            name: productName,
            price: productPrice
        };

        // Add the object to the cart
        cart.push(product);

        // Update the cart counter
        cartCount.textContent = cart.length;

        // Display the shopping cart
        console.log(cart);

    });

});
