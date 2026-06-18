-- Active: 1780426283322@@127.0.0.1@5432@tarefas_equipa
-- ===================================================================
DROP TABLE IF EXISTS tarefas;
DROP TABLE IF EXISTS usuarios;

CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    criado_em TIMESTAMP DEFAULT NOW()
);

-- ===================================================================
-- TABELA: tarefas
-- ===================================================================
CREATE TABLE tarefas (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    descricao TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'pendente'
        CHECK (status IN ('pendente', 'em_andamento', 'concluida')),
    prazo DATE,
    usuario_id INTEGER REFERENCES usuarios(id) ON DELETE SET NULL,
    criado_em TIMESTAMP DEFAULT NOW()
);

-- ===================================================================
-- DADOS INICIAIS (pelo menos 5 registos por tabela)
-- ===================================================================

INSERT INTO usuarios (nome, email) VALUES
('Alberto Silva', 'alberto@equipa.cv'),
('Eder Alves', 'eder@equipa.cv'),
('Elvin Pires', 'elvin@equipa.cv'),
('Kendra Rocha', 'kendra@equipa.cv'),
('James Lima', 'james@equipa.cv');

INSERT INTO tarefas (titulo, descricao, status, prazo, usuario_id) VALUES
('Modelar base de dados', 'Criar diagrama ER e script SQL do projeto', 'concluida', '2026-06-01', 1),
('Configurar backend Express', 'Estruturar pastas controllers, routes, models e middleware', 'em_andamento', '2026-06-10', 2),
('Implementar autenticacao', 'Criar middleware de autenticacao com Bearer token', 'pendente', '2026-06-12', 3),
('Desenvolver frontend React', 'Criar componentes de listagem e formulario de tarefas', 'pendente', '2026-06-14', 4),
('Testar rotas da API', 'Validar rotas CRUD com Postman/cURL', 'pendente', '2026-06-15', 5);
