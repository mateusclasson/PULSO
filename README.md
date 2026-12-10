# PULSO — Plataforma de Gestão de Eventos e Venda de Ingressos

Projeto acadêmico Full-Stack desenvolvido em **Java 17 (Spring Boot 3.3)** + **MySQL (Porta 3307)** + **React (Vite + Tailwind CSS)**, inspirado na plataforma Sympla.

---

## 1. Requisitos Atendidos
- **Arquitetura em Camadas:** `controller`, `service`, `repository`, `dto`, `model`, `security`, `exception`, `config`.
- **CRUD Completo:** Eventos, Categorias, Tags, Tipos de Ingresso, Pedidos/Ingressos e Usuários.
- **Banco de Dados Relacional (MySQL):** 7 entidades com relacionamentos **1:N** e **N:N** (`eventos` <-> `tags` via `evento_tags`).
- **Segurança:**
  - Autenticação com **Google Identity Services (OAuth2 / ID Token)** + login local com JWT (`Bearer Token`).
  - Validação anti-bot **Cloudflare Turnstile** no login e cadastro.
  - Controle de acesso baseado em perfis (**`ADMIN`** e **`CLIENTE`**).
- **Tratamento Global de Exceções:** `@RestControllerAdvice` (`GlobalExceptionHandler`) com respostas padronizadas (`ApiErrorResponse`) e mensagens claras para regras de negócio violadas.
- **Documentação Swagger / OpenAPI 3:** Configurada com suporte a JWT em `http://localhost:8080/swagger-ui.html`.
- **Documento de Escopo e DER / Modelo Lógico:** Disponíveis na pasta `docs/`.

---

## 2. Pré-requisitos
1. **Java JDK 17** (`java -version`)
2. **Maven 3.8+** (ou usar `./mvnw` / IDE IntelliJ / Eclipse / VS Code)
3. **MySQL Server** rodando na **porta `3307`** com usuário **`root`** (sem senha por padrão, configurável em `backend/src/main/resources/application.properties`).
4. **Node.js 18+** e **npm** (para o frontend React).

---

## 3. Como Executar o Backend (Spring Boot)

1. Certifique-se de que o MySQL está ativo na porta **3307**. O banco `pulso_db` será criado automaticamente (`createDatabaseIfNotExist=true`), e o `DataInitializer` criará todas as tabelas e dados iniciais na primeira execução.
2. Caso seu MySQL `root` possua senha, edite `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3307/pulso_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=America/Sao_Paulo
   spring.datasource.username=root
   spring.datasource.password=SUA_SENHA_AQUI
   ```
3. Inicie a aplicação:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
4. Acesse a API e o Swagger UI:
   - API Base: `http://localhost:8080/api`
   - Swagger UI: `http://localhost:8080/swagger-ui.html`

---

## 4. Como Executar o Frontend (React + Vite)

1. Em outro terminal, acesse a pasta `frontend`:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Abra no navegador: `http://localhost:5173`

---

## 5. Credenciais Pré-Cadastradas para Teste

| Perfil | E-mail | Senha | Permissões |
| :--- | :--- | :--- | :--- |
| **ADMIN** | `admin@pulso.com` | `123456` | Gerencia categorias, tags, todos os eventos, usuários e check-in QR Code |
| **CLIENTE** | `cliente@pulso.com` | `123456` | Cria seus próprios eventos, compra ingressos, visualiza QR Codes e cancela pedidos |

---

## 6. Configuração Opcional de Chaves Reais (Google OAuth & Cloudflare Turnstile)
- **Cloudflare Turnstile:** Já vem configurado com a *Site Key* (`1x00000000000000000000AA`) e *Secret Key* (`1x0000000000000000000000000000000AA`) oficiais de teste da Cloudflare (validam realmente na API da Cloudflare!). Para produção, substitua por suas chaves do painel Cloudflare.
- **Google Login:** No frontend (`frontend/.env`) e backend (`application.properties`), informe seu `GOOGLE_CLIENT_ID` do Google Cloud Console. Enquanto não configurado, o botão de Login com Google oferece também um modo de autenticação rápida para demonstração acadêmica.
