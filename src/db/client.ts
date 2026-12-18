import postgres from "postgres";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("Falta la variable de entonro DATABASE_URL");
}

// Pool de conexiones reutilizables hacía PostgreSQL
export const sql = postgres(databaseUrl, {
  max: 10,
  idle_timeout: 20,
});
