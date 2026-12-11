/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';
import { ROLE_HOME, ROLES, isOrganizationRole, normalizeRole } from '../constants/roles';
import { mockOrganizations } from '../data/organizationMockData';

const AuthContext = createContext(null);

const DEMO_USERS = {
  'member@demo.com': { id: 'MEM-001', name: 'Sarah Johnson', role: ROLES.HELP_SEEKER, email: 'member@demo.com', avatar: null },
  'help-seeker@demo.com': { id: 'MEM-001', name: 'Sarah Johnson', role: ROLES.HELP_SEEKER, email: 'help-seeker@demo.com', avatar: null },
  'volunteer@demo.com': { id: 'VOL-001', name: 'Emily Torres', role: ROLES.VOLUNTEER, email: 'volunteer@demo.com', avatar: null },
  'admin@demo.com': { id: 'ADM-001', name: 'Platform Admin', role: ROLES.SUPER_ADMIN, email: 'admin@demo.com', avatar: null, provisioned: true },
  'super-admin@demo.com': { id: 'ADM-001', name: 'Platform Admin', role: ROLES.SUPER_ADMIN, email: 'super-admin@demo.com', avatar: null, provisioned: true },
  'ngo@demo.com': { id: 'ORG-NGO-001', name: 'Asha Community Network', role: ROLES.NGO_COORDINATOR, email: 'ngo@demo.com', organizationName: 'Asha Community Network', organizationStatus: 'verified', organizationId: 'ORG-NGO-001', avatar: null },
  'college@demo.com': { id: 'ORG-COL-001', name: 'Northstar College', role: ROLES.COLLEGE_COORDINATOR, email: 'college@demo.com', organizationName: 'Northstar College', organizationStatus: 'verified', organizationId: 'ORG-COL-001', avatar: null },
  'corporate@demo.com': { id: 'ORG-CORP-001', name: 'BrightPath Group', role: ROLES.CORPORATE_COORDINATOR, email: 'corporate@demo.com', organizationName: 'BrightPath Group', organizationStatus: 'verified', organizationId: 'ORG-CORP-001', avatar: null },
  'donor@demo.com': { id: 'DON-001', name: 'Jordan Lee', role: ROLES.DONOR, email: 'donor@demo.com', avatar: null },
};

function restoreOrganizations() {
  try {
    const stored = JSON.parse(localStorage.getItem('cc_organizations'));
    return Array.isArray(stored) ? stored : mockOrganizations;
  } catch {
    return mockOrganizations;
  }
}

function restoreRegisteredUsers() {
  try {
    const stored = JSON.parse(localStorage.getItem('cc_users'));
    return stored && typeof stored === 'object' ? stored : {};
  } catch {
    return {};
  }
}

function restoreUser() {
  try {
    const stored = JSON.parse(localStorage.getItem('cc_user'));
    if (!stored || typeof stored !== 'object' || !stored.role) return null;
    const user = { ...stored, role: normalizeRole(stored.role) };
    if (JSON.stringify(user) !== JSON.stringify(stored)) {
      localStorage.setItem('cc_user', JSON.stringify(user));
    }
    return user;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(restoreUser);
  const [organizations, setOrganizations] = useState(restoreOrganizations);

  const login = (email, _password) => {
    void _password;
    const normalizedEmail = email.trim().toLowerCase();
    const found = DEMO_USERS[normalizedEmail] || restoreRegisteredUsers()[normalizedEmail];
    if (!found) return { success: false, message: 'No demo account was found for that email. Use one of the role accounts shown below.' };
    const restored = { ...found, role: normalizeRole(found.role) };
    localStorage.setItem('cc_user', JSON.stringify(restored));
    setUser(restored);
    return { success: true, role: restored.role, destination: ROLE_HOME[restored.role] };
  };

  const logout = () => {
    localStorage.removeItem('cc_user');
    setUser(null);
  };

  const register = (data) => {
    const role = normalizeRole(data.role);
    if (!Object.values(ROLES).includes(role) || role === ROLES.SUPER_ADMIN) {
      return { success: false, message: 'This role cannot be registered publicly.' };
    }
    const organization = isOrganizationRole(role);
    const newUser = {
      id: `USR-${Date.now()}`,
      name: data.name,
      role,
      email: data.email,
      avatar: null,
      ...(organization ? {
        organizationName: data.organizationName,
        organizationType: data.organizationType,
        organizationStatus: 'pending',
        organizationId: `ORG-${Date.now()}`,
      } : {}),
    };
    const users = restoreRegisteredUsers();
    users[newUser.email.toLowerCase()] = newUser;
    localStorage.setItem('cc_users', JSON.stringify(users));
    if (organization) {
      const newOrganization = {
        id: newUser.organizationId,
        name: newUser.organizationName,
        type: newUser.organizationType || role,
        location: data.location,
        contact: newUser.email,
        status: 'Pending Verification',
        submittedAt: new Date().toISOString().slice(0, 10),
        coordinatorEmail: newUser.email,
      };
      setOrganizations((current) => {
        const next = [newOrganization, ...current.filter((entry) => entry.id !== newOrganization.id)];
        localStorage.setItem('cc_organizations', JSON.stringify(next));
        return next;
      });
    }
    localStorage.setItem('cc_user', JSON.stringify(newUser));
    setUser(newUser);
    return { success: true, role: newUser.role, destination: ROLE_HOME[newUser.role], organizationPending: organization };
  };

  const updateOrganizationStatus = (organizationId, status) => {
    const currentOrganization = organizations.find((organization) => organization.id === organizationId);
    if (!currentOrganization) return false;
    const updatedOrganization = { ...currentOrganization, status };
    const nextOrganizations = organizations.map((organization) => organization.id === organizationId ? updatedOrganization : organization);
    setOrganizations(nextOrganizations);
    localStorage.setItem('cc_organizations', JSON.stringify(nextOrganizations));
    const coordinatorEmail = updatedOrganization.coordinatorEmail || updatedOrganization.contact;
    const users = restoreRegisteredUsers();
    const registeredUser = users[coordinatorEmail?.toLowerCase()];
    if (registeredUser) {
      const updatedUser = { ...registeredUser, organizationStatus: status === 'Verified' ? 'verified' : status.toLowerCase() };
      users[coordinatorEmail.toLowerCase()] = updatedUser;
      localStorage.setItem('cc_users', JSON.stringify(users));
      if (user?.email?.toLowerCase() === coordinatorEmail.toLowerCase()) {
        localStorage.setItem('cc_user', JSON.stringify(updatedUser));
        setUser(updatedUser);
      }
    }
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, organizations, updateOrganizationStatus, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
