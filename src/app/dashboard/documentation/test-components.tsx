'use client'

import { Breadcrumb } from '@/components/Breadcrumb'
import { StatusBadge } from '@/components/StatusBadge'

export default function TestComponentsPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Component Tests</h1>
      
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-xl font-semibold mb-4">Breadcrumb Component</h2>
        <Breadcrumb items={[
          { name: 'Process Documentation', href: '/dashboard/documentation' },
          { name: 'Employee Recruitment Process' }
        ]} />
      </div>
      
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-xl font-semibold mb-4">Status Badge Component</h2>
        <div className="flex flex-wrap gap-4">
          <StatusBadge status="published" />
          <StatusBadge status="draft" />
          <StatusBadge status="review" />
          <StatusBadge status="archived" />
          <StatusBadge status="generating" />
          <StatusBadge status="completed" />
        </div>
      </div>
    </div>
  )
}