import { useState, useEffect } from 'react'

// Simple translation hook for demonstration
export function useTranslation() {
  const [language, setLanguage] = useState('en')
  const [translations, setTranslations] = useState({})
  
  // Mock translations
  const enTranslations = {
    // Common
    "process_pilot": "ProcessPilot",
    "dashboard": "Dashboard",
    "settings": "Settings",
    "profile": "Profile",
    "logout": "Logout",
    "search": "Search",
    "notifications": "Notifications",
    "mark_all_as_read": "Mark all as read",
    "clear_all": "Clear all",
    "view_all": "View all",
    "no_notifications": "No notifications",
    "save": "Save",
    "cancel": "Cancel",
    "add": "Add",
    "edit": "Edit",
    "delete": "Delete",
    "refresh": "Refresh",
    "export": "Export",
    "import": "Import",
    "loading": "Loading...",
    "no_data": "No data available",
    "error_occurred": "An error occurred",
    "try_again": "Try again",
    
    // Dashboard
    "overview": "Overview",
    "process_discovery": "Process Discovery",
    "documentation": "Documentation",
    "process": "Process",
    "templates": "Templates",
    "optimization": "Optimization",
    "validation": "Validation",
    "comparison": "Comparison",
    "monitoring": "Monitoring",
    "real_time_monitoring": "Real-time Monitoring",
    "process_analytics": "Process Analytics",
    "reports_export": "Reports & Export",
    "system": "System",
    "user_management": "User Management",
    "roles_permissions": "Roles & Permissions",
    "compliance": "Compliance",
    "integration_hub": "Integration Hub",
    "executive_dashboard": "Executive Dashboard",
    
    // Settings
    "account_settings": "Account Settings",
    "user_management": "User Management",
    "roles_permissions": "Roles & Permissions",
    "notifications": "Notifications",
    "security": "Security",
    "appearance": "Appearance",
    "system": "System",
    
    // Process Discovery
    "discovery_title": "Process Discovery",
    "discovery_description": "Automatically discover and map business processes across your systems",
    "active_connections": "Active Connections",
    "processes_discovered": "Processes Discovered",
    "discovery_status": "Discovery Status",
    "system_connections": "System Connections",
    "discovered_processes": "Discovered Processes",
    
    // Analytics
    "analytics_title": "Process Analytics",
    "analytics_description": "Deep insights and performance metrics for your business processes",
    "active_processes": "Active Processes",
    "avg_efficiency": "Avg Efficiency",
    "avg_processing_time": "Avg Processing Time",
    "bottlenecks": "Bottlenecks",
    "process_performance": "Process Performance",
    
    // Compliance
    "compliance_title": "Compliance & Audit Management",
    "compliance_description": "Monitor compliance status and audit trails",
    "overall_compliance": "Overall Compliance",
    "at_risk_controls": "At-Risk Controls",
    "audit_events": "Audit Events",
    "next_assessment": "Next Assessment",
    
    // Integrations
    "integrations_title": "Integration Hub",
    "integrations_description": "Manage and monitor all system integrations",
    "active_integrations": "Active Integrations",
    "data_volume": "Data Volume",
    "avg_performance": "Avg Performance",
    "errors": "Errors",
    
    // Optimization
    "optimization_title": "AI-Powered Recommendations",
    "optimization_description": "Intelligent process improvement suggestions ranked by impact",
    "recommendations": "Recommendations",
    "high_impact": "High Impact",
    "avg_confidence": "Avg Confidence",
    "potential_roi": "Potential ROI",
    
    // Notifications
    "notifications_title": "Notification Center",
    "notifications_description": "Manage alerts and system notifications",
    "total_notifications": "Total Notifications",
    "unread": "Unread",
    "critical_alerts": "Critical Alerts",
    "system_status": "System Status",
    
    // Sales
    "sales_title": "Sales Enablement",
    "sales_description": "Track sales pipeline, deals, and enablement resources",
    "pipeline_value": "Pipeline Value",
    "deals_in_progress": "Deals in Progress",
    "win_rate": "Win Rate",
    "avg_deal_size": "Avg. Deal Size",
    
    // Success
    "success_title": "Customer Success",
    "success_description": "Track customer adoption, value realization, and success metrics",
    "customer_adoption": "Customer Adoption",
    "active_users": "Active Users",
    "avg_time_to_value": "Avg. Time to Value",
    "customer_lifetime_value": "Customer Lifetime Value",
    
    // Reports
    "reports_title": "Advanced Reporting",
    "reports_description": "Create, schedule, and manage comprehensive reports",
    "report_templates": "Report Templates",
    "generated_reports": "Generated Reports",
    "scheduled_reports": "Scheduled Reports",
    "report_usage": "Report Usage"
  }
  
  useEffect(() => {
    // In a real app, this would load translations from a file or API
    setTranslations(enTranslations)
  }, [])
  
  const t = (key: string) => {
    return translations[key] || key
  }
  
  return { t, i18n: { language, setLanguage } }
}