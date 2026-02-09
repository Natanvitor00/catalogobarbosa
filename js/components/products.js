// Componente de Produtos
class ProductsComponent {
    constructor() {
        this.container = document.getElementById('productsGrid');
        this.activeFilter = 'todos';
    }

    render() {
        if (!this.container) return;
        
        this.container.innerHTML = '';
        
        const filteredProducts = this.activeFilter === 'todos' 
            ? productsData 
            : productsData.filter(product => product.category === this.activeFilter);

        filteredProducts.forEach(product => {
            const productCard = this.createProductCard(product);
            this.container.appendChild(productCard);
        });
    }

    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card fade-in';
        card.setAttribute('data-category', product.category);

        card.innerHTML = `
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            <div class="product-image">
                <span>${product.icon}</span>
            </div>
            <div class="product-info">
                <div class="product-category">${this.getCategoryName(product.category)}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                ${this.renderSpecs(product.specs)}
                <div class="product-price">
                    <span class="price-label">A partir de</span>
                    <span class="price-value">R$ ${this.formatPrice(product.price)}</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="openProductDetails(${product.id})">Ver Detalhes</button>
                </div>
            </div>
        `;

        return card;
    }

    renderSpecs(specs) {
        if (!specs || specs.length === 0) return '';
        
        return `
            <div class="product-specs">
                <ul>
                    ${specs.slice(0, 3).map(spec => `<li>${spec}</li>`).join('')}
                </ul>
            </div>
        `;
    }

    getCategoryName(slug) {
        const category = categoriesData.find(cat => cat.slug === slug);
        return category ? category.name : slug;
    }

    formatPrice(price) {
        return price.toFixed(2).replace('.', ',');
    }

    filter(category) {
        this.activeFilter = category;
        this.render();
    }
}

// Detalhes do Produto
class ProductDetails {
    show(productId) {
        const product = productsData.find(p => p.id === productId);
        if (!product) return;

        const specs = product.specs.join('\n• ');
        
        alert(`${product.name}\n\n${product.description}\n\nEspecificações:\n• ${specs}\n\nPreço: R$ ${product.price.toFixed(2).replace('.', ',')}\n\nEntre em contato para mais informações sobre formas de pagamento, garantia e entrega!`);
    }
}

// Instâncias globais
const productsComponent = new ProductsComponent();
const productDetails = new ProductDetails();
