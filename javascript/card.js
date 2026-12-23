let cart = JSON.parse(localStorage.getItem("cart")) || [];
let allShopProducts = JSON.parse(localStorage.getItem("shopProducts"));
let cartItems = document.getElementById("cart-items");
let template = document.getElementById("cart-template");

let couponApplied = localStorage.getItem("cartCoupon") == "CLICON";
let cartStatus = document.getElementById("cart-status");
let couponStatus = document.getElementById("coupon-status");

function money(price) {
    return "$" + price.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(price) ? 0 : 2, maximumFractionDigits: 2 });
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartDot();
    showCart();
}

function showCart() {
    cartItems.innerHTML = "";
    cartStatus.textContent = "";
    let subtotal = 0;
    let discount = 0;

    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];

        // Səbətdəki id ilə məhsulun adını, şəklini və qiymətini tapırıq.
        let product = allShopProducts.find(function (product) {
            return product.id == item.id;
        });

        if (!product) {
            continue;
        }

        // Bir məhsulun məbləği = qiymət × say
        let lineTotal = product.price * item.quantity;
        // Köhnə qiymət yoxdursa, məhsulun endirimi sıfırdır.
        if (product.oldPrice > product.price) {
            subtotal += product.oldPrice * item.quantity;
            discount += (product.oldPrice - product.price) * item.quantity;
        } else {
            subtotal += lineTotal;
        }

        let row = template.content.cloneNode(true);
        row.querySelector("img").src = product.image;
        row.querySelector(".cart-name").textContent = product.name;
        if (product.oldPrice > product.price) {
            row.querySelector(".previous-price").textContent = money(product.oldPrice);
        }
        row.querySelector(".unit-price").textContent = money(product.price);
        row.querySelector(".amount").textContent = String(item.quantity).padStart(2, "0");
        row.querySelector(".line-total").textContent = money(lineTotal);

        row.querySelector(".plus").onclick = function () {
            item.quantity++;
            saveCart();
        };

        let minus = row.querySelector(".minus");
        minus.disabled = item.quantity == 1;
        minus.onclick = function () {
            item.quantity--;
            saveCart();
        };

        row.querySelector(".remove").onclick = function () {
            cart.splice(i, 1);
            saveCart();
        };

        cartItems.appendChild(row);
    }

    let empty = cartItems.children.length == 0;
    document.getElementById("empty-cart").hidden = !empty;
    document.getElementById("checkout").disabled = empty;
    document.querySelector("#coupon button").disabled = empty;

    if (empty) {
        couponApplied = false;
        localStorage.removeItem("cartCoupon");
        couponStatus.textContent = "";
    }

    // Kupon endirimi satış qiymətinə tətbiq olunur.
    let saleTotal = subtotal - discount;
    let couponDiscount = 0;
    if (couponApplied) {
        couponDiscount = Math.round(saleTotal * 0.075 * 100) / 100;
        couponStatus.textContent = "CLICON applied (7.5% off)";
    }

    // Vergi bütün səbət üçün yalnız bir dəfə əlavə olunur.
    let tax = 0;
    if (!empty) {
        tax = 61.99;
    }

    let total = saleTotal - couponDiscount + tax;
    let couponRow = document.getElementById("coupon-row");

    if (couponApplied) {
        couponRow.style.display = "flex";
    } else {
        couponRow.style.display = "none";
    }

    document.getElementById("coupon-discount").textContent = money(couponDiscount);
    document.getElementById("subtotal").textContent = money(subtotal);
    document.getElementById("discount").textContent = money(discount);
    document.getElementById("tax").textContent = money(tax);
    document.getElementById("total").textContent = money(total) + " USD";
}

document.getElementById("coupon").onsubmit = function (event) {
    event.preventDefault();
    let code = document.getElementById("coupon-code").value.trim().toUpperCase();

    if (code == "CLICON") {
        couponApplied = true;
        localStorage.setItem("cartCoupon", code);
        showCart();
    } else {
        couponStatus.textContent = "Invalid coupon code.";
    }
};

document.getElementById("update-cart").onclick = function () {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    showCart();
    cartStatus.textContent = "Cart updated.";
};

document.getElementById("checkout").onclick = function () {
    let total = document.getElementById("total").textContent;
    alert("Order total: " + total + "\nDemo checkout. No payment will be taken.");
};

showCart();
