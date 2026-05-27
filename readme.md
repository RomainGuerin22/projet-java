# Application E-Commerce avec Backoffice

Application full-stack avec backoffice sécurisé, développée avec Spring Boot (backend) et Vue.js (frontend).

---

## Stack technique

- **Backend** : Spring Boot 3.2.5, Spring Security, JWT, JPA/Hibernate
- **Frontend** : Vue.js 3, Vue Router, Pinia, Axios
- **Base de données** : H2 (en mémoire)

---

## Installation et lancement

### Prérequis
- Java 17+
- Node.js 18+

### Backend (Spring Boot)

```bash
cd backend
.\mvnw.cmd spring-boot:run
```

Le serveur démarre sur **http://localhost:8080**

### Frontend (Vue.js)

```bash
cd frontend
npm install
npm run dev
```

Le frontend démarre sur **http://localhost:5173**

> ⚠️ Les deux serveurs doivent tourner en même temps.

---

## Structure de la base de données

### Table `users`
| Colonne | Type | Description |
|---------|------|-------------|
| id | BIGINT | Clé primaire |
| username | VARCHAR | Nom d'utilisateur (unique) |
| email | VARCHAR | Email (unique) |
| password | VARCHAR | Mot de passe hashé (BCrypt) |
| role | VARCHAR | USER ou ADMIN |
| enabled | BOOLEAN | Compte actif |
| created_at | TIMESTAMP | Date de création |

### Table `categories`
| Colonne | Type | Description |
|---------|------|-------------|
| id | BIGINT | Clé primaire |
| name | VARCHAR | Nom de la catégorie (unique) |

### Table `products`
| Colonne | Type | Description |
|---------|------|-------------|
| id | BIGINT | Clé primaire |
| name | VARCHAR | Nom du produit |
| description | TEXT | Description |
| price | DECIMAL | Prix |
| categorie_id | BIGINT | Clé étrangère → categories |
| stock_quantity | INTEGER | Quantité en stock |
| lien_image | VARCHAR | URL de l'image |
| created_at | TIMESTAMP | Date de création |

### Table `orders`
| Colonne | Type | Description |
|---------|------|-------------|
| id | BIGINT | Clé primaire |
| user_id | BIGINT | Clé étrangère → users |
| product_id | BIGINT | Clé étrangère → products |
| quantite | INTEGER | Quantité commandée |
| total_amount | DECIMAL | Montant total |
| status | VARCHAR | PENDING / PROCESSING / SHIPPED / DELIVERED |
| order_date | TIMESTAMP | Date de commande |

---

## Endpoints API

### Auth (public)
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/auth/register | Inscription |
| POST | /api/auth/login | Connexion → retourne JWT |

### Produits (public)
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/products | Liste paginée |
| GET | /api/products/{id} | Détail produit |
| GET | /api/products/search | Recherche par nom/catégorie |

### Commandes (authentifié)
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/orders | Créer une commande |
| GET | /api/orders/my-orders | Mes commandes |
| GET | /api/orders/all | Toutes les commandes (admin) |

### Admin (rôle ADMIN uniquement)
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | /api/admin/products | Créer un produit |
| PUT | /api/admin/products/{id} | Modifier un produit |
| DELETE | /api/admin/products/{id} | Supprimer un produit |
| GET | /api/admin/users | Liste des utilisateurs |
| PUT | /api/admin/users/{id} | Modifier un utilisateur |
| PUT | /api/admin/orders/{id}/status | Changer le statut d'une commande |

---

## Sécurité

- Authentification par **JWT** (JSON Web Token)
- Mots de passe hashés avec **BCrypt**
- Deux rôles : **USER** et **ADMIN**
- Les routes admin sont protégées côté backend et frontend
- Protection CSRF désactivée (API REST stateless)

---

## Fonctionnalités implémentées

### Interface publique
- [x] Catalogue produits avec pagination
- [x] Recherche par nom
- [x] Détail d'un produit
- [x] Inscription / Connexion

### Espace utilisateur
- [x] Profil utilisateur
- [x] Passer une commande
- [x] Historique des commandes avec statuts colorés

### Backoffice Admin
- [x] Tableau de bord avec statistiques (produits, users, commandes, CA)
- [x] CRUD complet des produits
- [x] Gestion des utilisateurs (modifier rôle, activer/désactiver)
- [x] Visualisation et gestion des commandes
- [x] Changement de statut des commandes (PENDING → PROCESSING → SHIPPED → DELIVERED)

---

## Accès rapide

| Rôle | URL | Identifiants par défaut |
|------|-----|------------------------|
| Public | http://localhost:5173 | - |
| Admin | http://localhost:5173/admin | À créer via /register puis passer en ADMIN via H2 console |
| H2 Console | http://localhost:8080/h2-console | JDBC: `jdbc:h2:file:./data/db` / User: `sa` |
