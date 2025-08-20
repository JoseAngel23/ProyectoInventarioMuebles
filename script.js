document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('product-form');
    const inventoryBody = document.getElementById('inventory-body');

    function loadProducts() {

        const products = JSON.parse(localStorage.getItem('products')) || [];

        inventoryBody.innerHTML = '';


        products.forEach(product => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td data-label="Producto">${product.name}</td>
                <td data-label="Cantidad">${product.quantity}</td>
                <td data-label="Precio">${parseFloat(product.price).toFixed(2)}</td>
            `;
            inventoryBody.appendChild(row);
        });
    }


    form.addEventListener('submit', (event) => {

        event.preventDefault();

        if (!productName || productName.length < 3) {
            alert('El nombre del producto debe tener al menos 3 caracteres.');
            return;
        }

        if (isNaN(productQuantity) || productQuantity <= 0) {
            alert('La cantidad debe ser un número positivo.');
            return;
        }

        if (isNaN(productPrice) || productPrice <= 0) {
            alert('El precio debe ser un número positivo.');
            return;
        }

        event.preventDefault();

        const productName = document.getElementById('product-name').value;
        const productQuantity = document.getElementById('product-quantity').value;
        const productPrice = document.getElementById('product-price').value;

        const newProduct = {
            name: productName,
            quantity: productQuantity,
            price: productPrice
        };

        const products = JSON.parse(localStorage.getItem('products')) || [];
        products.push(newProduct);

        localStorage.setItem('products', JSON.stringify(products));

        loadProducts();

        form.reset();
    });

    loadProducts();
});