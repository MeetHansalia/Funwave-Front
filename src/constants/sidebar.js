export const SIDEBAR_DEFAULT_OPTION = "dashboard";

export const SIDEBAR_DEFAULT_OPEN_SECTIONS = ["overview"];

export const SIDEBAR_SECTIONS = [
  {
    id: "overview",
    title: "Overview",
    collapsible: true,
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: "dashboard",
        title: "Dashboard",
        description:
          "Welcome back. Here's what's happening with your business today.",
      },
      {
        id: "analytics",
        label: "Analytics",
        icon: "analytics",
        title: "Analytics",
        description: "Explore trends, conversion funnels, and audience insights.",
      },
      {
        id: "ecommerce",
        label: "eCommerce",
        icon: "ecommerce",
        title: "eCommerce",
        description: "Monitor sales, catalogs, and storefront performance.",
      },
      {
        id: "finance",
        label: "Finance",
        icon: "finance",
        title: "Finance",
        description: "Review cash flow, budgets, and financial health.",
      },
      {
        id: "hr",
        label: "HR",
        icon: "hr",
        title: "HR",
        description: "Oversee people ops, hiring, and workforce data.",
      },
      {
        id: "marketing",
        label: "Marketing",
        icon: "marketing",
        title: "Marketing",
        description: "Coordinate campaigns, channels, and engagement goals.",
      },
      {
        id: "logistics",
        label: "Logistics",
        icon: "logistics",
        title: "Logistics",
        description: "Track shipments, inventory movement, and fulfillment.",
      },
      {
        id: "charts",
        label: "Charts",
        icon: "charts",
        title: "Charts",
        description: "Visualize reporting data with interactive chart views.",
      },
    ],
  },
  {
    id: "commerce",
    title: "Commerce",
    collapsible: true,
    items: [
      {
        id: "orders",
        label: "Orders",
        icon: "orders",
        badge: 12,
        title: "Orders",
        description: "View, fulfill, and manage incoming customer orders.",
      },
      {
        id: "products",
        label: "Products",
        icon: "products",
        title: "Products",
        description: "Browse and manage your product catalog.",
      },
      {
        id: "customers",
        label: "Customers",
        icon: "customers",
        title: "Customers",
        description: "Browse customer profiles, history, and segments.",
      },
      {
        id: "invoices",
        label: "Invoices",
        icon: "invoices",
        title: "Invoices",
        description: "Create and track invoices, payments, and balances.",
      },
      {
        id: "store-operations",
        label: "Store operations",
        icon: "storeOperations",
        title: "Store operations",
        description: "Run day-to-day store workflows and operational tasks.",
      },
    ],
  },
  {
    id: "finance-section",
    title: "Finance",
    collapsible: true,
    items: [
      {
        id: "billing",
        label: "Billing",
        icon: "billing",
        title: "Billing",
        description: "Manage subscriptions, invoices, and payment methods.",
      },
      {
        id: "pricing",
        label: "Pricing",
        icon: "pricing",
        title: "Pricing",
        description: "Configure plans, tiers, and pricing experiments.",
      },
    ],
  },
  {
    id: "system",
    title: "System",
    collapsible: true,
    divider: true,
    items: [
      {
        id: "users",
        label: "Users",
        icon: "users",
        title: "Users",
        description: "Invite, edit, and manage platform user accounts.",
      },
      {
        id: "ai-assistant",
        label: "AI Assistant",
        icon: "aiAssistant",
        title: "AI Assistant",
        description: "Ask questions and automate tasks with AI support.",
      },
      {
        id: "ai-usage",
        label: "AI Usage",
        icon: "aiUsage",
        title: "AI Usage",
        description: "Monitor AI consumption, limits, and spend.",
      },
      {
        id: "roles",
        label: "Roles",
        icon: "roles",
        title: "Roles",
        description: "Define role groups and access boundaries.",
      },
      {
        id: "permissions",
        label: "Permissions",
        icon: "permissions",
        title: "Permissions",
        description: "Control fine-grained access across features.",
      },
      {
        id: "profile",
        label: "Profile",
        icon: "profile",
        title: "Profile",
        description: "Update your personal details and preferences.",
      },
      {
        id: "notifications",
        label: "Notifications",
        icon: "notifications",
        badge: 3,
        title: "Notifications",
        description: "Review alerts, mentions, and system updates.",
      },
      {
        id: "blocks",
        label: "Blocks",
        icon: "blocks",
        title: "Blocks",
        description: "Compose pages from reusable content blocks.",
      },
      {
        id: "data-grid",
        label: "Data Grid",
        icon: "dataGrid",
        title: "Data Grid",
        description: "Inspect tabular data with sorting and filters.",
      },
      {
        id: "layouts",
        label: "Layouts",
        icon: "layouts",
        title: "Layouts",
        description: "Choose and customize page layout patterns.",
      },
      {
        id: "settings",
        label: "Settings",
        icon: "settings",
        title: "Settings",
        description: "Configure workspace preferences and defaults.",
      },
      {
        id: "help-support",
        label: "Help & Support",
        icon: "helpSupport",
        title: "Help & Support",
        description: "Find answers, guides, and contact support.",
      },
      {
        id: "component-recipes",
        label: "Component recipes",
        icon: "componentRecipes",
        title: "Component recipes",
        description: "Browse ready-made UI patterns and examples.",
      },
    ],
  },
  {
    id: "docs",
    title: null,
    divider: true,
    items: [
      {
        id: "documentation",
        label: "Documentation",
        icon: "documentation",
        title: "Documentation",
        description: "Read product docs, APIs, and implementation guides.",
      },
    ],
  },
];

export const SIDEBAR_OPTION_CONTENT = Object.fromEntries(
  SIDEBAR_SECTIONS.flatMap((section) =>
    section.items.map((item) => [
      item.id,
      {
        title: item.title,
        description: item.description,
      },
    ]),
  ),
);
