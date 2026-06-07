# 📲 ApexQR | Gerador de QR Code & PIX Profissional

Uma ferramenta **verdadeiramente útil de produtividade** criada para o seu portfólio. Permite gerar QR Codes com personalização estética avançada e criar códigos de pagamento Pix estáticos reais seguindo o padrão EMV oficial do Banco Central.

---

## 🎨 Características do Design & UX (Carbon Developer Theme)

- **Layout Escuro Premium:** Paleta de cores em grafite profundo (`#0d0e12`) com elementos em roxo translúcido e verde menta para ações financeiras.
- **Acordeão de Estilização:** Controles agrupados de forma organizada para customizar cores, formatos de pontos e cantos.
- **Preview Instantâneo:** Visualização em tempo real do QR Code centralizada dentro de um contêiner com efeito de brilho suave (*glow*).

---

## ⚡ Recursos Dinâmicos & Lógica do Pix

1. **Calculadora e Gerador de Payload PIX Real:**
   - O JavaScript coleta a chave Pix (e-mail, telefone, CPF, CNPJ ou chave EVP), o nome do recebedor, a cidade, a descrição e o valor opcional.
   - Gera a **string EMV oficial de pagamento Pix** ("Pix Copia e Cola") em tempo real, calculando o checksum **CRC16/CCITT** nativamente em JS.
   - O código gerado é compatível com qualquer aplicativo de banco brasileiro.
2. **Personalização Avançada (qr-code-styling.js):**
   - **Cores Dinâmicas:** Seleção de cor dos pontos, cor de fundo e cores independentes para a borda e o centro dos olhos (cantos) do QR Code.
   - **Formatos:** Opção de arredondar os cantos do QR Code ou dos dados (pontos tradicionais, fluidos ou sofiscados).
   - **Upload de Logotipo:** O usuário pode fazer o upload de seu próprio logotipo em PNG/JPG para ser inserido no centro do QR Code, ou escolher presets (Pix, WhatsApp, Instagram).
3. **Exportação & Utilidade:**
   - Botão para copiar a string Pix com um clique e feedback em toast de notificação.
   - Exportação em **PNG** ou **SVG** (formato vetorial de alta definição para impressão de banners).

---

## 🚀 Como Executar a Ferramenta

Como o projeto utiliza tecnologias puras da web:

1. Dê um clique duplo em [index.html](file:///C:/Users/showk/gerador-qrcode-pix/index.html) para abrir diretamente no navegador.
2. Acesse a aba **PIX Estático**, preencha os dados e copie o código "Copia e Cola" ou baixe o QR Code.
3. Altere o formato dos pontos no acordeão "Formatos e Design" e veja o visual do código mudar instantaneamente!

---

## 💼 Como Vender seu Trabalho Freelance com este Projeto

Esta ferramenta prova a recrutadores e clientes que você sabe lidar com regras de negócios reais (como a especificação do Banco Central para pagamentos Pix) e integrar bibliotecas de renderização avançadas de forma responsiva.
- *"Eu desenvolvo integradores de pagamento Pix dinâmicos para lojas e e-commerces, permitindo gerar cobranças personalizadas instantaneamente no checkout sem precisar de intermediários ou gateways de pagamento caros."*
- *"Seu negócio pode gerar placas de acrílico com QR Codes vetoriais (SVG) da mesa com o cardápio e a chave Pix corretos, gerados sob medida com a identidade visual da sua marca."*
