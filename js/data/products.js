// Dados dos Produtos
const productsData = [
    {
        id: 1,
        name: "Gerador de Ozônio Residencial 500mg/h",
        category: "residencial",
        description: "Perfeito para ambientes de até 50m². Elimina odores, bactérias e vírus.",
        price: 450.00,
        badge: "NOVO",
        icon: "🏠",
        image: "img/products/gerador-residencial-500.jpg",
        specs: [
            "Capacidade: 500mg/h",
            "Área: até 50m²",
            "Voltagem: 110/220V",
            "Garantia: 12 meses"
        ]
    },
    {
        id: 2,
        name: "Gerador de Ozônio Compacto 1g/h",
        category: "residencial",
        description: "Design moderno, ideal para quartos e salas até 80m².",
        price: 680.00,
        badge: "",
        icon: "🏡",
        image: "img/products/gerador-compacto-1g.jpg",
        specs: [
            "Capacidade: 1g/h",
            "Área: até 80m²",
            "Timer programável",
            "Silencioso"
        ]
    },
    {
        id: 3,
        name: "Gerador de Ozônio Comercial 3g/h",
        category: "comercial",
        description: "Ideal para clínicas, consultórios, restaurantes e lojas.",
        price: 1200.00,
        badge: "MAIS VENDIDO",
        icon: "🏢",
        image: "img/products/gerador-comercial-3g.jpg",
        specs: [
            "Capacidade: 3g/h",
            "Área: até 150m²",
            "Uso profissional",
            "Alta durabilidade"
        ]
    },
    {
        id: 4,
        name: "Gerador de Ozônio Profissional 5g/h",
        category: "comercial",
        description: "Alta capacidade para ambientes comerciais de grande porte.",
        price: 1850.00,
        badge: "",
        icon: "🏪",
        image: "img/products/gerador-profissional-5g.jpg",
        specs: [
            "Capacidade: 5g/h",
            "Área: até 250m²",
            "Controle digital",
            "Baixo consumo"
        ]
    },
    {
        id: 5,
        name: "Gerador de Ozônio Industrial 10g/h",
        category: "industrial",
        description: "Solução robusta para indústrias e grandes espaços.",
        price: 3500.00,
        badge: "ALTA CAPACIDADE",
        icon: "🏭",
        image: "img/products/gerador-industrial-10g.jpg",
        specs: [
            "Capacidade: 10g/h",
            "Área: até 500m²",
            "Construção robusta",
            "Sistema de segurança"
        ]
    },
    {
        id: 6,
        name: "Gerador de Ozônio Industrial 20g/h",
        category: "industrial",
        description: "Máxima potência para aplicações industriais exigentes.",
        price: 5800.00,
        badge: "",
        icon: "⚙️",
        image: "img/products/gerador-industrial-20g.jpg",
        specs: [
            "Capacidade: 20g/h",
            "Área: até 1000m²",
            "Máxima eficiência",
            "Controle automático"
        ]
    },
    {
        id: 7,
        name: "Ozonizador de Água Doméstico",
        category: "agua",
        description: "Purifica e desinfeta água para consumo residencial.",
        price: 580.00,
        badge: "ECONÔMICO",
        icon: "💧",
        image: "img/products/ozonizador-agua-domestico.jpg",
        specs: [
            "Tratamento de água",
            "Fácil instalação",
            "Baixo custo operacional",
            "Água pura e segura"
        ]
    },
    {
        id: 8,
        name: "Ozonizador de Água Comercial",
        category: "agua",
        description: "Sistema completo para tratamento de água em estabelecimentos.",
        price: 1450.00,
        badge: "",
        icon: "🚰",
        image: "img/products/ozonizador-agua-comercial.jpg",
        specs: [
            "Alto volume",
            "Instalação profissional",
            "Monitoramento digital",
            "Certificado ANVISA"
        ]
    },
    {
        id: 9,
        name: "Purificador de Ar com Ozônio",
        category: "residencial",
        description: "2 em 1: Purificação e ionização do ar ambiente.",
        price: 890.00,
        badge: "",
        icon: "🌿",
        image: "img/products/purificador-ar-ozonio.jpg",
        specs: [
            "Dupla função",
            "Filtro HEPA incluso",
            "Controle remoto",
            "Design premium"
        ]
    },
    {
        id: 10,
        name: "Kit Gerador Ozônio + Acessórios",
        category: "residencial",
        description: "Kit completo com gerador, timer e difusor de ar.",
        price: 750.00,
        badge: "KIT COMPLETO",
        icon: "📦",
        image: "img/products/kit-gerador-acessorios.jpg",
        specs: [
            "Gerador 800mg/h",
            "Timer automático",
            "Difusor incluso",
            "Manual em português"
        ]
    },
    {
        id: 11,
        name: "Gerador Ozônio Automotivo",
        category: "comercial",
        description: "Especial para higienização de veículos e ambientes pequenos.",
        price: 520.00,
        badge: "",
        icon: "🚗",
        image: "img/products/gerador-automotivo.jpg",
        specs: [
            "Portátil",
            "Bateria recarregável",
            "Ideal para carros",
            "Compacto"
        ]
    },
    {
        id: 12,
        name: "Sistema Ozônio para Piscinas",
        category: "agua",
        description: "Tratamento ecológico de água de piscinas sem cloro.",
        price: 2800.00,
        badge: "ECOLÓGICO",
        icon: "🏊",
        image: "img/products/sistema-piscina.jpg",
        specs: [
            "Sem uso de cloro",
            "Economia a longo prazo",
            "Água cristalina",
            "Sistema automatizado"
        ]
    }
];
