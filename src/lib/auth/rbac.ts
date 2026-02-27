import { Role } from "@prisma/client";

export type Permission =
  | "tickets:read"
  | "tickets:write"
  | "tickets:delete"
  | "tickets:assign"
  | "clients:read"
  | "clients:write"
  | "clients:delete"
  | "inventory:read"
  | "inventory:write"
  | "inventory:delete"
  | "documents:read"
  | "documents:write"
  | "documents:delete"
  | "documents:export"
  | "analytics:read"
  | "settings:read"
  | "settings:write"
  | "users:read"
  | "users:write"
  | "users:delete"
  | "portal:access";

const rolePermissions: Record<Role, Permission[]> = {
  ADMIN: [
    "tickets:read", "tickets:write", "tickets:delete", "tickets:assign",
    "clients:read", "clients:write", "clients:delete",
    "inventory:read", "inventory:write", "inventory:delete",
    "documents:read", "documents:write", "documents:delete", "documents:export",
    "analytics:read",
    "settings:read", "settings:write",
    "users:read", "users:write", "users:delete",
    "portal:access",
  ],
  MANAGER: [
    "tickets:read", "tickets:write", "tickets:assign",
    "clients:read", "clients:write",
    "inventory:read", "inventory:write",
    "documents:read", "documents:write", "documents:export",
    "analytics:read",
    "settings:read",
    "users:read",
    "portal:access",
  ],
  TECHNICIAN: [
    "tickets:read", "tickets:write",
    "clients:read",
    "inventory:read",
    "documents:read",
    "portal:access",
  ],
  RECEPTION: [
    "tickets:read", "tickets:write",
    "clients:read", "clients:write",
    "documents:read", "documents:write",
    "portal:access",
  ],
  ACCOUNTANT: [
    "documents:read", "documents:export",
    "analytics:read",
    "clients:read",
    "tickets:read",
    "portal:access",
  ],
  CLIENT: [
    "portal:access",
  ],
};

export function hasPermission(role: Role, permission: Permission): boolean {
  return rolePermissions[role]?.includes(permission) ?? false;
}

export function hasAnyPermission(role: Role, permissions: Permission[]): boolean {
  return permissions.some((p) => hasPermission(role, p));
}

export function isStaffRole(role: Role): boolean {
  return role !== "CLIENT";
}

export function getPermissions(role: Role): Permission[] {
  return rolePermissions[role] ?? [];
}
