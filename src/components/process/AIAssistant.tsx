'use client'

import React from 'react';
import { Lightbulb, Zap, ShieldCheck } from 'lucide-react';

const AIAssistant = () => {
  const suggestions = [
    {
      title: 'Automate welcome email sequence',
      description: 'The initial welcome email is currently sent manually. Automating this can save 2 hours per week.',
    },
    {
      title: 'Integrate calendar scheduling',
      description: 'Use a tool like Calendly to automate the discovery call scheduling process.',
    },
  ];

  const automationOpportunities = [
    {
      title: 'Contract e-signature',
      description: 'Implement an e-signature workflow to reduce contract signing time by 3 days.',
    },
  ];

  const complianceIssues = [
    {
      title: 'GDPR Data Consent',
      description: 'Ensure you have explicit consent from users before storing their data.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="p-4 bg-card border rounded-lg">
        <h3 className="text-lg font-semibold mb-2 flex items-center"><Lightbulb className="w-5 h-5 mr-2" /> Optimization Suggestions</h3>
        <ul className="space-y-2">
          {suggestions.map((suggestion, index) => (
            <li key={index} className="p-2 bg-secondary rounded-md">
              <p className="font-semibold">{suggestion.title}</p>
              <p className="text-sm text-muted-foreground">{suggestion.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="p-4 bg-card border rounded-lg">
        <h3 className="text-lg font-semibold mb-2 flex items-center"><Zap className="w-5 h-5 mr-2" /> Automation Opportunities</h3>
        <ul className="space-y-2">
          {automationOpportunities.map((opportunity, index) => (
            <li key={index} className="p-2 bg-secondary rounded-md">
              <p className="font-semibold">{opportunity.title}</p>
              <p className="text-sm text-muted-foreground">{opportunity.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="p-4 bg-card border rounded-lg">
        <h3 className="text-lg font-semibold mb-2 flex items-center"><ShieldCheck className="w-5 h-5 mr-2" /> Compliance Check</h3>
        <ul className="space-y-2">
          {complianceIssues.map((issue, index) => (
            <li key={index} className="p-2 bg-red-100 dark:bg-red-900/30 rounded-md">
              <p className="font-semibold">{issue.title}</p>
              <p className="text-sm text-red-600 dark:text-red-400">{issue.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AIAssistant;