import { createPermissionIntegrationRouter } from '@backstage/plugin-permission-backend';
import { BackstageIdentityResponse } from '@backstage/plugin-auth-node';
import { PermissionEvaluator } from '@backstage/plugin-permission-common';

/**
 * Helper function to determine if a user has a specific role based on their identity
 */
export function hasRole(
  user: BackstageIdentityResponse | undefined,
  role: string,
): boolean {
  if (!user) return false;
  
  // Extract user entity name from the entity reference
  const userId = user.identity.userEntityRef.split('/')[1];
  
  // Map user IDs to roles
  const roleMap: Record<string, string> = {
    'admin-user': 'admin',
    'developer-user': 'developer',
    'viewer-user': 'viewer',
  };
  
  const userRole = roleMap[userId] || 'viewer';
  
  // Check if the user has the required role or higher privileges
  // Admin > Developer > Viewer
  if (role === 'admin') {
    return userRole === 'admin';
  }
  
  if (role === 'developer') {
    return userRole === 'admin' || userRole === 'developer';
  }
  
  if (role === 'viewer') {
    return true; // All authenticated users have at least viewer permissions
  }
  
  return false;
}

/**
 * Creates a router for the permission plugin that integrates with the permission
 * framework.
 */
export async function createRouter(
  permissionEvaluator: PermissionEvaluator,
) {
  return await createPermissionIntegrationRouter({
    permissions: [],
  });
}