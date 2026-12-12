export const HR_DASHBOARD_METRICS = [
  {
    id: "total-employees",
    value: "1,206",
    label: "Total Employees",
    change: "+5%",
    direction: "up",
    iconKey: "totalEmployees",
  },
  {
    id: "new-employee",
    value: "218",
    label: "New Employee",
    change: "+3.2%",
    direction: "up",
    iconKey: "newEmployee",
  },
  {
    id: "on-leave",
    value: "126",
    label: "On Leave",
    change: "-2%",
    direction: "down",
    iconKey: "onLeave",
  },
  {
    id: "job-applicants",
    value: "776",
    label: "Job Applicants",
    change: "+8%",
    direction: "up",
    iconKey: "jobApplicants",
  },
  {
    id: "over-time",
    value: "1,017",
    label: "Over Time",
    change: "-8%",
    direction: "down",
    iconKey: "overTime",
  },
];

export const HR_RECENT_JOB_APPLICATIONS = [
  {
    id: "app-1",
    name: "Priya Sharma",
    role: "Production Supervisor",
    initials: "PS",
    status: "Pending",
  },
  {
    id: "app-2",
    name: "Rahul Verma",
    role: "Stock Controller",
    initials: "RV",
    status: "Approved",
  },
  {
    id: "app-3",
    name: "Ananya Iyer",
    role: "Sales Executive",
    initials: "AI",
    status: "Rejected",
  },
  {
    id: "app-4",
    name: "Arjun Mehta",
    role: "Quality Inspector",
    initials: "AM",
    status: "Pending",
  },
  {
    id: "app-5",
    name: "Kavya Nair",
    role: "Machine Operator",
    initials: "KN",
    status: "Approved",
  },
];

export const HR_STATUS_OPTIONS = ["Pending", "Approved", "Rejected"];

export const HR_EMPLOYEES_LEAVE = [
  {
    id: "leave-1",
    name: "Rohan Kapoor",
    department: "Production",
    days: "4 Days",
    date: "27 July 2024",
    status: "Approved",
  },
  {
    id: "leave-2",
    name: "Sneha Reddy",
    department: "Sales",
    days: "1st Half Day",
    date: "03 July 2024",
    status: "Approved",
  },
  {
    id: "leave-3",
    name: "Vikram Singh",
    department: "Stock & Inventory",
    days: "2nd Half Day",
    date: "05 June 2024",
    status: "Rejected",
  },
  {
    id: "leave-4",
    name: "Meera Joshi",
    department: "Quality Control",
    days: "2 Days",
    date: "12 July 2024",
    status: "Approved",
  },
  {
    id: "leave-5",
    name: "Aditya Patel",
    department: "Dispatch & Logistics",
    days: "4 Days",
    date: "27 July 2024",
    status: "Pending",
  },
  {
    id: "leave-6",
    name: "Divya Menon",
    department: "Maintenance",
    days: "2nd Half Day",
    date: "27 July 2024",
    status: "Approved",
  },
];

export const HR_LEAVE_COLUMNS = [
  { key: "name", label: "Name" },
  { key: "department", label: "Department" },
  { key: "days", label: "Days" },
  { key: "date", label: "Date" },
  { key: "status", label: "Status" },
];

export const HR_TEAMS = [
  {
    id: "sales",
    name: "Sales",
    count: "14",
    members: ["RK", "AI", "SR"],
  },
  {
    id: "production",
    name: "Production",
    count: "48",
    members: ["KR", "PG", "AM", "RV"],
  },
  {
    id: "stock",
    name: "Stock & Inventory",
    count: "18",
    members: ["PS", "LP", "VS"],
  },
  {
    id: "quality-control",
    name: "Quality Control",
    count: "09",
    members: ["MJ", "NA"],
  },
  {
    id: "dispatch",
    name: "Dispatch & Logistics",
    count: "12",
    members: ["AP", "FK", "SM", "MT"],
  },
];

export const HR_ATTENDANCE_AXIS_TICKS = [100, 80, 60, 40, 20, 0];

export const HR_ATTENDANCE_SEGMENTS = ["oneTime", "late", "absent"];

export const HR_ATTENDANCE_SEGMENT_LABELS = {
  oneTime: "One Time",
  late: "Late",
  absent: "Absent",
};

export const HR_ATTENDANCE_LEGEND = [
  { key: "oneTime", label: "One Time" },
  { key: "late", label: "Late" },
  { key: "absent", label: "Absent" },
];

export const HR_ATTENDANCE_FILTER_OPTIONS = [
  { id: "day", label: "Week" },
  { id: "month", label: "Month" },
];

export const HR_ATTENDANCE_BY_PERIOD = {
  day: [
    { label: "Mon", oneTime: 74, late: 15, absent: 11 },
    { label: "Tue", oneTime: 68, late: 20, absent: 12 },
    { label: "Wed", oneTime: 71, late: 17, absent: 12 },
    { label: "Thu", oneTime: 64, late: 21, absent: 15 },
    { label: "Fri", oneTime: 58, late: 24, absent: 18 },
    { label: "Sat", oneTime: 46, late: 22, absent: 32 },
    { label: "Sun", oneTime: 40, late: 18, absent: 42 },
  ],
  month: [
    { label: "Week 1", oneTime: 64, late: 20, absent: 16 },
    { label: "Week 2", oneTime: 72, late: 16, absent: 12 },
    { label: "Week 3", oneTime: 58, late: 24, absent: 18 },
    { label: "Week 4", oneTime: 69, late: 17, absent: 14 },
  ],
};

export const HR_INTERVIEWS_BY_PERIOD = {
  "last-month": [
    {
      id: "int-1",
      name: "Karthik Rao",
      role: "Production Engineer",
      initials: "KR",
      slot: "12.30 PM",
      tone: "red",
    },
    {
      id: "int-2",
      name: "Pooja Gupta",
      role: "Stock Manager",
      initials: "PG",
      slot: "12.30 - 02.30",
      tone: "green",
    },
    {
      id: "int-3",
      name: "Rajesh Kumar",
      role: "Sales Executive",
      initials: "RK",
      slot: "24 July 2024",
      tone: "accent",
    },
    {
      id: "int-4",
      name: "Neha Agarwal",
      role: "Quality Analyst",
      initials: "NA",
      slot: "10.30 AM",
      tone: "amber",
    },
    {
      id: "int-5",
      name: "Manoj Tiwari",
      role: "Plant Technician",
      initials: "MT",
      slot: "11.00 AM",
      tone: "amber",
    },
    {
      id: "int-6",
      name: "Faisal Khan",
      role: "Dispatch Coordinator",
      initials: "FK",
      slot: "24 July 2024",
      tone: "accent",
    },
    {
      id: "int-7",
      name: "Lakshmi Pillai",
      role: "Stock Controller",
      initials: "LP",
      slot: "12.30 PM",
      tone: "green",
    },
    {
      id: "int-8",
      name: "Sanjay Malhotra",
      role: "Shift Supervisor",
      initials: "SM",
      slot: "25 Dec 2024",
      tone: "amber",
    },
  ],
  "this-week": [
    {
      id: "wk-1",
      name: "Nikhil Desai",
      role: "Production Supervisor",
      initials: "ND",
      slot: "10.00 AM",
      tone: "accent",
    },
    {
      id: "wk-2",
      name: "Ritu Saxena",
      role: "Stock Controller",
      initials: "RS",
      slot: "02.00 PM",
      tone: "green",
    },
    {
      id: "wk-3",
      name: "Abhishek Jain",
      role: "Sales Executive",
      initials: "AJ",
      slot: "04.30 PM",
      tone: "amber",
    },
    {
      id: "wk-4",
      name: "Shreya Bhatt",
      role: "Quality Inspector",
      initials: "SB",
      slot: "11.30 AM",
      tone: "red",
    },
  ],
};

export const HR_INITIAL_TASKS = [
  {
    id: "task-1",
    title: "Review shift roster for Production",
    time: "04:25PM",
    completed: false,
    variant: "default",
    highlighted: false,
  },
  {
    id: "task-2",
    title: "Approve monthly stock audit report",
    time: "04:25PM",
    completed: true,
    variant: "muted",
    highlighted: true,
  },
  {
    id: "task-3",
    title: "Follow up on Sales team onboarding",
    time: "04:25PM",
    completed: false,
    variant: "default",
    highlighted: false,
  },
  {
    id: "task-4",
    title: "Schedule plant safety training",
    time: "04:25PM",
    completed: false,
    variant: "default",
    highlighted: false,
  },
  {
    id: "task-5",
    title: "Review overtime logs for Line B",
    time: "04:25PM",
    completed: true,
    variant: "accent",
    highlighted: true,
  },
  {
    id: "task-6",
    title: "Verify dispatch team attendance",
    time: "04:25PM",
    completed: true,
    variant: "green",
    highlighted: true,
  },
];

export const HR_EMPLOYEE_STATUS_TABS = [
  { id: "all", label: "All" },
  { id: "present", label: "Present" },
  { id: "absent", label: "Absent" },
  { id: "suspended", label: "Suspended" },
];

export const HR_EMPLOYEE_COLUMNS = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
  { key: "department", label: "Department" },
  { key: "status", label: "Status" },
  { key: "contactNumber", label: "Contact Number" },
];

export const HR_EMPLOYEE_PERMISSIONS = [
  "Manage Users",
  "View Users",
  "Manage Orders",
  "View Orders",
  "Manage Products",
  "View Products",
  "Manage Customers",
  "View Customers",
  "Manage Billing",
  "View Billing",
  "View Invoices",
  "Manage Settings",
  "Manage Support",
];

export const HR_EMPLOYEES = [
  {
    id: "emp-1",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@funwave.in",
    initials: "RK",
    role: "Plant Manager",
    roleTone: "accent",
    department: "Production",
    status: "Present",
    joinDate: "Jan 5, 2025",
    contactNumber: "+91 98765 43210",
    permissions: [
      "Manage Users",
      "Manage Orders",
      "Manage Products",
      "Manage Billing",
      "Manage Settings",
    ],
  },
  {
    id: "emp-2",
    name: "Priya Sharma",
    email: "priya.sharma@funwave.in",
    initials: "PS",
    role: "Supervisor",
    roleTone: "neutral",
    department: "Production",
    status: "Present",
    joinDate: "Feb 12, 2025",
    contactNumber: "+91 98234 56781",
    permissions: ["View Users", "Manage Orders", "View Products", "View Orders"],
  },
  {
    id: "emp-3",
    name: "Karthik Rao",
    email: "karthik.rao@funwave.in",
    initials: "KR",
    role: "Plant Manager",
    roleTone: "accent",
    department: "Quality Control",
    status: "Present",
    joinDate: "Nov 18, 2024",
    contactNumber: "+91 97654 32109",
    permissions: [
      "Manage Users",
      "Manage Products",
      "View Orders",
      "Manage Settings",
    ],
  },
  {
    id: "emp-4",
    name: "Sneha Reddy",
    email: "sneha.reddy@funwave.in",
    initials: "SR",
    role: "Coordinator",
    roleTone: "amber",
    department: "Sales",
    status: "Present",
    joinDate: "Mar 3, 2025",
    contactNumber: "+91 99123 45678",
    permissions: ["Manage Orders", "Manage Customers", "View Invoices"],
  },
  {
    id: "emp-5",
    name: "Vikram Singh",
    email: "vikram.singh@funwave.in",
    initials: "VS",
    role: "Operator",
    roleTone: "neutral",
    department: "Stock & Inventory",
    status: "Present",
    joinDate: "Apr 20, 2024",
    contactNumber: "+91 98456 78901",
    permissions: ["View Products", "View Orders"],
  },
  {
    id: "emp-6",
    name: "Meera Joshi",
    email: "meera.joshi@funwave.in",
    initials: "MJ",
    role: "Supervisor",
    roleTone: "neutral",
    department: "Quality Control",
    status: "Present",
    joinDate: "Jun 14, 2024",
    contactNumber: "+91 97321 65498",
    permissions: ["View Users", "Manage Products", "Manage Support"],
  },
  {
    id: "emp-7",
    name: "Aditya Patel",
    email: "aditya.patel@funwave.in",
    initials: "AP",
    role: "Operator",
    roleTone: "neutral",
    department: "Dispatch & Logistics",
    status: "Absent",
    joinDate: "Aug 9, 2024",
    contactNumber: "+91 98987 65432",
    permissions: ["View Orders", "View Customers"],
  },
  {
    id: "emp-8",
    name: "Divya Menon",
    email: "divya.menon@funwave.in",
    initials: "DM",
    role: "Supervisor",
    roleTone: "neutral",
    department: "Maintenance",
    status: "Present",
    joinDate: "Sep 22, 2024",
    contactNumber: "+91 96543 21087",
    permissions: ["View Users", "View Products", "Manage Support"],
  },
  {
    id: "emp-9",
    name: "Manoj Tiwari",
    email: "manoj.tiwari@funwave.in",
    initials: "MT",
    role: "Coordinator",
    roleTone: "amber",
    department: "Stock & Inventory",
    status: "Suspended",
    joinDate: "Oct 1, 2024",
    contactNumber: "+91 99876 12345",
    permissions: ["View Products"],
  },
  {
    id: "emp-10",
    name: "Neha Agarwal",
    email: "neha.agarwal@funwave.in",
    initials: "NA",
    role: "Plant Manager",
    roleTone: "accent",
    department: "Sales",
    status: "Present",
    joinDate: "Dec 11, 2024",
    contactNumber: "+91 98111 22334",
    permissions: [
      "Manage Users",
      "Manage Orders",
      "Manage Customers",
      "Manage Billing",
      "View Invoices",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Overview Dashboard                                                         */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/* Commerce (Orders & Products)                                               */
/* -------------------------------------------------------------------------- */

export const NEW_ORDER_INITIAL_FORM = {
  customerName: "",
  customerEmail: "",
  productName: "",
  amount: "",
  status: "Pending",
};

export const ORDER_STATUSES = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export const NEW_PRODUCT_INITIAL_FORM = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  status: "Draft",
};

export const PRODUCT_CATEGORIES = [
  "Templates",
  "Plans",
  "Licenses",
  "Modules",
];

export const PRODUCT_STATUS_TABS = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "draft", label: "Draft" },
  { id: "archived", label: "Archived" },
];

export const PRODUCT_STATUS_STYLES = {
  Active: {
    background: "color-mix(in srgb, #22c55e 16%, transparent)",
    color: "#4ade80",
  },
  Draft: {
    background: "color-mix(in srgb, #f59e0b 16%, transparent)",
    color: "#fbbf24",
  },
  Archived: {
    background: "color-mix(in srgb, #94a3b8 16%, transparent)",
    color: "#94a3b8",
  },
};

export const PRODUCTS = [];

/* -------------------------------------------------------------------------- */
/* Notifications                                                              */
/* -------------------------------------------------------------------------- */

export const NOTIFICATIONS = [
  {
    id: "n-1",
    title: "New order received",
    detail: "Emma Wilson placed order #4521 for $299",
    time: "2 min ago",
    icon: "cart",
    color: "#0099f5",
    unread: true,
  },
  {
    id: "n-2",
    title: "Payment processed",
    detail: "Payment of $1,499 from Sofia Garcia confirmed",
    time: "15 min ago",
    icon: "card",
    color: "#009294",
    unread: true,
  },
  {
    id: "n-3",
    title: "New review",
    detail: 'James Chen left a 5-star review: "Amazing!"',
    time: "1 hour ago",
    icon: "star",
    color: "#d48e00",
    unread: true,
  },
  {
    id: "n-4",
    title: "Order shipped",
    detail: "Order #4518 has been shipped to customer",
    time: "2 hours ago",
    icon: "truck",
    color: "#a95cbb",
    unread: false,
  },
  {
    id: "n-5",
    title: "New customer",
    detail: "Alex Rivera created a new account",
    time: "3 hours ago",
    icon: "user",
    color: "#22c55e",
    unread: true,
  },
  {
    id: "n-6",
    title: "Inventory low",
    detail: "Pro Dashboard License stock is below 10 units",
    time: "5 hours ago",
    icon: "cart",
    color: "#ef4444",
    unread: false,
  },
  {
    id: "n-7",
    title: "Support reply needed",
    detail: "Ticket #4582 from Maya Patel is awaiting response",
    time: "Yesterday",
    icon: "user",
    color: "#6366f1",
    unread: true,
  },
];

/* -------------------------------------------------------------------------- */
/* Customise Drawer                                                           */
/* -------------------------------------------------------------------------- */

export const CUSTOMISE_THEMES = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "system", label: "System" },
];

export const CUSTOMISE_COLORS = [
  {
    id: "emerald",
    label: "Emerald",
    swatch: "#10b981",
    hover: "#059669",
    soft: "#d1fae5",
    softFg: "#065f46",
  },
  {
    id: "blue",
    label: "Blue",
    swatch: "#0099f5",
    hover: "#0082dd",
    soft: "#dbeafe",
    softFg: "#0b4f8a",
  },
  {
    id: "violet",
    label: "Violet",
    swatch: "#8b5cf6",
    hover: "#7c3aed",
    soft: "#ede9fe",
    softFg: "#5b21b6",
  },
  {
    id: "rose",
    label: "Rose",
    swatch: "#f43f5e",
    hover: "#e11d48",
    soft: "#ffe4e6",
    softFg: "#9f1239",
  },
  {
    id: "orange",
    label: "Orange",
    swatch: "#f97316",
    hover: "#ea580c",
    soft: "#ffedd5",
    softFg: "#9a3412",
  },
  {
    id: "slate",
    label: "Slate",
    swatch: "#64748b",
    hover: "#475569",
    soft: "#e2e8f0",
    softFg: "#334155",
  },
];

export const CUSTOMISE_DENSITIES = [
  { id: "compact", label: "Compact" },
  { id: "comfortable", label: "Comfortable" },
  { id: "spacious", label: "Spacious" },
];

export const CUSTOMISE_LAYOUTS = [
  { id: "sidebar", label: "Sidebar" },
  { id: "mini", label: "Mini" },
  { id: "compact", label: "Compact" },
  { id: "floating", label: "Floating" },
  { id: "topnav", label: "Top nav" },
  { id: "hybrid", label: "Hybrid" },
];

export const CUSTOMISE_CONTAINERS = [
  { id: "fluid", label: "Fluid" },
  { id: "boxed", label: "Boxed" },
];

export const CUSTOMISE_DIRECTIONS = [
  { id: "ltr", label: "LTR" },
  { id: "rtl", label: "RTL" },
];

export const CUSTOMISE_DEFAULTS = {
  isOpen: false,
  theme: "dark",
  color: "blue",
  density: "comfortable",
  layout: "sidebar",
  container: "fluid",
  direction: "ltr",
};

export const CUSTOMISE_COLOR_IDS = CUSTOMISE_COLORS.map((color) => color.id);

export function getCustomiseColor(colorId) {
  return (
    CUSTOMISE_COLORS.find((color) => color.id === colorId) ||
    CUSTOMISE_COLORS.find((color) => color.id === CUSTOMISE_DEFAULTS.color)
  );
}
