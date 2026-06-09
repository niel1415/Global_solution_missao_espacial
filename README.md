# Global Solution - Controle de Missão Espacial

Projeto desenvolvido para a disciplina **Advanced Programming And Mobile Dev**, do curso de **Engenharia da Computação - 3º ano**.

## Descrição do Projeto

O projeto **Controle de Missão Espacial** consiste em uma solução integrada composta por um backend em **Java com Spring Boot** e um aplicativo mobile em **React Native com TypeScript**.

A aplicação tem como objetivo simular o controle de uma missão espacial, permitindo o cadastro, consulta e monitoramento de sensores, módulos computacionais e alertas críticos gerados durante a operação.

O sistema utiliza requisições HTTP do tipo **GET** e **POST** para comunicação entre o aplicativo mobile e a API.

## Tecnologias Utilizadas

### Backend

- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- H2 Database
- Maven

### Mobile

- React Native
- Expo
- TypeScript
- Axios
- React Navigation

## Funcionalidades

### Backend

- Cadastro de sensores
- Consulta de sensores
- Cadastro de módulos computacionais
- Consulta de módulos computacionais
- Cadastro de alertas críticos
- Consulta de alertas críticos
- Persistência em banco H2 modo file

### Mobile

- Tela inicial com status da missão
- Tela de listagem de sensores
- Tela de cadastro de sensores
- Tela de listagem de alertas
- Tela de cadastro de alertas
- Tela de listagem de módulos computacionais
- Tela de cadastro de módulos computacionais
- Consumo da API com GET e POST

## Endpoints da API

### Sensores

- GET `/sensores`
- POST `/sensores`

### Módulos Computacionais

- GET `/modulos`
- POST `/modulos`

### Alertas

- GET `/alertas`
- POST `/alertas`

## Como Executar o Backend

Acesse a pasta do backend:

```bash
cd backend/mission-control-api
```

Execute o projeto:

```bash
mvn spring-boot:run
```

A API ficará disponível em:

```txt
http://localhost:8080
```

Console do H2:

```txt
http://localhost:8080/h2-console
```

Configuração do H2:

```txt
JDBC URL: jdbc:h2:file:./data/missiondb
User Name: sa
Password:
```

## Como Executar o Mobile

Acesse a pasta do mobile:

```bash
cd mobile/mission-control-app
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npx expo start
```

Para executar no navegador:

```bash
npx expo start --web
```

## Integrantes

- Nicolas Alvares - RM 557271
- Gabriel Yeshua Pasquali - RM 8273
- Millena Queiroz - RM 558825

## Repositório

Global_solution_missao_espacial
