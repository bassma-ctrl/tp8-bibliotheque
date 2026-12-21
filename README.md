# \# TP8 — Gestion d’une bibliothèque

# 

# Ce projet permet de consulter, d’ajouter, de modifier et de supprimer des livres. Le dossier `backend` contient l’API REST Laravel et les migrations MariaDB. Le dossier `frontend` contient l’interface HTML, Bootstrap et JavaScript, qui utilise `fetch()` pour appeler l’API.

# 

# \## Lancer le backend

# 

# Prérequis : PHP 8.5, Composer et MariaDB. Avec XAMPP, démarrer le service MySQL. Démarrer aussi Apache pour accéder à phpMyAdmin.

# 

# Dans phpMyAdmin, créer une base de données nommée `bibliotheque`. Ouvrir PowerShell à la racine du projet et exécuter :

# 

# ```powershell

# cd backend

# composer install

# Copy-Item .env.example .env

# php artisan key:generate

# ```

# 

# La commande `Copy-Item` est à exécuter uniquement si le fichier `.env` n’existe pas déjà. Dans `.env`, adapter les paramètres de connexion à MariaDB. Exemple pour une installation XAMPP locale avec le compte `root` et sans mot de passe :

# 

# ```dotenv

# DB\_CONNECTION=mysql

# DB\_HOST=127.0.0.1

# DB\_PORT=3306

# DB\_DATABASE=bibliotheque

# DB\_USERNAME=root

# DB\_PASSWORD=

# ```

# 

# Puis exécuter :

# 

# ```powershell

# php artisan migrate

# php artisan serve

# ```

# 

# L’API du catalogue est disponible sur http://127.0.0.1:8000/api/livres. Le catalogue est vide après une installation neuve. On peut ajouter des livres depuis le formulaire.

# 

# \## Lancer le frontend

# 

# Laisser Laravel en cours d’exécution. Dans une deuxième fenêtre PowerShell, à la racine du projet, exécuter :

# 

# ```powershell

# php -S 127.0.0.1:5500 -t frontend

# ```

# 

# Ouvrir http://127.0.0.1:5500/ dans le navigateur.

