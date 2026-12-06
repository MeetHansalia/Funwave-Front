export const SIDEBAR_DEFAULT_OPTION = "dashboard";

export const SIDEBAR_DEFAULT_OPEN_SECTIONS = ["overview"];

export const SIDEBAR_SECTIONS = [
  {
    id: "overview",
    title: "Overview",
    collapsible: true,
    items: [
      { id: "dashboard", label: "Dashboard", icon: "dashboard" },
      { id: "analytics", label: "Analytics", icon: "analytics" },
      { id: "ecommerce", label: "eCommerce", icon: "ecommerce" },
      { id: "crm", label: "CRM", icon: "crm" },
      { id: "project", label: "Project", icon: "project" },
      { id: "finance", label: "Finance", icon: "finance" },
      { id: "hr", label: "HR", icon: "hr" },
      { id: "marketing", label: "Marketing", icon: "marketing" },
      { id: "academy", label: "Academy", icon: "academy" },
      { id: "logistics", label: "Logistics", icon: "logistics" },
      { id: "saas", label: "SaaS", icon: "saas" },
      { id: "charts", label: "Charts", icon: "charts" },
    ],
  },
  {
    id: "commerce",
    title: "Commerce",
    collapsible: true,
    items: [
      { id: "orders", label: "Orders", icon: "orders", badge: 12 },
      { id: "products", label: "Products", icon: "products" },
      { id: "customers", label: "Customers", icon: "customers" },
      { id: "invoices", label: "Invoices", icon: "invoices" },
      { id: "store-operations", label: "Store operations", icon: "storeOperations" },
    ],
  },
  {
    id: "apps",
    title: "Apps",
    collapsible: true,
    items: [
      { id: "mail", label: "Mail", icon: "mail" },
      { id: "chat", label: "Chat", icon: "chat" },
      { id: "files", label: "Files", icon: "files" },
      { id: "kanban", label: "Kanban", icon: "kanban" },
      { id: "calendar", label: "Calendar", icon: "calendar" },
      { id: "wizard", label: "Wizard", icon: "wizard" },
      { id: "forms", label: "Forms", icon: "forms" },
      { id: "email-templates", label: "Email templates", icon: "emailTemplates" },
    ],
  },
  {
    id: "finance-section",
    title: "Finance",
    collapsible: true,
    items: [
      { id: "billing", label: "Billing", icon: "billing" },
      { id: "pricing", label: "Pricing", icon: "pricing" },
    ],
  },
  {
    id: "system",
    title: "System",
    collapsible: true,
    divider: true,
    items: [
      { id: "users", label: "Users", icon: "users" },
      { id: "ai-assistant", label: "AI Assistant", icon: "aiAssistant" },
      { id: "ai-usage", label: "AI Usage", icon: "aiUsage" },
      { id: "roles", label: "Roles", icon: "roles" },
      { id: "permissions", label: "Permissions", icon: "permissions" },
      { id: "profile", label: "Profile", icon: "profile" },
      { id: "notifications", label: "Notifications", icon: "notifications", badge: 3 },
      { id: "blocks", label: "Blocks", icon: "blocks" },
      { id: "data-grid", label: "Data Grid", icon: "dataGrid" },
      { id: "layouts", label: "Layouts", icon: "layouts" },
      { id: "settings", label: "Settings", icon: "settings" },
      { id: "help-support", label: "Help & Support", icon: "helpSupport" },
      { id: "component-recipes", label: "Component recipes", icon: "componentRecipes" },
    ],
  },
  {
    id: "docs",
    title: null,
    divider: true,
    items: [
      { id: "documentation", label: "Documentation", icon: "documentation" },
    ],
  },
];
