function addToCart(productName){
    alert(productName + "has been added to your cart.")
}
function showMessage(){
    alert("Welcome to Ultimate Clothing")
}
const searchInput = document.getElementById("searchInput");
const products = document.querySelectorAll(".product");

searchInput.addEventListener("keyup", function () {
    let search = searchInput.value.toLowerCase();

    products.forEach(function (product) {
        let name = product.querySelector("h3").textContent.toLowerCase();

        if (name.includes(search)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
});
function filterProducts(category) {
    products.forEach(function (product) {

        let type = product.querySelector("span").textContent.toLowerCase();

        if (category === "all" || type === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}
const modeBtn = document.getElementById("modeBtn");

modeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        modeBtn.textContent = "☀️";
    } else {
        modeBtn.textContent = "🌙";
    }
});