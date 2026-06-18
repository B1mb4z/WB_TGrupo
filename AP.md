# Guião de Apresentação — Tema 1: Sistema de Gestão de Tarefas de Equipa

Trabalho Prático Nº 2 — Desenvolvimento de Aplicações Web — PERN Stack
Equipa: Aurien, Herisene, Elvin | Duração total: 15 minutos

---

## Antes de começar (checklist)

- [ ] Backend a correr (`npm run dev` na pasta `backend`) e a mostrar "Servidor a correr em http://localhost:3001" no terminal.
- [ ] Frontend a correr (`npm run dev` na pasta `frontend`), aberto no navegador.
- [ ] PostgreSQL ligado, com a base `tarefas_equipa` já populada (5 usuários, 5 tarefas).
- [ ] Postman ou terminal aberto com os exemplos de cURL do README prontos para copiar/colar.
- [ ] Editor de código (VS Code) aberto com a pasta do projeto, para mostrar os ficheiros sem perder tempo a procurar.
- [ ] Diagrama ER (`docs/er-diagram.svg`) aberto numa aba.
- [ ] Decidir, antes de entrar na sala, quem fala em cada bloco (sugestão de distribuição abaixo).

## Distribuição de tempo (15 minutos)

| Bloco | Conteúdo | Tempo | Sugestão de quem fala |
|---|---|---|---|
| 1 | Abertura e objetivo | 1 min | Aurien |
| 2 | Estrutura do projeto | 1.5 min | Aurien |
| 3 | Modelação da base de dados | 2 min | Herisene |
| 4 | Backend: rotas, controllers e models | 2.5 min | Herisene |
| 5 | Middlewares (validação, erros, autenticação) | 3 min | Elvin |
| 6 | Integração com PostgreSQL | 1.5 min | Elvin |
| 7 | Frontend React | 2.5 min | Elvin |
| 8 | Demonstração ao vivo | 1 min | Quem estiver mais confortável a navegar |
| — | Encerramento e perguntas | (resto) | Todos |

Ajustem os nomes conforme o que cada um preparou, mas mantenham a ordem — ela segue exatamente os pontos que o enunciado pede para explicar.

---

## Bloco 1 — Abertura (1 min)

**Mostrar no ecrã:** nada ainda, ou o separador do navegador com a aplicação já aberta.

**O que dizer:**

"Boa tarde. Somos o grupo do Tema 1, Sistema de Gestão de Tarefas de Equipa. O objetivo do projeto é gerir as tarefas de uma equipa, com atribuição a um responsável, definição de status e prazo. Desenvolvemos a aplicação seguindo a stack PERN: PostgreSQL para a base de dados, Express para o backend, React para o frontend, tudo sobre Node.js. Vamos mostrar a estrutura do projeto, a modelação da base de dados, os middlewares que implementámos, a integração com o PostgreSQL e por fim a integração entre o frontend e o backend, terminando com uma demonstração ao vivo."

---

## Bloco 2 — Estrutura do projeto (1.5 min)

**Mostrar no ecrã:** a árvore de pastas no VS Code (`backend/` e `frontend/`).

**O que dizer:**

"O projeto está dividido em duas partes independentes. No backend, separámos as responsabilidades em camadas: a pasta `routes` define os caminhos da API, `controllers` contém a lógica de cada operação, `models` é a única camada que fala diretamente com a base de dados, e `middleware` guarda as funções que correm antes dos controllers, como validação e autenticação. Esta separação significa que, por exemplo, se quiséssemos trocar o PostgreSQL por outra base de dados, só precisaríamos de alterar os ficheiros em `models`, sem tocar nas rotas ou nos controllers.

No frontend, seguimos a mesma lógica de organização: `components` tem os componentes reutilizáveis — `TarefaForm`, `TarefaList` e `TarefaItem` — e `pages` tem a página principal, `TarefasPage`, que é quem orquestra tudo."

---

## Bloco 3 — Modelação da base de dados (2 min)

**Mostrar no ecrã:** `docs/er-diagram.svg` e depois `backend/database/schema.sql`.

**O que dizer:**

"Para este sistema identificámos duas entidades principais: `usuarios` e `tarefas`. Um usuário pode ter várias tarefas atribuídas, mas cada tarefa tem apenas um responsável — por isso a relação é um-para-muitos, com a chave estrangeira `usuario_id` na tabela `tarefas` a apontar para o `id` da tabela `usuarios`.

A tabela `usuarios` guarda nome e email. A tabela `tarefas` guarda título, descrição, status, prazo e o `usuario_id`. Usámos uma restrição `CHECK` no campo `status` para garantir, já a nível de base de dados, que só pode ter os valores `pendente`, `em_andamento` ou `concluida`. Também definimos `ON DELETE SET NULL` na chave estrangeira: se um usuário for removido, as tarefas dele não são apagadas, ficam apenas sem responsável.

O script completo está em `database/schema.sql` e já insere 5 usuários e 5 tarefas de exemplo, como o enunciado pedia."

---

## Bloco 4 — Backend Express: rotas, controllers e models (2.5 min)

**Mostrar no ecrã:** `src/routes/tarefa.routes.js`, depois `src/controllers/tarefa.controller.js`, depois `src/models/tarefa.model.js`.

**O que dizer:**

"Implementámos as cinco rotas CRUD completas para o recurso `tarefas`: `GET /api/tarefas` para listar todas, `GET /api/tarefas/:id` para uma específica, `POST /api/tarefas` para criar, `PUT /api/tarefas/:id` para atualizar e `DELETE /api/tarefas/:id` para apagar.

Nenhuma rota tem lógica diretamente nela — cada rota só aponta para uma função no controller. Por exemplo, a rota de criação chama `tarefaController.criar`, que está isolado no ficheiro de controllers. O controller, por sua vez, nunca escreve SQL diretamente: ele chama funções do `model`, como `tarefaModel.criar`, que é quem de facto executa o `INSERT` na base de dados.

Todos os controllers usam `try/catch`: se algo correr mal — por exemplo, a base de dados estiver em baixo — o erro é passado para `next(erro)`, que entrega o erro ao middleware central de tratamento de erros, que vamos mostrar a seguir."

---

## Bloco 5 — Middlewares (3 min)

**Mostrar no ecrã:** `src/middleware/validation.middleware.js`, `server.js` (a parte final), `src/middleware/auth.middleware.js`.

### 5.1 Validação

"Antes de qualquer criação ou atualização de tarefa, passamos pelo `validation.middleware.js`. Ele verifica dois tipos de regras: campos obrigatórios — `titulo` e `usuario_id` não podem estar vazios — e uma regra de negócio — se o campo `status` for enviado, tem de ser um dos três valores válidos. Se alguma destas condições falhar, devolvemos imediatamente `status 400` com uma mensagem clara, sem chegar a tocar na base de dados."

### 5.2 Tratamento de erros centralizado

"No final do `server.js`, depois de todas as rotas estarem registadas, temos um único middleware de erro, com a assinatura `(err, req, res, next)`. É o Express que reconhece esta assinatura especial e só chama esta função quando algum `next(erro)` foi acionado antes. Ele regista o erro no `console.error`, define o status — usa `err.status` se existir, senão usa `500` — e devolve sempre a mesma estrutura de resposta: `{ mensagem: ... }`. Isto evita ter tratamento de erro repetido em cada controller."

### 5.3 Autenticação

"Para proteger as rotas de escrita — criar, atualizar e apagar — usamos o `auth.middleware.js`. Ele lê o header `Authorization`, confirma que está no formato `Bearer <token>`, e compara o token recebido com o token fixo definido na variável de ambiente `AUTH_TOKEN`. Se o header não existir, estiver no formato errado, ou o token não corresponder, devolvemos `status 401`. As rotas de leitura, como listar tarefas, ficam públicas, porque não alteram dados."

---

## Bloco 6 — Integração com PostgreSQL (1.5 min)

**Mostrar no ecrã:** `src/config/db.js` e novamente `src/models/tarefa.model.js`.

**O que dizer:**

"A ligação à base de dados é feita através da biblioteca `pg`, com um `Pool` de conexões configurado em `config/db.js`, lendo os dados — utilizador, senha, host, porta e nome da base — das variáveis de ambiente no ficheiro `.env`. Isto significa que nenhuma credencial fica escrita diretamente no código.

Nos models usamos consultas SQL parametrizadas, com `$1`, `$2`, e assim por diante, em vez de concatenar strings — isto protege contra injeção de SQL. Por exemplo, a listagem de tarefas faz um `JOIN` com a tabela `usuarios` para já trazer o nome do responsável junto com cada tarefa, evitando que o frontend tenha de fazer consultas extra."

---

## Bloco 7 — Frontend React (2.5 min)

**Mostrar no ecrã:** `src/pages/TarefasPage.jsx`, depois `src/api.js`, depois rapidamente `TarefaForm.jsx` e `TarefaList.jsx`.

**O que dizer:**

"No frontend, a página `TarefasPage` concentra toda a lógica de estado com `useState`: guarda a lista de tarefas, a lista de usuários, a tarefa que está a ser editada, o token de autenticação e as mensagens de sucesso ou erro mostradas ao utilizador.

Usamos `useEffect` para carregar as tarefas e os usuários automaticamente quando a página abre, fazendo as duas chamadas `fetch` em paralelo. Todas as chamadas à API estão centralizadas no ficheiro `api.js`, que tem uma função para cada operação — `getTarefas`, `criarTarefa`, `atualizarTarefa`, `apagarTarefa` — e cada uma delas usa `try/catch` para capturar erros da API e devolvê-los de forma que a página os possa mostrar ao utilizador.

Os componentes `TarefaForm`, `TarefaList` e `TarefaItem` recebem os dados sempre via props: o `TarefaForm` não sabe nada sobre a API, ele só recebe os usuários disponíveis e uma função `onSalvar`; quem decide o que fazer com os dados é a página principal. Isto mantém os componentes simples e reutilizáveis.

Por fim, as ações de criar, editar e apagar só ficam visíveis depois do login — usamos um endpoint simples `POST /api/login` que devolve o token fixo, guardado depois no `localStorage`, e enviado no header `Authorization` em cada chamada protegida."

---

## Bloco 8 — Demonstração ao vivo (1 min)

**Mostrar no ecrã:** a aplicação no navegador.

**Roteiro sugerido (rápido, direto):**

1. Mostrar a lista de tarefas já carregada da base de dados.
2. Fazer login com `admin` / `admin123`.
3. Criar uma tarefa nova rapidamente, mostrando que aparece na lista.
4. Editar essa mesma tarefa, mudando o status para "concluída".
5. Apagar a tarefa, mostrando que desaparece da lista.
6. (Opcional, se houver tempo) Tentar criar uma tarefa sem usuário responsável, mostrando a mensagem de erro 400 da validação.

---

## Encerramento (0.5 min)

"Com isto cobrimos os requisitos pedidos: modelação da base de dados, backend organizado em camadas, validação, tratamento de erros centralizado, autenticação básica, persistência em PostgreSQL e um frontend React totalmente integrado com a API. Ficamos disponíveis para perguntas."

---

## Perguntas frequentes do júri (e respostas sugeridas)

**"Porque é que separaram controllers de models?"**
Para que cada camada tenha uma única responsabilidade: o controller trata da requisição e resposta HTTP, o model trata exclusivamente do acesso aos dados. Isto facilita testar e substituir partes do sistema sem afetar o resto.

**"O que acontece se o token estiver errado?"**
O middleware de autenticação devolve imediatamente `status 401` com uma mensagem, e a requisição nunca chega ao controller nem à base de dados.

**"Porque é que o GET não exige autenticação?"**
Porque listar tarefas é uma operação de leitura sem risco para os dados; reservámos a autenticação para as operações que alteram o estado da base de dados — criar, atualizar e apagar.

**"Como garantem que os dados estão corretos antes de gravar?"**
Através do middleware de validação, que corre antes do controller e impede que dados inválidos cheguem à base de dados, devolvendo erro 400 com uma mensagem explicando o motivo.

**"O token é seguro para um sistema real?"**
Não — é uma simplificação para o âmbito do trabalho prático. Num sistema real, usaríamos JWT com expiração e seria gerado por usuário, em vez de um token fixo partilhado.

**"Como é que o frontend sabe se houve erro na API?"**
Cada função em `api.js` verifica `resposta.ok`; se a resposta não for bem sucedida, lança um erro com a mensagem devolvida pelo backend, que é capturado pelo `try/catch` na página e mostrado ao utilizador.