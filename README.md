# Loja Stitch - E-commerce de Pelúcias

Este é o repositório da Loja Stitch, um e-commerce moderno e responsivo especializado em pelúcias, acessórios e papelaria temática.

## Tecnologias Utilizadas

- **Fronend**: Next.js 14, React, Tailwind CSS, Framer Motion
- **Banco de Dados**: Prisma, SQLite
- **Estilização**: Shadcn UI, Lucide Icons
- **Pagamento**: Integração direta com WhatsApp para finalização de pedido

## Funcionalidades

- Catálogo completo de produtos com filtros por categoria.
- Carrinho de compras persistente.
- Checkout otimizado enviando o pedido direto para o WhatsApp do vendedor.
- Painel administrativo para gestão de produtos, banners e configurações.
- Layout 100% responsivo e otimizado para mobile.

## Como Rodar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/charlesoficial/lojastich-website.git
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure o arquivo `.env`:
   ```bash
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="sua-chave-secreta"
   ADMIN_EMAIL="seu-email@admin.com"
   ADMIN_PASSWORD="sua-senha"
   ```

4. Prepare o banco de dados:
   ```bash
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```

5. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

O site estará disponível em `http://localhost:3000`.

## Contato

Charles Mendonca - Studio Cibernetic
