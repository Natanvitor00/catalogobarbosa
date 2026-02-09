// Componente de Filtros
class FiltersComponent {
    constructor() {
        this.container = document.getElementById('filterButtons');
        this.activeFilter = 'todos';
        this.filters = [
            { label: 'Todos', value: 'todos' },
            { label: 'Residencial', value: 'residencial' },
            { label: 'Comercial', value: 'comercial' },
            { label: 'Industrial', value: 'industrial' },
            { label: 'Água', value: 'agua' }
        ];
    }

    render() {
        if (!this.container) return;
        
        this.container.innerHTML = '';

        this.filters.forEach(filter => {
            const button = this.createFilterButton(filter);
            this.container.appendChild(button);
        });
    }

    createFilterButton(filter) {
        const button = document.createElement('button');
        button.className = 'filter-btn';
        button.textContent = filter.label;
        
        if (filter.value === this.activeFilter) {
            button.classList.add('active');
        }

        button.onclick = () => this.setActiveFilter(filter.value);

        return button;
    }

    setActiveFilter(filterValue) {
        this.activeFilter = filterValue;
        
        // Atualizar botões
        this.render();
        
        // Filtrar produtos
        productsComponent.filter(filterValue);
    }
}

// Instância global
const filtersComponent = new FiltersComponent();
