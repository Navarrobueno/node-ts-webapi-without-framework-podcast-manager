# 🎧 Podcast Manager

Um app ao estilo **Netflix**, feito para centralizar diferentes episódios de podcasts, organizados por categorias e com a possibilidade de filtragem.

## 📌 Descrição

O **Podcast Manager** tem como objetivo facilitar o acesso a podcasts de diferentes temas, permitindo ao usuário:

- Navegar por categorias de podcasts.
- Visualizar capas, títulos e links para os episódios.
- Filtrar episódios por nome de podcast.
- Obter os dados através de uma **API REST** em formato **JSON**.

---

## 🚀 Features

- 📂 **Listagem por categoria**: episódios organizados em sessões como:
  - Saúde
  - Fitness
  - Mentalidade
  - Humor
  - Esporte
  - Outros

- 🔍 **Filtro por nome do podcast**: encontre rapidamente o conteúdo desejado.

- 🌐 **API REST JSON**: os dados são servidos em formato JSON, contendo:
  - `podcastName`
  - `epsode`
  - `videoId`
  - `category` (lista de categorias relacionadas)

---

## 📄 Exemplo de JSON

```json
[
  {
    "podcastName": "flow",
    "epsode": "CBUM - Flow #319",
    "videoId": "pQSuQmUfS30",
    "category": ["saúde", "bodybuilder"]
  },
  {
    "podcastName": "flow",
    "epsode": "RUBENS BARRICHELLO - Flow #339",
    "videoId": "4KDGTdiOV4I",
    "category": ["esporte", "corrida"]
  }
]
```


## 🛠️ Tecnologias

Node.js (API REST)

JSON (para retorno dos dados)

YouTube Thumbnails
 para imagens de capa


## 📌 Como rodar o projeto

Clone o repositório:
```
git clone https://github.com/Navarrobueno/node-ts-webapi-without-framework-podcast-manager.git
cd node-ts-webapi-without-framework-podcast-manager

```

## Instale as dependências
```
npm install

```

## Compile o TypeScript

```
npm run build

```

## Inicie o Servidor

```
npm run start:dev

```

O servidor rodará por padrão em http://localhost:3333


## 🌐 Endpoints

1. Listar todos os episódios

```

GET http://localhost:3333/api/list

```

🔹 Retorna todos os episódios cadastrados.

2. Filtrar episódios por podcast

```
GET http://localhost:3333/api/episode?p=dlshow

```

🔹 Retorna apenas episódios do podcast dlshow.

