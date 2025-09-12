// Document categories and types following Doctype.txt structure
export const documentCategories = [
  {
    id: 'core-operational',
    name: 'Core Operational & Process Docs',
    icon: 'FileText',
    color: 'text-blue-600 bg-blue-50',
    documentTypes: [
      {
        id: 'sop',
        name: 'Standard Operating Procedures (SOPs)',
        description: 'Step-by-step guides for recurring tasks',
        template: 'sop',
        sections: ['Purpose', 'Scope', 'Responsibilities', 'Procedure Steps', 'Documentation', 'Review Schedule']
      },
      {
        id: 'work-instructions',
        name: 'Work Instructions',
        description: 'Detailed task-level instructions for employees',
        template: 'work-instructions',
        sections: ['Task Overview', 'Prerequisites', 'Step-by-Step Instructions', 'Safety Considerations', 'Quality Checks', 'Troubleshooting']
      },
      {
        id: 'process-maps',
        name: 'Process Maps & Flowcharts',
        description: 'Visual representation of workflows',
        template: 'process-maps',
        sections: ['Process Overview', 'Scope', 'Stakeholders', 'Flowchart', 'Process Steps', 'Decision Points', 'Metrics']
      }
    ]
  },
  {
    id: 'governance-compliance',
    name: 'Governance & Compliance',
    icon: 'Shield',
    color: 'text-red-600 bg-red-50',
    documentTypes: [
      {
        id: 'policy-documents',
        name: 'Policy Documents',
        description: 'Company rules, guidelines, and standards',
        template: 'policy-documents',
        sections: ['Policy Statement', 'Purpose', 'Scope', 'Definitions', 'Policy', 'Compliance', 'Review Schedule']
      },
      {
        id: 'compliance-manuals',
        name: 'Compliance Manuals',
        description: 'Regulatory requirements, legal obligations',
        template: 'compliance-manuals',
        sections: ['Regulatory Overview', 'Compliance Requirements', 'Implementation', 'Monitoring', 'Reporting', 'Audits']
      },
      {
        id: 'risk-control',
        name: 'Risk & Control Documentation',
        description: 'Risk registers, internal controls',
        template: 'risk-control',
        sections: ['Risk Assessment', 'Risk Register', 'Control Measures', 'Monitoring', 'Reporting', 'Review']
      },
      {
        id: 'audit-reports',
        name: 'Audit Reports',
        description: 'Findings, corrective actions, and compliance checks',
        template: 'audit-reports',
        sections: ['Executive Summary', 'Audit Scope', 'Findings', 'Recommendations', 'Action Plan', 'Follow-up']
      }
    ]
  },
  {
    id: 'strategic-planning',
    name: 'Strategic & Planning',
    icon: 'Target',
    color: 'text-green-600 bg-green-50',
    documentTypes: [
      {
        id: 'business-plans',
        name: 'Business Plans',
        description: 'Vision, strategy, and objectives',
        template: 'business-plans',
        sections: ['Executive Summary', 'Company Description', 'Market Analysis', 'Strategy', 'Financial Projections', 'Implementation']
      },
      {
        id: 'operational-plans',
        name: 'Operational Plans',
        description: 'Quarterly or annual execution plans',
        template: 'operational-plans',
        sections: ['Objectives', 'Key Results', 'Initiatives', 'Timeline', 'Resources', 'Success Metrics']
      },
      {
        id: 'project-charters',
        name: 'Project Charters & Plans',
        description: 'Project scope, goals, responsibilities',
        template: 'project-charters',
        sections: ['Project Overview', 'Scope', 'Objectives', 'Stakeholders', 'Timeline', 'Budget', 'Success Criteria']
      },
      {
        id: 'change-management',
        name: 'Change Management Plans',
        description: 'Strategies for organizational change',
        template: 'change-management',
        sections: ['Change Overview', 'Stakeholder Analysis', 'Communication Plan', 'Training', 'Implementation', 'Measurement']
      }
    ]
  },
  {
    id: 'people-culture',
    name: 'People & Culture',
    icon: 'Users',
    color: 'text-purple-600 bg-purple-50',
    documentTypes: [
      {
        id: 'employee-handbooks',
        name: 'Employee Handbooks',
        description: 'Onboarding, culture, HR policies',
        template: 'employee-handbooks',
        sections: ['Welcome Message', 'Company Overview', 'Policies', 'Benefits', 'Code of Conduct', 'Resources']
      },
      {
        id: 'training-manuals',
        name: 'Training Manuals',
        description: 'Guides for skill development',
        template: 'training-manuals',
        sections: ['Learning Objectives', 'Prerequisites', 'Content', 'Activities', 'Assessment', 'Resources']
      },
      {
        id: 'job-aids',
        name: 'Job Aids / Cheat Sheets',
        description: 'Quick reference materials',
        template: 'job-aids',
        sections: ['Purpose', 'When to Use', 'Steps', 'Tips', 'Troubleshooting', 'References']
      },
      {
        id: 'performance-reviews',
        name: 'Performance Review Templates',
        description: 'Evaluation frameworks',
        template: 'performance-reviews',
        sections: ['Employee Information', 'Review Period', 'Goals', 'Performance Rating', 'Feedback', 'Development Plan']
      }
    ]
  },
  {
    id: 'knowledge-technical',
    name: 'Knowledge & Technical',
    icon: 'Code2',
    color: 'text-indigo-600 bg-indigo-50',
    documentTypes: [
      {
        id: 'knowledge-base',
        name: 'Knowledge Base Articles',
        description: 'FAQs, troubleshooting guides',
        template: 'knowledge-base',
        sections: ['Issue', 'Symptoms', 'Causes', 'Resolution', 'Prevention', 'Related Articles']
      },
      {
        id: 'technical-docs',
        name: 'Technical Documentation',
        description: 'System architecture, API docs',
        template: 'technical-docs',
        sections: ['Overview', 'Architecture', 'Components', 'APIs', 'Deployment', 'Maintenance']
      },
      {
        id: 'user-manuals',
        name: 'User Manuals / Guides',
        description: 'Product or tool usage instructions',
        template: 'user-manuals',
        sections: ['Introduction', 'Getting Started', 'Features', 'Troubleshooting', 'FAQ', 'Support']
      },
      {
        id: 'playbooks',
        name: 'Playbooks',
        description: 'Repeatable response/action guides (e.g., incident response)',
        template: 'playbooks',
        sections: ['Scenario', 'Checklist', 'Actions', 'Escalation', 'Communication', 'Post-Action Review']
      }
    ]
  },
  {
    id: 'legal-contracts',
    name: 'Legal & Contracts',
    icon: 'Briefcase',
    color: 'text-orange-600 bg-orange-50',
    documentTypes: [
      {
        id: 'contracts',
        name: 'Contracts & Agreements',
        description: 'Vendor, client, partnership docs',
        template: 'contracts',
        sections: ['Parties', 'Terms', 'Scope', 'Payment', 'Termination', 'Confidentiality', 'Signatures']
      },
      {
        id: 'ndas-mous',
        name: 'NDAs & MoUs',
        description: 'Confidentiality and collaboration docs',
        template: 'ndas-mous',
        sections: ['Parties', 'Purpose', 'Confidential Information', 'Obligations', 'Term', 'Governing Law', 'Signatures']
      },
      {
        id: 'licensing',
        name: 'Licensing & Certification Docs',
        description: 'Proof of compliance or capability',
        template: 'licensing',
        sections: ['License/Certification Type', 'Issuing Authority', 'Validity Period', 'Terms', 'Compliance Requirements', 'Renewal']
      }
    ]
  }
];