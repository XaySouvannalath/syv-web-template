Generate a Nuxt 3 + TypeScript web application template with:

UI: Element Plus (with customizable theme colors and logo).

State management: Pinia.

HTTP client: Axios.

Internationalization (i18n): Use @nuxtjs/i18n with JSON/JS translation files for multiple languages.


🔑 Core Features

JWT authentication (login, logout, refresh).

User management (CRUD).

Role & permission management (RBAC).

Dynamic menu system: menus stored in DB, filtered by role/permissions, with icons and order.

CRUD pages for users, roles, menus.

Customizable theme (Element Plus variables + dark mode toggle).

Customizable logo (via config or DB setting).

i18n support for UI text, menu labels, form fields, error messages.

🎨 Frontend Enhancements

Responsive sidebar menu → collapse/expand on mobile.

Page-level permissions → use definePageMeta({ permission: 'users:read' }).

Reusable CRUD UI components → DataTable, Modal forms, Pagination.

Error pages → /403, /404, /500.

Dark mode toggle → with Element Plus theme overrides.

🗄️ Database (MySQL)

users (id, username, password_hash, role_id)

roles (id, name, description)

permissions (id, name, description)

role_permissions (role_id, permission_id)

menus (id, label, path, icon, order_index, permission)

📂 Project Structure

pages/ → routing (login, dashboard, users, roles, etc.)

layouts/ → sidebar + dynamic menu

middleware/ → auth & permission checks

stores/ → auth, user, menu

server/api/ → CRUD endpoints (auth, users, roles, menus)

server/middleware/ → JWT validation

plugins/ → Element Plus + Axios + i18n

locales/ → language files (en.json, hu.json, lo.json, etc.)

assets/styles/ → Element Plus theme overrides

⚙️ Environment Config

.env.dev, .env.uat, .env.prod with:

NODE_ENV

API_BASE

JWT_SECRET

DATABASE_URL

APP_NAME

LOGO_URL

🚀 Deployment

Dockerfile for Nuxt app.

docker-compose with:

App container

MySQL container

Persistent volume for DB storage.