
const canteenName = "Campus Canteen";
const GST_RATE = 0.05;

let cart = [];
function addToCart(name, price) {
    let item = cart.find(food => food.name === name);
    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    updateCart();
    alert(name + " added to cart!");
}
function calculateSubtotal() {
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
    });
    return total;
}
const calculateGST = function(subtotal) {
    return subtotal * GST_RATE;
};
const calculateDiscount = (subtotal) => {
    return subtotal >= 500 ? subtotal * 0.10 : 0;
};
function updateCart() {

    let cartDisplay = document.getElementById("cartItems");

    cartDisplay.innerHTML = "";

    if (cart.length === 0) {
        cartDisplay.innerHTML = "Your cart is empty.";
    }
    cart.forEach((item, index) => {

        cartDisplay.innerHTML += `
            <div class="cart-item">
                <h4>${item.name}</h4>
                <p>Price: ₹${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Subtotal: ₹${item.price * item.quantity}</p>

                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    let subtotal = calculateSubtotal();
    let gst = calculateGST(subtotal);
    let discount = calculateDiscount(subtotal);
    let finalTotal = subtotal + gst - discount;

    document.getElementById("subtotal").innerText =
        "Subtotal: ₹" + subtotal.toFixed(2);

    document.getElementById("gst").innerText =
        "GST (5%): ₹" + gst.toFixed(2);

    document.getElementById("discount").innerText =
        "Discount: ₹" + discount.toFixed(2);

    document.getElementById("finalTotal").innerText =
        "Final Total: ₹" + finalTotal.toFixed(2);

    document.dispatchEvent(new Event("cartUpdated"));
}
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    let confirmed = confirm("Do you want to place your order?");

    if (confirmed) {

        let customerName = prompt("Enter your name:");

        if (!customerName || !customerName.trim()) {
            alert("Please enter your name.");
            return;
        }

        let orderDisplay = document.getElementById("orderItems");

        orderDisplay.innerHTML = "";

        cart.forEach(item => {
            orderDisplay.innerHTML += `
                <p>${item.name} - ${item.quantity} × ₹${item.price}</p>
            `;
        });

        let subtotal = calculateSubtotal();
        let finalTotal = subtotal + calculateGST(subtotal)
                         - calculateDiscount(subtotal);

        document.getElementById("orderTotal").innerText =
            "Total: ₹" + finalTotal.toFixed(2);

        document.getElementById("orderOutput").innerText =
            "Thank you, " + customerName +
            "! Your order has been placed successfully.";

        alert("Order placed successfully!");

        cart = [];
        updateCart();
    }
}
(function() {
    updateCart();
})();
document.addEventListener("cartUpdated", function() {
    console.log("Cart has been updated!");
});
const app = document.getElementById("typewriter");
const writer = new Typewriter(app, {
    loop: true
});
writer
    .typeString("Welcome to RGUKT Canteen!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Delicious Food Awaits You!")
    .pauseFor(1500)
    .deleteAll()
    .start();
 particlesJS("particles-js", {
    particles: {
        number: {
            value: 80
        },
        color: {
            value: ["#386641", "#8FAF65", "#DDE8C8", "#F4A261"]
        },
        size: {
            value: 6
        },
        opacity:{
            value:1
        }
    }
});
VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
    max: 25,
    speed: 400,
    glare: true,
    "max-glare": 0.5
});
gsap.from("#heading", {
    x: -200,
    duration: 2,
    opacity: 0
});
const foodCounter = new countUp.CountUp("foodCount", 5, {
    duration: 3
});
const hoursCounter = new countUp.CountUp("foodCount", 8, {
    duration: 3,
    suffix: " hrs"
});
const gstCounter = new countUp.CountUp("gstCount", 5, {
    duration: 3,
    suffix: "%"
});
foodCounter.start();
hoursCounter.start();
gstCounter.start();