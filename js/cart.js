// Sistema de Carrinho
class ShoppingCart {
    constructor() {
        this.items = this.loadCart();
        this.init();
    }

    init() {
        this.updateCartCount();
        this.createCartButton();
    }

    // Carregar carrinho do localStorage
    loadCart() {
        const saved = localStorage.getItem('cirelCart');
        return saved ? JSON.parse(saved) : [];
    }

    // Salvar carrinho no localStorage
    saveCart() {
        localStorage.setItem('cirelCart', JSON.stringify(this.items));
        this.updateCartCount();
    }

    // Adicionar item ao carrinho
    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            // Item já existe, você pode aumentar quantidade se quiser
            this.showNotification(`${product.name} já está no carrinho!`, 'info');
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                icon: product.icon,
                quantity: 1
            });
            this.saveCart();
            this.showNotification(`${product.name} adicionado ao carrinho!`, 'success');
        }
    }

    // Remover item do carrinho
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.renderCartModal();
        this.showNotification('Item removido do carrinho', 'info');
    }

    // Limpar carrinho
    clearCart() {
        this.items = [];
        this.saveCart();
    }

    // Obter total
    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Atualizar contador do carrinho
    updateCartCount() {
        const countElement = document.querySelector('.cart-count');
        if (countElement) {
            const count = this.items.length;
            countElement.textContent = count;
            countElement.style.display = count > 0 ? 'flex' : 'none';
        }
    }

    // Criar botão flutuante do carrinho
    createCartButton() {
        const existingButton = document.querySelector('.cart-float');
        if (existingButton) return;

        const cartButton = document.createElement('div');
        cartButton.className = 'cart-float';
        cartButton.innerHTML = `
            🛒
            <span class="cart-count">0</span>
        `;
        cartButton.addEventListener('click', () => this.openCartModal());
        document.body.appendChild(cartButton);
        
        this.updateCartCount();
    }

    // Abrir modal do carrinho
    openCartModal() {
        this.renderCartModal();
        const modal = document.getElementById('cartModal');
        if (modal) {
            modal.classList.add('active');
        }
    }

    // Renderizar modal do carrinho
    renderCartModal() {
        let modal = document.getElementById('cartModal');
        
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'cartModal';
            modal.className = 'modal-overlay';
            document.body.appendChild(modal);
        }

        const total = this.getTotal();
        
        modal.innerHTML = `
            <div class="modal-content cart-modal-content">
                <button class="modal-close" onclick="cart.closeCartModal()">×</button>
                
                <div class="cart-header">
                    <h2>🛒 Meu Carrinho</h2>
                </div>

                <div class="cart-items" id="cartItemsList">
                    ${this.items.length === 0 ? `
                        <div class="cart-empty">
                            <div class="cart-empty-icon">🛒</div>
                            <p>Seu carrinho está vazio</p>
                        </div>
                    ` : this.items.map(item => `
                        <div class="cart-item">
                            <div class="cart-item-icon">${item.icon}</div>
                            <div class="cart-item-info">
                                <h4>${item.name}</h4>
                                <div class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
                            </div>
                            <button class="cart-item-remove" onclick="cart.removeItem(${item.id})">
                                Remover
                            </button>
                        </div>
                    `).join('')}
                </div>

                ${this.items.length > 0 ? `
                    <div class="cart-footer">
                        <div class="cart-total">
                            <span class="cart-total-label">Total:</span>
                            <span class="cart-total-value">R$ ${total.toFixed(2).replace('.', ',')}</span>
                        </div>
                        <button class="cart-checkout" onclick="cart.proceedToCheckout()">
                            Finalizar Compra 🚀
                        </button>
                    </div>
                ` : ''}
            </div>
        `;

        // Fechar ao clicar fora
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeCartModal();
            }
        });
    }

    // Fechar modal do carrinho
    closeCartModal() {
        const modal = document.getElementById('cartModal');
        if (modal) {
            modal.classList.remove('active');
        }
    }

    // Ir para checkout
    proceedToCheckout() {
        if (this.items.length === 0) {
            this.showNotification('Adicione produtos ao carrinho primeiro!', 'warning');
            return;
        }
        
        // Salvar dados para a página de checkout
        localStorage.setItem('checkoutItems', JSON.stringify(this.items));
        
        // Redirecionar para página de checkout
        window.location.href = 'checkout.html';
    }

    // Mostrar notificação
    showNotification(message, type = 'info') {
        // Remove notificação anterior se existir
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#3b82f6'
        };

        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${colors[type] || colors.info};
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 5px 25px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            font-weight: 600;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Adicionar animações CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Inicializar carrinho global
const cart = new ShoppingCart();
