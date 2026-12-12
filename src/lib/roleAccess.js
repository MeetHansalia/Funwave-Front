import {
  SIDEBAR_DEFAULT_OPTION,
  SIDEBAR_DEFAULT_OPEN_SECTIONS,
  SIDEBAR_SECTIONS,
} from "@/constants/sidebar";

/** Section ids from SIDEBAR_SECTIONS that each role may see. `null` = all. */
export const ROLE_ALLOWED_SECTIONS = {
  admin: null,
  manage: null,
  worker: null,
  manager: ["commerce"],
  hr: ["hr-section"],
};

export const ROLE_DEFAULT_OPTION = {
  admin: SIDEBAR_DEFAULT_OPTION,
  manage: SIDEBAR_DEFAULT_OPTION,
  worker: SIDEBAR_DEFAULT_OPTION,
  manager: "products",
  hr: "hr-dashboard",
};

export const ROLE_DEFAULT_OPEN_SECTIONS = {
  admin: SIDEBAR_DEFAULT_OPEN_SECTIONS,
  manage: SIDEBAR_DEFAULT_OPEN_SECTIONS,
  worker: SIDEBAR_DEFAULT_OPEN_SECTIONS,
  manager: ["commerce"],
  hr: ["hr-section"],
};

export const getAllowedSectionIds = (role) => {
  const allowed = ROLE_ALLOWED_SECTIONS[role];
  if (allowed == null) {
    return SIDEBAR_SECTIONS.map((section) => section.id);
  }
  return allowed;
};

export const getSidebarSectionsForRole = (role) => {
  const allowed = ROLE_ALLOWED_SECTIONS[role];
  if (allowed == null) return SIDEBAR_SECTIONS;
  const allowedSet = new Set(allowed);
  return SIDEBAR_SECTIONS.filter((section) => allowedSet.has(section.id));
};

export const getAllowedViewIdsForRole = (role) => {
  const sections = getSidebarSectionsForRole(role);
  return new Set(sections.flatMap((section) => section.items.map((item) => item.id)));
};

/** Personal pages reachable from the avatar menu for every role. */
export const ROLE_ALWAYS_ALLOWED_VIEWS = ["settings", "profile"];

export const canAccessSidebarOption = (role, optionId) => {
  if (!optionId) return false;
  if (ROLE_ALWAYS_ALLOWED_VIEWS.includes(optionId)) return true;
  const allowed = ROLE_ALLOWED_SECTIONS[role];
  if (allowed == null) return true;
  return getAllowedViewIdsForRole(role).has(optionId);
};

export const getDefaultSidebarOption = (role) =>
  ROLE_DEFAULT_OPTION[role] ?? SIDEBAR_DEFAULT_OPTION;

export const getDefaultOpenSections = (role) =>
  ROLE_DEFAULT_OPEN_SECTIONS[role] ?? [...SIDEBAR_DEFAULT_OPEN_SECTIONS];
