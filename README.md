# 🔌 Catálogo Digital - Cirel Eletro

## Geradores de Ozônio - Qualidade é a nossa marca!

Catálogo digital profissional para a **Cirel Eletro**, especializada em geradores de ozônio de alta qualidade.

---

## 📋 Sobre o Projeto

Este é um catálogo digital completo e responsivo desenvolvido para apresentar os produtos da Cirel Eletro de forma profissional e atrativa.

### ✨ Características Principais

- ✅ Design moderno e profissional
- ✅ Totalmente responsivo (Mobile, Tablet, Desktop)
- ✅ Sistema de categorias e filtros
- ✅ 12+ produtos cadastrados
- ✅ Informações de contato integradas
- ✅ Animações suaves
- ✅ SEO otimizado
- ✅ Performance otimizada
- ✅ Código limpo e organizado

---

## 🗂️ Estrutura de Pastas

```
catalogo-cirel-eletro/
│
├── index.html                 # Página principal
│
├── css/                       # Arquivos CSS
│   ├── reset.css             # Reset CSS
│   ├── variables.css         # Variáveis CSS (cores, fontes, etc)
│   ├── main.css              # Estilos principais
│   ├── header.css            # Estilos do cabeçalho
│   ├── hero.css              # Estilos da seção hero
│   ├── products.css          # Estilos dos produtos
│   ├── contact.css           # Estilos da seção de contato
│   ├── footer.css            # Estilos do rodapé
│   └── responsive.css        # Media queries responsivas
│
├── js/                        # Arquivos JavaScript
│   ├── data/                 # Dados da aplicação
│   │   ├── products.js       # Dados dos produtos
│   │   └── categories.js     # Dados das categorias
│   │
│   ├── components/           # Componentes JavaScript
│   │   ├── header.js         # Componente do header
│   │   ├── products.js       # Componente de produtos
│   │   ├── categories.js     # Componente de categorias
│   │   └── filters.js        # Componente de filtros
│   │
│   ├── utils/                # Utilitários
│   │   └── scroll.js         # Scroll suave e back-to-top
│   │
│   └── main.js               # Arquivo principal JavaScript
│
├── img/                       # Imagens
│   ├── products/             # Imagens de produtos
│   ├── icons/                # Ícones
│   ├── banners/              # Banners e backgrounds
│   └── favicon.png           # Favicon do site
│
├── fonts/                     # Fontes personalizadas (se houver)
│
├── data/                      # Dados adicionais (JSON, etc)
│
└── README.md                  # Este arquivo

```

---

## 🚀 Como Usar

### 1. **Desenvolvimento Local**

Basta abrir o arquivo `index.html` em qualquer navegador moderno.

```bash
# Opção 1: Abrir diretamente
open index.html

# Opção 2: Usar servidor local (recomendado)
python -m http.server 8000
# ou
npx serve
```

Acesse: `http://localhost:8000`

### 2. **Hospedagem**

Para colocar o site online, você pode usar:

#### **Opções Gratuitas:**
- [Netlify](https://www.netlify.com/) - Arraste a pasta e faça deploy
- [Vercel](https://vercel.com/) - Deploy com Git
- [GitHub Pages](https://pages.github.com/) - Hospedagem gratuita
- [000webhost](https://www.000webhost.com/) - Hosting gratuito

#### **Opções Pagas:**
- [Hostinger](https://www.hostinger.com.br/)
- [HostGator](https://www.hostgator.com.br/)
- [Locaweb](https://www.locaweb.com.br/)

### 3. **Domínio Personalizado**

Registre um domínio como:
- `cireleletro.com.br`
- `geradorozonio.com.br`
- `cirel.com.br`

Registradores recomendados:
- [Registro.br](https://registro.br/) - Para .br
- [GoDaddy](https://www.godaddy.com/)
- [Namecheap](https://www.namecheap.com/)

---

## ⚙️ Configuração

### Personalizar Informações de Contato

Edite o arquivo `index.html` e altere:

```html
<!-- Telefone -->
<a href="tel:+558130000000">(81) 3000-0000</a>

<!-- WhatsApp -->
<a href="https://wa.me/5581000000000">(81) 00000-0000</a>

<!-- Email -->
<a href="mailto:[email protected]">[email protected]</a>

<!-- Localização -->
<p>Barboza - PE</p>
```

### Adicionar Produtos

Edite o arquivo `js/data/products.js`:

```javascript
{
    id: 13,
    name: "Nome do Produto",
    category: "residencial", // residencial, comercial, industrial, agua
    description: "Descrição do produto",
    price: 999.00,
    badge: "NOVO", // opcional
    icon: "🏠",
    image: "img/products/produto.jpg",
    specs: [
        "Especificação 1",
        "Especificação 2",
        "Especificação 3"
    ]
}
```

### Adicionar Imagens

1. Coloque as imagens na pasta `img/products/`
2. Atualize o campo `image` no arquivo de produtos
3. Formatos recomendados: JPG, PNG, WebP
4. Tamanho recomendado: 800x600px

---

## 🎨 Personalização de Cores

Edite o arquivo `css/variables.css`:

```css
:root {
    --primary-color: #FFD700;      /* Amarelo */
    --secondary-color: #FF0000;    /* Vermelho */
    --blue-accent: #0047AB;        /* Azul */
    --dark-color: #1a1a1a;         /* Escuro */
    --light-color: #f8f9fa;        /* Claro */
}
```

---

## 📱 Funcionalidades

### ✅ Implementadas

- [x] Design responsivo
- [x] Sistema de categorias
- [x] Filtros de produtos
- [x] Animações suaves
- [x] Scroll suave
- [x] Botão voltar ao topo
- [x] Menu mobile
- [x] Cards de produtos interativos
- [x] Integração WhatsApp/Telefone
- [x] SEO básico

### 🔄 Próximas Melhorias Sugeridas

- [ ] Carrinho de compras
- [ ] Sistema de busca
- [ ] Galeria de imagens dos produtos
- [ ] Formulário de contato
- [ ] Chat online (Tawk.to, Intercom)
- [ ] Google Analytics
- [ ] Facebook Pixel
- [ ] Blog/Notícias
- [ ] Área de downloads (catálogos PDF)
- [ ] Depoimentos de clientes

---

## 🔧 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização moderna com variáveis CSS
- **JavaScript (Vanilla)** - Sem dependências externas
- **Google Fonts** - Fonte Poppins
- **Responsive Design** - Mobile-first approach

---

## 📊 Performance

- ✅ Carregamento rápido (< 3s)
- ✅ Otimizado para SEO
- ✅ Lazy loading de imagens
- ✅ CSS e JS minificáveis
- ✅ Sem dependências pesadas

---

## 🌐 Compatibilidade

| Navegador | Versão Mínima |
|-----------|---------------|
| Chrome    | 90+           |
| Firefox   | 88+           |
| Safari    | 14+           |
| Edge      | 90+           |
| Opera     | 76+           |

**Mobile:**
- iOS Safari 14+
- Chrome Mobile 90+
- Samsung Internet 14+

---

## 📞 Suporte

Para dúvidas ou suporte técnico sobre o catálogo:

- 📧 Email: [email protected]
- 📱 WhatsApp: (81) 00000-0000
- 📍 Localização: Barboza - PE

---

## 📄 Licença

Este projeto foi desenvolvido exclusivamente para a **Cirel Eletro**.

© 2026 Cirel Eletro - Todos os direitos reservados.

---

## 🎯 Checklist de Deploy

Antes de colocar o site no ar:

- [ ] Atualizar todas as informações de contato
- [ ] Adicionar imagens reais dos produtos
- [ ] Configurar Google Analytics
- [ ] Configurar Facebook Pixel (se aplicável)
- [ ] Testar em diferentes dispositivos
- [ ] Testar todos os links
- [ ] Validar HTML/CSS
- [ ] Comprimir imagens
- [ ] Configurar SSL/HTTPS
- [ ] Criar sitemap.xml
- [ ] Configurar robots.txt
- [ ] Registrar no Google Search Console
- [ ] Criar favicon personalizado

---

## 🚀 Próximos Passos Recomendados

1. **Contratar hospedagem profissional**
2. **Registrar domínio personalizado**
3. **Adicionar imagens reais dos produtos**
4. **Configurar email corporativo** ([email protected])
5. **Criar páginas adicionais** (Sobre, Garantia, FAQ)
6. **Implementar chat online**
7. **Adicionar Google Maps** com localização
8. **Criar contas em redes sociais**
9. **Implementar newsletter**
10. **Criar blog de conteúdo**

---

**Desenvolvido com ⚡ para Cirel Eletro - Qualidade é a nossa marca!**
