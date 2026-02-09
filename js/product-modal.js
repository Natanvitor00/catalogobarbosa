// Sistema de Modal de Produto
class ProductModal {
    constructor() {
        this.currentProduct = null;
    }

    open(product) {
        this.currentProduct = product;
        this.render();
        
        // Adicionar ao DOM se não existir
        let modal = document.getElementById('productModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'productModal';
            modal.className = 'modal-overlay';
            document.body.appendChild(modal);
        }

        // Mostrar modal
        requestAnimationFrame(() => {
            modal.classList.add('active');
        });

        // Prevenir scroll do body
        document.body.style.overflow = 'hidden';
    }

    close() {
        const modal = document.getElementById('productModal');
        if (modal) {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
        document.body.style.overflow = '';
    }

    render() {
        const product = this.currentProduct;
        if (!product) return;

        let modal = document.getElementById('productModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'productModal';
            modal.className = 'modal-overlay';
            document.body.appendChild(modal);
        }

        modal.innerHTML = `
            <div class="modal-content">
                <button class="modal-close" onclick="productModal.close()">×</button>
                
                <div class="modal-header">
                    <div class="modal-image">
                        ${product.badge ? `<div class="product-badge-modal">${product.badge}</div>` : ''}
                        <div class="icon">${product.icon}</div>
                    </div>
                    
                    <div class="modal-info">
                        <h2>${product.name}</h2>
                        <p class="modal-description">${product.description}</p>
                        <div class="modal-price">
                            R$ ${product.price.toFixed(2).replace('.', ',')}
                            <small>à vista</small>
                        </div>
                    </div>
                </div>

                <div class="modal-body">
                    <h3 class="specs-title">📋 Especificações Técnicas</h3>
                    <div class="specs-grid">
                        ${product.specs.map(spec => `
                            <div class="spec-item">${spec}</div>
                        `).join('')}
                    </div>

                    <div class="modal-actions">
                        <button class="btn-buy-now" onclick="productModal.buyNow()">
                            🚀 Comprar Agora
                        </button>
                        <button class="btn-add-cart" onclick="productModal.addToCart()">
                            🛒 Adicionar ao Carrinho
                        </button>
                    </div>

                    <div class="product-info-extra" style="margin-top: 30px; padding: 20px; background: #f9fafb; border-radius: 12px;">
                        <h4 style="margin-bottom: 15px; color: #1f2937;">ℹ️ Informações Importantes</h4>
                        <ul style="list-style: none; padding: 0; color: #6b7280; line-height: 2;">
                            <li>✓ Garantia de 12 meses</li>
                            <li>✓ Entrega em Barboza e região</li>
                            <li>✓ Suporte técnico especializado</li>
                            <li>✓ Manual em português incluído</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;

        // Fechar ao clicar fora
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.close();
            }
        });

        // Fechar com ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.close();
            }
        });
    }

    addToCart() {
        if (this.currentProduct && typeof cart !== 'undefined') {
            cart.addItem(this.currentProduct);
        }
    }

    buyNow() {
        if (this.currentProduct && typeof cart !== 'undefined') {
            // Adicionar ao carrinho
            cart.addItem(this.currentProduct);
            
            // Fechar modal
            this.close();
            
            // Ir direto para checkout
            setTimeout(() => {
                cart.proceedToCheckout();
            }, 300);
        }
    }
}

// Inicializar modal global
const productModal = new ProductModal();

// Função auxiliar para abrir modal de produto
function openProductDetails(productId) {
    const product = productsData.find(p => p.id === productId);
    if (product) {
        productModal.open(product);
    }
}
