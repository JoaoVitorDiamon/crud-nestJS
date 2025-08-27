# 🧪 Cadastro de Agricultores

## 📌 Descrição
Aplicação para cadastro, edição, listagem e exclusão de agricultores, com validação de CPF e regras de negócio específicas.  
Backend em **NestJS/Node.js**, frontend em **Next.js/React** e banco de dados **MongoDB**.

---

## ⚙️ Tecnologias Utilizadas
- **Backend:** Node.js, NestJS
- **Frontend:** React / Next.js
- **Banco de Dados:** MongoDB
- **Validação:** Zod, CPF Validator
- **Gerenciamento de pacotes:** npm
- **Contêinerização:** Docker Compose

---

## 📦 Estrutura do Projeto
- `/backEnd` → Backend NestJS/Node.js
- `/front` → Frontend React/Next.js
- `/docker-compose.yml` → Configuração do MongoDB e backend

---

## 🗂 Regras de Negócio
1. **Criação de Agricultor:**  
   - `fullName` e `cpf` obrigatórios  
   - `birthDate` e `phone` opcionais  
   - `active` default true
2. **CPF Único:** Não é permitido cadastrar dois agricultores com o mesmo CPF.  
3. **Validação de CPF:** Deve seguir o algoritmo oficial brasileiro.  
4. **Edição:** Todos os dados podem ser alterados, exceto o CPF.  
5. **Exclusão:** Só permitido se `active` for false.  
6. **Listagem:** Tabela com ações de edição e exclusão

---

# 📄 Documentação API
-URL: **localhost:3333/api**

Endpoints da API
- **GET** `/farmer` → Lista todos os agricultores  
- **POST** `/farmer` → Cria um novo agricultor  
- **PUT** `/farmer/:id` → Atualiza um agricultor (exceto CPF)  
- **DELETE** `/farmer/:id` → Remove um agricultor (somente se `active = false`)

---

## 🚀 Rodando a Aplicação

### 1. Backend com Docker
```bash
cd BackEnd

docker-compose up -d

npm run start
```
### 2. Front End
```bash
cd FrontEnd

npm install

npm run dev
```