let products = JSON.parse(localStorage.getItem("teaProducts")) || [
    {name: "Doodh Patti", price: 80},
    {name: "Kashmiri Chai", price: 120},
    {name: "Green Tea", price: 100}
];

function saveProducts() {
    localStorage.setItem("teaProducts", JSON.stringify(products));
}

function displayProducts() {
    const list = document.getElementById("productList");
    list.innerHTML = "";

    products.forEach((p) => {
        list.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <p>Price: Rs ${p.price}</p>
                <button onclick="buyProduct('${p.name}', '${p.price}')">Buy Now</button>
            </div>
        `;
    });
}

function addProduct() {
    let name = document.getElementById("pname").value;
    let price = document.getElementById("pprice").value;

    if(name && price){
        products.push({name, price});
        saveProducts();
        displayProducts();
        document.getElementById("pname").value = "";
        document.getElementById("pprice").value = "";
    }
}

function deleteProduct(index) {
    products.splice(index, 1);
    saveProducts();
    displayProducts();
}

displayProducts();
function buyProduct(name, price) {
    let number = "923001234567"; // ⚠️ apna WhatsApp number yahan likhein (92 + number)
    let message = `Hello Al Saadi Tea Shop,%0AI want to order:%0ATea: ${name}%0APrice: Rs ${price}`;
    let url = `https://wa.me/${number}?text=${message}`;
    window.open(url, "_blank");
}
