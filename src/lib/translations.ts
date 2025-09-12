// Multi-language translation system for ProcessPilot

export type Language = 'en' | 'es' | 'fr' | 'de' | 'zh' | 'ja' | 'pt' | 'ar' | 'hi' | 'ru' | 'ko' | 'it'

export interface TranslationDictionary {
  [key: string]: {
    [lang in Language]: string
  }
}

// Process-related translations
export const processTranslations: TranslationDictionary = {
  // Common process terms
  'process': {
    en: 'Process',
    es: 'Proceso',
    fr: 'Processus',
    de: 'Prozess',
    zh: '流程',
    ja: 'プロセス',
    pt: 'Processo',
    ar: 'عملية',
    hi: 'प्रक्रिया',
    ru: 'Процесс',
    ko: '프로세스',
    it: 'Processo'
  },
  'start': {
    en: 'Start',
    es: 'Inicio',
    fr: 'Début',
    de: 'Start',
    zh: '开始',
    ja: '開始',
    pt: 'Início',
    ar: 'بداية',
    hi: 'शुरू',
    ru: 'Начало',
    ko: '시작',
    it: 'Inizio'
  },
  'end': {
    en: 'End',
    es: 'Fin',
    fr: 'Fin',
    de: 'Ende',
    zh: '结束',
    ja: '終了',
    pt: 'Fim',
    ar: 'نهاية',
    hi: 'अंत',
    ru: 'Конец',
    ko: '종료',
    it: 'Fine'
  },
  'task': {
    en: 'Task',
    es: 'Tarea',
    fr: 'Tâche',
    de: 'Aufgabe',
    zh: '任务',
    ja: 'タスク',
    pt: 'Tarefa',
    ar: 'مهمة',
    hi: 'कार्य',
    ru: 'Задача',
    ko: '작업',
    it: 'Attività'
  },
  'decision': {
    en: 'Decision',
    es: 'Decisión',
    fr: 'Décision',
    de: 'Entscheidung',
    zh: '决策',
    ja: '決定',
    pt: 'Decisão',
    ar: 'قرار',
    hi: 'निर्णय',
    ru: 'Решение',
    ko: '결정',
    it: 'Decisione'
  },
  'approval': {
    en: 'Approval',
    es: 'Aprobación',
    fr: 'Approbation',
    de: 'Genehmigung',
    zh: '批准',
    ja: '承認',
    pt: 'Aprovação',
    ar: 'موافقة',
    hi: 'स्वीकृति',
    ru: 'Утверждение',
    ko: '승인',
    it: 'Approvazione'
  },
  'review': {
    en: 'Review',
    es: 'Revisión',
    fr: 'Révision',
    de: 'Überprüfung',
    zh: '审查',
    ja: 'レビュー',
    pt: 'Revisão',
    ar: 'مراجعة',
    hi: 'समीक्षा',
    ru: 'Обзор',
    ko: '검토',
    it: 'Revisione'
  },
  'submit': {
    en: 'Submit',
    es: 'Enviar',
    fr: 'Soumettre',
    de: 'Einreichen',
    zh: '提交',
    ja: '提出',
    pt: 'Enviar',
    ar: 'إرسال',
    hi: 'जमा करें',
    ru: 'Отправить',
    ko: '제출',
    it: 'Invia'
  },
  // Process descriptions
  'invoice_approval_desc': {
    en: 'Automated invoice approval workflow with conditional routing based on amount thresholds',
    es: 'Flujo de trabajo automatizado de aprobación de facturas con enrutamiento condicional basado en umbrales de cantidad',
    fr: 'Flux de travail automatisé d\'approbation des factures avec routage conditionnel basé sur des seuils de montant',
    de: 'Automatisierter Rechnungsgenehmigungsworkflow mit bedingter Weiterleitung basierend auf Betragsschwellen',
    zh: '基于金额阈值条件路由的自动发票审批工作流',
    ja: '金額閾値に基づく条件付きルーティングを備えた自動請求書承認ワークフロー',
    pt: 'Fluxo de trabalho automatizado de aprovação de faturas com roteamento condicional baseado em limites de valor',
    ar: 'سير عمل آلي للموافقة على الفواتير مع توجيه مشروط بناءً على حدود المبلغ',
    hi: 'राशि सीमा के आधार पर सशर्त रूटिंग के साथ स्वचालित चालान अनुमोदन कार्यप्रवाह',
    ru: 'Автоматизированный рабочий процесс утверждения счетов с условной маршрутизацией на основе пороговых значений суммы',
    ko: '금액 임계값을 기반으로 한 조건부 라우팅이 있는 자동 송장 승인 워크플로',
    it: 'Flusso di lavoro automatizzato per l\'approvazione delle fatture con instradamento condizionale basato su soglie di importo'
  },
  'employee_onboarding_desc': {
    en: 'Comprehensive employee onboarding process including account setup, equipment provisioning, and training scheduling',
    es: 'Proceso integral de incorporación de empleados que incluye configuración de cuenta, aprovisionamiento de equipos y programación de capacitación',
    fr: 'Processus complet d\'intégration des employés incluant la configuration du compte, l\'approvisionnement en équipement et la planification de la formation',
    de: 'Umfassender Mitarbeiter-Onboarding-Prozess einschließlich Kontoeinrichtung, Gerätebereitstellung und Schulungsplanung',
    zh: '全面的员工入职流程，包括账户设置、设备配置和培训安排',
    ja: 'アカウント設定、機器プロビジョニング、トレーニングスケジューリングを含む包括的な従業員オンボーディングプロセス',
    pt: 'Processo abrangente de integração de funcionários, incluindo configuração de conta, provisionamento de equipamentos e agendamento de treinamento',
    ar: 'عملية شاملة لإعداد الموظفين بما في ذلك إعداد الحساب وتوفير المعدات وجدولة التدريب',
    hi: 'खाता सेटअप, उपकरण प्रावधान और प्रशिक्षण शेड्यूलिंग सहित व्यापक कर्मचारी ऑनबोर्डिंग प्रक्रिया',
    ru: 'Комплексный процесс адаптации сотрудников, включая настройку учетной записи, обеспечение оборудованием и планирование обучения',
    ko: '계정 설정, 장비 프로비저닝 및 교육 일정을 포함한 포괄적인 직원 온보딩 프로세스',
    it: 'Processo completo di onboarding dei dipendenti che include configurazione account, fornitura attrezzature e pianificazione formazione'
  }
}

// UI translations
export const uiTranslations: TranslationDictionary = {
  'generate_documentation': {
    en: 'Generate Documentation',
    es: 'Generar Documentación',
    fr: 'Générer la Documentation',
    de: 'Dokumentation Generieren',
    zh: '生成文档',
    ja: 'ドキュメントを生成',
    pt: 'Gerar Documentação',
    ar: 'إنشاء الوثائق',
    hi: 'दस्तावेज़ उत्पन्न करें',
    ru: 'Создать документацию',
    ko: '문서 생성',
    it: 'Genera Documentazione'
  },
  'view_diagram': {
    en: 'View Diagram',
    es: 'Ver Diagrama',
    fr: 'Voir le Diagramme',
    de: 'Diagramm Anzeigen',
    zh: '查看图表',
    ja: 'ダイアグラムを表示',
    pt: 'Ver Diagrama',
    ar: 'عرض الرسم البياني',
    hi: 'आरेख देखें',
    ru: 'Просмотр диаграммы',
    ko: '다이어그램 보기',
    it: 'Visualizza Diagramma'
  },
  'language': {
    en: 'Language',
    es: 'Idioma',
    fr: 'Langue',
    de: 'Sprache',
    zh: '语言',
    ja: '言語',
    pt: 'Idioma',
    ar: 'اللغة',
    hi: 'भाषा',
    ru: 'Язык',
    ko: '언어',
    it: 'Lingua'
  },
  'version_control': {
    en: 'Version Control',
    es: 'Control de Versiones',
    fr: 'Contrôle de Version',
    de: 'Versionskontrolle',
    zh: '版本控制',
    ja: 'バージョン管理',
    pt: 'Controle de Versão',
    ar: 'التحكم في الإصدار',
    hi: 'संस्करण नियंत्रण',
    ru: 'Контроль версий',
    ko: '버전 관리',
    it: 'Controllo Versione'
  },
  'change_impact': {
    en: 'Change Impact Analysis',
    es: 'Análisis de Impacto del Cambio',
    fr: 'Analyse d\'Impact des Changements',
    de: 'Änderungsauswirkungsanalyse',
    zh: '变更影响分析',
    ja: '変更影響分析',
    pt: 'Análise de Impacto de Mudanças',
    ar: 'تحليل تأثير التغيير',
    hi: 'परिवर्तन प्रभाव विश्लेषण',
    ru: 'Анализ влияния изменений',
    ko: '변경 영향 분석',
    it: 'Analisi Impatto Modifiche'
  },
  'access_control': {
    en: 'Access Control',
    es: 'Control de Acceso',
    fr: 'Contrôle d\'Accès',
    de: 'Zugriffskontrolle',
    zh: '访问控制',
    ja: 'アクセス制御',
    pt: 'Controle de Acesso',
    ar: 'التحكم في الوصول',
    hi: 'पहुंच नियंत्रण',
    ru: 'Контроль доступа',
    ko: '접근 제어',
    it: 'Controllo Accesso'
  }
}

// Translation context and hook
export class TranslationService {
  private currentLanguage: Language = 'en'
  private fallbackLanguage: Language = 'en'

  setLanguage(lang: Language) {
    this.currentLanguage = lang
    // Store in localStorage for persistence
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferredLanguage', lang)
    }
  }

  getLanguage(): Language {
    return this.currentLanguage
  }

  translate(key: string, dictionary: TranslationDictionary = {...processTranslations, ...uiTranslations}): string {
    const translation = dictionary[key]
    if (!translation) {
      console.warn(`Translation key not found: ${key}`)
      return key
    }
    
    return translation[this.currentLanguage] || translation[this.fallbackLanguage] || key
  }

  translateWithParams(key: string, params: Record<string, string | number>): string {
    let translated = this.translate(key)
    
    Object.entries(params).forEach(([param, value]) => {
      translated = translated.replace(`{{${param}}}`, String(value))
    })
    
    return translated
  }

  // Get available languages
  getAvailableLanguages(): Array<{ code: Language; name: string; nativeName: string }> {
    return [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'es', name: 'Spanish', nativeName: 'Español' },
      { code: 'fr', name: 'French', nativeName: 'Français' },
      { code: 'de', name: 'German', nativeName: 'Deutsch' },
      { code: 'zh', name: 'Chinese', nativeName: '中文' },
      { code: 'ja', name: 'Japanese', nativeName: '日本語' },
      { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
      { code: 'ar', name: 'Arabic', nativeName: 'العربية' },
      { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
      { code: 'ru', name: 'Russian', nativeName: 'Русский' },
      { code: 'ko', name: 'Korean', nativeName: '한국어' },
      { code: 'it', name: 'Italian', nativeName: 'Italiano' }
    ]
  }

  // Auto-detect browser language
  detectBrowserLanguage(): Language {
    if (typeof window === 'undefined') return 'en'
    
    const browserLang = navigator.language.split('-')[0]
    const supportedLangs: Language[] = ['en', 'es', 'fr', 'de', 'zh', 'ja', 'pt', 'ar', 'hi', 'ru', 'ko', 'it']
    
    return supportedLangs.includes(browserLang as Language) ? browserLang as Language : 'en'
  }
}

// Singleton instance
export const translationService = new TranslationService()