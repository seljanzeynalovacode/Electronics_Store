let allShopProducts = JSON.parse(localStorage.getItem("shopProducts"));
let shopContainer = document.getElementById("shop-products");
let template = document.getElementById("shop-template");

document.getElementById("product-count").textContent = allShopProducts.length;

for (let i = 0; i < allShopProducts.length; i++) {
    let product = allShopProducts[i];

    
    let card = template.content.cloneNode(true);

    let image = card.querySelector(".shop-image");
    image.src = product.image;
    image.alt = product.name;

    card.querySelector(".shop-name").textContent = product.name;
    card.querySelector(".reviews").textContent = "(" + product.reviews + ")";

    let stars = card.querySelector(".stars");

    for (let j = 0; j < 5; j++) {
        if (j < product.rating) {
            stars.innerHTML += '<img src="../assets/icons/star.svg" alt="">';
        } else {
            stars.innerHTML += '<img src="../assets/icons/empty-star.svg" alt="">';
        }
    }

    if (product.oldPrice > 0) {
        card.querySelector(".shop-price del").textContent = "$" + product.oldPrice.toLocaleString("en-US");
    }

    card.querySelector(".shop-price span").textContent = "$" + product.price.toLocaleString("en-US");
    let button = card.querySelector(".cart-hover");
    button.onclick = function () {
        addToCart(product.id);
    };

    shopContainer.appendChild(card);
}

let message = document.getElementById("cart-message");
let messageTimer;

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let found = false;

    // Məhsul səbətdə varsa, yalnız sayını artırırıq.
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id == id) {
            cart[i].quantity++;
            found = true;
            break;
        }
    }

    if (!found) {
        cart.push({ id: id, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartDot();

    message.hidden = false;
    clearTimeout(messageTimer);
    messageTimer = setTimeout(function () {
        message.hidden = true;
    }, 3000);
}
