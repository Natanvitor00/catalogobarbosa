# 📸 Guia de Imagens

## Como Adicionar Imagens ao Catálogo

---

## 📁 Estrutura de Pastas de Imagens

```
img/
├── products/          # Imagens dos produtos
│   ├── gerador-residencial-500.jpg
│   ├── gerador-compacto-1g.jpg
│   └── ...
│
├── banners/           # Banners e backgrounds
│   ├── hero-bg.jpg
│   └── ...
│
├── icons/             # Ícones e logos
│   └── ...
│
└── favicon.png        # Ícone do site (32x32px)
```

---

## 🖼️ Especificações das Imagens

### **Imagens de Produtos**

- **Pasta:** `img/products/`
- **Formato:** JPG, PNG ou WebP
- **Tamanho recomendado:** 800x600px (proporção 4:3)
- **Peso máximo:** 200KB por imagem
- **Qualidade:** 80-85% (JPEG)

**Exemplos de nomes:**
```
gerador-residencial-500.jpg
gerador-comercial-3g.jpg
ozonizador-agua-domestico.jpg
```

### **Favicon**

- **Arquivo:** `img/favicon.png`
- **Tamanho:** 32x32px ou 64x64px
- **Formato:** PNG com fundo transparente

### **Hero Background**

- **Arquivo:** `img/banners/hero-bg.jpg`
- **Tamanho:** 1920x1080px (Full HD)
- **Peso:** Máximo 500KB
- **Formato:** JPG

---

## 🔧 Como Otimizar Imagens

### **Ferramentas Online Gratuitas:**

1. **TinyPNG** - https://tinypng.com/
   - Compressão de PNG e JPG
   - Reduz até 70% do tamanho

2. **Squoosh** - https://squoosh.app/
   - Ferramenta do Google
   - Vários formatos (WebP, AVIF, etc)

3. **iLoveIMG** - https://www.iloveimg.com/pt
   - Redimensionar e comprimir
   - Conversão de formatos

4. **Compressor.io** - https://compressor.io/
   - Compressão com qualidade

### **Ferramentas Desktop:**

- **Photoshop** - Exportar para Web (Save for Web)
- **GIMP** - Gratuito, similar ao Photoshop
- **XnConvert** - Conversão em lote

---

## 📝 Checklist para Adicionar Produto com Imagem

- [ ] **1. Preparar a imagem**
  - Tirar foto do produto com boa iluminação
  - Fundo branco ou neutro
  - Produto centralizado

- [ ] **2. Editar a imagem**
  - Redimensionar para 800x600px
  - Ajustar brilho/contraste se necessário
  - Salvar com qualidade 80-85%

- [ ] **3. Otimizar**
  - Comprimir usando TinyPNG ou similar
  - Verificar que o arquivo tem menos de 200KB

- [ ] **4. Fazer upload**
  - Salvar na pasta `img/products/`
  - Usar nome descritivo em minúsculas
  - Usar hífens (-) ao invés de espaços

- [ ] **5. Atualizar código**
  - Editar `js/data/products.js`
  - Atualizar campo `image` com o caminho correto

---

## 🎨 Dicas para Fotos de Produtos

### ✅ **Boas Práticas:**

1. **Iluminação Natural**
   - Fotografar próximo a uma janela
   - Evitar luz direta do sol
   - Usar luz difusa

2. **Fundo Neutro**
   - Fundo branco ou cinza claro
   - Evitar fundos muito coloridos
   - Usar tecido ou papel como fundo

3. **Composição**
   - Produto centralizado
   - Mostrar detalhes importantes
   - Ângulos que valorizem o produto

4. **Qualidade**
   - Usar câmera decente (celular serve)
   - Foco nítido
   - Evitar tremidas

### ❌ **Evitar:**

- Fotos escuras ou muito claras
- Fundos bagunçados
- Produtos cortados
- Fotos tremidas ou fora de foco
- Marca d'água de outros sites
- Imagens de baixa resolução

---

## 🔄 Exemplo Prático

### **Antes:**
```
📁 Foto do celular: IMG_20240315_143522.jpg (4MB)
```

### **Processo:**
1. Abrir no editor de imagens
2. Redimensionar para 800x600px
3. Ajustar brilho/saturação
4. Salvar como JPG qualidade 85%
5. Comprimir no TinyPNG
6. Renomear para nome descritivo

### **Depois:**
```
📁 img/products/gerador-ozonio-residencial-1g.jpg (150KB)
```

### **Atualizar no código:**
```javascript
// js/data/products.js
{
    id: 13,
    name: "Gerador de Ozônio Residencial 1g/h",
    image: "img/products/gerador-ozonio-residencial-1g.jpg",
    // ...
}
```

---

## 🖼️ Imagens Temporárias

Enquanto não tiver as fotos reais, o site usa **emojis** como placeholders:

```javascript
icon: "🏠"  // Emoji aparece no lugar da imagem
```

Isso permite que o site funcione perfeitamente enquanto você prepara as imagens reais.

---

## 📱 Banco de Imagens Gratuitas (Alternativa)

Se precisar de imagens temporárias:

1. **Unsplash** - https://unsplash.com/
2. **Pexels** - https://pexels.com/
3. **Pixabay** - https://pixabay.com/
4. **Freepik** - https://freepik.com/ (alguns gratuitos)

**Buscar por:**
- "ozone generator"
- "air purifier"
- "industrial equipment"
- "water treatment"

---

## ✅ Validação Final

Depois de adicionar as imagens:

- [ ] Todas as imagens carregam corretamente?
- [ ] Imagens estão nítidas e bem iluminadas?
- [ ] Tamanhos de arquivo são pequenos (< 200KB)?
- [ ] Imagens têm proporção correta (não distorcidas)?
- [ ] Site carrega rápido mesmo com todas as imagens?

---

**Dica Final:** Comece com 2-3 produtos com imagens reais e vá adicionando aos poucos. Não precisa fazer tudo de uma vez!
