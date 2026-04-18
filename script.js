
let allProducts = [];
let filteredProducts = [];

async function fetchProducts() {
try {
document.getElementById("loader").style.display = "block";
let res = await fetch("https://fakestoreapi.com/products");
let data = await res.json();
allProducts = data;
filteredProducts = data;
displayProducts(filteredProducts);
document.getElementById("loader").style.display = "none";
} catch (err) {
document.getElementById("loader").style.display = "none";
document.getElementById("error").innerText = "Error loading data";
}
}


function displayProducts(products) {
let container = document.getElementById("products");
container.innerHTML = "";

products.forEach(p => {
container.innerHTML += `
<div class="card">
<img src="${p.image}">
<h4>${p.title.slice(0, 20)}</h4>
<p>${p.description.slice(0, 60)}...</p>
<button class="price">₹ ${p.price}</button>
<br><br>
<button onclick="viewDetails('${p.title}', \${p.description}\)">
View More
</button>
</div>
`;
 });
}


document.getElementById("search").addEventListener("input", (e) => {
let value = e.target.value.toLowerCase();

filteredProducts = allProducts.filter(p =>
p.title.toLowerCase().includes(value)
);

displayProducts(filteredProducts);
});


function sortLow() {
filteredProducts.sort((a, b) => a.price - b.price);
displayProducts(filteredProducts);
}

function sortHigh() {
filteredProducts.sort((a, b) => b.price - a.price);
displayProducts(filteredProducts);
}

document.getElementById("category").addEventListener("change", (e) => {
let cat = e.target.value;

if (cat === "all") {
filteredProducts = allProducts;
} else {
filteredProducts = allProducts.filter(p => p.category === cat);
}

displayProducts(filteredProducts);
});

function viewDetails(title, desc) {
document.getElementById("modal").style.display = "flex";
document.getElementById("modalTitle").innerText = title;
document.getElementById("modalDesc").innerText = desc;
}

function closeModal() {
document.getElementById("modal").style.display = "none";
}

fetchProducts();