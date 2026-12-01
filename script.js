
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

        // Read product price as text
        const priceText = productCard.querySelector(".price").textContent;

        // Remove rupee symbol and commas
        const cleanPrice = priceText.replace("₹", "").replaceAll(",", "");

        // Convert string into number
        const productPrice = Number(cleanPrice);

        // Create a product object
        const product = {
            name: productName,
            price: productPrice
        };

        // Add product to cart
        cart.push(product);

        // Update cart counter
        cartCount.textContent = cart.length;

        // Display the shopping cart
        console.log(cart);

    });

});
