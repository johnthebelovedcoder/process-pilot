'use client'

import { ReactNode } from 'react'
import { Permission, accessControl } from '@/lib/access-control'
import { Shield } from 'lucide-react'

interface PermissionGuardProps {
  permission: Permission | Permission[]
  resource?: string
  fallback?: ReactNode
  children: ReactNode
  requireAll?: boolean
  showUnauthorized?: boolean
}

export default function PermissionGuard({
  permission,
  resource,
  fallback,
  children,
  requireAll = false,
  showUnauthorized = false
}: PermissionGuardProps) {
  const permissions = Array.isArray(permission) ? permission : [permission]
  
  const hasAccess = requireAll
    ? permissions.every(p => accessControl.hasPermission(p, resource))
    : permissions.some(p => accessControl.hasPermission(p, resource))

  if (hasAccess) {
    return <>{children}</>
  }

  if (fallback) {
    return <>{fallback}</>
  }

  if (showUnauthorized) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <Shield className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">Access Restricted</h3>
        <p className="text-sm text-muted-foreground">
          You don't have permission to access this content.
        </p>
      </div>
    )
  }

  return null
}