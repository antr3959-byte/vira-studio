import { drizzle } from "drizzle-orm/netlify-db";
import * as schema from "./schema";

function createDb() {
  // Netlify Database injects the connection details at runtime.
  return drizzle({ schema });
}

type Database = ReturnType<typeof createDb>;

let instance: Database | undefined;

function getDb(): Database {
  instance ??= createDb();
  return instance;
}

// Connect lazily so importing this module (e.g. while Next.js collects page
// data during the build) never requires database credentials.
export const db = new Proxy({} as Database, {
  get(_target, prop) {
    const target = getDb();
    const value = Reflect.get(target, prop, target);
    return typeof value === "function" ? value.bind(target) : value;
  },
});
