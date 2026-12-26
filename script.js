console.log("Welcome to Interactive JavaScript Lab!");
alert("Welcome to Interactive JavaScript Lab!");
var studentName = "Renuka";
let subject = "JavaScript";
const college = "RGUKT Nuzvid";
console.log("Student Name:", studentName);
console.log("Subject:", subject);
console.log("College:", college);
function showMessage() {
    alert("Welcome! Let's learn JavaScript together!");
}
function showScope() {
    let globalMessage = college;
    let functionSubject = "JavaScript";
    let topic;
    {
        let blockTopic = "Variables and Scope";
        topic = blockTopic;
    }
    function innerFunction() {
        return "College: " + globalMessage +
               "<br>Subject: " + functionSubject;
    }
    document.getElementById("scopeOutput").innerHTML =
        "<p><b>Global Scope:</b> " + globalMessage + "</p>" +
        "<p><b>Function Scope:</b> " + functionSubject + "</p>" +
        "<p><b>Block Scope:</b> " + topic + "</p>" +
        "<p><b>Lexical Scope:</b><br>" + innerFunction() + "</p>";
}
function showFunctions(){
    function add(a,b){
        return a+b;
    }
let result = add(10,20);
document.getElementById("functionOutput").innerHTML= "<p>Function Declaration Output:</p>" +result;
}
function runVariables() {
    var name = "Renuka";
    name = "Student";

    let age = 20;
    age = 21;

    const college = "RGUKT Nuzvid";

    document.getElementById("variableOutput").innerHTML =
        "Name: " + name + "<br>" +
        "Age: " + age + "<br>" +
        "College: " + college;
}
document.getElementById("mouseBtn").addEventListener("click", function() {
    document.getElementById("mouseOutput").innerHTML =
        "Button clicked successfully!";
});
document.getElementById("keyboardInput").addEventListener("keydown", function(event) {
    document.getElementById("keyboardOutput").innerHTML =
        "You pressed: " + event.key;
});
document.getElementById("eventForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("studentInput").value;

    document.getElementById("formOutput").innerHTML =
        "Welcome, " + name + "!";
});
window.addEventListener("resize", function() {
    document.getElementById("windowOutput").innerHTML =
        "Window width: " + window.innerWidth + "px";
});
function inlineTrigger() {
    document.getElementById("inlineOutput").innerHTML =
        "Inline event executed!";
}
document.getElementById("domButton").onclick = function() {
    document.getElementById("domOutput").innerHTML =
        "DOM property event executed!";
};
let addButton = document.getElementById("addButton");

function addMessage() {
    document.getElementById("addOutput").innerHTML =
        "Event listener added successfully!";
}

addButton.addEventListener("click", addMessage);
document.getElementById("removeButton").addEventListener("click", function() {
    addButton.removeEventListener("click", addMessage);

    document.getElementById("addOutput").innerHTML =
        "Event listener removed!";
});
document.getElementById("originalButton").addEventListener("click", function() {
    document.getElementById("clickOutput").innerHTML =
        "Original button was clicked!";
});
function triggerClick() {
    document.getElementById("originalButton").click();
}
// Alert Box
function showAlert() {
    alert("Welcome to Campus Canteen!");
}

// Confirm Box
function showConfirm() {
    let result = confirm("Do you want to place an order?");

    if (result) {
        document.getElementById("confirmOutput").innerHTML =
            "You confirmed the order!";
    } else {
        document.getElementById("confirmOutput").innerHTML =
            "You cancelled the order.";
    }
}

// Prompt Box
function showPrompt() {
    let name = prompt("Enter your name:");

    if (name === null) {
        document.getElementById("promptOutput").innerHTML =
            "You cancelled the prompt.";
    } else if (name.trim() === "") {
        document.getElementById("promptOutput").innerHTML =
            "You did not enter a name.";
    } else {
        document.getElementById("promptOutput").innerHTML =
            "Welcome, " + name + "!";
    }
}
// Shopping Cart
let cart = [];

function addToCart(foodName, price) {

    let existingItem = cart.find(item => item.name === foodName);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: foodName,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}
function displayCart() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach(function(item) {

        cartItems.innerHTML +=
            "<p>" + item.name +
            " - ₹" + item.price +
            " × " + item.quantity +
            "</p>";
    });
}
function displayCart() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
        return;
    }

    cart.forEach(function(item, index) {

        cartItems.innerHTML += `
            <div class="cart-item">

                <h4>${item.name}</h4>

                <p>Price: ₹${item.price}</p>

                <p>Quantity: ${item.quantity}</p>

                <button onclick="changeQuantity(${index}, 1)">+</button>

                <button onclick="changeQuantity(${index}, -1)">-</button>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>

            </div>
        `;
            calculateBill();
    });
}
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}
function removeFromCart(index) {

    cart.splice(index, 1);

    displayCart();
}
function calculateBill() {

    let subtotal = 0;

    cart.forEach(function(item) {
        subtotal += item.price * item.quantity;
    });

    let gst = subtotal * 0.05;

    let discount = 0;

    if (subtotal >= 500) {
        discount = subtotal * 0.10;
    }

    let finalAmount = subtotal + gst - discount;

    document.getElementById("subtotal").innerHTML =
        "Subtotal: ₹" + subtotal.toFixed(2);

    document.getElementById("gst").innerHTML =
        "GST (5%): ₹" + gst.toFixed(2);

    document.getElementById("discount").innerHTML =
        "Discount: ₹" + discount.toFixed(2);

    document.getElementById("finalTotal").innerHTML =
        "Final Total: ₹" + finalAmount.toFixed(2);
}
function placeOrder() {

    if (cart.length === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    let total = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });

    let gst = total * 0.05;

    let discount = 0;

    if (total >= 500) {
        discount = total * 0.10;
    }

    let finalAmount = total + gst - discount;

    alert("Your order has been placed successfully!");

    document.getElementById("orderOutput").innerHTML =
        "Order Confirmed!<br>" +
        "Total Amount: ₹" + finalAmount.toFixed(2);

    cart = [];

    displayCart();
}
function toggleExplore(sectionId) {
    let content = document.getElementById(sectionId);

    if (content.hidden) {
        content.hidden = false;
    } else {
        content.hidden = true;
    }
}

function showFunctionDeclaration() {
    function greet() {
        return "Hello, JavaScript!";
    }

    document.getElementById("declarationOutput").innerHTML =
        greet();
}
function showFunctionExpression() {
    const welcome = function() {
        return "Welcome to JavaScript!";
    };
    document.getElementById("expressionOutput").innerHTML =
        welcome();
}
function showArrowFunction() {
    const add = (a, b) => a + b;

    document.getElementById("arrowOutput").innerHTML =
        "Addition: " + add(10, 20);
}
function showAnonymousFunction() {
    setTimeout(function() {
        document.getElementById("anonymousOutput").innerHTML =
            "Anonymous function executed!";
    }, 500);
}
function showIIFE() {
    (function() {
        document.getElementById("iifeOutput").innerHTML =
            "IIFE executed immediately!";
    })();
}
