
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
        const priceText = productCard.querySelector(".price").textContent;

        // Remove rupee symbol and commas
        const cleanPrice = priceText.replace("₹", "").replaceAll(",", "");

        // Convert price into number
        const productPrice = Number(cleanPrice);

        // Create product object
        const product = {
            name: productName,
            price: productPrice
        };

        // Add product to cart
        cart.push(product);

        // Update cart counter
        cartCount.textContent = cart.length;

        // Calculate shopping cart total
        let total = 0;

        cart.forEach(function(item) {
            total += item.price;
        });

        // Display shopping cart
        console.log(cart);

        // Display total price
        console.log("Total: ₹" + total);

    });

});
