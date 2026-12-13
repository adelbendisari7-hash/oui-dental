# Site Oui Dental

Site statique bilingue (français et arabe) du cabinet Oui Dental, Résidence Hasnaoui, Oran. Construit avec Astro.

## Lancer le site

```bash
npm install
npm run dev       # http://localhost:4321, rechargement automatique
npm run build     # génère le site dans dist/
npm run preview   # sert dist/ en local
```

## Où modifier quoi

| À modifier | Fichier |
|---|---|
| Téléphone, WhatsApp, e-mail, adresse, horaires, liens Google Maps et réseaux | `src/config.ts` |
| Textes des pages soins (français et arabe) | `src/data/services.ts` |
| Équipe | `src/data/team.ts` |
| Cas cliniques (photos avant/après) | `src/data/cases.ts` et `src/assets/cases/` |
| Avis Google affichés | `src/data/reviews.ts` (note et nombre d'avis dans `src/config.ts`) |
| Pages Cabinet et Première visite | `src/data/pages.ts` |
| Textes de l'interface (boutons, menus) | `src/i18n/ui.ts` |
| Couleurs, typographie, espacements | `src/styles/global.css` |

Chaque page existe en deux versions : `/soins/implants` (français) et `/ar/soins/implants` (arabe). Les deux utilisent la même vue dans `src/views/`.

## À valider par la clinique avant la mise en ligne

Ces points sont marqués `TODO` dans le code.

1. Le **0558 11 87 58** est-il bien sur WhatsApp ? Toutes les demandes de rendez-vous y arrivent.
2. **Horaires et avis** : repris de la fiche Google Maps le 13/12/2026 (samedi–jeudi 9 h–17 h, fermé le vendredi ; 4,6/5 sur 32 avis). À mettre à jour dans `src/config.ts` et `src/data/reviews.ts` si ça change.
3. **Avis affichés** : extraits d'avis Google publics, prénom et initiale seulement. La clinique valide leur affichage au regard des règles de publicité médicale.
4. **Équipe** : liste, titres et spécialités, et un portrait de chaque praticien.
5. **Cas cliniques** : consentement écrit de chaque patient, et photos originales en haute définition (celles récupérées sur Instagram font environ 600 px).
6. **Hygiène** : la section décrit des pratiques standard ; la clinique confirme ses protocoles réels.
7. **Pages soins** : relecture par le praticien concerné, et de la version arabe par un arabophone.
8. **Domaine** définitif : à renseigner dans la variable `SITE_URL` sur Vercel (sinon l'adresse `oui-dental-eta.vercel.app`). Le site reste non indexé tant que `INDEXING=on` n'est pas défini.

## Ajouts : diaspora, partage, référencement, statistiques

- Page `/diaspora` (et `/ar/diaspora`) : **la clinique confirme** qu'elle répond aux demandes avec photos envoyées sur WhatsApp.
- Images de partage WhatsApp/Facebook : `public/og/`.
- `/sitemap.xml` et `/robots.txt` sont générés au build (ajouter toute nouvelle page dans `src/pages/sitemap.xml.ts`).
- Statistiques : Vercel Web Analytics (sans cookies). Les visites sont comptées ; les clics Appeler / WhatsApp / Rendez-vous ne sont visibles qu'avec l'abonnement Pro.
- **Hébergement** : l'abonnement Vercel gratuit est réservé à un usage non commercial. Pour le site de la clinique, passer en Pro ou changer d'hébergeur avant l'ouverture au public.

## Choix techniques

- **Réservation** : formulaire du site relié à un script Google (`google-apps-script/Code.gs`, adresse `bookingApi` dans `src/config.ts`). Il lit les créneaux libres et inscrit les rendez-vous dans l'agenda « Oui Dental - Rendez-vous » ; un événement « toute la journée » ferme un jour. Après modification du script : Déployer > Gérer les déploiements > Nouvelle version. Loi 18-07 à vérifier avec la clinique.
- **Aucun prix affiché** : la réglementation algérienne encadre la publicité médicale (décret 92-276). À ajouter seulement si la clinique le valide.
- **Police** : Readex Pro, une seule famille pour le latin et l'arabe, servie depuis le site (pas de Google Fonts).
- **Curseur avant/après** (`src/components/BeforeAfter.astro`) : glisser au doigt, élan, bords élastiques, clavier (flèches, Début, Fin), respect de « réduire les animations ».
