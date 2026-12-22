# Dossiers d'installation

Application mobile pour techniciens : dossiers à champs obligatoires, PDF et fichier Excel.
Les dossiers restent sur le téléphone de chaque technicien. **Ne mettez jamais de dossier client, de PDF ou de mot de passe dans ce dépôt : il peut être public.**

## Mettre en ligne
1. Sur GitHub, créez un dépôt (« New repository »), par exemple `dossiers`.
2. « Add file », puis « Upload files » : déposez tous les fichiers de ce dossier, à la racine, puis « Commit changes ».
3. « Settings », puis « Pages » : source « Deploy from a branch », branche `main`, dossier `/ (root)`, puis « Save ».
4. Après quelques minutes, le lien s'affiche sur cette même page. Il ressemble à `https://votre-nom.github.io/dossiers/`.

## Installer sur un téléphone
Ouvrez le lien, puis **ajoutez l'application à l'écran d'accueil avant de créer un dossier** : dans Safari, « Partager », puis « Sur l'écran d'accueil » ; dans Chrome, menu, puis « Ajouter à l'écran d'accueil ». Utilisez ensuite toujours cette icône.

## Modifier les modèles ou les destinataires
- Modèles : onglet « Modèles », saisissez le mot de passe du responsable. Faites vos changements, puis « Exporter modeles.json ». Remplacez le fichier `modeles.json` du dépôt par celui-ci.
- Mot de passe : une fois les modèles déverrouillés, saisissez le nouveau, exportez `acces.json` et remplacez ce fichier dans le dépôt. Il ne contient qu'une empreinte.
- Destinataires : modifiez les adresses en haut de `modeles.json`.
Les téléphones prennent la nouvelle version à la prochaine ouverture avec du réseau. Les dossiers déjà créés gardent leurs anciens champs.
