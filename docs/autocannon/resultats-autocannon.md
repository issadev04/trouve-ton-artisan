# Test de vitesse de l'API avec autocannon

Test fait le 14/12/2026 en local (API et base MySQL sur le même PC).

Commande utilisée (la clé API est remplacée par CLE_API) :

```
npx autocannon -c 10 -a 200 -H "x-api-key=CLE_API" http://localhost:3001/api/artisans/top
```

- 10 connexions en même temps, 200 requêtes au total
- 200 requêtes seulement, car l'API limite chaque visiteur à 300 requêtes toutes les 15 minutes (protection contre les abus)

## Résultats

```
│ Stat    │ 2.5%  │ 50%   │ 97.5% │ 99%   │ Avg      │ Stdev    │ Max   │
│ Latency │ 10 ms │ 12 ms │ 62 ms │ 66 ms │ 15.29 ms │ 11.07 ms │ 67 ms │

│ Stat      │ 1%     │ 2.5%   │ 50%    │ 97.5%  │ Avg    │ Stdev │ Min    │
│ Req/Sec   │ 200    │ 200    │ 200    │ 200    │ 200    │ 0     │ 200    │
│ Bytes/Sec │ 301 kB │ 301 kB │ 301 kB │ 301 kB │ 301 kB │ 0 B   │ 301 kB │

200 requests in 1.03s, 301 kB read
```

## Ce qu'il faut retenir

- Les 200 requêtes ont toutes réussi, en environ 1 seconde.
- Temps de réponse moyen : 15 ms. La moitié des réponses arrive en 12 ms ou moins, la plus lente en 67 ms.
- L'API répond donc très vite, bien en dessous de 100 ms, le seuil sous lequel une réponse paraît instantanée.