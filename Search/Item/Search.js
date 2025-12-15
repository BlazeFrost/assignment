const products = [
    { name: 'iPhone 15 Pro Max', price: 34990000 },
    { name: 'Samsung Galaxy S24 Ultra', price: 31990000 },
    { name: 'MacBook Pro M3', price: 49990000 },
    { name: 'iPad Pro 12.9', price: 28990000 },
    { name: 'AirPods Pro 2', price: 6490000 },
    { name: 'Apple Watch Ultra 2', price: 21990000 },
    { name: 'Sony WH-1000XM5', price: 8990000 },
    { name: 'Nintendo Switch OLED', price: 8490000 },
]

function formatPrice(price){
    return new Intl.NumberFormat('vi-Vn', {
        style: 'currency',
        currency: 'VND'
    })
    .format(price);
}

function renderProducts(products){
    const list= document.querySelector('.product-list')
    const noResult = document.querySelector('.no-results')

    list.querySelectorAll('.product-card').forEach(card => card.remove());

    if(products.length === 0){
        noResult.style.display = 'block';
    }
    else{
        noResult.style.display = 'none';
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
            <div class="product-name">${product.name}</div>
            <div class="product-price">${formatPrice(product.price)}</div>
            `;
            list.appendChild(productCard);
        })
    }
}

function debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                clearTimeout(timeout);
                timeout = setTimeout(() => func.apply(this, args), wait);
            };
}

const filterProducts = debounce(function(){
    const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();

    if(searchTerm === ''){
        renderProducts(products);
        return;
    }

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.price.toString().includes(searchTerm)
    );
    renderProducts(filteredProducts);
}, 300);

renderProducts(products);