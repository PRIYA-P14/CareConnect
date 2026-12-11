export { superAdminNav } from './superAdmin';
export { helpSeekerNav } from './helpSeeker';
export { ngoCoordinatorNav } from './ngoCoordinator';
export { collegeCoordinatorNav } from './collegeCoordinator';
export { corporateCoordinatorNav } from './corporateCoordinator';
export { volunteerNav } from './volunteer';
export { donorNav } from './donor';

import { superAdminNav } from './superAdmin';
import { helpSeekerNav } from './helpSeeker';
import { ngoCoordinatorNav } from './ngoCoordinator';
import { collegeCoordinatorNav } from './collegeCoordinator';
import { corporateCoordinatorNav } from './corporateCoordinator';
import { volunteerNav } from './volunteer';
import { donorNav } from './donor';
import { ROLES } from '../roles';

export const roleNavigation = {
  [ROLES.SUPER_ADMIN]: superAdminNav,
  [ROLES.HELP_SEEKER]: helpSeekerNav,
  [ROLES.NGO_COORDINATOR]: ngoCoordinatorNav,
  [ROLES.COLLEGE_COORDINATOR]: collegeCoordinatorNav,
  [ROLES.CORPORATE_COORDINATOR]: corporateCoordinatorNav,
  [ROLES.VOLUNTEER]: volunteerNav,
  [ROLES.DONOR]: donorNav,
};
