// Main JavaScript - Inicialização da aplicação
class CatalogApp {
    constructor() {
        this.init();
    }

    init() {
        // Aguardar DOM estar pronto
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.start());
        } else {
            this.start();
        }
    }

    start() {
        console.log('🚀 Catálogo Cirel Eletro iniciado!');
        
        // Renderizar componentes
        this.renderComponents();
        
        // Configurar interações
        this.setupInteractions();
        
        // Animações de entrada
        this.setupAnimations();
    }

    renderComponents() {
        // Renderizar categorias
        if (categoriesComponent) {
            categoriesComponent.render();
        }

        // Renderizar filtros
        if (filtersComponent) {
            filtersComponent.render();
        }

        // Renderizar produtos
        if (productsComponent) {
            productsComponent.render();
        }
    }

    setupInteractions() {
        // Lazy loading de imagens
        this.setupLazyLoading();
        
        // Animações ao scroll
        this.setupScrollAnimations();
        
        // Efeito parallax no hero
        this.setupParallax();
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    setupScrollAnimations() {
        const elements = document.querySelectorAll('.fade-in');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });

        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    setupParallax() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrolled = window.pageYOffset;
                    const heroContent = hero.querySelector('.hero-content');
                    
                    if (heroContent) {
                        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                    }
                    
                    ticking = false;
                });
                
                ticking = true;
            }
        });
    }

    setupAnimations() {
        // Adicionar classe de animação aos elementos quando aparecem na tela
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);

        // Observar cards de produtos e categorias
        document.querySelectorAll('.product-card, .category-card').forEach(card => {
            observer.observe(card);
        });
    }
}

// Função auxiliar para formatar telefone
function formatPhone(phone) {
    return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
}

// Função auxiliar para formatar preço
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

// Adicionar WhatsApp click tracking
document.addEventListener('DOMContentLoaded', () => {
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    
    whatsappLinks.forEach(link => {
        link.addEventListener('click', () => {
            console.log('📱 Contato via WhatsApp iniciado');
        });
    });
});

// Prevenir erros de console em produção
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    console.log = function() {};
    console.warn = function() {};
    console.error = function() {};
}

// Inicializar aplicação
const app = new CatalogApp();
