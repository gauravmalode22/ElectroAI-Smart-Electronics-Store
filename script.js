
console.log("GadgetIQ JavaScript is working!");

// Create an empty shopping cart
const cart = [];

// Select all Add to Cart buttons
const buttons = document.querySelectorAll(".add-to-cart");

// Visit each button
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Find the product card
        const productCard = button.parentElement;

        // Read the product name
        const productName = productCard.querySelector("h3").textContent;

        // Read the product price
        const productPrice = productCard.querySelector(".price").textContent;

        // Add the product to the cart
        cart.push(productName);

        // Display product information
        console.log("Product: " + productName);
        console.log("Price: " + productPrice);

        // Display the updated shopping cart
        console.log(cart);
      //  new code
    });

});
