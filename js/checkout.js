// Sistema de Checkout
class CheckoutManager {
    constructor() {
        this.items = this.loadCheckoutItems();
        this.shippingCost = 0;
        this.init();
    }

    init() {
        this.renderSummary();
        this.setupEventListeners();
        this.setupFormMasks();
        this.checkIfEmpty();
    }

    loadCheckoutItems() {
        const saved = localStorage.getItem('checkoutItems');
        return saved ? JSON.parse(saved) : [];
    }

    checkIfEmpty() {
        if (this.items.length === 0) {
            alert('Seu carrinho está vazio! Redirecionando para o catálogo...');
            window.location.href = 'index.html';
        }
    }

    renderSummary() {
        const summaryContainer = document.getElementById('summaryItems');
        if (!summaryContainer) return;

        summaryContainer.innerHTML = this.items.map(item => `
            <div class="summary-item">
                <div class="summary-item-icon">${item.icon}</div>
                <div class="summary-item-info">
                    <h4>${item.name}</h4>
                    <div class="summary-item-price">R$ ${this.formatPrice(item.price)}</div>
                </div>
            </div>
        `).join('');

        this.updateTotals();
    }

    updateTotals() {
        const subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        document.getElementById('subtotal').textContent = `R$ ${this.formatPrice(subtotal)}`;
        document.getElementById('shippingCost').textContent = this.shippingCost === 0 ? 'Grátis' : `R$ ${this.formatPrice(this.shippingCost)}`;
        document.getElementById('totalAmount').textContent = `R$ ${this.formatPrice(subtotal + this.shippingCost)}`;
    }

    formatPrice(price) {
        return price.toFixed(2).replace('.', ',');
    }

    setupEventListeners() {
        // Formulário de checkout
        const form = document.getElementById('checkoutForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        // Opções de entrega
        const shippingOptions = document.querySelectorAll('input[name="shipping"]');
        shippingOptions.forEach(option => {
            option.addEventListener('change', (e) => this.handleShippingChange(e));
        });

        // Busca de CEP
        const cepInput = document.getElementById('cep');
        if (cepInput) {
            cepInput.addEventListener('blur', () => this.searchCEP());
        }
    }

    handleShippingChange(e) {
        const value = e.target.value;
        
        if (value === 'retirada') {
            this.shippingCost = 0;
            document.getElementById('shippingPrice').textContent = 'Grátis';
        } else {
            // Você pode implementar cálculo de frete aqui
            this.shippingCost = 0; // Por enquanto grátis, calcular baseado no CEP
            document.getElementById('shippingPrice').textContent = 'A calcular';
        }
        
        this.updateTotals();
    }

    async searchCEP() {
        const cepInput = document.getElementById('cep');
        const cep = cepInput.value.replace(/\D/g, '');
        
        if (cep.length !== 8) return;

        try {
            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const data = await response.json();
            
            if (!data.erro) {
                document.getElementById('street').value = data.logradouro || '';
                document.getElementById('neighborhood').value = data.bairro || '';
                document.getElementById('city').value = data.localidade || '';
                document.getElementById('state').value = data.uf || '';
                
                // Focar no número
                document.getElementById('number').focus();
                
                // Se entrega selecionada, calcular frete
                const deliverySelected = document.querySelector('input[name="shipping"]:checked').value === 'entrega';
                if (deliverySelected) {
                    this.calculateShipping(data);
                }
            }
        } catch (error) {
            console.error('Erro ao buscar CEP:', error);
        }
    }

    calculateShipping(addressData) {
        // Implementar lógica de cálculo de frete
        // Por exemplo, verificar se é Barboza ou região
        const isBarboza = addressData.localidade?.toLowerCase().includes('barboza');
        
        if (isBarboza) {
            this.shippingCost = 0;
            document.getElementById('shippingPrice').textContent = 'Grátis';
        } else {
            // Calcular baseado na distância ou usar valor fixo
            this.shippingCost = 30.00; // Exemplo
            document.getElementById('shippingPrice').textContent = `R$ ${this.formatPrice(this.shippingCost)}`;
        }
        
        this.updateTotals();
    }

    setupFormMasks() {
        // Máscara de CPF
        const cpfInput = document.getElementById('cpf');
        if (cpfInput) {
            cpfInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                value = value.replace(/(\d{3})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})(\d)/, '$1.$2');
                value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
                e.target.value = value;
            });
        }

        // Máscara de telefone
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
                value = value.replace(/(\d)(\d{4})$/, '$1-$2');
                e.target.value = value;
            });
        }

        // Máscara de CEP
        const cepInput = document.getElementById('cep');
        if (cepInput) {
            cepInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                value = value.replace(/^(\d{5})(\d)/, '$1-$2');
                e.target.value = value;
            });
        }
    }

    async handleSubmit(e) {
        e.preventDefault();

        // Validar formulário
        const form = e.target;
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Coletar dados do formulário
        const formData = new FormData(form);
        const orderData = {
            customer: {
                name: formData.get('fullName'),
                cpf: formData.get('cpf'),
                phone: formData.get('phone'),
                email: formData.get('email')
            },
            address: {
                cep: formData.get('cep'),
                street: formData.get('street'),
                number: formData.get('number'),
                complement: formData.get('complement'),
                neighborhood: formData.get('neighborhood'),
                city: formData.get('city'),
                state: formData.get('state')
            },
            shipping: {
                type: document.querySelector('input[name="shipping"]:checked').value,
                cost: this.shippingCost
            },
            items: this.items,
            totals: {
                subtotal: this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
                shipping: this.shippingCost,
                total: this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0) + this.shippingCost
            },
            notes: formData.get('notes'),
            date: new Date().toISOString()
        };

        // Processar pedido
        this.processOrder(orderData);
    }

    processOrder(orderData) {
        // Gerar número do pedido
        const orderNumber = this.generateOrderNumber();
        
        // Salvar pedido no localStorage (em produção, enviar para backend)
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        orders.push({
            ...orderData,
            orderNumber
        });
        localStorage.setItem('orders', JSON.stringify(orders));

        // Limpar carrinho
        localStorage.removeItem('checkoutItems');
        localStorage.removeItem('cirelCart');

        // Criar mensagem para WhatsApp
        const whatsappMessage = this.createWhatsAppMessage(orderData, orderNumber);
        
        // Mostrar mensagem de sucesso
        this.showSuccessMessage(orderNumber, orderData.customer.phone);

        // Abrir WhatsApp (comentado para não abrir automaticamente)
         window.open(`https://wa.me/5581999896925?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
    }

    generateOrderNumber() {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000);
        return `${timestamp}${random}`.slice(-8);
    }

    createWhatsAppMessage(orderData, orderNumber) {
        const items = orderData.items.map(item => 
            `• ${item.name} - R$ ${this.formatPrice(item.price)}`
        ).join('\n');

        return `
🛒 *NOVO PEDIDO - CIREL ELETRO*

📋 Pedido: #${orderNumber}

👤 *Cliente:*
${orderData.customer.name}
CPF: ${orderData.customer.cpf}
📞 ${orderData.customer.phone}
📧 ${orderData.customer.email}

📍 *Endereço de Entrega:*
${orderData.address.street}, ${orderData.address.number}${orderData.address.complement ? ' - ' + orderData.address.complement : ''}
${orderData.address.neighborhood} - ${orderData.address.city}/${orderData.address.state}
CEP: ${orderData.address.cep}

📦 *Produtos:*
${items}

💰 *Valores:*
Subtotal: R$ ${this.formatPrice(orderData.totals.subtotal)}
Frete: ${orderData.totals.shipping === 0 ? 'Grátis' : 'R$ ' + this.formatPrice(orderData.totals.shipping)}
*TOTAL: R$ ${this.formatPrice(orderData.totals.total)}*

🚚 *Entrega:* ${orderData.shipping.type === 'retirada' ? 'Retirada em Barboza' : 'Entrega Local'}

${orderData.notes ? '📝 *Observações:*\n' + orderData.notes : ''}
        `.trim();
    }

    showSuccessMessage(orderNumber, phone) {
        // Esconder formulário
        document.getElementById('checkoutGrid').style.display = 'none';
        
        // Mostrar mensagem de sucesso
        const successMessage = document.getElementById('successMessage');
        document.getElementById('orderNumber').textContent = `#${orderNumber}`;
        document.getElementById('confirmPhone').textContent = phone;
        successMessage.classList.add('show');

        // Scroll para o topo
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Inicializar checkout quando página carregar
document.addEventListener('DOMContentLoaded', () => {
    new CheckoutManager();
});
