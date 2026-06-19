**Sistema de Gestão de Tarefas de Equipa (Tema 1)**  
Aplicação PERN Stack (PostgreSQL + Express + React + Node.js) desenvolvida para o  
   
 Trabalho Prático Nº 2 — Desenvolvimento de Aplicações Web — Universidade do Mindelo.  
Permite gerir tarefas de uma equipa: cada tarefa tem título, descrição, status,  
   
 prazo e um usuário responsável.  
**Estrutura do projeto**  
tema1-gestao-tarefas/  
 ├── backend/  
 │   ├── server.js                          # ponto de entrada + middleware de erro  
 │   ├── .env.example  
 │   ├── database/schema.sql                # script SQL completo + dados iniciais  
 │   └── src/  
 │       ├── config/db.js                   # conexão com o PostgreSQL  
 │       ├── models/tarefa.model.js          # consultas SQL (tarefas)  
 │       ├── models/usuario.model.js         # consultas SQL (usuarios)  
 │       ├── controllers/tarefa.controller.js  
 │       ├── controllers/usuario.controller.js  
 │       ├── controllers/auth.controller.js  
 │       ├── routes/tarefa.routes.js  
 │       ├── routes/usuario.routes.js  
 │       ├── routes/auth.routes.js  
 │       └── middleware/  
 │           ├── validation.middleware.js  
 │           └── auth.middleware.js  
 ├── frontend/  
 │   └── src/  
 │       ├── components/ (TarefaForm, TarefaList, TarefaItem)  
 │       ├── pages/ (TarefasPage)  
 │       └── api.js                         # chamadas fetch à API  
 └── docs/er-diagram.svg                    # diagrama ER  
   
**1. Modelação da base de dados**  
Diagrama ER: ver docs/er-diagram.svg.  
Resumo:  
- **usuarios** (id, nome, email, criado_em)  
- **tarefas** (id, titulo, descricao, status, prazo, usuario_id → FK para usuarios, criado_em)  
- Relação: um usuário pode ter várias tarefas atribuídas (1:N).  
O script SQL completo está em backend/database/schema.sql e já inclui 5 usuários  
   
 e 5 tarefas de exemplo.  
**2. Como instalar e executar**  
**Pré-requisitos**  
- Node.js 18+  
- PostgreSQL instalado e a correr localmente  
**Backend**  
cd backend  
 cp .env.example .env        # ajustar usuário/senha do PostgreSQL se necessário  
 npm install  
   
 # criar a base de dados (uma vez)  
 sudo -u postgres createdb tarefas_equipa  
 sudo -u postgres psql -d tarefas_equipa -f database/schema.sql  
   
 npm run dev                 # ou: npm start  
   
O servidor fica disponível em **http://localhost:3001**.  
**Frontend**  
cd frontend  
 npm install  
 npm run dev  
   
O frontend fica disponível em **http://localhost:5173** (porta padrão do Vite).  
**3. Endereço base da API**  
http://localhost:3001/api  
   
**4. Autenticação (JWT)**  
As rotas de leitura (GET) são públicas. As rotas de escrita (POST, PUT, DELETE)  
exigem um Bearer Token contendo um JSON Web Token (JWT) válido.  
**Login** (devolve um JWT assinado, válido por `JWT_EXPIRES_IN`):  
POST /api/login  
Body: { "usuario": "admin", "senha": "admin123" }  
Resposta: { "token": "eyJhbGciOiJIUzI1NiIs..." }  

O token é assinado com `JWT_SECRET` (definido em backend/.env) e expira  
automaticamente (padrão: 1 hora, configurável em `JWT_EXPIRES_IN`). O middleware  
`auth.middleware.js` valida a assinatura e a expiração com a biblioteca  
`jsonwebtoken`; tokens inválidos ou expirados devolvem 401.  

Use o token no header das rotas privadas:  
Authorization: Bearer <token recebido no login>  

**5. Exemplos de requisições (cURL)**  
Listar tarefas:  
curl http://localhost:3001/api/tarefas  

Buscar uma tarefa:  
curl http://localhost:3001/api/tarefas/1  

Login (copie o valor de "token" da resposta):  
curl -X POST http://localhost:3001/api/login \
  -H "Content-Type: application/json" \
  -d '{"usuario":"admin","senha":"admin123"}'  

Criar tarefa:  
curl -X POST http://localhost:3001/api/tarefas \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN_JWT>" \
  -d '{"titulo":"Revisar relatorio","descricao":"Revisar antes da entrega","status":"pendente","prazo":"2026-07-01","usuario_id":1}'  

Atualizar tarefa:  
curl -X PUT http://localhost:3001/api/tarefas/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN_JWT>" \
  -d '{"titulo":"Revisar relatorio","descricao":"Revisado","status":"concluida","prazo":"2026-07-01","usuario_id":1}'  

Apagar tarefa:  
curl -X DELETE http://localhost:3001/api/tarefas/1 \
  -H "Authorization: Bearer <TOKEN_JWT>"  

**6. Rotas disponíveis**  
| | | | |  
|-|-|-|-|  
| **Método** | **Rota** | **Privada** | **Descrição** |   
| GET | /api/tarefas | Não | Lista todas as tarefas |   
| GET | /api/tarefas/:id | Não | Mostra uma tarefa específica |   
| POST | /api/tarefas | Sim | Cria uma nova tarefa |   
| PUT | /api/tarefas/:id | Sim | Atualiza uma tarefa |   
| DELETE | /api/tarefas/:id | Sim | Apaga uma tarefa |   
| GET | /api/usuarios | Não | Lista os usuários |   
| POST | /api/login | Não | Devolve o JWT de acesso |   

**7. Notas**  
- Validação dos dados (validation.middleware.js): exige titulo e usuario_id,  
e garante que status seja um dos valores pendente, em_andamento ou concluida.  
- Tratamento de erros centralizado: middleware (err, req, res, next) no final do  
server.js, devolve { mensagem: ... } e regista o erro no console.  
- Autenticação: middleware lê o header Authorization, valida o formato  
Bearer <token>, verifica a assinatura JWT com `jsonwebtoken` e confere se o  
token não expirou (status 401 em caso de token ausente, inválido ou expirado).  
- Variáveis `ADMIN_USER` / `ADMIN_PASSWORD` (backend/.env) definem as credenciais  
aceites em POST /api/login; é um login simples de demonstração, sem tabela de  
usuários com senha — não usar este esquema em produção.  
