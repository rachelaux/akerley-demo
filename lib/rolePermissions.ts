export type UserRole = 'owner' | 'pm' | 'foreman' | 'crew' | 'contractor';

export interface RolePermissions {
  canViewApprovals: boolean;
  canSubmitTM: boolean;
  canSubmitCrewTime: boolean;
  canSubmitOwnTime: boolean;
  canSubmitExpenses: boolean;
  hasAdminAccess: boolean;
}

/**
 * Role hierarchy and permissions:
 *
 * Owner (Business Owner): Full admin + all PM capabilities
 * - Admin access, Approvals, T&M, Crew time, Own time & expenses
 *
 * PM (Project Manager): Approval authority + submission capabilities
 * - Approvals, T&M, Own time & expenses
 *
 * Foreman: Crew management + T&M authority
 * - T&M (requires signature), Crew time entry, Own time & expenses
 *
 * Crew Member: Self-service only
 * - Own time & expenses (simplified, no name selection needed)
 *
 * Contractor: Self-service only
 * - Own time & expenses
 */

export function getRolePermissions(role: UserRole): RolePermissions {
  switch (role) {
    case 'owner':
      return {
        canViewApprovals: true,
        canSubmitTM: true,
        canSubmitCrewTime: true,
        canSubmitOwnTime: true,
        canSubmitExpenses: true,
        hasAdminAccess: true,
      };

    case 'pm':
      return {
        canViewApprovals: true,
        canSubmitTM: true,
        canSubmitCrewTime: false,
        canSubmitOwnTime: true,
        canSubmitExpenses: true,
        hasAdminAccess: false,
      };

    case 'foreman':
      return {
        canViewApprovals: false,
        canSubmitTM: true,
        canSubmitCrewTime: true,
        canSubmitOwnTime: true,
        canSubmitExpenses: true,
        hasAdminAccess: false,
      };

    case 'crew':
    case 'contractor':
      return {
        canViewApprovals: false,
        canSubmitTM: false,
        canSubmitCrewTime: false,
        canSubmitOwnTime: true,
        canSubmitExpenses: true,
        hasAdminAccess: false,
      };

    default:
      // Default to most restricted
      return {
        canViewApprovals: false,
        canSubmitTM: false,
        canSubmitCrewTime: false,
        canSubmitOwnTime: true,
        canSubmitExpenses: true,
        hasAdminAccess: false,
      };
  }
}

export function getCurrentUserRole(): UserRole | null {
  if (typeof window === 'undefined') return null;
  return (localStorage.getItem('demoUserRole') as UserRole) || null;
}

export function getCurrentUserName(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('demoUserName');
}

export function getCurrentUserId(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('demoUserId');
}

export function clearCurrentUser(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('demoUserRole');
  localStorage.removeItem('demoUserName');
  localStorage.removeItem('demoUserId');
}
