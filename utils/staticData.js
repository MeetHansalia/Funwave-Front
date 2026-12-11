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
