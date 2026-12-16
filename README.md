# Development
Pasos para levantar la App en desarrollo

1. Levantar la base de datos
```
docker compose up -d
```

2. Renombrar el .env.template a .env
3. Reemplazar las variables de entorno
4. Ejecutar el SEED para [crear la base de datos local](localhost:3000/api/seed)

# Prisma commands
```
1. npm install -D prisma
2. pnpm add -D dotenv
3. npm install @prisma/client
4. npx prisma init (inicializa prisma)
5. npx prisma migrate dev --config prisma7.config.ts (crea y aplica la migración)
6. npx prisma generate --config prisma7.config.ts (genera el cliente de Prisma; repetir después de cambiar el esquema)
```


# Prod

# Staging
# curso-nextJs-FernandoHerrera-03-admin-todo
# curso-nextJs-FernandoHerrera-03-admin-todo
