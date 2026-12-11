import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { ROLE_HOME, ROLES, isOrganizationRole, normalizeRole } from './constants/roles';
import ProtectedRoute from './routes/ProtectedRoute';
import RoleWorkspace from './components/pages/RoleWorkspace';
import OrganizationPending from './pages/organization/OrganizationPending';

import Landing from './pages/public/Landing';
import About from './pages/public/About';
import HowItWorks from './pages/public/HowItWorks';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

import MemberDashboard from './pages/member/MemberDashboard';
import MyRequests from './pages/member/MyRequests';
import CreateRequest from './pages/member/CreateRequest';
import RequestDetail from './pages/member/RequestDetail';
import TrackRequest from './pages/member/TrackRequest';
import MemberNotifications from './pages/member/MemberNotifications';
import MemberProfile from './pages/member/MemberProfile';

import VolunteerDashboard from './pages/volunteer/VolunteerDashboard';
import AvailableRequests from './pages/volunteer/AvailableRequests';
import MyAssignments from './pages/volunteer/MyAssignments';
import TaskDetail from './pages/volunteer/TaskDetail';
import ContributionHistory from './pages/volunteer/ContributionHistory';
import VolunteerProfile from './pages/volunteer/VolunteerProfile';
import VolunteerNotifications from './pages/volunteer/VolunteerNotifications';

import AdminDashboard from './pages/admin/AdminDashboard';
import AllRequests from './pages/admin/AllRequests';
import VolunteerManagement from './pages/admin/VolunteerManagement';
import Analytics from './pages/admin/Analytics';
import AdminNotifications from './pages/admin/AdminNotifications';
import AdminSettings from './pages/admin/AdminSettings';
import RequestBreakdown from './pages/admin/RequestBreakdown';
import VolunteerMatching from './pages/admin/VolunteerMatching';
import DuplicateDetection from './pages/admin/DuplicateDetection';
import AdminAssignments from './pages/admin/AdminAssignments';
import EscalationCenter from './pages/admin/EscalationCenter';
import CompletionVerification from './pages/admin/CompletionVerification';

import NgoCoordinatorDashboard from './pages/organization/NgoCoordinatorDashboard';
import CollegeCoordinatorDashboard from './pages/organization/CollegeCoordinatorDashboard';
import CorporateCoordinatorDashboard from './pages/organization/CorporateCoordinatorDashboard';
import DonorDashboard from './pages/donor/DonorDashboard';
import DonorWorkspace from './pages/donor/DonorWorkspace';

function roleDestination(user) {
  const role = normalizeRole(user?.role);
  if (isOrganizationRole(role) && user?.organizationStatus !== 'verified') {
    return `/${role}/verification-pending`;
  }
  return ROLE_HOME[role] || '/login';
}

function RoleRedirect() {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Navigate to={roleDestination(user)} replace />;
}

function LegacyRoleRedirect({ source, targetRole }) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (normalizeRole(user?.role) !== targetRole) return <Navigate to={roleDestination(user)} replace />;
  const suffix = location.pathname.slice(source.length);
  return <Navigate to={`${targetRole === ROLES.HELP_SEEKER ? '/help-seeker' : '/super-admin'}${suffix}${location.search}`} replace />;
}

function workspaceRoutes(role, sections) {
  return sections.map((section) => (
    <Route
      key={section}
      path={section}
      element={<RoleWorkspace role={role} section={section} />}
    />
  ));
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/about" element={<About />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route path="/super-admin" element={<ProtectedRoute role={ROLES.SUPER_ADMIN}><Outlet /></ProtectedRoute>}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="organization-verification" element={<RoleWorkspace role={ROLES.SUPER_ADMIN} section="organization-verification" />} />
        <Route path="ngos" element={<RoleWorkspace role={ROLES.SUPER_ADMIN} section="ngos" />} />
        <Route path="colleges" element={<RoleWorkspace role={ROLES.SUPER_ADMIN} section="colleges" />} />
        <Route path="corporates" element={<RoleWorkspace role={ROLES.SUPER_ADMIN} section="corporates" />} />
        <Route path="users" element={<RoleWorkspace role={ROLES.SUPER_ADMIN} section="users" />} />
        <Route path="requests" element={<AllRequests />} />
        <Route path="volunteers" element={<VolunteerManagement />} />
        <Route path="donations" element={<RoleWorkspace role={ROLES.SUPER_ADMIN} section="donations" />} />
        <Route path="reports" element={<Analytics />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="notifications" element={<AdminNotifications />} />
        <Route path="activity" element={<RoleWorkspace role={ROLES.SUPER_ADMIN} section="activity" />} />
        <Route path="breakdown" element={<RequestBreakdown />} />
        <Route path="matching" element={<VolunteerMatching />} />
        <Route path="duplicates" element={<DuplicateDetection />} />
        <Route path="assignments" element={<AdminAssignments />} />
        <Route path="escalations" element={<EscalationCenter />} />
        <Route path="completion-verification" element={<CompletionVerification />} />
      </Route>

      <Route path="/help-seeker" element={<ProtectedRoute role={ROLES.HELP_SEEKER}><Outlet /></ProtectedRoute>}>
        <Route path="dashboard" element={<MemberDashboard />} />
        <Route path="requests" element={<MyRequests />} />
        <Route path="requests/create" element={<CreateRequest />} />
        <Route path="requests/:id" element={<RequestDetail />} />
        <Route path="track/:id" element={<TrackRequest />} />
        <Route path="volunteers" element={<RoleWorkspace role={ROLES.HELP_SEEKER} section="volunteers" />} />
        <Route path="feedback" element={<RoleWorkspace role={ROLES.HELP_SEEKER} section="feedback" />} />
        <Route path="notifications" element={<MemberNotifications />} />
        <Route path="profile" element={<MemberProfile />} />
      </Route>

      <Route path="/ngo-coordinator/verification-pending" element={<ProtectedRoute role={ROLES.NGO_COORDINATOR} allowPendingOrganization><OrganizationPending /></ProtectedRoute>} />
      <Route path="/ngo-coordinator" element={<ProtectedRoute role={ROLES.NGO_COORDINATOR}><Outlet /></ProtectedRoute>}>
        <Route path="dashboard" element={<NgoCoordinatorDashboard />} />
        {workspaceRoutes(ROLES.NGO_COORDINATOR, ['profile', 'requests', 'breakdown', 'volunteers', 'assignments', 'donations', 'activities', 'duplicates', 'escalations', 'verification', 'analytics', 'notifications', 'settings'])}
      </Route>

      <Route path="/college-coordinator/verification-pending" element={<ProtectedRoute role={ROLES.COLLEGE_COORDINATOR} allowPendingOrganization><OrganizationPending /></ProtectedRoute>} />
      <Route path="/college-coordinator" element={<ProtectedRoute role={ROLES.COLLEGE_COORDINATOR}><Outlet /></ProtectedRoute>}>
        <Route path="dashboard" element={<CollegeCoordinatorDashboard />} />
        {workspaceRoutes(ROLES.COLLEGE_COORDINATOR, ['profile', 'students', 'nss', 'ncc', 'jrc', 'groups', 'events', 'opportunities', 'assignments', 'attendance', 'reports', 'notifications', 'settings'])}
      </Route>

      <Route path="/corporate-coordinator/verification-pending" element={<ProtectedRoute role={ROLES.CORPORATE_COORDINATOR} allowPendingOrganization><OrganizationPending /></ProtectedRoute>} />
      <Route path="/corporate-coordinator" element={<ProtectedRoute role={ROLES.CORPORATE_COORDINATOR}><Outlet /></ProtectedRoute>}>
        <Route path="dashboard" element={<CorporateCoordinatorDashboard />} />
        {workspaceRoutes(ROLES.CORPORATE_COORDINATOR, ['profile', 'employees', 'campaigns', 'opportunities', 'assignments', 'contributions', 'activities', 'participation', 'analytics', 'notifications', 'settings'])}
      </Route>

      <Route path="/volunteer" element={<ProtectedRoute role={ROLES.VOLUNTEER}><Outlet /></ProtectedRoute>}>
        <Route path="dashboard" element={<VolunteerDashboard />} />
        <Route path="requests" element={<AvailableRequests />} />
        <Route path="assignments" element={<MyAssignments />} />
        <Route path="tasks/:id" element={<TaskDetail />} />
        <Route path="completed" element={<RoleWorkspace role={ROLES.VOLUNTEER} section="completed" />} />
        <Route path="skills" element={<RoleWorkspace role={ROLES.VOLUNTEER} section="skills" />} />
        <Route path="availability" element={<RoleWorkspace role={ROLES.VOLUNTEER} section="availability" />} />
        <Route path="history" element={<ContributionHistory />} />
        <Route path="notifications" element={<VolunteerNotifications />} />
        <Route path="profile" element={<VolunteerProfile />} />
      </Route>

      <Route path="/donor" element={<ProtectedRoute role={ROLES.DONOR}><Outlet /></ProtectedRoute>}>
        <Route path="dashboard" element={<DonorDashboard />} />
        {['opportunities', 'donate', 'resources', 'donations', 'tracking', 'history', 'notifications', 'profile'].map((section) => (
          <Route key={section} path={section} element={<DonorWorkspace section={section} />} />
        ))}
      </Route>

      <Route path="/member/*" element={<LegacyRoleRedirect source="/member" targetRole={ROLES.HELP_SEEKER} />} />
      <Route path="/admin/*" element={<LegacyRoleRedirect source="/admin" targetRole={ROLES.SUPER_ADMIN} />} />
      <Route path="/dashboard" element={<RoleRedirect />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
