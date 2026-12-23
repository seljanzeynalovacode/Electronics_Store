// localStorage-dan mətn alırıq. JSON.parse mətni yenidən siyahıya çevirir.
let savedShopProducts = localStorage.getItem("shopProducts");
let allShopProducts = JSON.parse(savedShopProducts);
let shopContainer = document.getElementById("shop-products");

// Sözü götürürük və növbəti dəfə qalmasın deyə yaddaşdan silirik.
let search = localStorage.getItem("shopSearch");
localStorage.removeItem("shopSearch");

if (search == null) {
    search = "";
}

// Məsələn, "  Samsung  " yazılıbsa, kənardakı boşluqları silirik.
search = search.trim();
let searchInput = document.getElementById("search");
searchInput.value = search;

// Sözü və məhsulun adını kiçik hərflərlə müqayisə edirik.
search = search.toLowerCase();
let count = 0;

for (let i = 0; i < allShopProducts.length; i++) {
    let product = allShopProducts[i];
    let productName = product.name.toLowerCase();

    // Axtarış boşdursa, bütün məhsulları göstəririk.
    if (search == "") {
        showProduct(product);
        count = count + 1;
    } else {
        // Məsələn, "samsung galaxy" adında "samsung" sözü varmı?
        let found = productName.includes(search);

        if (found == true) {
            showProduct(product);
            count = count + 1;
        }
    }
}

document.getElementById("product-count").textContent = count;

if (count == 0) {
    shopContainer.textContent = "No products found. Try another name.";
}

// Bir məhsulu ekranda göstəririk.
function showProduct(product) {
    let id = Number(product.id);
    let reviews = Number(product.reviews);

    // Hər kartda 5 ulduz var. Reytinq 4 olsa, ilk 4 ulduz dolu olur.
    let stars = "";

    for (let i = 1; i <= 5; i++) {
        if (i <= product.rating) {
            stars += '<img src="../assets/icons/star.svg" alt="">';
        } else {
            stars += '<img src="../assets/icons/empty-star.svg" alt="">';
        }
    }

    // toLocaleString qiyməti 1500 əvəzinə 1,500 kimi göstərir.
    let price = product.price.toLocaleString("en-US");
    let oldPrice = "";

    if (product.oldPrice > 0) {
        oldPrice = "$" + product.oldPrice.toLocaleString("en-US");
    }

    let card = `
        <div class="shop-card">
            <div class="image-box">
                <img class="shop-image" id="image-${id}" alt="">
                <button class="cart-hover" onclick="addToCart(${id})" aria-label="Add to cart">
                    <img src="../assets/icons/cart.svg" alt="">
                </button>
            </div>

            <div class="shop-rating">
                <div class="stars">${stars}</div>
                <span class="reviews">(${reviews})</span>
            </div>

            <p class="shop-name" id="name-${id}"></p>
            <p class="shop-price">
                <del>${oldPrice}</del>
                <span>$${price}</span>
            </p>
        </div>
    `;

    shopContainer.innerHTML += card;

    // Hər kartın öz şəkli və adı var. Məsələn, image-1 və name-1.
    let image = document.getElementById("image-" + id);
    image.src = product.image;
    image.alt = product.name;
    document.getElementById("name-" + id).textContent = product.name;
}

function addToCart(id) {
    let cart = getCart();

    // Əvvəlcə səbətdəki məhsulları bir-bir yoxlayırıq.
    let found = false;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id == id) {
            cart[i].quantity = cart[i].quantity + 1;
            found = true;
        }
    }

    // Məhsul səbətdə yoxdursa, onu 1 ədəd əlavə edirik.
    if (found == false) {
        let newItem = {
            id: id,
            quantity: 1
        };

        // push yeni məhsulu siyahının sonuna əlavə edir.
        cart.push(newItem);
    }

    let cartText = JSON.stringify(cart);
    localStorage.setItem("cart", cartText);
    updateCartCount();

    // Məhsul əlavə ediləndə səbətə keçid göstəririk.
    document.getElementById("message-box").innerHTML = `
        <a id="cart-message" href="card.html">Added to cart · View cart →</a>
    `;
}
