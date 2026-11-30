
document.addEventListener("DOMContentLoaded", () => {

    // PRODUCT DATABASE
    const products = [
        { id: 1, name: "Smartphone", price: 25000 },
        { id: 2, name: "Travel Backpack", price: 3500 },
        { id: 3, name: "Local Honey", price: 1200 },
        { id: 4, name: "Casual Shoes", price: 4000 }
    ];

    // LOAD CART
    let cart = [];

    try {
        cart = JSON.parse(localStorage.getItem("gb_cart")) || [];
        if (!Array.isArray(cart)) cart = [];
    } catch (error) {
        cart = [];
    }

    // SAVE CART
    function saveCart() {
        localStorage.setItem("gb_cart", JSON.stringify(cart));
    }

    // CART COUNT
    function getCartCount() {
        return cart.reduce(
            (total, item) => total + (Number(item.quantity) || 0),
            0
        );
    }

    // UPDATE CART DISPLAY
    function updateCart() {

        saveCart();

        const label = document.querySelector("#bottomCartLabel");

        if (label) {
            const count = getCartCount();
            label.textContent = count > 0
                ? `Cart (${count})`
                : "Cart";
        }

        document.querySelectorAll(".cart-count").forEach(element => {
            element.textContent = getCartCount();
        });
    }

    // ADD TO CART
    function addToCart(product) {

        const existing = cart.find(item => item.id === product.id);

        if (existing) {
            existing.quantity = (Number(existing.quantity) || 0) + 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        updateCart();
    }

    // ADD BUTTONS
    document.querySelectorAll(".add-btn").forEach(button => {

        button.addEventListener("click", () => {

            const productId = Number(button.dataset.productId);

            let product = products.find(item => item.id === productId);

            if (!product) {

                const card = button.closest(".product-card");

                if (card) {
                    const name = card.querySelector("h3")?.textContent.trim();
                    const priceText = card.querySelector(".price")?.textContent || "";
                    const price = Number(priceText.replace(/[^\d.]/g, ""));

                    if (name && price > 0) {
                        product = {
                            id: Date.now(),
                            name,
                            price
                        };
                    }
                }
            }

            if (!product) {
                alert("Product information not found.");
                return;
            }

            addToCart(product);

            const originalText = button.textContent;

            button.textContent = "Added ✓";
            button.disabled = true;

            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
            }, 1000);

        });

    });

    // SEARCH
    const searchInput = document.querySelector(".search-area input");

    const productCards = document.querySelectorAll(".product-card");

    if (searchInput) {

        searchInput.addEventListener("input", () => {

            const query = searchInput.value.toLowerCase().trim();

            productCards.forEach(card => {

                const text = card.textContent.toLowerCase();

                card.style.display = text.includes(query) ? "" : "none";

            });

        });

        const searchButton = document.querySelector(".search-btn");

        if (searchButton) {
            searchButton.addEventListener("click", () => {
                const query = searchInput.value.trim();

                if (query) {
                    window.location.href =
                        "search.html?q=" + encodeURIComponent(query);
                } else {
                    window.location.href = "search.html";
                }
            });
        }

        searchInput.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                const query = searchInput.value.trim();

                window.location.href =
                    "search.html?q=" + encodeURIComponent(query);
            }
        });
    }

    // CATEGORY SELECTION
    document.querySelectorAll(".category-card").forEach(category => {

        category.addEventListener("click", () => {

            const name = category.querySelector("p")?.textContent.trim();

            if (name) {
                window.location.href =
                    "search.html?category=" + encodeURIComponent(name);
            }

        });

    });

    // EXPLORE BUTTON
    const shopButton = document.querySelector(".shop-btn");

    if (shopButton) {
        shopButton.addEventListener("click", () => {
            window.location.href = "categories.html";
        });
    }

    // CUSTOMER PROFILE
    try {
        const customer = JSON.parse(
            localStorage.getItem("gb_customer") || "{}"
        );

        const accountName = document.querySelector("#displayName");

        if (accountName && customer.name) {
            accountName.textContent = customer.name;
        }

    } catch (error) {
        console.log("Customer profile not available.");
    }

    // LANGUAGE SETTING
    const languageText = document.querySelector("#languageText");

    if (languageText) {
        languageText.textContent =
            localStorage.getItem("gb_language") || "English";
    }

    // INITIALIZE
    updateCart();

    console.log("GB Marketplace Loaded Successfully");

});
