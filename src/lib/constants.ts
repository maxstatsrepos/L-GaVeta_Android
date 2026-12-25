import type { Product } from "./types";

export const BRAND_NAME = "L´GaVeta";
export const BACKUP_APPLICATION = "lagabta" as const;
export const BACKUP_SCHEMA_VERSION = 1 as const;

/** PIN por defecto en primer arranque. El usuario debe cambiarlo. */
export const DEFAULT_PIN = "2468";

/** Sesión de dueño: 30 minutos. */
export const OWNER_SESSION_MS = 30 * 60 * 1000;

export const ELECTRON_USER_DATA_FOLDER = "La GaBta";
export const ELECTRON_DB_FILENAME = "lagabta.db";
export const CAPACITOR_DB_NAME = "lagabta";
export const INDEXEDDB_DATABASE_NAME = "lagabta-local";

export type SeedProduct = Pick<
  Product,
  "sku" | "name" | "category" | "cost_cup" | "margin_percent" | "stock" | "min_stock"
>;

/** Catálogo vacío: el usuario agrega productos manualmente. */
export const SEED_PRODUCTS: SeedProduct[] = [];
