'use client'

import { useState } from 'react'
import { 
  CreditCard, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  Download, 
  Plus, 
  CheckCircle,
  AlertCircle
} from 'lucide-react'

const plans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 50,
    period: 'per user/month',
    description: 'Perfect for small teams getting started',
    features: [
      'Up to 100 users',
      'Basic process discovery',
      'Standard analytics',
      'Email support'
    ],
    limitations: [
      'Limited integrations',
      'No advanced AI features'
    ]
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 125,
    period: 'per user/month',
    description: 'For growing businesses with advanced needs',
    features: [
      'Unlimited users',
      'Advanced process discovery',
      'Predictive analytics',
      'Priority support',
      '50+ integrations',
      'Custom dashboards'
    ],
    limitations: [
      'No dedicated infrastructure'
    ],
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: null,
    period: '',
    description: 'For large organizations with complex needs',
    features: [
      'Unlimited everything',
      'Dedicated infrastructure',
      'Custom AI models',
      '24/7 dedicated support',
      'Unlimited integrations',
      'SLA guarantees',
      'On-premise deployment option'
    ],
    limitations: []
  }
]

const paymentMethods = [
  { id: 1, type: 'Visa', ending: '4242', expiry: '12/2025', primary: true },
  { id: 2, type: 'Mastercard', ending: '1234', expiry: '08/2024', primary: false }
]

const billingHistory = [
  { id: 1, date: '2023-05-01', description: 'Professional Plan (May 2023)', amount: 1250.00, status: 'paid' },
  { id: 2, date: '2023-04-01', description: 'Professional Plan (April 2023)', amount: 1250.00, status: 'paid' },
  { id: 3, date: '2023-03-01', description: 'Professional Plan (March 2023)', amount: 1250.00, status: 'paid' },
  { id: 4, date: '2023-02-01', description: 'Professional Plan (February 2023)', amount: 1250.00, status: 'paid' }
]

export default function BillingPage() {
  const [selectedPlan, setSelectedPlan] = useState('professional')
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Billing & Subscription</h1>
        <p className="text-muted-foreground mt-2">Manage your subscription plan and payment methods</p>
      </div>

      {/* Current Plan */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-semibold">Current Plan</h2>
            <p className="text-muted-foreground">Professional Plan ($125/user/month)</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-green-600">
              <CheckCircle size={16} />
              <span className="text-sm">Active</span>
            </div>
            <span className="text-sm text-muted-foreground">Renews June 1, 2023</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-background rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Total Spent</span>
            </div>
            <p className="text-2xl font-bold">$5,000</p>
          </div>
          
          <div className="p-4 bg-background rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Monthly Cost</span>
            </div>
            <p className="text-2xl font-bold">$1,250</p>
          </div>
          
          <div className="p-4 bg-background rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Calendar size={16} className="text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Next Billing</span>
            </div>
            <p className="text-2xl font-bold">June 1, 2023</p>
          </div>
        </div>
      </div>

      {/* Plan Selection */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-xl font-semibold mb-6">Change Plan</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className={`border rounded-lg p-6 relative ${
                selectedPlan === plan.id 
                  ? 'border-primary ring-2 ring-primary/20' 
                  : 'border-border'
              } ${plan.popular ? 'ring-1 ring-yellow-500/50' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}
              
              <div className="mb-4">
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className="text-muted-foreground text-sm">{plan.description}</p>
              </div>
              
              <div className="mb-6">
                {plan.price ? (
                  <div>
                    <span className="text-3xl font-bold">${plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                ) : (
                  <div className="text-3xl font-bold">Custom</div>
                )}
              </div>
              
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
                {plan.limitations.map((limitation, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <AlertCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{limitation}</span>
                  </li>
                ))}
              </ul>
              
              <button
                onClick={() => setSelectedPlan(plan.id)}
                className={`w-full py-2 rounded-md text-sm font-medium ${
                  selectedPlan === plan.id
                    ? 'bg-primary text-primary-foreground'
                    : plan.popular
                    ? 'bg-yellow-500 text-yellow-900 hover:bg-yellow-600'
                    : 'bg-accent text-accent-foreground hover:bg-accent/80'
                }`}
              >
                {selectedPlan === plan.id ? 'Current Plan' : 'Select Plan'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Payment Methods</h2>
          <button className="flex items-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 text-sm">
            <Plus size={16} />
            Add Payment Method
          </button>
        </div>
        
        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <div key={method.id} className="flex items-center justify-between p-4 bg-background rounded-lg border border-border">
              <div className="flex items-center gap-4">
                <div className="w-10 h-7 rounded bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                  <CreditCard size={16} className="text-white" />
                </div>
                <div>
                  <p className="font-medium">{method.type} ending in {method.ending}</p>
                  <p className="text-sm text-muted-foreground">Expires {method.expiry}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {method.primary && (
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">Primary</span>
                )}
                <button className="text-sm text-primary hover:underline">Edit</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Billing History</h2>
          <button className="flex items-center gap-2 px-3 py-2 border border-input rounded-md hover:bg-accent text-sm">
            <Download size={16} />
            Export
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-card divide-y divide-border">
              {billingHistory.map((item) => (
                <tr key={item.id} className="hover:bg-accent/50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">{item.date}</td>
                  <td className="px-6 py-4 text-sm text-foreground">{item.description}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">${item.amount.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      item.status === 'paid' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                    }`}>
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-primary hover:underline">Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}