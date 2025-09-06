import dashboard from "../assets/icons/dashboard-icon.webp";
import dashboardActive from "../assets/icons/dashboard-icon-active.webp";
import myLeads from "../assets/icons/my-leads-icon.webp";
import myLeadsActive from "../assets/icons/my-leads-active-icon.webp";
import helpCenter from "../assets/icons/help-center-icon.webp";
import settings from "../assets/icons/settings-icon.webp";
import orderActive from "../assets/icons/transaction-order-icon-active.webp";
import order from "../assets/icons/transaction-order-icon.webp";
import reportActive from "../assets/icons/report-active-icon.webp";
import reportInactive from "../assets/icons/report-inactive-icon.webp";

export const relationshipManagerLinks = [
  {
    id: 1,
    name: "Dashboard",
    route: "/dashboard",
    active: dashboardActive,
    inactive: dashboard,
  },
  {
    id: 2,
    name: "Manage Leads",
    route: "/dashboard/manage-leads",
    active: myLeadsActive,
    inactive: myLeads,
  },
  {
    id: 3,
    name: "Manage Reports",
    route: "/dashboard/manage-reports",
    active: reportActive,
    inactive: reportInactive,
  },
  {
    id: 4,
    name: "Help Center",
    route: "/help-center",
    active: helpCenter,
    inactive: helpCenter,
  },
  {
    id: 5,
    name: "Account Settings",
    route: "/account-settings",
    active: settings,
    inactive: settings,
  },
];

export const operationsInputterLinks = [
  {
    id: 1,
    name: "Dashboard",
    route: "/dashboard/operations-inputter",
    active: dashboardActive,
    inactive: dashboard,
  },
  {
    id: 2,
    name: "Manage Leads",
    route: "/dashboard/operations-inputter/manage-leads",
    active: orderActive,
    inactive: order,
  },
  {
    id: 3,
    name: "Help Center",
    route: "/help-center",
    active: helpCenter,
    inactive: helpCenter,
  },
  {
    id: 4,
    name: "Account Settings",
    route: "/dashboard/operations-inputter/account-settings",
    active: settings,
    inactive: settings,
  },
];

export const operationsAuthorizerLinks = [
  {
    id: 1,
    name: "Dashboard",
    route: "/dashboard/authorizer",
    active: dashboardActive,
    inactive: dashboard,
  },
  {
    id: 2,
    name: "Manage Leads",
    route: "/dashboard/authorizer/manage-leads",
    active: myLeadsActive,
    inactive: myLeads,
  },
  {
    id: 3,
    name: "Help Center",
    route: "/help-center",
    active: helpCenter,
    inactive: helpCenter,
  },
  {
    id: 4,
    name: "Account Settings",
    route: "/dashboard/authorizer/account-settings",
    active: settings,
    inactive: settings,
  },
];

export const complianceLinks = [
  {
    id: 1,
    name: "Dashboard",
    route: "/dashboard/compliance",
    active: dashboardActive,
    inactive: dashboard,
  },
  {
    id: 2,
    name: "Manage Leads",
    route: "/dashboard/compliance/manage-leads",
    active: myLeadsActive,
    inactive: myLeads,
  },
  {
    id: 3,
    name: "Help Center",
    route: "/help-center",
    active: helpCenter,
    inactive: helpCenter,
  },
  {
    id: 4,
    name: "Account Settings",
    route: "/dashboard/compliance/account-settings",
    active: settings,
    inactive: settings,
  },
];

export const LegalLinks = [
  {
    id: 1,
    name: "Dashboard",
    route: "/dashboard/legal",
    active: dashboardActive,
    inactive: dashboard,
  },
  {
    id: 2,
    name: "Manage Leads",
    route: "/dashboard/legal/manage-leads",
    active: myLeadsActive,
    inactive: myLeads,
  },
  {
    id: 3,
    name: "Help Center",
    route: "/help-center",
    active: helpCenter,
    inactive: helpCenter,
  },
  {
    id: 4,
    name: "Account Settings",
    route: "/dashboard/legal/account-settings",
    active: settings,
    inactive: settings,
  },
];
