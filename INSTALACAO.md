# 🚀 GUIA DE INSTALAÇÃO RÁPIDA

## Catálogo Digital Cirel Eletro

---

## 📦 O que você recebeu

Uma pasta completa com a estrutura profissional do seu catálogo digital:

```
catalogo-cirel-eletro/
├── index.html              # Página principal
├── css/                    # Estilos (9 arquivos)
├── js/                     # JavaScript (7 arquivos)
├── img/                    # Pasta para imagens
└── README.md               # Documentação completa
```

---

## ⚡ INÍCIO RÁPIDO (3 passos)

### 1️⃣ Abrir o Catálogo

**Opção A - Simples (Clique duplo):**
```
Vá para a pasta e clique duas vezes em: index.html
```

**Opção B - Servidor Local (Recomendado):**
```bash
# Se tiver Python instalado:
cd catalogo-cirel-eletro
python -m http.server 8000

# Acesse: http://localhost:8000
```

### 2️⃣ Personalizar Contatos

Abra `index.html` no editor de texto e procure por:
- `(81) 3000-0000` → Seu telefone
- `(81) 00000-0000` → Seu WhatsApp  
- `[email protected]` → Seu email
- `Barboza - PE` → Sua localização

### 3️⃣ Colocar Online

Escolha uma opção:

**GRÁTIS:**
- [Netlify](https://netlify.com) - Arraste a pasta e pronto!
- [GitHub Pages](https://pages.github.com)
- [Vercel](https://vercel.com)

**PAGO:**
- Hostinger (R$ 8/mês)
- HostGator (R$ 13/mês)

---

## 🎨 PERSONALIZAÇÃO BÁSICA

### Mudar Cores

Edite `css/variables.css`:

```css
--primary-color: #FFD700;     /* Amarelo (logo) */
--secondary-color: #FF0000;   /* Vermelho (botões) */
--blue-accent: #0047AB;       /* Azul (detalhes) */
```

### Adicionar Produtos

Edite `js/data/products.js` e adicione:

```javascript
{
    id: 13,
    name: "Nome do Novo Produto",
    category: "residencial",  // ou comercial, industrial, agua
    description: "Descrição do produto",
    price: 999.00,
    badge: "NOVO",  // opcional
    icon: "🏠",
    specs: ["Característica 1", "Característica 2"]
}
```

### Adicionar Imagens

1. Salve a foto em: `img/products/meu-produto.jpg`
2. No produto, adicione: `image: "img/products/meu-produto.jpg"`

---

## 📱 TESTE EM DISPOSITIVOS

✅ **Desktop:** Abra em Chrome, Firefox, Safari  
✅ **Mobile:** Use Chrome DevTools (F12) ou teste no celular  
✅ **Tablet:** Teste em iPad ou emulador

---

## 🆘 PRECISA DE AJUDA?

### Problemas Comuns:

**"O site não abre"**
- Certifique-se que o arquivo `index.html` está na raiz da pasta
- Tente outro navegador

**"As cores estão erradas"**
- Limpe o cache do navegador (Ctrl+F5)
- Verifique se editou `css/variables.css`

**"Produtos não aparecem"**
- Abra o console (F12) e veja se há erros
- Verifique se o arquivo `js/data/products.js` está correto

---

## 📞 PRÓXIMOS PASSOS

1. ✅ Personalize as informações de contato
2. ✅ Adicione imagens reais dos produtos
3. ✅ Teste em diferentes dispositivos
4. ✅ Escolha uma hospedagem
5. ✅ Registre um domínio
6. ✅ Configure email profissional
7. ✅ Adicione Google Analytics
8. ✅ Divulgue nas redes sociais!

---

## 📚 DOCUMENTAÇÃO COMPLETA

Leia o arquivo `README.md` para:
- Documentação técnica completa
- Como adicionar funcionalidades
- Otimizações de SEO
- Melhorias futuras
- E muito mais!

---

## 🎯 CHECKLIST ANTES DE PUBLICAR

- [ ] Todos os telefones/emails atualizados
- [ ] Imagens dos produtos adicionadas
- [ ] Testado em Chrome, Firefox, Safari
- [ ] Testado em celular
- [ ] Links funcionando
- [ ] Hospedagem contratada
- [ ] Domínio registrado (opcional)

---

**🔌 Cirel Eletro - Qualidade é a nossa marca!**

Desenvolvido com ⚡ para Barboza, PE
