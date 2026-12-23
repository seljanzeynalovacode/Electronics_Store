let allProducts = JSON.parse(localStorage.getItem("products"));

let flashSale = document.getElementById("flash-sale");
let bestSellers = document.getElementById("best-sellers");
let topRated = document.getElementById("top-rated");
let newArrival = document.getElementById("new-arrival");


for (let i = 0; i < allProducts.length; i++) {

    let product = allProducts[i];

    let card = `
        <div class = "product-card">

            <img src = "${product.image}" alt = "${product.name}">

            <div>
                <p class = "product-name">${product.name}</p>
                <p class = "product-price">$${product.price}</p>
            </div>

        </div>
    `;

    if (product.section == "flash-sale") {
        flashSale.innerHTML += card;
    }

    if (product.section == "best-sellers") {
        bestSellers.innerHTML += card;
    }

    if (product.section == "top-rated") {
        topRated.innerHTML += card;
    }

    if (product.section == "new-arrival") {
        newArrival.innerHTML += card;
    }

}
