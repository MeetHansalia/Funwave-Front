export const DASHBOARD_STATS = [
  {
    id: "revenue",
    label: "Total Revenue",
    value: "$48,295",
    change: "+12.5%",
    positive: true,
    icon: "dollar",
    sparkColor: "var(--accent)",
    iconColor: "var(--accent)",
    iconBg: "color-mix(in srgb, var(--accent) 14%, transparent)",
    sparkline: [30, 34, 32, 38, 36, 44, 42, 50, 48, 56, 54, 60],
  },
  {
    id: "users",
    label: "Active Users",
    value: "2,847",
    change: "+8.2%",
    positive: true,
    icon: "users",
    sparkColor: "#009294",
    iconColor: "#009294",
    iconBg: "rgba(0, 146, 148, 0.14)",
    sparkline: [22, 25, 24, 28, 30, 29, 34, 33, 38, 40, 39, 44],
  },
  {
    id: "orders",
    label: "Total Orders",
    value: "1,432",
    change: "-3.1%",
    positive: false,
    icon: "cart",
    sparkColor: "#2389e2",
    iconColor: "#2389e2",
    iconBg: "rgba(35, 137, 226, 0.14)",
    sparkline: [40, 42, 39, 41, 38, 36, 37, 34, 33, 31, 32, 30],
  },
  {
    id: "views",
    label: "Page Views",
    value: "284K",
    change: "+24.7%",
    positive: true,
    icon: "eye",
    sparkColor: "#d48e00",
    iconColor: "#d48e00",
    iconBg: "rgba(212, 142, 0, 0.14)",
    sparkline: [18, 22, 20, 28, 30, 36, 34, 42, 45, 50, 54, 60],
  },
];

export const OVERVIEW_CHART_TABS = ["Revenue", "Orders", "Profit"];

export const OVERVIEW_CHART_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const OVERVIEW_CHART_CONFIG = {
  Revenue: {
    type: "area",
    series: [18, 22, 20, 28, 26, 34, 31, 40, 38, 48, 45, 52],
    max: 60,
    ticks: [0, 15, 30, 45, 60],
    formatY: (tick) => `$${tick}k`,
    formatTip: (value) => `$${(value * 1000).toLocaleString()}`,
  },
  Orders: {
    type: "bar",
    series: [250, 310, 280, 390, 420, 380, 460, 500, 530, 510, 580, 620],
    max: 800,
    ticks: [0, 200, 400, 600, 800],
    formatY: (tick) => String(tick),
    formatTip: (value) => value.toLocaleString(),
  },
  Profit: {
    type: "area",
    series: [8, 12, 10, 18, 16, 24, 22, 30, 28, 36, 34, 40],
    max: 45,
    ticks: [0, 15, 30, 45],
    formatY: (tick) => `$${tick}k`,
    formatTip: (value) => `$${(value * 1000).toLocaleString()}`,
  },
};

export const TRAFFIC_SOURCES = [
  { label: "Direct", value: 35, color: "var(--accent)" },
  { label: "Organic", value: 28, color: "#009294" },
  { label: "Referral", value: 22, color: "#2389e2" },
  { label: "Social", value: 15, color: "#a95cbb" },
];

export const TRAFFIC_TOTAL_VISITS = "284K";

export const TRAFFIC_SUBTITLE = "Where your visitors come from";

export const MONTHLY_GOALS = [
  {
    label: "Monthly Revenue",
    percent: 88,
    current: "48,295",
    target: "55,000",
    color: "var(--accent)",
  },
  {
    label: "New Customers",
    percent: 85,
    current: "847",
    target: "1,000",
    color: "#009294",
  },
  {
    label: "Conversion Rate",
    percent: 76,
    current: "3.8",
    target: "5",
    color: "#2389e2",
  },
];

export const MONTHLY_GOALS_SUBTITLE = "Track progress toward targets";

export const RECENT_ORDERS_SUBTITLE = "Latest transactions from your store";

export const RECENT_ORDERS = [
  {
    id: "ORD-7891",
    customer: "Emma Wilson",
    email: "emma@example.com",
    initials: "EW",
    avatarColor: "var(--accent)",
    product: "Pro Dashboard License",
    status: "Completed",
    amount: "$299.00",
  },
  {
    id: "ORD-7890",
    customer: "James Chen",
    email: "james@company.io",
    initials: "JC",
    avatarColor: "#009294",
    product: "Team Plan Upgrade",
    status: "Processing",
    amount: "$599.00",
  },
  {
    id: "ORD-7889",
    customer: "Sofia Garcia",
    email: "sofia@startup.co",
    initials: "SG",
    avatarColor: "#a95cbb",
    product: "Enterprise License",
    status: "Completed",
    amount: "$1,499.00",
  },
  {
    id: "ORD-7888",
    customer: "Alex Thompson",
    email: "alex@dev.com",
    initials: "AT",
    avatarColor: "#d48e00",
    product: "Single License",
    status: "Pending",
    amount: "$79.00",
  },
  {
    id: "ORD-7887",
    customer: "Maria Santos",
    email: "maria@agency.co",
    initials: "MS",
    avatarColor: "#2389e2",
    product: "Pro Dashboard License",
    status: "Completed",
    amount: "$299.00",
  },
  {
    id: "ORD-7886",
    customer: "David Kim",
    email: "david@tech.io",
    initials: "DK",
    avatarColor: "#ef4444",
    product: "Team Plan Upgrade",
    status: "Cancelled",
    amount: "$599.00",
  },
];

export const ORDER_STATUS_STYLES = {
  Completed: {
    background: "rgba(34, 197, 94, 0.16)",
    color: "#4ade80",
  },
  Processing: {
    background: "color-mix(in srgb, var(--accent) 16%, transparent)",
    color: "var(--accent)",
  },
  Pending: {
    background: "rgba(245, 158, 11, 0.16)",
    color: "#fbbf24",
  },
  Cancelled: {
    background: "rgba(239, 68, 68, 0.16)",
    color: "#f87171",
  },
};

export const RECENT_ACTIVITY_SUBTITLE = "Latest events from your store";

export const RECENT_ACTIVITY = [
  {
    id: "act-1",
    title: "New order placed",
    detail: "Emma Wilson purchased Pro Dashboard License",
    time: "2 min ago",
    icon: "cart",
    color: "var(--accent)",
  },
  {
    id: "act-2",
    title: "New customer registered",
    detail: "James Chen created an account",
    time: "15 min ago",
    icon: "user",
    color: "#009294",
  },
  {
    id: "act-3",
    title: "5-star review received",
    detail: '"Amazing template, exactly what I needed!"',
    time: "1 hour ago",
    icon: "star",
    color: "#d48e00",
  },
  {
    id: "act-4",
    title: "Payment received",
    detail: "$1,499 from Sofia Garcia",
    time: "2 hours ago",
    icon: "card",
    color: "#22c55e",
  },
  {
    id: "act-5",
    title: "Support ticket resolved",
    detail: "Ticket #4521 marked as resolved",
    time: "3 hours ago",
    icon: "support",
    color: "#a95cbb",
  },
  {
    id: "act-6",
    title: "New order placed",
    detail: "Alex Thompson purchased Single License",
    time: "5 hours ago",
    icon: "cart",
    color: "#2389e2",
  },
];
