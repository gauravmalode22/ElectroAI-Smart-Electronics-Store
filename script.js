
console.log("GadgetIQ JavaScript is working!");

// Create an empty shopping cart
const cart = [];

// Select cart elements
const cartCount = document.querySelector("#cart-count");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");

// Select all Add to Cart buttons
const buttons = document.querySelectorAll(".add-to-cart");

// Add products to the cart
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const productCard = button.parentElement;

        const productName = productCard.querySelector("h3").textContent;

        const priceText = productCard.querySelector(".price").textContent;

        const cleanPrice = priceText.replace("₹", "").replaceAll(",", "");

        const productPrice = Number(cleanPrice);

        const product = {
            name: productName,
            price: productPrice
        };

        // Add product
        cart.push(product);

        // Update shopping cart
        updateCart();

    });

});

// Reusable function to update the cart
function updateCart() {

    // Update cart counter
    cartCount.textContent = cart.length;

    // Clear previously displayed items
    cartItems.textContent = "";

    // Reset total
    let total = 0;

    // Display all products
    cart.forEach(function(item, index) {

        // Calculate total
        total += item.price;

        // Create cart item
        const cartItem = document.createElement("p");

        cartItem.textContent = item.name + " - ₹" + item.price;

        // Create Remove button
        const removeBtn = document.createElement("button");

        removeBtn.textContent = "Remove";

        removeBtn.className = "remove-btn";

        // Remove product when clicked
        removeBtn.addEventListener("click", function() {

            cart.splice(index, 1);

            updateCart();

        });

        // Insert button inside cart item
        cartItem.appendChild(removeBtn);

        // Display cart item
        cartItems.appendChild(cartItem);

    });

    // Display total price
    cartTotal.textContent = total;

    // Show message if cart is empty
    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";

    }

    console.log(cart);

}
