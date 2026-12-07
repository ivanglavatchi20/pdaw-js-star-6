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

let productsBox = document.getElementById('products');
let foundCount = document.getElementById('foundCount');

function render() {
    let result = products;

    foundCount.textContent = result.length;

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

render();