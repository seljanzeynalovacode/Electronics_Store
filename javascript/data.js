let products = [
    {
        id: 1,
        name: "Bose Sport Earbuds Wireless",
        price: 1500,
        image: "../assets/images/bose sport.svg",
        section: "flash-sale"
    },
    {
        id: 2,
        name: "Simple Mobile 4G LTE Smartphone",
        price: 1500,
        image: "../assets/images/simplemobile.svg",
        section: "flash-sale"
    },
    {
        id: 3,
        name: "4K UHD LED Smart TV",
        price: 1500,
        image: "../assets/images/4kUHD.svg",
        section: "flash-sale"
    },
    {
        id: 4,
        name: "Samsung Galaxy S21 5G",
        price: 1500,
        image: "../assets/images/samsungEl.svg",
        section: "best-sellers"
    },
    {
        id: 5,
        name: "Simple Mobile 5G LTE Galaxy",
        price: 1500,
        image: "../assets/images/mobile5G.svg",
        section: "best-sellers"
    },
    {
        id: 6,
        name: "Sony High Zoom Camera",
        price: 1500,
        image: "../assets/images/sony.svg",
        section: "best-sellers"
    },
    {
        id: 7,
        name: "Portable Washing Machine",
        price: 1500,
        image: "../assets/images/portable.svg",
        section: "top-rated"
    },
    {
        id: 8,
        name: "Sony DSC High Zoom Camera",
        price: 1500,
        image: "../assets/images/sonydron.svg",
        section: "top-rated"
    },
    {
        id: 9,
        name: "Dell All-in-One Computer Monitor",
        price: 1500,
        image: "../assets/images/dell.svg",
        section: "top-rated"
    },
    {
        id: 10,
        name: "TOZO T6 True Wireless Earbuds",
        price: 1500,
        image: "../assets/images/tozo.svg",
        section: "new-arrival"
    },
    {
        id: 11,
        name: "JBL FLIP 4 Waterproof Speaker",
        price: 1500,
        image: "../assets/images/jbl.svg",
        section: "new-arrival"
    },
    {
        id: 12,
        name: "Wyze Cam Pan 1080p",
        price: 1500,
        image: "../assets/images/wyze.svg",
        section: "new-arrival"
    }
];

if (localStorage.getItem("products") == null) {
    localStorage.setItem("products", JSON.stringify(products));
}

let shopProducts = [
    {
        id: 1,
        name: "TOZO T6 True Wireless Earbuds Bluetooth Headphones",
        price: 70,
        oldPrice: 0,
        rating: 5,
        reviews: 738,
        badge: "HOT",
        image: "../assets/images/shop1.svg"
    },
    {
        id: 2,
        name: "Samsung Electronics Samsung Galaxy S21 5G",
        price: 2300,
        oldPrice: 0,
        rating: 5,
        reviews: 536,
        badge: "",
        image: "../assets/images/shop2.svg"
    },
    {
        id: 3,
        name: "Amazon Basics High-Speed HDMI Cable",
        price: 360,
        oldPrice: 0,
        rating: 5,
        reviews: 423,
        badge: "BEST DEALS",
        image: "../assets/images/shop3.svg"
    },
    {
        id: 4,
        name: "Portable Washing Machine, 11lbs Capacity Model",
        price: 80,
        oldPrice: 0,
        rating: 4,
        reviews: 816,
        badge: "",
        image: "../assets/images/shop4.svg"
    },
    {
        id: 5,
        name: "Wired Over-Ear Gaming Headphones with USB",
        price: 1500,
        oldPrice: 0,
        rating: 5,
        reviews: 647,
        badge: "",
        image: "../assets/images/shop5.svg"
    },
    {
        id: 6,
        name: "Polaroid 57-Inch Photo Video Tripod with Deluxe Tripod Case",
        price: 1200,
        oldPrice: 1600,
        rating: 4,
        reviews: 877,
        badge: "25% OFF",
        image: "../assets/images/shop6.svg"
    },
    {
        id: 7,
        name: "Dell Optiplex 7000x7480 All-in-One Computer Monitor",
        price: 250,
        oldPrice: 0,
        rating: 5,
        reviews: 426,
        badge: "",
        image: "../assets/images/shop7.svg"
    },
    {
        id: 8,
        name: "4K UHD LED Smart TV with Chromecast Built-in",
        price: 220,
        oldPrice: 0,
        rating: 5,
        reviews: 583,
        badge: "SALE",
        image: "../assets/images/shop8.svg"
    },
    {
        id: 9,
        name: "Amazon Basics High-Speed HDMI Cable",
        price: 360,
        oldPrice: 0,
        rating: 4,
        reviews: 994,
        badge: "BEST DEALS",
        image: "../assets/images/shop9.svg"
    },
    {
        id: 10,
        name: "Portable Washing Machine, 11lbs Capacity Model",
        price: 80,
        oldPrice: 0,
        rating: 5,
        reviews: 796,
        badge: "",
        image: "../assets/images/shop4.svg"
    },
    {
        id: 11,
        name: "TOZO T6 True Wireless Earbuds Bluetooth Headphones",
        price: 70,
        oldPrice: 0,
        rating: 5,
        reviews: 808,
        badge: "HOT",
        image: "../assets/images/shop11.svg"
    },
    {
        id: 12,
        name: "Dell Optiplex 7000x7480 All-in-One Computer Monitor",
        price: 250,
        oldPrice: 0,
        rating: 5,
        reviews: 468,
        badge: "",
        image: "../assets/images/shop12.svg"
    },
    {
        id: 13,
        name: "Samsung Electronics Samsung Galaxy S21 5G",
        price: 2300,
        oldPrice: 0,
        rating: 4,
        reviews: 740,
        badge: "",
        image: "../assets/images/shop13.svg"
    },
    {
        id: 14,
        name: "4K UHD LED Smart TV with Chromecast Built-in",
        price: 220,
        oldPrice: 0,
        rating: 4,
        reviews: 559,
        badge: "SALE",
        image: "../assets/images/shop14.svg"
    },
    {
        id: 15,
        name: "Wired Over-Ear Gaming Headphones with USB",
        price: 1500,
        oldPrice: 0,
        rating: 5,
        reviews: 636,
        badge: "",
        image: "../assets/images/shop15.svg"
    },
    {
        id: 16,
        name: "Polaroid 57-Inch Photo Video Tripod with Deluxe Tripod Case",
        price: 1200,
        oldPrice: 1600,
        rating: 4,
        reviews: 423,
        badge: "25% OFF",
        image: "../assets/images/shop16.svg"
    },
    {
        id: 17,
        name: "TOZO T6 True Wireless Earbuds Bluetooth Headphones",
        price: 70,
        oldPrice: 75,
        rating: 5,
        reviews: 738,
        badge: "HOT",
        image: "../assets/images/shop17.svg"
    },
    {
        id: 18,
        name: "Samsung Electronics Samsung Galaxy S21 5G",
        price: 2300,
        oldPrice: 0,
        rating: 5,
        reviews: 536,
        badge: "",
        image: "../assets/images/shop2.svg"
    },
    {
        id: 19,
        name: "Amazon Basics High-Speed HDMI Cable",
        price: 360,
        oldPrice: 0,
        rating: 5,
        reviews: 423,
        badge: "BEST DEALS",
        image: "../assets/images/shop19.svg"
    },
    {
        id: 20,
        name: "Portable Washing Machine, 11lbs Capacity Model",
        price: 80,
        oldPrice: 0,
        rating: 4,
        reviews: 816,
        badge: "",
        image: "../assets/images/shop4.svg"
    },
    {
        id: 21,
        name: "Amazon Basics High-Speed HDMI Cable",
        price: 360,
        oldPrice: 0,
        rating: 4,
        reviews: 994,
        badge: "BEST DEALS",
        image: "../assets/images/shop21.svg"
    },
    {
        id: 22,
        name: "Dell Optiplex 7000x7480 All-in-One Computer Monitor",
        price: 250,
        oldPrice: 0,
        rating: 5,
        reviews: 402,
        badge: "",
        image: "../assets/images/shop22.svg"
    },
    {
        id: 23,
        name: "Portable Washing Machine, 11lbs Capacity Model",
        price: 80,
        oldPrice: 124,
        rating: 5,
        reviews: 798,
        badge: "",
        image: "../assets/images/shop23.svg"
    },
    {
        id: 24,
        name: "TOZO T6 True Wireless Earbuds Bluetooth Headphones",
        price: 70,
        oldPrice: 0,
        rating: 5,
        reviews: 600,
        badge: "HOT",
        image: "../assets/images/shop24.svg"
    }
];

// Verilən siyahıda id-si uyğun gələn məhsulu tapırıq.
function findProductById(list, id) {
    for (let i = 0; i < list.length; i++) {
        if (list[i].id == id) {
            return list[i];
        }
    }

    // Məhsul tapılmadı.
    return null;
}

if (localStorage.getItem("shopProducts") == null) {
    localStorage.setItem("shopProducts", JSON.stringify(shopProducts));
} else {
    let savedText = localStorage.getItem("shopProducts");
    let savedProducts = JSON.parse(savedText);

    // Yaddaşdakı məhsulların şəkil yollarını yeniləyirik.
    for (let i = 0; i < savedProducts.length; i++) {
        let productId = savedProducts[i].id;
        let product = findProductById(shopProducts, productId);

        if (product != null) {
            savedProducts[i].image = product.image;
        }
    }

    let updatedText = JSON.stringify(savedProducts);
    localStorage.setItem("shopProducts", updatedText);
}

// Səbət hələ yaradılmayıbsa, boş siyahı qaytarırıq.
function getCart() {
    let saved = localStorage.getItem("cart");

    if (saved == null) {
        return [];
    }

    return JSON.parse(saved);
}

// Bütün məhsulların sayını toplayırıq.
function updateCartCount() {
    let items = getCart();
    let count = 0;

    for (let i = 0; i < items.length; i++) {
        count = count + items[i].quantity;
    }

    let cartCount = document.getElementById("cart-count");
    cartCount.textContent = count;
    if (count == 0) {
        cartCount.hidden = true;
    } else {
        cartCount.hidden = false;
    }
}

// Səhifə açılanda və ya başqa səhifədə səbət dəyişəndə sayı yeniləyirik.
window.onpageshow = updateCartCount;
window.onstorage = updateCartCount;

// Form göndəriləndə axtarış sözünü yadda saxlayırıq.
function saveSearch() {
    let input = document.getElementById("search");
    let word = input.value;
    localStorage.setItem("shopSearch", word);
}
