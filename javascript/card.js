let cart = getCart();
// localStorage-dan mətn alırıq. JSON.parse mətni yenidən siyahıya çevirir.
let savedShopProducts = localStorage.getItem("shopProducts");
let allShopProducts = JSON.parse(savedShopProducts);
let cartItems = document.getElementById("cart-items");

let cartStatus = document.getElementById("cart-status");


// Burada funksiya adından sonra () yazmırıq.
// Funksiya səhifə açılanda yox, düyməyə basanda işləyəcək.
document.getElementById("update-cart").onclick = updateCart;
document.getElementById("checkout").onclick = checkout;

// Səhifə açılanda səbəti göstəririk.
showCart();

// Hər məhsulun qiymətini və endirimini sayına vururuq.
function showCart() {
    cartItems.innerHTML = "";
    cartStatus.textContent = "";

    let subtotal = 0;
    let discount = 0;

    for (let i = 0; i < cart.length; i++) {
        // Məsələn, səbətdə id = 5 və quantity = 2 saxlanılıb.
        let productId = cart[i].id;
        let quantity = cart[i].quantity;

        // data.js-dəki funksiya həmin id ilə məhsulu tapır.
        let product = findProductById(allShopProducts, productId);

        if (product != null) {
            let price = product.price;
            let oldPrice = product.oldPrice;

            // 2 ədəd məhsulun hər biri $70 olsa, məbləğ $140 edir.
            let lineTotal = price * quantity;

            if (oldPrice > price) {
                // Köhnə qiymət $75 olsa, bir məhsulun endirimi $5 edir.
                let discountForOne = oldPrice - price;
                let rowDiscount = discountForOne * quantity;
                let oldTotal = oldPrice * quantity;

                subtotal = subtotal + oldTotal;
                discount = discount + rowDiscount;
            } else {
                // Endirim yoxdursa, yalnız satış qiymətini əlavə edirik.
                subtotal = subtotal + lineTotal;
            }

            showCartRow(i, product, lineTotal);
        }
    }

    showTotals(subtotal, discount);
}

function saveCart() {
    // Səbəti mətnə çevirib yadda saxlayırıq.
    let cartText = JSON.stringify(cart);
    localStorage.setItem("cart", cartText);

    // Yuxarıdakı sayı və səbətdəki məhsulları yeniləyirik.
    updateCartCount();
    showCart();
}

// i məhsulun səbətdəki yeridir. Birinci məhsul üçün i = 0 olur.
function increase(i) {
    cart[i].quantity = cart[i].quantity + 1;
    saveCart();
}

function decrease(i) {
    if (cart[i].quantity > 1) {
        cart[i].quantity = cart[i].quantity - 1;
        saveCart();
    }
}

function removeProduct(i) {
    // i nömrəli yerdən 1 məhsul silirik.
    cart.splice(i, 1);
    saveCart();
}

// Vergi və yekun məbləğ
function showTotals(subtotal, discount) {
    let tax = 0;
    let saleTotal = subtotal - discount;

    let emptyMessage = document.getElementById("empty-cart");
    let checkoutButton = document.getElementById("checkout");

    // Səbətdə heç bir sətir yoxdursa, ödəniş düyməsini söndürürük.
    let rowCount = cartItems.children.length;

    if (rowCount == 0) {
        emptyMessage.hidden = false;
        checkoutButton.disabled = true;
    } else {
        emptyMessage.hidden = true;
        checkoutButton.disabled = false;
        tax = 61.99;
    }

    let total = saleTotal + tax;

    document.getElementById("subtotal").textContent = money(subtotal);
    document.getElementById("discount").textContent = money(discount);
    document.getElementById("tax").textContent = money(tax);
    document.getElementById("total").textContent = money(total) + " USD";
}

// Səbətin yaddaşdakı son vəziyyətini göstəririk.
function updateCart() {
    cart = getCart();
    showCart();
    cartStatus.textContent = "Cart updated.";
}

// Yalnız yekun məbləği göstəririk.
function checkout() {
    let total = document.getElementById("total").textContent;
    alert("Order total: " + total + "\nDemo checkout. No payment will be taken.");
}

// Məbləği ekranda $1,200 və ya $61.99 formasında göstəririk.
function money(price) {
    // Number.isInteger yoxlayır ki, məbləğ tam ədəddirmi.
    if (Number.isInteger(price)) {
        let wholePrice = price.toLocaleString("en-US");
        return "$" + wholePrice;
    } else {
        // Qəpik varsa, nöqtədən sonra iki rəqəm göstəririk.
        let decimalPrice = price.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
        return "$" + decimalPrice;
    }
}

// Səbətdə bir məhsulun şəklini, adını, sayını və düymələrini göstəririk.
function showCartRow(i, product, lineTotal) {
    let quantity = cart[i].quantity;
    let priceText = money(product.price);
    let totalText = money(lineTotal);
    let oldPrice = "";

    if (product.oldPrice > product.price) {
        oldPrice = money(product.oldPrice);
    }

    let minusDisabled = "";
    if (quantity == 1) {
        minusDisabled = "disabled";
    }

    // Məsələn, 3 əvəzinə 03 göstəririk.
    let quantityText = quantity;
    if (quantity < 10) {
        quantityText = "0" + quantity;
    }

    let row = `
        <div class="cart-row">
            <div class="cart-product">
                <button class="remove" onclick="removeProduct(${i})" aria-label="Remove product">×</button>
                <img id="image-${i}" alt="">
                <span class="cart-name" id="name-${i}"></span>
            </div>

            <div>
                <del class="previous-price">${oldPrice}</del>
                <span class="unit-price">${priceText}</span>
            </div>

            <div class="quantity">
                <button class="minus" onclick="decrease(${i})" ${minusDisabled} aria-label="Decrease quantity">−</button>
                <span class="amount">${quantityText}</span>
                <button class="plus" onclick="increase(${i})" aria-label="Increase quantity">+</button>
            </div>

            <b class="line-total">${totalText}</b>
        </div>
    `;

    cartItems.innerHTML += row;

    document.getElementById("image-" + i).src = product.image;
    document.getElementById("name-" + i).textContent = product.name;
}
