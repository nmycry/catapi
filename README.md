# Gatos 🐱 – Front-End com TheCatAPI

**Autor:** Jhonatan Rotta Santana

Projeto front-end simples (HTML/CSS/JS puro) que consome a **[TheCatAPI]** para exibir gatinhos, favoritar, votar e gerenciar favoritos.

## 🎯 Objetivo
Demonstrar consumo de uma API pública com múltiplas páginas, imagens vindas da API, e uso de pelo menos **dois métodos HTTP** (GET, POST e DELETE).

**API escolhida:** TheCatAPI (https://thecatapi.com/)
- Documentação: https://docs.thecatapi.com/
- Endpoints usados: `/v1/images/search`, `/v1/breeds`, `/v1/favourites`, `/v1/votes`

> ⚠️ Para endpoints de favoritos e votos é necessário usar uma **API Key** (gratuita). Crie uma conta em https://thecatapi.com/ e substitua o valor de `API_KEY` em `js/main.js`.

## 🧱 Estrutura
```
index.html           -> Página inicial (galeria com filtro por raça)
favorites.html       -> Lista de favoritos (com remoção)
votes.html           -> Votar (up/down) e ver votos recentes
css/estilo.css       -> Estilos
js/main.js           -> Lógica de integração com API
README.md
```

## 🚀 Como executar
1. Obtenha uma API Key gratuita em https://thecatapi.com/
2. Edite `js/main.js` e substitua `API_KEY = "SUA_API_KEY_AQUI"` pela sua chave.
3. Abra `index.html` no navegador.


## 🛠 Tecnologias utilizadas
- HTML5
- CSS3
- JavaScript (Fetch API)
- TheCatAPI

## 🔀 Exemplos de requisições utilizadas

| Página        | Tipo requisição | Endpoint                       |
|---------------|------------------|--------------------------------|
| index.html    | GET              | `/v1/breeds`                   |
| index.html    | GET              | `/v1/images/search`            |
| favorites.html| GET              | `/v1/favourites`               |
| favorites.html| DELETE           | `/v1/favourites/{favourite_id}`|
| votes.html    | POST             | `/v1/votes`                    |
| votes.html    | GET              | `/v1/votes`                    |

## 📚 Créditos e referências
- TheCatAPI Docs: https://docs.thecatapi.com/
- TheCatAPI – Thanks: https://thecatapi.com/thanks
- MDN Web Docs – Fetch API: https://developer.mozilla.org/docs/Web/API/Fetch_API
- https://www.youtube.com/watch?v=x_H2GgqjCZI
- https://www.youtube.com/watch?v=1O5GyaGcpos
- https://www.youtube.com/watch?v=PyrMT0GA3sE
- https://www.youtube.com/watch?v=qIGYM4S8x50
- https://www.youtube.com/playlist?list=PL2Fdisxwzt_d590u3uad46W-kHA0PTjjw
- https://www.youtube.com/watch?v=_gHr2Pe5LCY
