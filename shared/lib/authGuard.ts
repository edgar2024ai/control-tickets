import { UserRole } from "@/shared/types/user";

/**
 * Comprueba si un usuario tiene un rol específico.
 */
export const hasRole = (userRole: UserRole | null, allowedRoles: UserRole[]): boolean => {
  if (!userRole) return false;
  return allowedRoles.includes(userRole);
};

/**
 * Comprueba si un usuario puede acceder a las métricas de ingresos (Solo Admin).
 */
export const canAccessRevenue = (userRole: UserRole | null): boolean => {
  return userRole === "admin";
};

/**
 * Comprueba si un usuario puede crear o gestionar eventos (Admin y Organizer).
 */
export const canManageEvents = (userRole: UserRole | null): boolean => {
  return userRole === "admin" || userRole === "organizer";
};

/**
 * Comprueba si un usuario puede acceder a la configuración de perfil.
 */
export const canAccessProfile = (userRole: UserRole | null): boolean => {
  return userRole === "admin" || userRole === "organizer";
};
