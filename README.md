# Photo Opp API – Backend

Backend desenvolvido em **Node.js com TypeScript** para o desafio técnico da Nex Lab.
A API é responsável por gerenciar autenticação, controle de acesso (RBAC), armazenamento de fotos capturadas e geração de QR Codes para download das imagens.

---

# 🚀 Tecnologias Utilizadas

- **Node.js**
- **TypeScript**
- **Express**
- **JWT (JSON Web Token)** – autenticação
- **RBAC (Role Based Access Control)** – controle de permissões
- **Multer** – upload de imagens
- **QRCode** – geração de QR Code
- **UUID** – geração de identificadores únicos
- **Cors**
- **Dotenv**

---

# 📌 Funcionalidades da API

- Autenticação de usuários
- Controle de acesso baseado em papéis (**Admin / Promotor**)
- Upload e armazenamento de fotos
- Registro das fotos capturadas
- Geração de QR Code para download da imagem
- Listagem paginada de fotos
- Filtros por **data e hora**
- Métricas de:
  - total de fotos
  - total de fotos filtradas

---

# 🔐 Controle de Acesso

A aplicação possui dois tipos de usuários:

### Promotor

- Acessa o fluxo da ativação
- Pode capturar e enviar fotos

### Admin

- Acessa o painel administrativo
- Visualiza fotos capturadas
- Filtra por data/hora
- Consulta QR Codes das imagens

---

# 📂 Estrutura do Projeto

```
src
│
├── config
├── controllers
├── database
├── middlewares
├── repository
├── routes
├── types
├── utils
└── server.ts
```

---

# ▶️ Como Rodar o Projeto

### 1️⃣ Clonar repositório

```bash
git clone https://github.com/gabrieldealmeidadev/photo-backend.git
```

### 2️⃣ Entrar na pasta

```bash
cd backend
```

### 3️⃣ Instalar dependências

```bash
npm install
```

### 4️⃣ Criar arquivo `.env`

Exemplo:

```
PORT=3000
JWT_SECRET=secret
```

### 5️⃣ Rodar projeto

```bash
npm run dev
```

Servidor disponível em:

```
http://localhost:3000
```

---

# 📦 Endpoints Principais

### Auth

- `POST /auth/login`

### Fotos

- `POST /photos`
- `GET /photos`
- `GET /photos/:id`

---

# 👨‍💻 Autor

Desenvolvido como parte do desafio técnico **Nex Lab**.
