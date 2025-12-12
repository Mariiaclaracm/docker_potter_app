Perfeito! 🎉 Agora que o **repositório está criado** em:

👉 **[https://github.com/Mariiaclaracm/docker_potter_app](https://github.com/Mariiaclaracm/docker_potter_app)**

Eu preparei um **README.md completo e pronto para colar** no seu repositório.
Ele segue **100% o que o PDF do professor pede**, com instruções, estrutura, prints e modelo de dados.

Você só precisa:

✔ copiar o conteúdo abaixo
✔ colar dentro do arquivo **README.md** no seu GitHub
✔ adicionar suas imagens na pasta `prints/`

---

## 📄 **README.md pronto (cole isso no GitHub)**

```markdown
# 🚀 docker_potter_app

Aplicação de exemplo para a disciplina, usando Docker + Node.js + React + PostgreSQL.

Este projeto exibe livros de Harry Potter usando uma API pública e permite salvar favoritos em um banco de dados PostgreSQL, tudo orquestrado com Docker Compose.

---

## 📦 Tecnologias utilizadas

**Backend**
- Node.js
- Express
- Sequelize ORM
- PostgreSQL
- Docker

**Frontend**
- React
- React Router
- Axios
- Docker

**Banco de dados**
- PostgreSQL 14
- Script SQL para criação da tabela favorites

---

## 📁 Estrutura do repositório

```

docker_potter_app/
│── docker-compose.yml
│── LICENSE
│── README.md
│── dump.sql
│
├── docker_potter_api/
│     ├── controllers/
│     ├── models/
│     ├── routes/
│     ├── server.js
│     ├── package.json
│     └── Dockerfile
│
└── docker_potter_web/
├── public/
├── src/
├── package.json
└── Dockerfile

````

---

## 🛠️ Como executar o projeto

### 1. Clone o repositório

```bash
git clone https://github.com/Mariiaclaracm/docker_potter_app
cd docker_potter_app
````

---

### 2. Suba os containers com Docker Compose

```bash
docker compose up --build
```

Após isso:

* **Frontend**: [http://localhost:3000](http://localhost:3000)
* **Backend**: [http://localhost:3001](http://localhost:3001)
* **Banco de dados**: PostgreSQL padrão 5432

---

## 📌 Endpoints da API

| Método | Endpoint       | Descrição                  |
| ------ | -------------- | -------------------------- |
| GET    | /favorites     | Retorna todos os favoritos |
| POST   | /favorites     | Salva um novo favorito     |
| GET    | /favorites/:id | Retorna um favorito por ID |

---

## 🧠 Modelo de Dados

### Tabela: `favorites`

| Campo         | Tipo    | Descrição                |
| ------------- | ------- | ------------------------ |
| id            | SERIAL  | Chave primária           |
| number        | INTEGER | Número do livro          |
| originalTitle | TEXT    | Título original do livro |
| releaseDate   | TEXT    | Data de lançamento       |
| pages         | INTEGER | Número de páginas        |
| description   | TEXT    | Descrição do livro       |
| cover         | TEXT    | URL da capa              |

### SQL (dump.sql)

```sql
CREATE TABLE favorites (
  id SERIAL PRIMARY KEY,
  number INTEGER,
  originalTitle TEXT,
  releaseDate TEXT,
  pages INTEGER,
  description TEXT,
  cover TEXT
);
```

---

## 📸 Prints da aplicação (obrigatório)

Crie uma pasta chamada `prints/` e adicione 3 imagens:

### 📌 1. Tela Inicial

![Home](prints/home.png)

### 📌 2. Tela de Detalhes

![Detalhes](prints/detalhes.png)

### 📌 3. Tela de Favoritos

![Favoritos](prints/favoritos.png)

---

## 📦 Imagens publicadas no Docker Hub

**Backend (API)**
[https://hub.docker.com/r/mariiaclaracm/docker_potter_api](https://hub.docker.com/r/mariiaclaracm/docker_potter_api)

**Frontend (Web)**
[https://hub.docker.com/r/mariiaclaracm/docker_potter_web](https://hub.docker.com/r/mariiaclaracm/docker_potter_web)

---

## 📄 Licença

Este projeto está sob a licença **Creative Commons Attribution 4.0 International (CC-BY 4.0)**.
Veja o arquivo `LICENSE` para mais detalhes.

---

```

---