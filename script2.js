document.addEventListener('DOMContentLoaded', function() { 
    const productContainer = document.getElementById("products");

    const searchInput = document.getElementById("search");

    const productList = productContainer.querySelectorAll(".product-container"); 
    searchInput.addEventListener("keyup", function(event) {
        const enteredText = event.target.value.toUpperCase();

        productList.forEach(function(product) { 
            const productNameElement = product.querySelector("p");

            if (productNameElement) {
                const productName = productNameElement.textContent.toUpperCase();

                if (productName.indexOf(enteredText) > -1) { 
                    product.style.display = "block"; 
                } else {
                    product.style.display = "none"; 
                }
            }
        });
    });
});