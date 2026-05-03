# Classeur

Une application web installable pour ranger des dossiers, sous-dossiers, documents écrits, fichiers importés et scans. Elle fonctionne comme une PWA: après la première ouverture en ligne, l'app et son interface restent disponibles hors connexion.

## Ce qui est inclus

- Dossiers et sous-dossiers
- Documents riches avec titre, listes, gras, italique et soulignement
- Import de fichiers dans le stockage local du navigateur
- Scanner via l'appareil photo du téléphone quand le navigateur le propose
- Favoris, recherche, récents, renommage, déplacement et suppression
- Export/import de sauvegarde JSON
- Cache offline avec service worker

## Tester en local

```bash
python3 -m http.server 4173
```

Puis ouvrir `http://localhost:4173`.

## Mettre en ligne avec GitHub Pages

1. Créer un nouveau dépôt GitHub.
2. Ajouter tous les fichiers de ce dossier à la racine du dépôt.
3. Aller dans `Settings` puis `Pages`.
4. Choisir `Deploy from a branch`, branche `main`, dossier `/root`.
5. Ouvrir le lien GitHub Pages généré.
6. Sur téléphone, ouvrir le lien une première fois avec internet, puis ajouter à l'écran d'accueil.

Si tu vois une page `404`, c'est presque toujours que les fichiers ont été mis dans un sous-dossier. Le fichier `index.html` doit être au même niveau que `app.js`, `styles.css`, `manifest.webmanifest`, `service-worker.js`, `404.html` et le dossier `icons`.

Après chaque mise à jour, ouvre l'app une fois avec internet pour que le cache hors ligne se remette à jour.

## Important

Les données sont stockées localement sur l'appareil, dans le navigateur. Elles ne sont pas envoyées sur GitHub et ne sont pas synchronisées entre appareils. Pour des documents importants, utilise régulièrement le bouton de sauvegarde.
