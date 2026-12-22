let allShopProducts = JSON.parse(localStorage.getItem("shopProducts"));
let shopContainer = document.getElementById("shop-products");
let template = document.getElementById("shop-template");

document.getElementById("product-count").textContent = allShopProducts.length;

for (let i = 0; i < allShopProducts.length; i++) {
    let product = allShopProducts[i];

    // Hər məhsul üçün HTML-dəki kartın bir nüsxəsini yaradırıq.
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

    let badge = card.querySelector(".badge");
    badge.textContent = product.badge;

    if (product.badge == "HOT") {
        badge.style.backgroundColor = "#EE5858";
    } else if (product.badge == "SALE") {
        badge.style.backgroundColor = "#2DB224";
    } else if (product.badge == "BEST DEALS") {
        badge.style.backgroundColor = "#2DA5F3";
    } else if (product.badge == "25% OFF") {
        badge.style.backgroundColor = "#EFD33D";
        badge.style.color = "black";
    } else {
        badge.hidden = true;
    }

    if (product.oldPrice > 0) {
        card.querySelector(".shop-price del").textContent = "$" + product.oldPrice.toLocaleString("en-US");
    }

    card.querySelector(".shop-price span").textContent = "$" + product.price.toLocaleString("en-US");
    shopContainer.appendChild(card);
}
