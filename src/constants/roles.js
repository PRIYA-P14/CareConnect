export const ROLES = Object.freeze({
  SUPER_ADMIN: 'super-admin',
  HELP_SEEKER: 'help-seeker',
  NGO_COORDINATOR: 'ngo-coordinator',
  COLLEGE_COORDINATOR: 'college-coordinator',
  CORPORATE_COORDINATOR: 'corporate-coordinator',
  VOLUNTEER: 'volunteer',
  DONOR: 'donor',
});

export const ROLE_LABELS = Object.freeze({
  [ROLES.SUPER_ADMIN]: 'Super Admin',
  [ROLES.HELP_SEEKER]: 'Help Seeker',
  [ROLES.NGO_COORDINATOR]: 'NGO Coordinator',
  [ROLES.COLLEGE_COORDINATOR]: 'College / NSS Coordinator',
  [ROLES.CORPORATE_COORDINATOR]: 'Corporate Coordinator',
  [ROLES.VOLUNTEER]: 'Volunteer',
  [ROLES.DONOR]: 'Donor',
});

export const ROLE_HOME = Object.freeze({
  [ROLES.SUPER_ADMIN]: '/super-admin/dashboard',
  [ROLES.HELP_SEEKER]: '/help-seeker/dashboard',
  [ROLES.NGO_COORDINATOR]: '/ngo-coordinator/dashboard',
  [ROLES.COLLEGE_COORDINATOR]: '/college-coordinator/dashboard',
  [ROLES.CORPORATE_COORDINATOR]: '/corporate-coordinator/dashboard',
  [ROLES.VOLUNTEER]: '/volunteer/dashboard',
  [ROLES.DONOR]: '/donor/dashboard',
});

export const ORGANIZATION_ROLES = Object.freeze([
  ROLES.NGO_COORDINATOR,
  ROLES.COLLEGE_COORDINATOR,
  ROLES.CORPORATE_COORDINATOR,
]);

const LEGACY_ROLE_ALIASES = Object.freeze({
  member: ROLES.HELP_SEEKER,
  admin: ROLES.SUPER_ADMIN,
});

export function normalizeRole(role) {
  return LEGACY_ROLE_ALIASES[role] || role;
}

export function isOrganizationRole(role) {
  return ORGANIZATION_ROLES.includes(role);
}
