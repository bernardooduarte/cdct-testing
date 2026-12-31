# 🛡️ CDCT Testing (Consumer-Driven Contract Testing)

Este repositório é uma implementação prática de **Testes de Contrato Orientados ao Consumidor** utilizando o framework **Pact**.

O objetivo é demonstrar como garantir a integração segura entre microsserviços (Frontend e Backend) sem a necessidade de testes de integração lentos e frágeis.

## 🚀 Tecnologias Utilizadas

- **Node.js** & **TypeScript**: Base do projeto.
- **Express**: API REST (O Provedor).
- **Jest**: Runner de testes.
- **Pact**: Framework de teste de contrato.
- **GitHub Actions**: Pipeline de CI/CD automatizado.

---

## ⚙️ Como Funciona

A arquitetura de testes deste projeto segue o fluxo do Pact:

1.  **O Consumidor (Frontend Fake)**: Define um "contrato" (expectativa) de como a API deve responder. Ao rodar este teste, um arquivo JSON é gerado.
2.  **O Contrato (Pact File)**: Um arquivo JSON que serve como "lei" entre as partes.
3.  **O Provedor (API Real)**: Lê o arquivo de contrato e verifica se sua implementação atual atende às expectativas do consumidor.

---

## 🛠️ Instalação e Uso

### 1. Pré-requisitos
- Node.js 22
- npm

### 2. Instalação
Clone o repositório e instale as dependências:

```bash
npm ci
```

### 3. Rodando a API (Backend)
Para subir a API localmente na porta 3001:

```bash
npm start
```
*Acesse: http://localhost:3001/technologies*

---

## 🧪 Executando os Testes

### Passo 1: Teste do Consumidor (Gera o Contrato)
Este comando simula o Frontend fazendo requisições. Se passar, ele gera o arquivo de contrato na pasta `pacts/`.

```bash
npm run test:consumer
```

### Passo 2: Teste do Provedor (Verifica a API)
Este comando sobe a API real (em uma porta de teste) e verifica se ela cumpre o contrato gerado no passo anterior.

```bash
npm run test:provider
```

### Rodar Tudo de Uma Vez
Para rodar o ciclo completo (Geração + Verificação):

```bash
npm run test:contract
```

---

### Atrás de um proxy

O `jest.config.js` remove as variáveis `HTTP_PROXY` e similares. Sem isso, o axios e o Pact mandavam até as chamadas a `127.0.0.1` pelo proxy, e os testes falhavam com 403.

Para um exemplo com frontend e Pact Broker, veja [contract-testing-microservices-example](https://github.com/bernardooduarte/contract-testing-microservices-example).

---

## 📂 Estrutura do Projeto

```bash
cdct-testing/
├── src/
│   └── api/                 # Código da API (Express)
├── tests/
│   └── contract/
│       ├── consumer/        # Testes que geram o contrato (.spec.ts)
│       └── provider/        # Testes que validam a API (.spec.ts)
├── pacts/                   # Contratos JSON gerados automaticamente
├── .github/workflows/       # Pipeline de CI/CD
└── package.json
```

## 🤖 CI/CD (GitHub Actions)

Este projeto conta com um workflow configurado em `.github/workflows/contract-tests.yml`.
Toda vez que um `push` ou `pull_request` é feito na branch `main`, o GitHub Actions:

1.  Instala as dependências.
2.  Roda os testes do consumidor (gerando o contrato).
3.  Roda os testes do provedor (validando o contrato).
4.  Garante que nenhuma mudança quebre a integração.

---

## 📚 Referências

- [Documentação Oficial do Pact](https://docs.pact.io/)
- [Pact JS](https://github.com/pact-foundation/pact-js)
