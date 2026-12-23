import { Capacitor } from "@capacitor/core";
import { CapacitorSqliteRepository } from "./capacitorSqliteRepository";
import type { IDatabaseRepository } from "./repository";

export function createRepository(): IDatabaseRepository {
  if (!Capacitor.isNativePlatform()) {
    console.warn("[runtime] No es plataforma nativa; usando Capacitor SQLite igualmente.");
  }
  return new CapacitorSqliteRepository();
}
