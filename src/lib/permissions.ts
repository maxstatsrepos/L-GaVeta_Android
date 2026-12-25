import type { UserRole } from "./types";

export type Capability =
  | "sell"
  | "viewInventory"
  | "viewCosts"
  | "viewProfit"
  | "viewCapital"
  | "addProduct"
  | "addProductWithCost"
  | "editProduct"
  | "deleteProduct"
  | "adjustStock"
  | "openShift"
  | "closeShift"
  | "viewShiftSummary"
  | "viewShiftProfit"
  | "viewHistory"
  | "voidSale"
  | "backup"
  | "restore"
  | "changeBusinessName"
  | "changePin"
  | "viewBackupsPage";

const PERMISSIONS: Record<UserRole, Record<Capability, boolean>> = {
  OWNER: {
    sell: true,
    viewInventory: true,
    viewCosts: true,
    viewProfit: true,
    viewCapital: true,
    addProduct: true,
    addProductWithCost: true,
    editProduct: true,
    deleteProduct: true,
    adjustStock: true,
    openShift: true,
    closeShift: true,
    viewShiftSummary: true,
    viewShiftProfit: true,
    viewHistory: true,
    voidSale: true,
    backup: true,
    restore: true,
    changeBusinessName: true,
    changePin: true,
    viewBackupsPage: true,
  },
  EMPLOYEE: {
    sell: true,
    viewInventory: true,
    viewCosts: false,
    viewProfit: false,
    viewCapital: false,
    addProduct: true,
    addProductWithCost: false,
    editProduct: false,
    deleteProduct: false,
    adjustStock: true,
    openShift: true,
    closeShift: true,
    viewShiftSummary: true,
    viewShiftProfit: false,
    viewHistory: true,
    voidSale: false,
    backup: false,
    restore: false,
    changeBusinessName: false,
    changePin: false,
    viewBackupsPage: false,
  },
};

export function can(role: UserRole, capability: Capability): boolean {
  return PERMISSIONS[role]?.[capability] ?? false;
}
