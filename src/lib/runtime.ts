import { Capacitor } from "@capacitor/core";
import { CapacitorSqliteRepository } from "./capacitorSqliteRepository";
import type { IDatabaseRepository } from "./repository";

export function createRepository(): IDatabaseRepository {
  if (!Capacitor.isNativePlatform()) {
    throw new Error("Esta version solo funciona en Android.");
  }
  return new CapacitorSqliteRepository();
}