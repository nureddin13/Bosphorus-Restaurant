const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", function() {

    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });

});

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const guests = document.getElementById("guests").value;

    document.getElementById("bookingMessage").textContent =
        "Thank you " + name + "! Your request for " + guests + " guests has been received.";

});



// SHOPPING CART

let cart = 
JSON.parse(localStorage.getItem("bosphorusCart")) || [];

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

// Add food to cart
document.querySelectorAll(".add-to-cart").forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();
    });

});

// Update cart
function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(function(item) {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const div = document.createElement("div");
        div.className = "cart-item";

        const itemInfo = document.createElement("span");
        itemInfo.textContent =
            item.name + " - $" + item.price + " x " + item.quantity +
            " = $" + itemTotal;

        const controls = document.createElement("div");

        const minusButton = document.createElement("button");
        minusButton.textContent = "-";
        minusButton.style.padding = "8px 15px";

        const plusButton = document.createElement("button");
        plusButton.textContent = "+";
        plusButton.style.padding = "8px 15px";

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.style.padding = "8px 12px";
        removeButton.style.marginLeft = "8px";

        minusButton.addEventListener("click", function() {
            item.quantity--;

            if (item.quantity === 0) {
                cart = cart.filter(function(cartItem) {
                    return cartItem.name !== item.name;
                });
            }

            updateCart();
        });

        plusButton.addEventListener("click", function() {
            item.quantity++;
            updateCart();
        });

        removeButton.addEventListener("click", function() {
            cart = cart.filter(function(cartItem) {
                return cartItem.name !== item.name;
            });

            updateCart();
        });

        controls.appendChild(minusButton);
        controls.appendChild(plusButton);
        controls.appendChild(removeButton);

        div.appendChild(itemInfo);
        div.appendChild(controls);

        cartItems.appendChild(div);
    });

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    cartTotal.textContent = total;

    const cartCount = document.getElementById("cartCount");

cartCount.textContent = cart.reduce(function(sum, item) {
    return sum + item.quantity;
}, 0);

    localStorage.setItem("bosphorusCart", JSON.stringify(cart));
}
// Clear cart
document.getElementById("clearCart").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is already empty!");
        return;
    }

    const confirmClear = confirm("Are you sure you want to clear your cart?");

    if (confirmClear) {
        cart = [];
        updateCart();
        alert("Your cart has been cleared successfully!");
    }

});

updateCart();




const checkout = document.getElementById("checkoutForm");

checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Order submitted!");
});




// CHECKOUT AND WHATSAPP

document.addEventListener("submit", function(event) {

    if (event.target.id !== "checkoutForm") {
        return;
    }

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("orderName").value;
    const phone = document.getElementById("orderPhone").value;
    const address = document.getElementById("orderAddress").value;

    let message = "NEW ORDER - BOSPHORUS RESTAURANT\n\n";

    message += "Customer: " + name + "\n";
    message += "Phone: " + phone + "\n";
    message += "Address: " + address + "\n\n";

    message += "ORDER DETAILS:\n";

    let total = 0;

    cart.forEach(function(item) {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        message += item.name + " x " + item.quantity +
            " = $" + itemTotal + "\n";
    });

    message += "\nTOTAL: $" + total;

    const whatsappLink = document.querySelector(".whatsapp-button");

    if (!whatsappLink) {
        alert("WhatsApp link not found!");
        return;
    }

    const restaurantNumber = new URL(whatsappLink.href).pathname
        .replace(/\D/g, "");

    const whatsappURL = "https://wa.me/" + restaurantNumber +
        "?text=" + encodeURIComponent(message);

    // HIDE CHECKOUT FORM
    document.getElementById("checkoutForm").style.display = "none";

    // SHOW SUCCESS MESSAGE
    const successMessage = document.getElementById("orderSuccess");
    successMessage.style.display = "block";

    // SET WHATSAPP BUTTON LINK
    document.getElementById("confirmWhatsApp").href = whatsappURL;

    // SCROLL TO SUCCESS MESSAGE
    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});





// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("active");
});

// CLOSE MENU AFTER CLICKING A LINK

const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("active");
    });
});




// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    "section, .menu-card"
);

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("reveal", "active");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});