'use client'

import { useEffect, useState } from 'react'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// English translations
const enTranslations = {
  translation: {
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
}

// Spanish translations
const esTranslations = {
  translation: {
    // Common
    "process_pilot": "ProcessPilot",
    "dashboard": "Panel",
    "settings": "Configuración",
    "profile": "Perfil",
    "logout": "Cerrar sesión",
    "search": "Buscar",
    "notifications": "Notificaciones",
    "mark_all_as_read": "Marcar todo como leído",
    "clear_all": "Limpiar todo",
    "view_all": "Ver todo",
    "no_notifications": "Sin notificaciones",
    "save": "Guardar",
    "cancel": "Cancelar",
    "add": "Agregar",
    "edit": "Editar",
    "delete": "Eliminar",
    "refresh": "Actualizar",
    "export": "Exportar",
    "import": "Importar",
    "loading": "Cargando...",
    "no_data": "No hay datos disponibles",
    "error_occurred": "Ocurrió un error",
    "try_again": "Intentar de nuevo",
    
    // Dashboard
    "overview": "Resumen",
    "process_discovery": "Descubrimiento de Procesos",
    "documentation": "Documentación",
    "process": "Proceso",
    "templates": "Plantillas",
    "optimization": "Optimización",
    "validation": "Validación",
    "comparison": "Comparación",
    "monitoring": "Monitoreo",
    "real_time_monitoring": "Monitoreo en Tiempo Real",
    "process_analytics": "Análisis de Procesos",
    "reports_export": "Informes y Exportación",
    "system": "Sistema",
    "user_management": "Gestión de Usuarios",
    "roles_permissions": "Roles y Permisos",
    "compliance": "Cumplimiento",
    "integration_hub": "Centro de Integración",
    "executive_dashboard": "Panel Ejecutivo",
    
    // Settings
    "account_settings": "Configuración de Cuenta",
    "user_management": "Gestión de Usuarios",
    "roles_permissions": "Roles y Permisos",
    "notifications": "Notificaciones",
    "security": "Seguridad",
    "appearance": "Apariencia",
    "system": "Sistema",
    
    // Process Discovery
    "discovery_title": "Descubrimiento de Procesos",
    "discovery_description": "Descubre y mapea automáticamente los procesos empresariales en tus sistemas",
    "active_connections": "Conexiones Activas",
    "processes_discovered": "Procesos Descubiertos",
    "discovery_status": "Estado del Descubrimiento",
    "system_connections": "Conexiones del Sistema",
    "discovered_processes": "Procesos Descubiertos",
    
    // Analytics
    "analytics_title": "Análisis de Procesos",
    "analytics_description": "Información detallada y métricas de rendimiento para tus procesos empresariales",
    "active_processes": "Procesos Activos",
    "avg_efficiency": "Eficiencia Promedio",
    "avg_processing_time": "Tiempo Promedio de Procesamiento",
    "bottlenecks": "Cuellos de Botella",
    "process_performance": "Rendimiento del Proceso",
    
    // Compliance
    "compliance_title": "Gestión de Cumplimiento y Auditoría",
    "compliance_description": "Monitorea el estado de cumplimiento y las pistas de auditoría",
    "overall_compliance": "Cumplimiento General",
    "at_risk_controls": "Controles en Riesgo",
    "audit_events": "Eventos de Auditoría",
    "next_assessment": "Próxima Evaluación",
    
    // Integrations
    "integrations_title": "Centro de Integración",
    "integrations_description": "Gestiona y monitorea todas las integraciones del sistema",
    "active_integrations": "Integraciones Activas",
    "data_volume": "Volumen de Datos",
    "avg_performance": "Rendimiento Promedio",
    "errors": "Errores",
    
    // Optimization
    "optimization_title": "Recomendaciones Impulsadas por IA",
    "optimization_description": "Sugerencias inteligentes de mejora de procesos clasificadas por impacto",
    "recommendations": "Recomendaciones",
    "high_impact": "Alto Impacto",
    "avg_confidence": "Confianza Promedio",
    "potential_roi": "ROI Potencial",
    
    // Notifications
    "notifications_title": "Centro de Notificaciones",
    "notifications_description": "Gestiona alertas y notificaciones del sistema",
    "total_notifications": "Notificaciones Totales",
    "unread": "No leídas",
    "critical_alerts": "Alertas Críticas",
    "system_status": "Estado del Sistema",
    
    // Sales
    "sales_title": "Capacitación de Ventas",
    "sales_description": "Rastrea el embudo de ventas, ofertas y recursos de capacitación",
    "pipeline_value": "Valor del Embudo",
    "deals_in_progress": "Ofertas en Progreso",
    "win_rate": "Tasa de Éxito",
    "avg_deal_size": "Tamaño Promedio de Oferta",
    
    // Success
    "success_title": "Éxito del Cliente",
    "success_description": "Rastrea la adopción del cliente, realización de valor y métricas de éxito",
    "customer_adoption": "Adopción del Cliente",
    "active_users": "Usuarios Activos",
    "avg_time_to_value": "Tiempo Promedio para Valor",
    "customer_lifetime_value": "Valor de Por Vida del Cliente",
    
    // Reports
    "reports_title": "Informes Avanzados",
    "reports_description": "Crea, programa y gestiona informes completos",
    "report_templates": "Plantillas de Informes",
    "generated_reports": "Informes Generados",
    "scheduled_reports": "Informes Programados",
    "report_usage": "Uso de Informes"
  }
}

// French translations
const frTranslations = {
  translation: {
    // Common
    "process_pilot": "ProcessPilot",
    "dashboard": "Tableau de bord",
    "settings": "Paramètres",
    "profile": "Profil",
    "logout": "Se déconnecter",
    "search": "Rechercher",
    "notifications": "Notifications",
    "mark_all_as_read": "Tout marquer comme lu",
    "clear_all": "Tout effacer",
    "view_all": "Tout voir",
    "no_notifications": "Aucune notification",
    "save": "Sauvegarder",
    "cancel": "Annuler",
    "add": "Ajouter",
    "edit": "Modifier",
    "delete": "Supprimer",
    "refresh": "Actualiser",
    "export": "Exporter",
    "import": "Importer",
    "loading": "Chargement...",
    "no_data": "Aucune donnée disponible",
    "error_occurred": "Une erreur s'est produite",
    "try_again": "Réessayer",
    
    // Dashboard
    "overview": "Aperçu",
    "process_discovery": "Découverte de processus",
    "documentation": "Documentation",
    "process": "Processus",
    "templates": "Modèles",
    "optimization": "Optimisation",
    "validation": "Validation",
    "comparison": "Comparaison",
    "monitoring": "Surveillance",
    "real_time_monitoring": "Surveillance en temps réel",
    "process_analytics": "Analyse des processus",
    "reports_export": "Rapports et exportation",
    "system": "Système",
    "user_management": "Gestion des utilisateurs",
    "roles_permissions": "Rôles et permissions",
    "compliance": "Conformité",
    "integration_hub": "Centre d'intégration",
    "executive_dashboard": "Tableau de bord exécutif",
    
    // Settings
    "account_settings": "Paramètres du compte",
    "user_management": "Gestion des utilisateurs",
    "roles_permissions": "Rôles et permissions",
    "notifications": "Notifications",
    "security": "Sécurité",
    "appearance": "Apparence",
    "system": "Système",
    
    // Process Discovery
    "discovery_title": "Découverte de processus",
    "discovery_description": "Découvrez et mappez automatiquement les processus métier dans vos systèmes",
    "active_connections": "Connexions actives",
    "processes_discovered": "Processus découverts",
    "discovery_status": "Statut de la découverte",
    "system_connections": "Connexions système",
    "discovered_processes": "Processus découverts",
    
    // Analytics
    "analytics_title": "Analyse des processus",
    "analytics_description": "Informations approfondies et mesures de performance pour vos processus métier",
    "active_processes": "Processus actifs",
    "avg_efficiency": "Efficacité moyenne",
    "avg_processing_time": "Temps de traitement moyen",
    "bottlenecks": "Goulots d'étranglement",
    "process_performance": "Performance du processus",
    
    // Compliance
    "compliance_title": "Gestion de la conformité et audit",
    "compliance_description": "Surveillez l'état de conformité et les pistes d'audit",
    "overall_compliance": "Conformité globale",
    "at_risk_controls": "Contrôles à risque",
    "audit_events": "Événements d'audit",
    "next_assessment": "Prochaine évaluation",
    
    // Integrations
    "integrations_title": "Centre d'intégration",
    "integrations_description": "Gérez et surveillez toutes les intégrations système",
    "active_integrations": "Intégrations actives",
    "data_volume": "Volume de données",
    "avg_performance": "Performance moyenne",
    "errors": "Erreurs",
    
    // Optimization
    "optimization_title": "Recommandations pilotées par l'IA",
    "optimization_description": "Suggestions intelligentes d'amélioration de processus classées par impact",
    "recommendations": "Recommandations",
    "high_impact": "Haut impact",
    "avg_confidence": "Confiance moyenne",
    "potential_roi": "ROI potentiel",
    
    // Notifications
    "notifications_title": "Centre de notifications",
    "notifications_description": "Gérez les alertes et les notifications système",
    "total_notifications": "Notifications totales",
    "unread": "Non lues",
    "critical_alerts": "Alertes critiques",
    "system_status": "Statut du système",
    
    // Sales
    "sales_title": "Formation commerciale",
    "sales_description": "Suivez le pipeline de ventes, les offres et les ressources de formation",
    "pipeline_value": "Valeur du pipeline",
    "deals_in_progress": "Offres en cours",
    "win_rate": "Taux de réussite",
    "avg_deal_size": "Taille moyenne des offres",
    
    // Success
    "success_title": "Succès client",
    "success_description": "Suivez l'adoption client, la réalisation de valeur et les mesures de succès",
    "customer_adoption": "Adoption client",
    "active_users": "Utilisateurs actifs",
    "avg_time_to_value": "Temps moyen pour la valeur",
    "customer_lifetime_value": "Valeur à vie du client",
    
    // Reports
    "reports_title": "Rapports avancés",
    "reports_description": "Créez, planifiez et gérez des rapports complets",
    "report_templates": "Modèles de rapports",
    "generated_reports": "Rapports générés",
    "scheduled_reports": "Rapports planifiés",
    "report_usage": "Utilisation des rapports"
  }
}

// German translations
const deTranslations = {
  translation: {
    // Common
    "process_pilot": "ProcessPilot",
    "dashboard": "Dashboard",
    "settings": "Einstellungen",
    "profile": "Profil",
    "logout": "Abmelden",
    "search": "Suchen",
    "notifications": "Benachrichtigungen",
    "mark_all_as_read": "Alle als gelesen markieren",
    "clear_all": "Alle löschen",
    "view_all": "Alle anzeigen",
    "no_notifications": "Keine Benachrichtigungen",
    "save": "Speichern",
    "cancel": "Abbrechen",
    "add": "Hinzufügen",
    "edit": "Bearbeiten",
    "delete": "Löschen",
    "refresh": "Aktualisieren",
    "export": "Exportieren",
    "import": "Importieren",
    "loading": "Laden...",
    "no_data": "Keine Daten verfügbar",
    "error_occurred": "Ein Fehler ist aufgetreten",
    "try_again": "Erneut versuchen",
    
    // Dashboard
    "overview": "Übersicht",
    "process_discovery": "Prozessentdeckung",
    "documentation": "Dokumentation",
    "process": "Prozess",
    "templates": "Vorlagen",
    "optimization": "Optimierung",
    "validation": "Validierung",
    "comparison": "Vergleich",
    "monitoring": "Überwachung",
    "real_time_monitoring": "Echtzeit-Überwachung",
    "process_analytics": "Prozessanalyse",
    "reports_export": "Berichte & Export",
    "system": "System",
    "user_management": "Benutzerverwaltung",
    "roles_permissions": "Rollen & Berechtigungen",
    "compliance": "Compliance",
    "integration_hub": "Integrations-Hub",
    "executive_dashboard": "Executive Dashboard",
    
    // Settings
    "account_settings": "Kontoeinstellungen",
    "user_management": "Benutzerverwaltung",
    "roles_permissions": "Rollen & Berechtigungen",
    "notifications": "Benachrichtigungen",
    "security": "Sicherheit",
    "appearance": "Erscheinungsbild",
    "system": "System",
    
    // Process Discovery
    "discovery_title": "Prozessentdeckung",
    "discovery_description": "Automatische Entdeckung und Kartierung von Geschäftsprozessen in Ihren Systemen",
    "active_connections": "Aktive Verbindungen",
    "processes_discovered": "Entdeckte Prozesse",
    "discovery_status": "Entdeckungsstatus",
    "system_connections": "Systemverbindungen",
    "discovered_processes": "Entdeckte Prozesse",
    
    // Analytics
    "analytics_title": "Prozessanalyse",
    "analytics_description": "Tiefgehende Einblicke und Leistungsmetriken für Ihre Geschäftsprozesse",
    "active_processes": "Aktive Prozesse",
    "avg_efficiency": "Durchschn. Effizienz",
    "avg_processing_time": "Durchschn. Bearbeitungszeit",
    "bottlenecks": "Flaschenhälse",
    "process_performance": "Prozessleistung",
    
    // Compliance
    "compliance_title": "Compliance- & Audit-Management",
    "compliance_description": "Überwachung des Compliance-Status und Audit-Trail",
    "overall_compliance": "Gesamt-Compliance",
    "at_risk_controls": "Gefährdete Kontrollen",
    "audit_events": "Audit-Ereignisse",
    "next_assessment": "Nächste Bewertung",
    
    // Integrations
    "integrations_title": "Integrations-Hub",
    "integrations_description": "Verwalten und überwachen Sie alle Systemintegrationen",
    "active_integrations": "Aktive Integrationen",
    "data_volume": "Datenvolumen",
    "avg_performance": "Durchschn. Leistung",
    "errors": "Fehler",
    
    // Optimization
    "optimization_title": "KI-gestützte Empfehlungen",
    "optimization_description": "Intelligente Prozessverbesserungsvorschläge nach Impact sortiert",
    "recommendations": "Empfehlungen",
    "high_impact": "Hoher Impact",
    "avg_confidence": "Durchschn. Konfidenz",
    "potential_roi": "Potenzieller ROI",
    
    // Notifications
    "notifications_title": "Benachrichtigungscenter",
    "notifications_description": "Verwalten Sie Alarme und Systembenachrichtigungen",
    "total_notifications": "Gesamtbenachrichtigungen",
    "unread": "Ungelesen",
    "critical_alerts": "Kritische Alarme",
    "system_status": "Systemstatus",
    
    // Sales
    "sales_title": "Verkaufs-Schulung",
    "sales_description": "Verfolgen Sie den Verkaufs-Pipeline, Angebote und Schulungsressourcen",
    "pipeline_value": "Pipeline-Wert",
    "deals_in_progress": "Laufende Angebote",
    "win_rate": "Gewinnrate",
    "avg_deal_size": "Durchschn. Angebotsgröße",
    
    // Success
    "success_title": "Kundenerfolg",
    "success_description": "Verfolgen Sie die Kundenadoption, Wertschöpfung und Erfolgsmetriken",
    "customer_adoption": "Kundenadoption",
    "active_users": "Aktive Benutzer",
    "avg_time_to_value": "Durchschn. Zeit zum Wert",
    "customer_lifetime_value": "Kundenlebenszeitwert",
    
    // Reports
    "reports_title": "Erweiterte Berichte",
    "reports_description": "Erstellen, planen und verwalten Sie umfassende Berichte",
    "report_templates": "Berichtsvorlagen",
    "generated_reports": "Generierte Berichte",
    "scheduled_reports": "Geplante Berichte",
    "report_usage": "Berichtsnutzung"
  }
}

// Japanese translations
const jaTranslations = {
  translation: {
    // Common
    "process_pilot": "プロセスパイロット",
    "dashboard": "ダッシュボード",
    "settings": "設定",
    "profile": "プロフィール",
    "logout": "ログアウト",
    "search": "検索",
    "notifications": "通知",
    "mark_all_as_read": "すべて既読にする",
    "clear_all": "すべてクリア",
    "view_all": "すべて表示",
    "no_notifications": "通知なし",
    "save": "保存",
    "cancel": "キャンセル",
    "add": "追加",
    "edit": "編集",
    "delete": "削除",
    "refresh": "更新",
    "export": "エクスポート",
    "import": "インポート",
    "loading": "読み込み中...",
    "no_data": "データがありません",
    "error_occurred": "エラーが発生しました",
    "try_again": "再試行",
    
    // Dashboard
    "overview": "概要",
    "process_discovery": "プロセス発見",
    "documentation": "ドキュメント",
    "process": "プロセス",
    "templates": "テンプレート",
    "optimization": "最適化",
    "validation": "検証",
    "comparison": "比較",
    "monitoring": "監視",
    "real_time_monitoring": "リアルタイム監視",
    "process_analytics": "プロセス分析",
    "reports_export": "レポートとエクスポート",
    "system": "システム",
    "user_management": "ユーザー管理",
    "roles_permissions": "ロールと権限",
    "compliance": "コンプライアンス",
    "integration_hub": "統合ハブ",
    "executive_dashboard": "エグゼクティブダッシュボード",
    
    // Settings
    "account_settings": "アカウント設定",
    "user_management": "ユーザー管理",
    "roles_permissions": "ロールと権限",
    "notifications": "通知",
    "security": "セキュリティ",
    "appearance": "外観",
    "system": "システム",
    
    // Process Discovery
    "discovery_title": "プロセス発見",
    "discovery_description": "システム全体のビジネスプロセスを自動的に発見・マッピング",
    "active_connections": "アクティブ接続",
    "processes_discovered": "発見されたプロセス",
    "discovery_status": "発見ステータス",
    "system_connections": "システム接続",
    "discovered_processes": "発見されたプロセス",
    
    // Analytics
    "analytics_title": "プロセス分析",
    "analytics_description": "ビジネスプロセスの詳細な洞察とパフォーマンス指標",
    "active_processes": "アクティブプロセス",
    "avg_efficiency": "平均効率",
    "avg_processing_time": "平均処理時間",
    "bottlenecks": "ボトルネック",
    "process_performance": "プロセスパフォーマンス",
    
    // Compliance
    "compliance_title": "コンプライアンスと監査管理",
    "compliance_description": "コンプライアンス状況と監査トレールの監視",
    "overall_compliance": "全体コンプライアンス",
    "at_risk_controls": "リスクコントロール",
    "audit_events": "監査イベント",
    "next_assessment": "次回評価",
    
    // Integrations
    "integrations_title": "統合ハブ",
    "integrations_description": "すべてのシステム統合の管理と監視",
    "active_integrations": "アクティブ統合",
    "data_volume": "データ量",
    "avg_performance": "平均パフォーマンス",
    "errors": "エラー",
    
    // Optimization
    "optimization_title": "AI駆動型推奨事項",
    "optimization_description": "影響度別にランク付けされたインテリジェントなプロセス改善提案",
    "recommendations": "推奨事項",
    "high_impact": "高影響度",
    "avg_confidence": "平均信頼度",
    "potential_roi": "潜在ROI",
    
    // Notifications
    "notifications_title": "通知センター",
    "notifications_description": "アラートとシステム通知の管理",
    "total_notifications": "総通知数",
    "unread": "未読",
    "critical_alerts": "クリティカルアラート",
    "system_status": "システムステータス",
    
    // Sales
    "sales_title": "営業支援",
    "sales_description": "営業パイプライン、商談、支援リソースの追跡",
    "pipeline_value": "パイプライン価値",
    "deals_in_progress": "進行中の商談",
    "win_rate": "勝率",
    "avg_deal_size": "平均商談規模",
    
    // Success
    "success_title": "顧客成功",
    "success_description": "顧客採用、価値実現、成功指標の追跡",
    "customer_adoption": "顧客採用",
    "active_users": "アクティブユーザー",
    "avg_time_to_value": "平均価値到達時間",
    "customer_lifetime_value": "顧客生涯価値",
    
    // Reports
    "reports_title": "高度なレポート",
    "reports_description": "包括的なレポートの作成、スケジュール、管理",
    "report_templates": "レポートテンプレート",
    "generated_reports": "生成されたレポート",
    "scheduled_reports": "スケジュールされたレポート",
    "report_usage": "レポート使用量"
  }
}

let initialized = false

export function useClientI18n() {
  const [isInitialized, setIsInitialized] = useState(initialized)
  
  useEffect(() => {
    if (!initialized) {
      i18n
        .use(initReactI18next)
        .init({
          resources: {
            en: enTranslations,
            es: esTranslations,
            fr: frTranslations,
            de: deTranslations,
            ja: jaTranslations
          },
          lng: "en",
          fallbackLng: "en",
          interpolation: {
            escapeValue: false
          }
        })
        .then(() => {
          initialized = true
          setIsInitialized(true)
        })
    } else {
      setIsInitialized(true)
    }
  }, [])
  
  return { isInitialized, i18n }
}