import knex from "knex";
import config from "../../knexfile";

export const db = knex(config);

export async function testDatabaseConnection() {
  try {
    await db.raw("select 1");
    console.log("Banco conectado com sucesso");
  } catch (error) {
    console.error("Erro ao conectar no banco:", error);
    process.exit(1);
  }
}
