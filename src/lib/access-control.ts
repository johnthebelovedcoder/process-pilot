// Role-Based Access Control (RBAC) System for ProcessPilot

export type Permission = 
  | 'document.view'
  | 'document.create'
  | 'document.edit'
  | 'document.delete'
  | 'document.approve'
  | 'document.publish'
  | 'process.view'
  | 'process.edit'
  | 'process.approve'
  | 'version.create'
  | 'version.revert'
  | 'user.manage'
  | 'role.manage'
  | 'settings.manage'

export type Role = 
  | 'viewer'
  | 'contributor'
  | 'editor'
  | 'approver'
  | 'admin'
  | 'super_admin'

export interface User {
  id: string
  email: string
  name: string
  roles: Role[]
  departments: string[]
  customPermissions?: Permission[]
  restrictions?: {
    documents?: string[]
    processes?: string[]
    departments?: string[]
  }
}

export interface AccessPolicy {
  resource: string
  resourceType: 'document' | 'process' | 'department'
  permissions: {
    [key in Role]?: Permission[]
  }
  customRules?: Array<{
    condition: string
    permissions: Permission[]
  }>
}

// Role permission mappings
const rolePermissions: Record<Role, Permission[]> = {
  viewer: [
    'document.view',
    'process.view'
  ],
  contributor: [
    'document.view',
    'document.create',
    'process.view',
    'version.create'
  ],
  editor: [
    'document.view',
    'document.create',
    'document.edit',
    'process.view',
    'process.edit',
    'version.create'
  ],
  approver: [
    'document.view',
    'document.create',
    'document.edit',
    'document.approve',
    'document.publish',
    'process.view',
    'process.edit',
    'process.approve',
    'version.create',
    'version.revert'
  ],
  admin: [
    'document.view',
    'document.create',
    'document.edit',
    'document.delete',
    'document.approve',
    'document.publish',
    'process.view',
    'process.edit',
    'process.approve',
    'version.create',
    'version.revert',
    'user.manage',
    'role.manage'
  ],
  super_admin: [
    // Super admin has all permissions
    'document.view',
    'document.create',
    'document.edit',
    'document.delete',
    'document.approve',
    'document.publish',
    'process.view',
    'process.edit',
    'process.approve',
    'version.create',
    'version.revert',
    'user.manage',
    'role.manage',
    'settings.manage'
  ]
}

// Department-based access rules
const departmentHierarchy: Record<string, string[]> = {
  'executive': ['*'], // Can access all departments
  'hr': ['hr', 'recruiting', 'training'],
  'finance': ['finance', 'accounting', 'procurement'],
  'it': ['it', 'security', 'infrastructure'],
  'operations': ['operations', 'logistics', 'facilities'],
  'sales': ['sales', 'marketing', 'customer_success'],
  'legal': ['legal', 'compliance', 'risk']
}

export class AccessControlService {
  private currentUser: User | null = null
  private policies: Map<string, AccessPolicy> = new Map()

  setCurrentUser(user: User) {
    this.currentUser = user
  }

  getCurrentUser(): User | null {
    return this.currentUser
  }

  // Check if user has a specific permission
  hasPermission(permission: Permission, resource?: string): boolean {
    if (!this.currentUser) return false

    // Super admin has all permissions
    if (this.currentUser.roles.includes('super_admin')) return true

    // Check custom permissions
    if (this.currentUser.customPermissions?.includes(permission)) return true

    // Check role-based permissions
    const userPermissions = this.getUserPermissions(this.currentUser)
    if (!userPermissions.includes(permission)) return false

    // If resource is specified, check resource-specific access
    if (resource) {
      return this.hasResourceAccess(resource, permission)
    }

    return true
  }

  // Check if user can access a specific resource
  hasResourceAccess(resourceId: string, permission: Permission): boolean {
    if (!this.currentUser) return false

    // Check restrictions
    if (this.currentUser.restrictions) {
      const { documents, processes, departments } = this.currentUser.restrictions
      
      if (documents && documents.includes(resourceId)) return false
      if (processes && processes.includes(resourceId)) return false
      if (departments && departments.includes(resourceId)) return false
    }

    // Check resource-specific policies
    const policy = this.policies.get(resourceId)
    if (policy) {
      return this.evaluatePolicy(policy, permission)
    }

    return true
  }

  // Check if user can access a department
  hasDepartmentAccess(department: string): boolean {
    if (!this.currentUser) return false

    // Check if user is in executive department (has access to all)
    if (this.currentUser.departments.includes('executive')) return true

    // Check direct department membership
    if (this.currentUser.departments.includes(department)) return true

    // Check hierarchical access
    for (const userDept of this.currentUser.departments) {
      const accessibleDepts = departmentHierarchy[userDept] || []
      if (accessibleDepts.includes('*') || accessibleDepts.includes(department)) {
        return true
      }
    }

    return false
  }

  // Get all permissions for a user
  getUserPermissions(user: User): Permission[] {
    const permissions = new Set<Permission>()

    // Add role-based permissions
    for (const role of user.roles) {
      const rolePerms = rolePermissions[role] || []
      rolePerms.forEach(p => permissions.add(p))
    }

    // Add custom permissions
    if (user.customPermissions) {
      user.customPermissions.forEach(p => permissions.add(p))
    }

    return Array.from(permissions)
  }

  // Evaluate a policy against current user
  private evaluatePolicy(policy: AccessPolicy, permission: Permission): boolean {
    if (!this.currentUser) return false

    // Check role-based permissions in policy
    for (const role of this.currentUser.roles) {
      const policyPermissions = policy.permissions[role]
      if (policyPermissions?.includes(permission)) {
        return true
      }
    }

    // Check custom rules
    if (policy.customRules) {
      for (const rule of policy.customRules) {
        if (this.evaluateCondition(rule.condition) && rule.permissions.includes(permission)) {
          return true
        }
      }
    }

    return false
  }

  // Simple condition evaluator (can be extended)
  private evaluateCondition(condition: string): boolean {
    if (!this.currentUser) return false

    // Example conditions
    if (condition === 'is_department_head') {
      return this.currentUser.roles.includes('approver') || this.currentUser.roles.includes('admin')
    }
    
    if (condition.startsWith('in_department:')) {
      const dept = condition.split(':')[1]
      return this.currentUser.departments.includes(dept)
    }

    return false
  }

  // Add or update a policy
  setPolicy(resourceId: string, policy: AccessPolicy) {
    this.policies.set(resourceId, policy)
  }

  // Remove a policy
  removePolicy(resourceId: string) {
    this.policies.delete(resourceId)
  }

  // Check multiple permissions at once
  hasAllPermissions(permissions: Permission[], resource?: string): boolean {
    return permissions.every(p => this.hasPermission(p, resource))
  }

  // Check if user has any of the permissions
  hasAnyPermission(permissions: Permission[], resource?: string): boolean {
    return permissions.some(p => this.hasPermission(p, resource))
  }

  // Get accessible resources for user
  getAccessibleResources(resourceType: 'document' | 'process', permission: Permission): string[] {
    const accessible: string[] = []
    
    this.policies.forEach((policy, resourceId) => {
      if (policy.resourceType === resourceType && this.hasResourceAccess(resourceId, permission)) {
        accessible.push(resourceId)
      }
    })

    return accessible
  }

  // Audit log entry
  logAccess(action: string, resource: string, granted: boolean) {
    const entry = {
      timestamp: new Date().toISOString(),
      user: this.currentUser?.id,
      action,
      resource,
      granted,
      userRoles: this.currentUser?.roles,
      userDepartments: this.currentUser?.departments
    }
    
    // In production, this would be sent to an audit log service
    console.log('[AUDIT]', entry)
    return entry
  }
}

// Singleton instance
export const accessControl = new AccessControlService()

// Helper hooks for React components
export function usePermission(permission: Permission, resource?: string): boolean {
  return accessControl.hasPermission(permission, resource)
}

export function usePermissions(permissions: Permission[], resource?: string): Record<Permission, boolean> {
  const result: Partial<Record<Permission, boolean>> = {}
  
  for (const permission of permissions) {
    result[permission] = accessControl.hasPermission(permission, resource)
  }
  
  return result as Record<Permission, boolean>
}

// Permission guard component props
export interface PermissionGuardProps {
  permission: Permission | Permission[]
  resource?: string
  fallback?: React.ReactNode
  children: React.ReactNode
  requireAll?: boolean
}

// Role descriptions for UI
export const roleDescriptions: Record<Role, { name: string; description: string; color: string }> = {
  viewer: {
    name: 'Viewer',
    description: 'Can view documents and processes',
    color: 'gray'
  },
  contributor: {
    name: 'Contributor',
    description: 'Can create and contribute to documents',
    color: 'blue'
  },
  editor: {
    name: 'Editor',
    description: 'Can edit documents and processes',
    color: 'green'
  },
  approver: {
    name: 'Approver',
    description: 'Can approve and publish documents',
    color: 'purple'
  },
  admin: {
    name: 'Administrator',
    description: 'Can manage users and system settings',
    color: 'orange'
  },
  super_admin: {
    name: 'Super Administrator',
    description: 'Full system access and control',
    color: 'red'
  }
}