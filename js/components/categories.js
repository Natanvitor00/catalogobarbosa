// Componente de Categorias
class CategoriesComponent {
    constructor() {
        this.container = document.getElementById('categoriesGrid');
    }

    render() {
        if (!this.container) return;
        
        this.container.innerHTML = '';

        categoriesData.forEach(category => {
            const categoryCard = this.createCategoryCard(category);
            this.container.appendChild(categoryCard);
        });
    }

    createCategoryCard(category) {
        const card = document.createElement('div');
        card.className = 'category-card fade-in';
        card.onclick = () => this.selectCategory(category.slug);

        card.innerHTML = `
            <div class="category-icon">${category.icon}</div>
            <h3>${category.name}</h3>
            <p>${category.description}</p>
        `;

        return card;
    }

    selectCategory(categorySlug) {
        // Atualizar filtro
        filtersComponent.setActiveFilter(categorySlug);
        
        // Scroll suave para seção de produtos
        const productsSection = document.getElementById('produtos');
        if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

// Instância global
const categoriesComponent = new CategoriesComponent();
