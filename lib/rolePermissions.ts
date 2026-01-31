export type UserRole = 'owner' | 'office_manager' | 'project_manager' | 'field_staff';

export interface RolePermissions {
  canViewApprovals: boolean;
  canSubmitTM: boolean;
  canSubmitCrewTime: boolean;
  canSubmitOwnTime: boolean;
  canSubmitTime: boolean; // Alias for time entry permission
  canSubmitExpenses: boolean;
  hasAdminAccess: boolean;
  canViewJobs: boolean;
  canMarkBillingReady: boolean;
  canMarkAsBilled: boolean;
  canArchiveProjects: boolean;
}

/**
 * Role hierarchy and permissions for Akerley Technologies:
 *
 * Owner (Bruce Akerley): Full admin + all capabilities + billing milestones
 * - Admin access, Approvals, T&M, Crew time, Own time & expenses
 * - Can mark projects ready for billing (50% / Final)
 * - Can view all jobs
 *
 * Office Manager (Lesley Shaw): Admin + approvals + billing completion
 * - Admin access, Approvals, Own time & expenses
 * - Can mark projects as billed, can archive projects
 * - Can view all jobs
 *
 * Project Manager (Rich Frampton): Field-based PM with full submission capabilities
 * - Approvals, T&M, Crew time entry, Own time & expenses
 * - Can mark projects ready for billing
 * - Can view all jobs
 *
 * Field Staff (John Smith): Field worker with self-service + job viewing
 * - Own time, expenses, T&M submission
 * - Can view jobs and Fieldwire links
 */

export function getRolePermissions(role: UserRole): RolePermissions {
  switch (role) {
    case 'owner':
      return {
        canViewApprovals: true,
        canSubmitTM: true,
        canSubmitCrewTime: true,
        canSubmitOwnTime: true,
        canSubmitTime: true,
        canSubmitExpenses: true,
        hasAdminAccess: true,
        canViewJobs: true,
        canMarkBillingReady: true,
        canMarkAsBilled: true,
        canArchiveProjects: true,
      };

    case 'office_manager':
      return {
        canViewApprovals: true,
        canSubmitTM: false,
        canSubmitCrewTime: false,
        canSubmitOwnTime: true,
        canSubmitTime: true,
        canSubmitExpenses: true,
        hasAdminAccess: true,
        canViewJobs: true,
        canMarkBillingReady: false,
        canMarkAsBilled: true,
        canArchiveProjects: true,
      };

    case 'project_manager':
      return {
        canViewApprovals: true,
        canSubmitTM: true,
        canSubmitCrewTime: true,
        canSubmitOwnTime: true,
        canSubmitTime: true,
        canSubmitExpenses: true,
        hasAdminAccess: false,
        canViewJobs: true,
        canMarkBillingReady: true,
        canMarkAsBilled: false,
        canArchiveProjects: false,
      };

    case 'field_staff':
      return {
        canViewApprovals: false,
        canSubmitTM: true,
        canSubmitCrewTime: false,
        canSubmitOwnTime: true,
        canSubmitTime: true,
        canSubmitExpenses: true,
        hasAdminAccess: false,
        canViewJobs: true,
        canMarkBillingReady: false,
        canMarkAsBilled: false,
        canArchiveProjects: false,
      };

    default:
      // Default to most restricted
      return {
        canViewApprovals: false,
        canSubmitTM: false,
        canSubmitCrewTime: false,
        canSubmitOwnTime: true,
        canSubmitTime: true,
        canSubmitExpenses: true,
        hasAdminAccess: false,
        canViewJobs: true,
        canMarkBillingReady: false,
        canMarkAsBilled: false,
        canArchiveProjects: false,
      };
  }
}

export function getRoleDisplayName(role: UserRole): string {
  switch (role) {
    case 'owner':
      return 'Owner';
    case 'office_manager':
      return 'Office Manager';
    case 'project_manager':
      return 'Project Manager';
    case 'field_staff':
      return 'Field Staff';
    default:
      return role;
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
