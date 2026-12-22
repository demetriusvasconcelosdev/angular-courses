# Course Forms

Edit nested course modules and lessons with Angular reactive forms.

## Run locally

Use Node 24.18+. Run `npm install`, then `npm run api` and `npm run dev` in separate terminals.

The Vite development server forwards /courses to the included local SQLite service. It is intended for single-user experiments.

## Project structure

The editor uses typed courses and nested modules. The REST adapter in src/infrastructure owns network requests. The standalone API runs in a separate Node process.

## Verification

Run `npm run build` and test creating, editing and removing a course.

<!-- fluxo -->
## Catálogo de cursos

Preencha os nomes de curso, módulo e aula e salve. O editor volta ao formulário inicial e exibe o curso para edição ou exclusão.

### Regras de negócio

- O editor Angular exige nomes e pelo menos um módulo com aula. A API grava o corpo JSON no SQLite sem repetir as validações do formulário.
- A inclusão gera um ID. A atualização substitui o documento completo. Tanto a edição quanto a exclusão devolvem 204 mesmo quando o ID não existe.

### Fluxo HTTP verificado

| Etapa | Ação | Requisição | HTTP |
| ---: | --- | --- | ---: |
| 1 | Criar registro | `POST /courses` | 201 |
| 2 | Listar registros | `GET /courses` | 200 |
| 3 | Atualizar dados | `PUT /courses/{id}` | 204 |
| 4 | Remover registro | `DELETE /courses/{id}` | 204 |

### Swagger e exemplos

O [contrato OpenAPI](docs/fluxo/openapi.json) reúne as operações do exemplo e as respostas da execução local em `http://127.0.0.1:3333`.

<details>
<summary>Abrir o contrato no Swagger UI local</summary>

Na raiz do repositório, execute o comando abaixo e abra [o Swagger UI](http://127.0.0.1:8091). O contêiner serve a documentação. Inicie a aplicação separadamente para consultar as rotas. As chamadas pelo navegador dependem das permissões de origem da API.

```sh
docker run --rm -p 127.0.0.1:8091:8080 \
  -v "$PWD/docs/fluxo:/exemplos:ro" \
  -e SWAGGER_JSON=/exemplos/openapi.json swaggerapi/swagger-ui
```

</details>

**1. Editor de curso, módulos e aulas**

![Editor de curso, módulos e aulas](docs/fluxo/1.png)

**2. Curso salvo e disponível para edição**

![Curso salvo e disponível para edição](docs/fluxo/2.png)

**3. Swagger UI com as operações de catálogo de cursos**

![Swagger UI com as operações de catálogo de cursos](docs/fluxo/3.png)
<!-- /fluxo -->
