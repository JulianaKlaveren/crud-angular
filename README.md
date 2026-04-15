# CrudAngular

Aplicação CRUD desenvolvida com Angular, demonstrando cadastro e consulta de clientes em uma interface simples e funcional.

## Tecnologias utilizadas

- Angular 21
- Angular Material
- Angular Router
- Angular Forms
- RxJS
- TypeScript 5
- Angular CLI
- @angular/flex-layout
- ngx-mask
- uuid
- Vitest (configuração básica de testes)

## Estrutura do projeto

A aplicação está organizada em `src/app` com as seguintes partes principais:

- `app.ts` e `app.routes.ts`: inicialização da aplicação e configuração de rotas.
- `cliente.service.ts`: serviço para gerenciar os dados de cliente.
- `brasilapi.ts` e `brasilapi.models.ts`: exemplos de integração com API e tipagem de dados.
- `cadastro/`: formulário de cadastro de cliente.
- `consulta/`: tela de listagem/consulta de clientes.

## O que foi aprendido

- Criar e configurar um projeto Angular usando Angular CLI.
- Construir rotas e navegação em uma SPA.
- Trabalhar com formulários e validações no Angular.
- Integrar Angular Material para interface e componentes visuais.
- Separar lógica de dados em serviços reutilizáveis.
- Usar máscaras de campo com `ngx-mask`.
- Estruturar componentes e módulos de forma limpa.
- Implementar uma base para futuras funcionalidades de CRUD completo.

## Como executar

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor de desenvolvimento:

```bash
npm start
```

3. Acesse no navegador:

```bash
http://localhost:4200/
```

## Comandos úteis

- `npm start`: inicia a aplicação com `ng serve`.
- `npm run build`: gera a versão de produção.
- `npm run watch`: compila em modo observação para desenvolvimento.
- `npm test`: executa testes unitários.

## Observações

Este projeto é um bom ponto de partida para evoluir para um CRUD completo com persistência em backend, autenticação e gerenciamento avançado de dados.
