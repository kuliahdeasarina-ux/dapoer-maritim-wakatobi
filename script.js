// ==========================
// DATA KERANJANG
// ==========================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==========================
// SAAT WEBSITE DIBUKA
// ==========================

window.onload = function () {
    updateCart();
};

// ==========================
// BUKA / TUTUP CART
// ==========================

function toggleCart() {
    document
        .getElementById("cartPanel")
        .classList.toggle("active");
}

// ==========================
// TAMBAH KE KERANJANG
// ==========================

function addToCart(name, price) {

    const existingItem = cart.find(
        item => item.name === name
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    saveCart();
    updateCart();

}

// ==========================
// TAMBAH JUMLAH
// ==========================

function increaseQuantity(index) {

    cart[index].quantity++;

    saveCart();
    updateCart();

}

// ==========================
// KURANG JUMLAH
// ==========================

function decreaseQuantity(index) {

    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    updateCart();

}

// ==========================
// SIMPAN LOCAL STORAGE
// ==========================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}

// ==========================
// UPDATE TAMPILAN CART
// ==========================

function updateCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartTotal =
        document.getElementById("cart-total");

    const cartCount =
        document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;
    let totalItems = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        totalItems += item.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <div>

                <strong>${item.name}</strong>

                <br>

                Rp ${item.price.toLocaleString("id-ID")}

            </div>

            <div>

                <button onclick="decreaseQuantity(${index})">
                    -
                </button>

                <span style="margin:0 10px;">
                    ${item.quantity}
                </span>

                <button onclick="increaseQuantity(${index})">
                    +
                </button>

            </div>

        </div>

        `;

    });

    cartTotal.innerText =
        "Rp " + total.toLocaleString("id-ID");

    cartCount.innerText = totalItems;

}

// ==========================
// FILTER MENU
// ==========================

function filterMenu(category) {

    const cards =
        document.querySelectorAll(".menu-card");

    cards.forEach(card => {

        if (
            category === "all" ||
            card.classList.contains(category)
        ) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}

// ==========================
// SEARCH MENU
// ==========================

function searchMenu() {

    const input =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    const cards =
        document.querySelectorAll(".menu-card");

    cards.forEach(card => {

        const title =
            card.querySelector("h3")
            .innerText
            .toLowerCase();

        if (
            title.includes(input)
        ) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}

// ==========================
// CHECKOUT WHATSAPP
// ==========================

function checkoutWhatsApp() {

    if (cart.length === 0) {

        alert(
            "Keranjang masih kosong!"
        );

        return;

    }

    let message =
        "Halo Dapoer Maritim Wakatobi%0A%0A";

    message +=
        "Saya ingin memesan:%0A%0A";

    let total = 0;

    cart.forEach(item => {

        message +=
            `• ${item.name} x${item.quantity}%0A`;

        total +=
            item.price * item.quantity;

    });

    message +=
        `%0A--------------------%0A`;

    message +=
        `Total : Rp ${total.toLocaleString("id-ID")}%0A`;

    message +=
        `%0ATerima kasih.`;

    // GANTI DENGAN NOMOR RESTORAN
    const nomorWA = "+6285398932325";

    const url =
        `https://wa.me/${nomorWA}?text=${message}`;

    window.open(
        url,
        "_blank"
    );

}

// ==========================
// TUTUP CART SAAT KLIK LUAR
// ==========================

document.addEventListener(
    "click",
    function(event){

        const cartPanel =
            document.getElementById(
                "cartPanel"
            );

        const cartIcon =
            document.querySelector(
                ".cart-icon"
            );

        if(
            !cartPanel.contains(event.target) &&
            !cartIcon.contains(event.target)
        ){

            cartPanel.classList.remove(
                "active"
            );

        }

    }
);