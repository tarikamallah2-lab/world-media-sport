# Guide : mettre le site en ligne et utiliser l'espace administrateur

Une fois ces étapes faites (≈ 30 minutes, une seule fois), vous pourrez ajouter des
**articles, vidéos et modules d'e-learning** depuis `https://acasport.xyz/admin`,
sans toucher au code. Les inscriptions du formulaire arriveront aussi par e-mail.

Tout est gratuit (hors nom de domaine personnalisé).

---

## Étape 1 — Mettre le site sur GitHub (le « coffre » du site)

1. Créez un compte sur <https://github.com>.
2. Cliquez sur **New repository** :
   - Nom : `world-media-sport`
   - Choisissez **Private** (privé) ou Public.
   - Cliquez sur **Create repository**.
3. Sur la page du dépôt vide, cliquez sur **uploading an existing file**,
   puis glissez **tout le contenu** du dossier `formation-journalistes`
   (les fichiers et dossiers, pas le dossier lui-même) → **Commit changes**.
   - Astuce : l'application gratuite **GitHub Desktop** est plus pratique pour la suite.

## Étape 2 — Indiquer le dépôt à l'espace admin

Ouvrez `admin/config.yml` et remplacez la ligne :

```yaml
repo: VOTRE-COMPTE-GITHUB/world-media-sport
```

par votre nom d'utilisateur GitHub, par exemple `repo: monpseudo/world-media-sport`.
Enregistrez et renvoyez ce fichier sur GitHub.

## Étape 3 — Mettre le site en ligne avec Netlify

1. Créez un compte sur <https://www.netlify.com> avec **« Sign up with GitHub »**.
2. **Add new site → Import an existing project → GitHub**, choisissez `world-media-sport`.
3. Réglages de publication :
   - *Build command* : **laisser vide**
   - *Publish directory* : **laisser vide** (ou `/`)
4. **Deploy**. Après une minute, le site est en ligne à une adresse du type
   `https://nom-au-hasard.netlify.app` (modifiable dans *Site configuration → Change site name*).

## Étape 3 bis — Relier le domaine acasport.xyz (Dynadot)

1. Sur Netlify : votre site → **Domain management → Add a domain** → tapez `acasport.xyz`
   → **Verify** → **Add domain**.
2. Sur Dynadot : **My Domains → acasport.xyz → DNS Settings**. Gardez les serveurs DNS
   de Dynadot (« Dynadot DNS ») et ajoutez :
   - un enregistrement **A** : nom/sous-domaine **vide** (ou `@`), valeur **`75.2.60.5`** ;
   - un enregistrement **CNAME** : nom **`www`**, valeur **`nom-de-votre-site.netlify.app`**.
   Supprimez les anciens enregistrements A, AAAA ou CNAME de `@` et de `www`
   (par exemple une page de parking), mais **gardez les enregistrements MX** si vous avez un e-mail.
3. Attendez quelques minutes (jusqu'à 24 h). Sur Netlify, le domaine passe au vert et le
   **HTTPS** (cadenas) s'active tout seul. Vérifiez la valeur `75.2.60.5` dans l'écran
   d'aide de Netlify : c'est elle qui fait foi.

## Étape 4 — Autoriser la connexion à l'admin

1. Sur GitHub : photo de profil → **Settings → Developer settings → OAuth Apps → New OAuth App** :
   - *Application name* : `World Media Sport Admin`
   - *Homepage URL* : `https://acasport.xyz`
   - *Authorization callback URL* : `https://api.netlify.com/auth/done`
   - **Register application**, puis **Generate a new client secret**.
   - Gardez la page ouverte : il faut le **Client ID** et le **Client secret**.
2. Sur Netlify : votre site → **Site configuration → Access & security → OAuth**
   → **Install provider** → **GitHub** → collez le Client ID et le Client secret.

## Étape 5 — Utiliser l'admin 🎉

1. Allez sur `https://acasport.xyz/admin` → **Login with GitHub**.
2. Menu de gauche : **Articles**, **Vidéos**, **E-learning**, **Quiz**, **Réglages du site**.
3. Modifiez, puis cliquez sur **Publier / Publish**.
   Le site se met à jour tout seul en 1 à 2 minutes.

Pour donner l'accès à un collègue : sur GitHub, dépôt → **Settings → Collaborators → Add people**.

## Étape 6 — Recevoir les inscriptions par e-mail

Le formulaire est déjà prêt pour **Netlify Forms** (100 envois/mois gratuits).

1. Netlify → votre site → **Forms** : le formulaire « inscription » apparaît après la première mise en ligne.
   (Si besoin, activez **Enable form detection** puis redéployez.)
2. **Forms → Form notifications → Add notification → Email notification** :
   entrez votre adresse e-mail.
3. Testez en envoyant une inscription depuis le site en ligne.

Pensez à indiquer « Netlify » comme prestataire dans `confidentialite.html`.

---

## Conseils d'utilisation de l'admin

- **Vidéos** : mettez-les plutôt sur **YouTube** et collez le lien. Les fichiers `.mp4`
  envoyés dans l'admin alourdissent le site (limite conseillée : quelques Mo).
- **Arabe** : si un champ arabe est vide, le texte français s'affiche à la place.
- **Article en brouillon** : décochez « Publié sur le site ».
- **Vidéo à la une** : cochez « À la une » sur une seule vidéo.
- **E-learning** : ne changez pas l'identifiant d'un module déjà publié
  (il sert à mémoriser la progression des apprenants).
- **Quiz** : chaque quiz tire au hasard quelques questions (5 par défaut, réglable en haut
  de la page Quiz). Mettez-en davantage, par exemple 10 à 20, pour que les parties changent.
  Pour une question Vrai / Faux, choisissez le type « Vrai / Faux » : pas besoin de saisir
  les réponses, indiquez seulement 1 = Vrai ou 2 = Faux.

## Voir le site sur votre ordinateur (sans le mettre en ligne)

Le site lit ses contenus dans le dossier `content/` : un simple double-clic sur
`index.html` ne suffit plus. Lancez plutôt :

```powershell
powershell -ExecutionPolicy Bypass -File apercu-local.ps1
```

Le site s'ouvre sur <http://localhost:8765>. (L'admin, lui, ne fonctionne qu'en ligne.)

## Ce qui reste modifiable uniquement dans le code (`index.html`)

Le catalogue des formations, la FAQ et les textes des
sections. Ils pourront être ajoutés à l'admin plus tard si besoin.
## Essayer l’administration en local

Ouvrez deux fenêtres PowerShell dans le dossier `formation-journalistes`. Dans la première, lancez `npx.cmd --yes decap-server@3.11.6`. Dans la seconde, lancez `powershell -ExecutionPolicy Bypass -File .\apercu-local.ps1`.

Ouvrez ensuite [l’espace administrateur local](http://localhost:8765/admin/). Dans **Articles** ou **Vidéos**, ouvrez la liste, ajoutez un élément puis enregistrez. Rechargez l’accueil pour voir le résultat. L’enregistrement modifie les fichiers du dossier `content` sur cet ordinateur. Fermez les deux fenêtres pour arrêter l’aperçu et l’administration.

