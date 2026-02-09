// Componente do Header
class HeaderComponent {
    constructor() {
        this.header = document.getElementById('header');
        this.mobileMenuToggle = document.getElementById('mobileMenuToggle');
        this.mainNav = document.querySelector('.main-nav');
        this.navLinks = document.querySelectorAll('.main-nav a');
        
        this.init();
    }

    init() {
        this.setupMobileMenu();
        this.setupScrollBehavior();
        this.setupActiveLinks();
    }

    setupMobileMenu() {
        if (!this.mobileMenuToggle || !this.mainNav) return;

        this.mobileMenuToggle.addEventListener('click', () => {
            this.mobileMenuToggle.classList.toggle('active');
            this.mainNav.classList.toggle('active');
        });

        // Fechar menu ao clicar em um link
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.mobileMenuToggle.classList.remove('active');
                this.mainNav.classList.remove('active');
            });
        });
    }

    setupScrollBehavior() {
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            // Adicionar sombra ao header quando rolar
            if (currentScroll > 50) {
                this.header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
            } else {
                this.header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
            }

            lastScroll = currentScroll;
        });
    }

    setupActiveLinks() {
        // Marcar link ativo baseado na seção visível
        const sections = document.querySelectorAll('section[id]');
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (window.pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new HeaderComponent();
});
