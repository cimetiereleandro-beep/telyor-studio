# Telyor Studio

## Aperçu local
Installer Node.js 18 ou plus récent, puis ouvrir un terminal dans ce dossier et lancer `npm start`. Ouvrir http://localhost:3000. Aucune dépendance à installer.

## Contenus
Les textes, tarifs, études de cas et questions se trouvent dans `public/app.js` et `public/experience.js`, avec les contenus détaillés dans `public/editorial.js`. Les styles sont dans `public/styles.css` et `public/experience.css` et `public/editorial.css`. Les images se trouvent dans `public/assets/` et `public/photos/`. Remplacer les SVG conceptuels et adapter les textes des projets lorsque de vraies réalisations sont disponibles. Les projets présentés actuellement sont fictifs.

## Demandes
Le formulaire et le questionnaire envoient les réponses au serveur Node. Elles sont enregistrées dans `private-data/requests.jsonl`, hors du dossier public. Aucun e-mail automatique n'est envoyé. Prévoir une procédure de consultation sécurisée, de sauvegarde et de suppression des demandes avant ouverture au public. La variable DATA_DIR permet de choisir un stockage persistant privé. Ne jamais exposer ce dossier sur le web.

## Publication
Choisir un hébergeur compatible Node.js et un stockage persistant privé. Configurer PORT selon l'hébergeur et HOST=0.0.0.0 si nécessaire, avec HTTPS en frontal. Le serveur fourni est un point de départ à renforcer selon l'hébergement, notamment pour la protection anti-spam distribuée et la supervision. Un hébergement purement statique ne prend pas en charge les formulaires.

Avant publication, compléter les mentions légales et la confidentialité dans la fonction legal de public/app.js, avec les informations réelles de l’éditeur et de l’hébergeur, les coordonnées du responsable et les durées de conservation. Vérifier les conditions et tarifs de lancement, le statut de l’activité et les obligations applicables avec un adulte de confiance. Ajouter les coordonnées professionnelles et les liens sociaux lorsqu’ils seront confirmés. Aucun paiement n’est intégré.

## Version avec démonstrations photographiques
Les trois projets conceptuels sont accessibles dans Réalisations. Les exemples de gestion sociale sont également accessibles dans Services. Camille est une assistante virtuelle guidée par un questionnaire. Les formulaires des sites de démonstration restent locaux et ne transmettent aucune donnée. Les crédits des photographies figurent dans CREDITS-PHOTOS.md.

## Accueil et tarifs
L’accueil propose un carrousel de projets, des expertises interactives, des exemples de contenus sociaux et une FAQ. La page Tarifs suit la catégorie visible au défilement et propose un composeur indicatif. Sa sélection peut être reprise dans le formulaire de contact.

## Accueil et services V7
L’accueil utilise des photographies en couleur. Les images de stock illustrent la création et ne représentent pas l’équipe de Telyor Studio. Chaque service dispose d’une page détaillée, de questions fréquentes et de transitions adaptées aux préférences de mouvement du navigateur. Les crédits figurent dans CREDITS-PHOTOS.md.

## Démonstrations V8
Les trois sites disposent de leurs propres styles et parcours. Sillage propose une carte interactive et une réservation simulée. Ligne Verte propose un carnet de jardins, une galerie et un configurateur. AquaFix propose des prestations interactives et un guide de demande. Les équipes et avis sont fictifs, les photographies sont illustratives. Les formulaires de démonstration ne transmettent aucune donnée.

## Démonstrations V9

Depuis Réalisations, ouvrir les trois sites conceptuels.

- Sillage propose une carte filtrable par service et par préférence végétarienne, ainsi qu’une réservation simulée.
- Ligne Verte présente un atlas de quatre projets, leurs dossiers et un atelier de conception avec plans et couches interactifs.
- AquaFix propose six fiches de prestations et un guide de demande en trois étapes.

Les avis, notes, entreprises et équipes sont fictifs. Les réservations et demandes de ces trois démonstrations restent dans le navigateur. Les crédits des images figurent dans CREDITS-PHOTOS.md.

## V10

La carte Sillage se déplie par rubrique. Les fiches AquaFix détaillent les interventions. Ligne Verte propose trois comparateurs avant/après illustrés et des descriptions enrichies. Les scènes sont des illustrations conceptuelles.

## Sillage V11

La carte est un livre animé de six pages. Les catégories ouvrent une galerie de leurs propositions. Les expériences se sélectionnent sur l’accueil. Les photographies sont illustratives et les sources figurent dans CREDITS-PHOTOS.md.

## Sillage V12

Couverture ouvrable, navigation du menu sur les bords, tournage corrigé et sélecteur d’expériences retravaillé.

## Ligne Verte V13

L’accueil paysagiste a été refait. Le comparateur propose trois séries de photographies documentaires de tiers avec leurs crédits. La poignée fonctionne à la souris, au toucher et au clavier. L’atelier permet de déplacer, ajouter, tourner, redimensionner, dupliquer et retirer des éléments, d’annuler une modification et d’exporter le plan en SVG. Les photos d’inspiration suivent la base choisie. Les projets et avis restent fictifs.

## Ligne Verte V14

La vue 360° s’ouvre depuis « Imaginez votre plan ». Le rendu WebGL représente les éléments du plan à hauteur de regard. Glissez pour tourner, utilisez les flèches et le zoom, ou choisissez « Placer le regard » sur le plan. WebGL doit être disponible dans le navigateur. Les crédits photographiques des comparaisons sont regroupés dans une page liée en pied de page. Les noms et avis restent des exemples de contenu à remplacer avant publication.

## AquaFix V15

Le site de plomberie est accessible depuis Réalisations ou à l’adresse /demos/plombier.html. Il comprend six fiches détaillées, une méthode interactive, une présentation de l’atelier et une carte de secteur. L’assistant s’ouvre lors de la première visite de la session. Il permet de décrire un problème, de vérifier un code postal et de choisir un créneau indicatif avant de préparer une demande.

Les horaires, créneaux et codes postaux sont des exemples configurables dans public/demos/aqua15-data.js. Les créneaux se calculent dans le fuseau Europe/Paris et ne sont reliés à aucun agenda réel. Renseigner les horaires confirmés et la liste unavailable avant publication. La zone Lyon et le récit de l’atelier sont des choix de conception à remplacer par les informations de l’entreprise. Les photos de l’atelier sont des images d’ambiance, sans adresse précise vérifiée.

Les demandes AquaFix sont enregistrées par le serveur Node dans private-data/aquafix-requests.jsonl, ou dans DATA_DIR si cette variable est définie. Aucun rendez-vous n’est confirmé et aucune alerte n’est envoyée automatiquement. Prévoir un suivi des demandes et une connexion à un agenda réel avant mise en ligne. Les informations saisies dans le chat restent dans la session du navigateur jusqu’à l’envoi du formulaire. Protéger le stockage et définir une durée de conservation adaptée.

## AquaFix V16
Les légendes sur les photos de l’atelier et les flèches des liens ont été retirées. Les textes distinguent les projets planifiés des pannes. La section Avis reprend les cinq commentaires fictifs de la démonstration V9.

## Assistant AquaFix V17
Le guide s’ouvre en grand au chargement de l’accueil AquaFix, même après une visite précédente. Sur les autres pages, il s’ouvre automatiquement lors d’une entrée directe et reste accessible par son bouton. Il propose des parcours guidés et des créneaux indicatifs. Son fonctionnement repose sur des choix et des règles locales.

## Site principal V18
La rubrique Réseaux sociaux présente trois univers, des stories et carrousels navigables, des publications Facebook, des couvertures de Reel, un calendrier et un bilan simulé. Les études de cas expliquent les choix de conception à côté des visuels. Les données de performance sont des exemples.

## Accueil et rubriques V19
L’accueil présente les trois expertises dans une navigation éditoriale interactive avec des exemples de logo, de contenus sociaux et de site vitrine. Les pages Services, Réalisations et Tarifs ont des ambiances distinctes. Les bénéfices commerciaux sont présentés sans garantie de résultats.

## Finitions V20
L’accueil occupe au minimum la hauteur disponible de l’écran sous l’en-tête. Les titres utilisent Bricolage Grotesque et les textes Instrument Sans. Les polices et leurs licences sont incluses dans public/assets/fonts, sans chargement externe.

Les sous-titres décoratifs et numéros de sections ont été retirés du site principal. Les boutons ont été redessinés et le pied de page s’étend sur toute la largeur. Instagram pointe vers @teylorstudio. L’adresse contact.teylorstudio@gmail.com est accessible par lien e-mail et par le bouton de copie. La copie dépend des autorisations du navigateur, généralement disponibles sur HTTPS ou localhost.

## Animations et guides V21
Les pages du studio et les démonstrations utilisent des mouvements de défilement variés, des retours visuels sur les boutons et des transitions de navigation lorsque le navigateur les prend en charge. La préférence système de réduction des animations est respectée.

Camille recherche localement dans les prestations, tarifs, réalisations et questions fréquentes. Les guides Sillage et Ligne Verte répondent sur leurs pages respectives. Le guide AquaFix conserve son parcours d’intervention et peut consulter les réponses de ses fiches. Les liens proposés ouvrent les pages correspondantes.

Les réponses proviennent d’un catalogue éditorial et d’une recherche approximative locale. Aucun modèle génératif ni service d’IA externe n’est connecté. Une question inconnue invite à reformuler. Les demandes du questionnaire restent enregistrées par le serveur Node selon les règles de la version précédente.

## Corrections V22
Les guides flottants ont été retirés des démonstrations Sillage et Ligne Verte. Camille reste disponible sur le site principal et le guide d’intervention AquaFix est conservé.

Le menu Sillage utilise une couverture de la taille d’un feuillet et un tournage avec contrôle des clics, du clavier et du geste tactile. Le comparateur Ligne Verte empêche la sélection native des images pendant le glissement.

## Préparation Render (aperçu)
Le fichier `render.yaml` prépare un déploiement de test sur Render. Le serveur écoute sur `0.0.0.0` et expose `/healthz` pour le contrôle de santé.

**Important avant de recevoir de vrais clients :** l'offre gratuite Render utilise un système de fichiers éphémère. Les fichiers JSON écrits par les formulaires (`private-data/requests.jsonl` et `private-data/aquafix-requests.jsonl`) peuvent être perdus lors d'un redémarrage, d'une mise en veille ou d'un redéploiement. Ne pas utiliser les formulaires pour collecter de vraies demandes tant qu'un stockage persistant adapté n'est pas configuré et testé. Les disques persistants Render nécessitent une offre payante. Une solution gratuite nécessite de remplacer le stockage local par une base de données externe adaptée et de vérifier ses limites et sa politique de conservation.
