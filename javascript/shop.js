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

    if (product.oldPrice > 0) {
        card.querySelector(".shop-price del").textContent = "$" + product.oldPrice.toLocaleString("en-US");
    }

    card.querySelector(".shop-price span").textContent = "$" + product.price.toLocaleString("en-US");
    shopContainer.appendChild(card);
}
