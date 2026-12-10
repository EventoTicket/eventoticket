# Eventoticket : client

Vue 3 et Quasar. Node.js 22.12 ou plus récent.

```bash
npm install
```

```bash
npm run dev
```

L'application s'ouvre sur `http://localhost:9000`. L'adresse de l'API est dans `src/config.js`.

## Ce qui est fourni

L'interface : mise en page, composants, pages et routes. Les pages affichent des **données d'exemple** et aucune n'est protégée.

| Dossier | Contenu |
|---|---|
| `src/router/` | Les routes du cahier des charges, avec l'accès attendu en commentaire |
| `src/layouts/` | Site public et espace organisateur |
| `src/pages/` | Une page par route |
| `src/components/` | Composants d'affichage ; les champs sont `AppInput` et `AppSelect` |
| `src/demo/` | Données d'exemple, à supprimer une fois l'application branchée |
| `src/stores/` | Pinia est installé, vos stores vont ici |
| `src/css/` | Thème : variables Quasar et styles globaux |

## Ce qui est à écrire

Les attentes sont à la section 7.4 du cahier des charges : stores, appels à l'API, chargements et erreurs, authentification et gardes de navigation.

Dans les pages, les commentaires `À brancher` signalent les données à remplacer, et `À écrire` les actions vides. Les données d'exemple sont des constantes : pour que la page suive vos stores, elles devront devenir réactives.

Chaque formulaire émet un événement `submit` dont le contenu est le corps attendu par l'API.
