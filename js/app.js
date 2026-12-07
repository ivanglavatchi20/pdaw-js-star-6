let products = [
    { name: "Telefon Nova 5", category: "Telefoane", price: 4500 },
    { name: "Telefon Nova 5 Pro", category: "Telefoane", price: 7900 },
    { name: "Telefon Mini", category: "Telefoane", price: 2600 },
    { name: "Laptop Air 13", category: "Laptopuri", price: 15900 },
    { name: "Laptop Pro 16", category: "Laptopuri", price: 32000 },
    { name: "Căști fără fir", category: "Accesorii", price: 1200 },
    { name: "Încărcător rapid", category: "Accesorii", price: 450 },
    { name: "Husă de telefon", category: "Accesorii", price: 250 }
];

let sortMode = 0;

let searchInput = document.getElementById('search');
let categorySelect = document.getElementById('category');
let sortBtn = document.getElementById('sortBtn');
let sortDescBtn = document.getElementById('sortDescBtn');
let productsBox = document.getElementById('products');
let foundCount = document.getElementById('foundCount');
let noResults = document.getElementById('noResults');

function render() {
    let text = searchInput.value.toLowerCase();
    let category = categorySelect.value;

    let result = products.filter(function (product) {
        let nameOk = product.name.toLowerCase().includes(text);
        let categoryOk = category === 'Toate' || product.category === category;
        return nameOk && categoryOk;
    });

    if (sortMode === 1) {
        result.sort(function (a, b) {
            return a.price - b.price;
        });
    }
    if (sortMode === 2) {
        result.sort(function (a, b) {
            return b.price - a.price;
        });
    }

    sortBtn.textContent = sortMode === 1 ? 'Ordinea inițială' : 'Sortează după preț';
    sortDescBtn.textContent = sortMode === 2 ? 'Ordinea inițială' : 'Scump → ieftin';

    foundCount.textContent = result.length;
    noResults.style.display = result.length === 0 ? 'block' : 'none';

    productsBox.innerHTML = '';
    result.forEach(function (product) {
        let card = document.createElement('div');
        card.className = 'card';

        let tag = document.createElement('div');
        tag.className = 'tag';
        tag.textContent = product.category;

        let name = document.createElement('div');
        name.className = 'name';
        name.textContent = product.name;

        let price = document.createElement('div');
        price.className = 'price';
        price.textContent = product.price + ' lei';

        card.appendChild(tag);
        card.appendChild(name);
        card.appendChild(price);
        productsBox.appendChild(card);
    });
}

searchInput.addEventListener('input', render);
categorySelect.addEventListener('change', render);

sortBtn.addEventListener('click', function () {
    if (sortMode === 1) {
        sortMode = 0;
    } else {
        sortMode = 1;
    }
    render();
});

sortDescBtn.addEventListener('click', function () {
    if (sortMode === 2) {
        sortMode = 0;
    } else {
        sortMode = 2;
    }
    render();
});

render();