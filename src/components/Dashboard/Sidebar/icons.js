function IconShell({ children, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function DashboardNavIcon(props) {
  return (
    <IconShell {...props}>
      <rect x="3" y="3" width="7" height="7" rx="1.2" />
      <rect x="14" y="3" width="7" height="7" rx="1.2" />
      <rect x="3" y="14" width="7" height="7" rx="1.2" />
      <rect x="14" y="14" width="7" height="7" rx="1.2" />
    </IconShell>
  );
}

export function AnalyticsNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="M8 15v-4" />
      <path d="M12 15V8" />
      <path d="M16 15v-6" />
    </IconShell>
  );
}

export function EcommerceNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M6 7h15l-1.5 9h-11z" />
      <path d="M6 7 5 3H2" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="17" cy="20" r="1" />
    </IconShell>
  );
}

export function CrmNavIcon(props) {
  return (
    <IconShell {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M21.5 18.5a4 4 0 0 0-5-3.7" />
    </IconShell>
  );
}

export function ProjectNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M4 7h16v12H4z" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
    </IconShell>
  );
}

export function FinanceNavIcon(props) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7v10" />
      <path d="M9.5 9.5c.6-1 1.6-1.5 2.5-1.5 1.4 0 2.5.8 2.5 2s-1.1 2-2.5 2-2.5.8-2.5 2 1.1 2 2.5 2c.9 0 1.9-.5 2.5-1.5" />
    </IconShell>
  );
}

export function HrNavIcon(props) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
    </IconShell>
  );
}

export function MarketingNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M4 10v4h3l5 3V7L7 10H4z" />
      <path d="M16 9.5a3.5 3.5 0 0 1 0 5" />
      <path d="M18.2 7.5a6.5 6.5 0 0 1 0 9" />
    </IconShell>
  );
}

export function AcademyNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M12 4 3 9l9 5 9-5-9-5z" />
      <path d="M7 11.5V16c0 1.2 2.2 2.5 5 2.5s5-1.3 5-2.5v-4.5" />
    </IconShell>
  );
}

export function LogisticsNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M3 16V8h11v8" />
      <path d="M14 11h4l3 3v2h-7" />
      <circle cx="7" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </IconShell>
  );
}

export function SaasNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M7 16a4.5 4.5 0 0 1 .4-8.9A5.5 5.5 0 0 1 18 9.5 3.5 3.5 0 0 1 17.5 16Z" />
    </IconShell>
  );
}

export function ChartsNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="M7 14l4-4 3 3 5-6" />
    </IconShell>
  );
}

export function OrdersNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M6 7h15l-1.5 9h-11z" />
      <path d="M6 7 5 3H2" />
      <circle cx="9" cy="20" r="1" />
      <circle cx="17" cy="20" r="1" />
    </IconShell>
  );
}

export function ProductsNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M12 3 4.5 7.5v9L12 21l7.5-4.5v-9L12 3z" />
      <path d="M12 12 4.5 7.5" />
      <path d="M12 12v9" />
      <path d="M12 12 19.5 7.5" />
    </IconShell>
  );
}

export function CustomersNavIcon(props) {
  return (
    <IconShell {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="17" cy="9" r="2.2" />
      <path d="M21.5 18.5a4 4 0 0 0-5-3.7" />
    </IconShell>
  );
}

export function InvoicesNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M7 3.5h10a1 1 0 0 1 1 1V20l-2-1.2-2 1.2-2-1.2-2 1.2-2-1.2-2 1.2V4.5a1 1 0 0 1 1-1z" />
      <path d="M9.5 8h5" />
      <path d="M9.5 12h5" />
      <path d="M9.5 16h3" />
    </IconShell>
  );
}

export function StoreOperationsNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M4 8.5 12 4l8 4.5v9L12 22l-8-4.5v-9z" />
      <path d="M12 12.5 4 8.5" />
      <path d="M12 12.5V22" />
      <path d="M12 12.5 20 8.5" />
      <path d="M8 14.5h3" />
    </IconShell>
  );
}

export function MailNavIcon(props) {
  return (
    <IconShell {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7.5 7.5 6 7.5-6" />
    </IconShell>
  );
}

export function ChatNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16.5H10l-4.5 3v-3H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5z" />
    </IconShell>
  );
}

export function FilesNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M4 7.5h6l2 2h8v9.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19V7.5z" />
      <path d="M4 7.5V6A1.5 1.5 0 0 1 5.5 4.5H10l2 2" />
    </IconShell>
  );
}

export function KanbanNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M6 5v14" />
      <path d="M12 5v10" />
      <path d="M18 5v7" />
    </IconShell>
  );
}

export function CalendarNavIcon(props) {
  return (
    <IconShell {...props}>
      <rect x="4" y="5.5" width="16" height="14" rx="2" />
      <path d="M8 3.5v4" />
      <path d="M16 3.5v4" />
      <path d="M4 10h16" />
      <path d="M8 14h2" />
      <path d="M12 14h2" />
      <path d="M8 17h2" />
    </IconShell>
  );
}

export function WizardNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="m15 4 1.2 2.8L19 8l-2.8 1.2L15 12l-1.2-2.8L11 8l2.8-1.2L15 4z" />
      <path d="M6.5 13.5 8 16l2.5 1.5L8 19l-1.5 2.5L5 19l-2.5-1.5L5 16l1.5-2.5z" />
      <path d="m18 14 .8 1.8L20.5 16.5 18.8 17.3 18 19l-.8-1.7L15.5 16.5l1.7-.7L18 14z" />
    </IconShell>
  );
}

export function FormsNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M8 4.5h8a2 2 0 0 1 2 2V19l-3-1.5-3 1.5-3-1.5-3 1.5V6.5a2 2 0 0 1 2-2z" />
      <path d="M10 9h4" />
      <path d="M10 13h4" />
    </IconShell>
  );
}

export function EmailTemplatesNavIcon(props) {
  return (
    <IconShell {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7.5 7.5 5.5L19.5 7.5" />
      <path d="M9 14h6" />
    </IconShell>
  );
}

export function BillingNavIcon(props) {
  return (
    <IconShell {...props}>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M3 10h18" />
      <path d="M7 15h3" />
    </IconShell>
  );
}

export function PricingNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M20.5 13.5 12 22l-8.5-8.5a6 6 0 1 1 8.5-8.5 6 6 0 1 1 8.5 8.5z" />
      <circle cx="8.5" cy="8.5" r="1" />
    </IconShell>
  );
}

export function UsersNavIcon(props) {
  return (
    <IconShell {...props}>
      <circle cx="9.5" cy="8" r="3" />
      <path d="M3.5 19a6 6 0 0 1 12 0" />
      <circle cx="17.5" cy="16" r="2" />
      <path d="M17.5 13.7v.6" />
      <path d="M17.5 17.7v.6" />
      <path d="m15.8 14.7.5.5" />
      <path d="m18.7 16.8.5.5" />
      <path d="m15.8 17.3.5-.5" />
      <path d="m18.7 15.2.5-.5" />
    </IconShell>
  );
}

export function AiAssistantNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="m12 3 1.4 3.6L17 8l-3.6 1.4L12 13l-1.4-3.6L7 8l3.6-1.4L12 3z" />
      <path d="m18.5 13 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" />
      <path d="m5.5 14 .7 1.7 1.7.7-1.7.7-.7 1.7-.7-1.7-1.7-.7 1.7-.7.7-1.7z" />
    </IconShell>
  );
}

export function AiUsageNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M12 20a8 8 0 1 0-8-8" />
      <path d="M12 12 16 8" />
      <path d="M4 16h4" />
      <path d="M5 19h6" />
    </IconShell>
  );
}

export function RolesNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M12 3 5 6v5c0 4.5 3 8.2 7 9.5 4-1.3 7-5 7-9.5V6l-7-3z" />
      <path d="m9.5 12 1.7 1.7L15 10" />
    </IconShell>
  );
}

export function PermissionsNavIcon(props) {
  return (
    <IconShell {...props}>
      <circle cx="8" cy="15" r="3.2" />
      <path d="M10.5 13.5 18 6" />
      <path d="M15.5 8.5 18 6l2 2" />
      <path d="M14 10l2 2" />
    </IconShell>
  );
}

export function ProfileNavIcon(props) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
    </IconShell>
  );
}

export function NotificationsNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M6 16.5h12l-1.2-1.8V11a4.8 4.8 0 1 0-9.6 0v3.7L6 16.5z" />
      <path d="M10 18.5a2 2 0 0 0 4 0" />
    </IconShell>
  );
}

export function BlocksNavIcon(props) {
  return (
    <IconShell {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.2" />
    </IconShell>
  );
}

export function DataGridNavIcon(props) {
  return (
    <IconShell {...props}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M4 10h16" />
      <path d="M4 16h16" />
      <path d="M10 4v16" />
      <path d="M16 4v16" />
    </IconShell>
  );
}

export function LayoutsNavIcon(props) {
  return (
    <IconShell {...props}>
      <rect x="3.5" y="4" width="17" height="16" rx="2" />
      <path d="M3.5 8.5h17" />
      <path d="M9 8.5V20" />
    </IconShell>
  );
}

export function SettingsNavIcon(props) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.2" />
      <path d="M12 18.3v2.2" />
      <path d="m5.9 5.9 1.6 1.6" />
      <path d="m16.5 16.5 1.6 1.6" />
      <path d="M3.5 12h2.2" />
      <path d="M18.3 12h2.2" />
      <path d="m5.9 18.1 1.6-1.6" />
      <path d="m16.5 7.5 1.6-1.6" />
    </IconShell>
  );
}

export function HelpSupportNavIcon(props) {
  return (
    <IconShell {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.6 9.4a2.4 2.4 0 1 1 3.5 2.1c-.8.5-1.3 1-1.3 2" />
      <path d="M12 16.8h.01" />
    </IconShell>
  );
}

export function ComponentRecipesNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M8 4h8a2 2 0 0 1 2 2v14l-3-1.5-3 1.5-3-1.5-3 1.5V6a2 2 0 0 1 2-2z" />
      <path d="M9.5 9h5" />
      <path d="M9.5 12.5h5" />
      <path d="M9.5 16h3" />
    </IconShell>
  );
}

export function DocumentationNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H12v16H7.5A2.5 2.5 0 0 0 5 21.5z" />
      <path d="M19 5.5A2.5 2.5 0 0 0 16.5 3H12v16h4.5A2.5 2.5 0 0 1 19 21.5z" />
    </IconShell>
  );
}

export function ChevronLeftIcon(props) {
  return (
    <IconShell width={14} height={14} {...props}>
      <path d="M15 6 9 12l6 6" />
    </IconShell>
  );
}

export function ChevronRightIcon(props) {
  return (
    <IconShell width={14} height={14} {...props}>
      <path d="M9 6l6 6-6 6" />
    </IconShell>
  );
}

export function LogoutNavIcon(props) {
  return (
    <IconShell {...props}>
      <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" />
      <path d="M14 12H8" />
      <path d="M16 8l4 4-4 4" />
    </IconShell>
  );
}

export const SIDEBAR_ICONS = {
  dashboard: DashboardNavIcon,
  analytics: AnalyticsNavIcon,
  ecommerce: EcommerceNavIcon,
  crm: CrmNavIcon,
  project: ProjectNavIcon,
  finance: FinanceNavIcon,
  hr: HrNavIcon,
  marketing: MarketingNavIcon,
  academy: AcademyNavIcon,
  logistics: LogisticsNavIcon,
  saas: SaasNavIcon,
  charts: ChartsNavIcon,
  orders: OrdersNavIcon,
  products: ProductsNavIcon,
  customers: CustomersNavIcon,
  invoices: InvoicesNavIcon,
  storeOperations: StoreOperationsNavIcon,
  mail: MailNavIcon,
  chat: ChatNavIcon,
  files: FilesNavIcon,
  kanban: KanbanNavIcon,
  calendar: CalendarNavIcon,
  wizard: WizardNavIcon,
  forms: FormsNavIcon,
  emailTemplates: EmailTemplatesNavIcon,
  billing: BillingNavIcon,
  pricing: PricingNavIcon,
  users: UsersNavIcon,
  aiAssistant: AiAssistantNavIcon,
  aiUsage: AiUsageNavIcon,
  roles: RolesNavIcon,
  permissions: PermissionsNavIcon,
  profile: ProfileNavIcon,
  notifications: NotificationsNavIcon,
  blocks: BlocksNavIcon,
  dataGrid: DataGridNavIcon,
  layouts: LayoutsNavIcon,
  settings: SettingsNavIcon,
  helpSupport: HelpSupportNavIcon,
  componentRecipes: ComponentRecipesNavIcon,
  documentation: DocumentationNavIcon,
};
