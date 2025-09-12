import { 
  CheckCircle2, 
  AlertCircle, 
  Info, 
  XCircle,
  Clock
} from 'lucide-react'

interface StatusBadgeProps {
  status: string
  className?: string
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const statusConfig = {
    published: {
      icon: CheckCircle2,
      color: 'text-green-700 bg-green-100',
      label: 'Published'
    },
    draft: {
      icon: AlertCircle,
      color: 'text-orange-700 bg-orange-100',
      label: 'Draft'
    },
    review: {
      icon: Info,
      color: 'text-blue-700 bg-blue-100',
      label: 'In Review'
    },
    archived: {
      icon: XCircle,
      color: 'text-red-700 bg-red-100',
      label: 'Archived'
    },
    generating: {
      icon: Clock,
      color: 'text-purple-700 bg-purple-100',
      label: 'Generating'
    },
    completed: {
      icon: CheckCircle2,
      color: 'text-green-700 bg-green-100',
      label: 'Completed'
    }
  }

  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft
  const Icon = config.icon

  return (
    <span 
      className={`inline-flex items-center space-x-1.5 px-2 py-1 rounded-full text-xs font-medium ${config.color} ${className}`}
    >
      <Icon size={14} />
      <span>{config.label}</span>
    </span>
  )
}