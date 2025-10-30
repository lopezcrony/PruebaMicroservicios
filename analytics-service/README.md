# Servicio de Analítica (NestJS)

## Descripción

Microservicio de analítica construido con NestJS. Procesa y analiza datos de facturas del servicio de facturación, implementando arquitectura limpia y principios de diseño dirigido por dominio.

## Requisitos Previos

- Node.js >= 18
- npm >= 9
- MongoDB >= 6.0

## Configuración del Proyecto

1. Clonar el repositorio

```bash
git clone <repository-url>
cd analytics-service
```

2. Instalar dependencias

```bash
npm install
```

3. Configurar el entorno

```bash
cp .env.example .env
```

4. Configurar variables de entorno en `.env`:

```env
# Configuración del Servidor
PORT=3300
NODE_ENV=development

# Conexión a MongoDB
MONGODB_URI=mongodb://localhost:27017/analytics_db

# Integración de Servicios
BILLING_SERVICE_URL=http://localhost:8000

# Autenticación JWT (si es necesario)
JWT_SECRET=tu-clave-secreta
JWT_EXPIRATION=24h

# Límites de Tasa
THROTTLE_TTL=60
THROTTLE_LIMIT=100
```

## Endpoints de la API

### Analítica

1. Obtener Métricas de Facturas
```http
GET /api/analytics/invoice-metrics
Authorization: Bearer <tu-token>

Respuesta:
{
    "totalInvoices": 150,
    "averageAmount": 1250.75,
    "topProducts": [
        {
            "productId": "123",
            "name": "Producto A",
            "totalSales": 45
        }
    ],
    "periodMetrics": {
        "daily": [...],
        "monthly": [...]
    }
}
```

2. Obtener Análisis de Clientes
```http
GET /api/analytics/client-metrics
Authorization: Bearer <tu-token>

Respuesta:
{
    "totalClients": 50,
    "activeClients": 35,
    "topClients": [
        {
            "clientId": "456",
            "name": "Cliente B",
            "totalPurchases": 25,
            "totalAmount": 12500.00
        }
    ]
}
```

## Desarrollo

Iniciar en modo desarrollo:

```bash
# Desarrollo
npm run start

# Modo observador
npm run start:dev

# Modo depuración
npm run start:debug
```

Ejecutar pruebas:

```bash
# Pruebas unitarias
npm run test

# Pruebas E2E
npm run test:e2e

# Cobertura de pruebas
npm run test:cov
```

## Despliegue en Producción

### Requisitos del Servidor

- Node.js >= 18
- MongoDB >= 6.0
- Nginx (recomendado)
- Gestor de procesos PM2

### Pasos de Despliegue

1. Instalar PM2 globalmente

```bash
npm install -g pm2
```

2. Construir la aplicación

```bash
npm run build
```

3. Configurar variables de entorno para producción

```env
NODE_ENV=production
PORT=3300
MONGODB_URI=mongodb://tu-servidor-mongodb:27017/analytics_db
BILLING_SERVICE_URL=https://facturacion.tudominio.com
```

4. Iniciar con PM2

```bash
pm2 start dist/main.js --name analytics-service
```

5. Configurar proxy inverso Nginx

```nginx
server {
    listen 80;
    server_name analitica.tudominio.com;

    location / {
        proxy_pass http://localhost:3300;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Monitoreo

1. Ver logs de PM2

```bash
pm2 logs analytics-service
```

2. Monitorear estado de la aplicación

```bash
pm2 monit
```

3. Ver métricas de la aplicación en:

```
http://tu-dominio/metrics
```

### Verificación de Salud

El servicio proporciona endpoints de verificación de salud:

```http
GET /health
Respuesta: 
{
    "status": "ok",
    "version": "1.0.0",
    "uptime": "2d 4h 30m"
}

GET /health/detailed
Respuesta:
{
    "status": "ok",
    "services": {
        "database": "conectado",
        "billing": "respondiendo",
        "cache": "operativo"
    },
    "metrics": {
        "memory": "234MB",
        "cpu": "2.3%",
        "requests": "150/min"
    }
}
```

## Soporte

Para problemas y soporte:

1. Consultar la documentación
2. Abrir un issue en el repositorio
3. Contactar al equipo de desarrollo

## Licencia

[Licencia MIT](LICENSE)
