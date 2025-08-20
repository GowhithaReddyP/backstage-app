import { BackstageIdentityResponse } from '@backstage/plugin-auth-node';
import {
  AuthorizeResult,
  PolicyDecision,
  PermissionPolicy,
  PolicyQuery,
} from '@backstage/plugin-permission-node';
import { isPermission } from '@backstage/plugin-permission-common';
import {
  catalogEntityReadPermission,
  catalogEntityCreatePermission,
  catalogEntityDeletePermission,
  catalogEntityRefreshPermission,
  catalogLocationReadPermission,
  catalogLocationCreatePermission,
  catalogLocationDeletePermission,
} from '@backstage/plugin-catalog-common/alpha';
import {
  scaffolderTemplateReadPermission,
  scaffolderExecutePermission,
} from '@backstage/plugin-scaffolder-common/alpha';

// Define roles and their permissions
const ROLE_ADMIN = 'admin';
const ROLE_DEVELOPER = 'developer';
const ROLE_VIEWER = 'viewer';

// Map user entities to roles
const USER_ROLES: Record<string, string> = {
  'admin-user': ROLE_ADMIN,
  'developer-user': ROLE_DEVELOPER,
  'viewer-user': ROLE_VIEWER,
};

/**
 * Custom permission policy that implements role-based access control (RBAC)
 * for Backstage with three roles: Admin, Developer, and Viewer.
 */
export class RbacPermissionPolicy implements PermissionPolicy {
  async handle(
    request: PolicyQuery,
    user?: BackstageIdentityResponse,
  ): Promise<PolicyDecision> {
    // If no user is available, deny access
    if (!user) {
      return { result: AuthorizeResult.DENY };
    }

    // Get user entity reference from the identity
    const userId = user.identity.userEntityRef.split('/')[1];
    
    // Determine user role
    const userRole = USER_ROLES[userId] || ROLE_VIEWER; // Default to viewer

    // Handle conditional decisions based on permission and role
    if (isPermission(request.permission)) {
      // Admin role has full access to everything
      if (userRole === ROLE_ADMIN) {
        return { result: AuthorizeResult.ALLOW };
      }

      // Developer permissions
      if (userRole === ROLE_DEVELOPER) {
        // Developers can read everything
        if (
          request.permission.name === catalogEntityReadPermission.name ||
          request.permission.name === catalogLocationReadPermission.name ||
          request.permission.name === scaffolderTemplateReadPermission.name
        ) {
          return { result: AuthorizeResult.ALLOW };
        }

        // Developers can execute scaffolder templates
        if (request.permission.name === scaffolderExecutePermission.name) {
          return { result: AuthorizeResult.ALLOW };
        }

        // Deny other permissions for developers
        return { result: AuthorizeResult.DENY };
      }

      // Viewer permissions (most restrictive)
      if (userRole === ROLE_VIEWER) {
        // Viewers can only read catalog entities
        if (request.permission.name === catalogEntityReadPermission.name) {
          return { result: AuthorizeResult.ALLOW };
        }

        // Deny other permissions for viewers
        return { result: AuthorizeResult.DENY };
      }
    }

    // Default deny for any unhandled cases
    return { result: AuthorizeResult.DENY };
  }
}