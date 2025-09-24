# Podcast Manager:

### Descrição:

Um app ao estilo netflix, aonde possa centralizar diferentes epsódios de podcasts separados por categorias

### Features:

- Listar os epsódios podcasts em sessões de categorias
- [saúde, fitness, mentalidade, humor]
- Filtrar epsódios por nome de podcast

### Como vou implementar:

Vou retornar em uma api rest (Json) o nome do podcast, nome do eps, imagem de capa, link.

```js
[{
    podcastName: "flow",
    epsode: "CBUM - Flow #319",
    videoId: "pQSuQmUfS30",
    cover:"https://i.ytimg.com/vi/pQSuQmUfS30/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCY0Mpjnn8itKAySqpfAgC0QURZKw",
    link:"https://www.youtube.com/watch?v=pQSuQmUfS30",
    category:["saúde", "bodybuilder"]

},

{
    podcastName: "flow",
    epsode: "RUBENS BARRICHELLO - Flow #339",
     videoId:"4KDGTdiOV4I",
    cover:"https://i.ytimg.com/vi/4KDGTdiOV4I/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAtWl19lVt6bBUk6hLfg7WpLjTTYQ",
    link:"https://www.youtube.com/watch?v=4KDGTdiOV4I",
    category:["esporte", "corrida"]

}



]
```