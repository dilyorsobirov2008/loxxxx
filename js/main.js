let url = "https://dummyjson.com/products";
let container = document.querySelector(".container");
let select = document.querySelector("#selectPrice");
let searchInput = document.querySelector(".inpValue");
let allProducts = [];

fetch(url)
    .then(res => res.json())
    .then(data => {
        getData(data.products);
    })
    .catch(err => console.error("Xatolik yuz berdi:", err));

function getData(products) {
    console.log(products);
    container.innerHTML = "";
    allProducts = products;

    allProducts.forEach(pro => {
        
        let newDiv = document.createElement("div");
        newDiv.classList.add("card");
        newDiv.innerHTML = `
            <a href="single.html?card-id=${pro.id}">
                <img src="${pro.thumbnail}" alt="${pro.title}">
            </a>
            
            <div class="card-body">
                <h3>${pro.title}</h3>
                <p>${pro.description.substring(0, 80)}...</p>
                <div class="card-footer">
                    <span class="price">$${pro.price}</span>
                    <a href="#" class="btn">Sotib olish</a>
                </div>
            </div>
        `;
        container.appendChild(newDiv);
    });
}

searchInput.addEventListener("keyup", (e) => {
    let qiymat = e.target.value.toLowerCase()
    fetch(`https://dummyjson.com/products/search?q=${qiymat}`)
        .then(res => res.json())
        .then(data => getData(data.products));
})

select.addEventListener("change", (e) => {
    let sortedValue = [...allProducts]
    if (e.target.value == "expensive") {
        sortedValue.sort((a, b) => b.price - a.price)
        getData(sortedValue)
    }
    else if (e.target.value == "cheap") {
        sortedValue.sort((a, b) => a.price - b.price)
        getData(sortedValue)
    }
})