# 🚀 Docker Deployment Guide

This guide covers how to deploy the Nuxt 4 application using Docker and Docker Compose.

## Prerequisites

- Docker (v20.0 or higher)
- Docker Compose (v2.0 or higher)

## Quick Start

### 1. Build and Start All Services

```bash
# Start all services (app + MySQL + phpMyAdmin)
npm run docker:up

# Or using docker-compose directly
docker-compose up -d
```

### 2. View Logs

```bash
# View all service logs
npm run docker:logs

# View specific service logs
docker-compose logs -f app
docker-compose logs -f mysql
```

### 3. Stop Services

```bash
# Stop all services
npm run docker:down

# Or using docker-compose directly
docker-compose down
```

## Services Overview

### 🌐 Nuxt 4 Application
- **URL**: http://localhost:3000
- **Port**: 3000
- **Health Check**: http://localhost:3000/api/health

### 🗄️ MySQL Database
- **Host**: localhost
- **Port**: 3306
- **Database**: nuxt_app
- **Username**: nuxt_user
- **Password**: nuxt_password

### 📊 phpMyAdmin (Database Management)
- **URL**: http://localhost:8080
- **Username**: nuxt_user
- **Password**: nuxt_password

## Directory Structure

```
docker/
├── mysql/
│   ├── conf/
│   │   └── my.cnf          # MySQL configuration
│   ├── init/
│   │   └── 01-init.sql     # Database initialization
│   └── volumes/
│       └── mysql/          # Persistent data storage
└── volumes/
    └── mysql/              # MySQL data volume
```

## Docker Commands

### Development Commands

```bash
# Build the application image
npm run docker:build

# Run only the application container
npm run docker:run

# Rebuild everything from scratch
npm run docker:rebuild
```

### Manual Docker Commands

```bash
# Build the image
docker build -t nuxt4-app .

# Run the container
docker run -p 3000:3000 --env-file .env.docker nuxt4-app

# View running containers
docker ps

# View all containers (including stopped)
docker ps -a

# Remove containers
docker rm $(docker ps -aq)

# Remove images
docker rmi nuxt4-app
```

### Docker Compose Commands

```bash
# Start services in background
docker-compose up -d

# Start with build
docker-compose up --build

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Scale the application
docker-compose up -d --scale app=3
```

## Environment Configuration

The Docker setup uses `.env.docker` for environment variables:

```env
NODE_ENV=production
API_BASE=http://localhost:3000/api
JWT_SECRET=docker_jwt_secret_change_in_production
DATABASE_URL=mysql://nuxt_user:nuxt_password@mysql:3306/nuxt_app
APP_NAME=Nuxt 4 Admin Template (Docker)
LOGO_URL=https://nuxt.com/assets/design-kit/logo/icon-green.svg
```

## Database Persistence

MySQL data is persisted using Docker volumes:
- **Volume Path**: `./docker/volumes/mysql`
- **Container Path**: `/var/lib/mysql`

## Health Checks

Both the application and database include health checks:

### Application Health Check
```bash
curl http://localhost:3000/api/health
```

### Database Health Check
```bash
docker-compose exec mysql mysqladmin ping -h localhost -u nuxt_user -pnuxt_password
```

## Production Deployment

For production deployment:

1. **Update Security Settings**:
   - Change default passwords in `docker-compose.yml`
   - Update JWT secret in `.env.docker`
   - Configure proper database credentials

2. **SSL/TLS Configuration**:
   ```yaml
   # Add to docker-compose.yml
   nginx:
     image: nginx:alpine
     ports:
       - "80:80"
       - "443:443"
     volumes:
       - ./nginx.conf:/etc/nginx/nginx.conf
       - ./ssl:/etc/ssl
   ```

3. **Resource Limits**:
   ```yaml
   # Add to services in docker-compose.yml
   deploy:
     resources:
       limits:
         memory: 512M
         cpus: '1.0'
   ```

## Troubleshooting

### Container Won't Start
```bash
# Check logs
docker-compose logs app
docker-compose logs mysql

# Check container status
docker-compose ps
```

### Database Connection Issues
```bash
# Verify MySQL is running
docker-compose exec mysql mysql -u nuxt_user -pnuxt_password -e "SELECT 1"

# Check network connectivity
docker-compose exec app ping mysql
```

### Port Conflicts
```bash
# Check what's using the ports
lsof -i :3000
lsof -i :3306
lsof -i :8080
```

### Reset Everything
```bash
# Complete reset (removes all data)
docker-compose down -v
docker system prune -f
npm run docker:up
```

## Monitoring

### View Resource Usage
```bash
# Container stats
docker stats

# System info
docker system df
```

### Application Metrics
- Health endpoint: `GET /api/health`
- Logs: `docker-compose logs -f app`

## Backup and Restore

### Backup Database
```bash
docker-compose exec mysql mysqldump -u nuxt_user -pnuxt_password nuxt_app > backup.sql
```

### Restore Database
```bash
docker-compose exec -T mysql mysql -u nuxt_user -pnuxt_password nuxt_app < backup.sql
```