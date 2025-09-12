console.log('App.tsx is loaded');
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import LoginPage from './app/login/page'
import DashboardLayout from './app/dashboard/layout'
import ProtectedRoute from './components/ProtectedRoute'
import DashboardOverview from './app/dashboard/page'
// Documentation pages
import DocumentationPage from './app/dashboard/documentation/page'
import DocumentationListRedirect from './app/dashboard/documentation/list/redirect'
import DocumentationDetailRedirect from './app/dashboard/documentation/[id]/redirect'
import DocumentationEditPage from './app/dashboard/documentation/[id]/edit/page'
import ProcessDocumentationNewPage from './app/dashboard/documentation/new/page'
import SimpleProcessDocumentationPage from './app/dashboard/documentation/simple-list/page'
import ModernProcessDocumentationPage from './app/dashboard/documentation/modern-list/page'
import ModernProcessDocumentationViewPage from './app/dashboard/documentation/[id]/modern-page'
import BusinessDocumentationViewPage from './app/dashboard/documentation/[id]/business-view/page'
// Other dashboard pages
import AnalyticsPage from './app/dashboard/analytics/page'
import DiscoveryPage from './app/dashboard/discovery/page'
import CompliancePage from './app/dashboard/compliance/page'
import MonitoringPage from './app/dashboard/monitoring/page'
import OptimizationPage from './app/dashboard/optimization/page'
import ReportsPage from './app/dashboard/reports/page'
import IntegrationsPage from './app/dashboard/integrations/page'
import HelpPage from './app/dashboard/help/page'
import BillingPage from './app/dashboard/billing/page'
import ValidationPage from './app/dashboard/validation/page'
import ExecutivePage from './app/dashboard/executive/page'
import ComparisonPage from './app/dashboard/comparison/page'
// Template pages
import TemplatesPage from './app/dashboard/templates/page'
import TemplateCreatePage from './app/dashboard/templates/create/page'
import TemplateImportPage from './app/dashboard/templates/import/page'
import TemplateUsePage from './app/dashboard/templates/use/page'
import RegisterPage from './app/register/page'
import ForgotPasswordPage from './app/forgot-password/page'
import OnboardingPage from './app/onboarding/page'

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          
          {/* Protected routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout>
                <DashboardOverview />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/analytics" element={
            <ProtectedRoute>
              <DashboardLayout>
                <AnalyticsPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/discovery" element={
            <ProtectedRoute>
              <DashboardLayout>
                <DiscoveryPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/compliance" element={
            <ProtectedRoute>
              <DashboardLayout>
                <CompliancePage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/monitoring" element={
            <ProtectedRoute>
              <DashboardLayout>
                <MonitoringPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/optimization" element={
            <ProtectedRoute>
              <DashboardLayout>
                <OptimizationPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/reports" element={
            <ProtectedRoute>
              <DashboardLayout>
                <ReportsPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/integrations" element={
            <ProtectedRoute>
              <DashboardLayout>
                <IntegrationsPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/help" element={
            <ProtectedRoute>
              <DashboardLayout>
                <HelpPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/billing" element={
            <ProtectedRoute>
              <DashboardLayout>
                <BillingPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/validation" element={
            <ProtectedRoute>
              <DashboardLayout>
                <ValidationPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/executive" element={
            <ProtectedRoute>
              <DashboardLayout>
                <ExecutivePage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/comparison" element={
            <ProtectedRoute>
              <DashboardLayout>
                <ComparisonPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          {/* Documentation routes */}
          <Route path="/dashboard/documentation" element={
            <ProtectedRoute>
              <DashboardLayout>
                <DocumentationPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/documentation/list" element={
            <ProtectedRoute>
              <DashboardLayout>
                <DocumentationListRedirect />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/documentation/modern-list" element={
            <ProtectedRoute>
              <DashboardLayout>
                <ModernProcessDocumentationPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/documentation/simple-list" element={
            <ProtectedRoute>
              <DashboardLayout>
                <SimpleProcessDocumentationPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/documentation/:id" element={
            <ProtectedRoute>
              <DashboardLayout>
                <DocumentationDetailRedirect />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/documentation/:id/business-view" element={
            <ProtectedRoute>
              <DashboardLayout>
                <BusinessDocumentationViewPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/documentation/:id/edit" element={
            <ProtectedRoute>
              <DashboardLayout>
                <DocumentationEditPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/documentation/new" element={
            <ProtectedRoute>
              <DashboardLayout>
                <ProcessDocumentationNewPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          {/* Templates routes */}
          <Route path="/dashboard/templates" element={
            <ProtectedRoute>
              <DashboardLayout>
                <TemplatesPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/templates/create" element={
            <ProtectedRoute>
              <DashboardLayout>
                <TemplateCreatePage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/templates/import" element={
            <ProtectedRoute>
              <DashboardLayout>
                <TemplateImportPage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard/templates/use" element={
            <ProtectedRoute>
              <DashboardLayout>
                <TemplateUsePage />
              </DashboardLayout>
            </ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App