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

export const HR_LEAVE_PAGE_STATS = [
  {
    id: "today-presents",
    value: "1192",
    total: "1206",
    label: "Today Presents",
    percent: 99,
    tone: "accent",
  },
  {
    id: "planned-leaves",
    value: "128",
    total: "1206",
    label: "Planned Leaves",
    percent: 11,
    tone: "rose",
  },
  {
    id: "unplanned-leaves",
    value: "12",
    total: "1206",
    label: "Unplanned Leaves",
    percent: 1,
    tone: "cyan",
  },
  {
    id: "pending-requests",
    value: "50",
    total: "70",
    label: "Pending Requests",
    percent: 71,
    tone: "amber",
  },
];

export const HR_LEAVE_PAGE_YEARS = ["2024", "2023", "2022"];

export const HR_LEAVE_PAGE_STATUS_OPTIONS = [
  "New",
  "Approved",
  "Pending",
  "Rejected",
];

export const HR_LEAVE_PAGE_COLUMNS = [
  { key: "name", label: "Name" },
  { key: "leaveType", label: "Leave Type" },
  { key: "department", label: "Department" },
  { key: "days", label: "Days" },
  { key: "start", label: "Start" },
  { key: "end", label: "End" },
  { key: "status", label: "Status" },
];

export const HR_LEAVE_PAGE_ROWS = [
  {
    id: "leave-page-1",
    name: "Rohan Kapoor",
    initials: "RK",
    leaveType: "Casual Leave",
    leaveTone: "green",
    department: "Production",
    days: "4 Days",
    start: "27 July 2024",
    end: "30 July 2024",
    status: "Approved",
    year: "2024",
  },
  {
    id: "leave-page-2",
    name: "Sneha Reddy",
    initials: "SR",
    leaveType: "Casual Leave",
    leaveTone: "green",
    department: "Sales",
    days: "1st Half Day",
    start: "03 July 2024",
    end: "03 July 2024",
    status: "New",
    year: "2024",
  },
  {
    id: "leave-page-3",
    name: "Vikram Singh",
    initials: "VS",
    leaveType: "Sick Leave",
    leaveTone: "amber",
    department: "Stock & Inventory",
    days: "2nd Half Day",
    start: "05 June 2024",
    end: "05 June 2024",
    status: "Rejected",
    year: "2024",
  },
  {
    id: "leave-page-4",
    name: "Meera Joshi",
    initials: "MJ",
    leaveType: "Casual Leave",
    leaveTone: "green",
    department: "Quality Control",
    days: "2 Days",
    start: "12 July 2024",
    end: "13 July 2024",
    status: "Approved",
    year: "2024",
  },
  {
    id: "leave-page-5",
    name: "Aditya Patel",
    initials: "AP",
    leaveType: "Earned Leave",
    leaveTone: "cyan",
    department: "Dispatch & Logistics",
    days: "4 Days",
    start: "27 July 2024",
    end: "30 July 2024",
    status: "Pending",
    year: "2024",
  },
  {
    id: "leave-page-6",
    name: "Divya Menon",
    initials: "DM",
    leaveType: "Casual Leave",
    leaveTone: "green",
    department: "Maintenance",
    days: "2nd Half Day",
    start: "27 July 2024",
    end: "27 July 2024",
    status: "Approved",
    year: "2024",
  },
  {
    id: "leave-page-7",
    name: "Ananya Iyer",
    initials: "AI",
    leaveType: "Maternity Leave",
    leaveTone: "muted",
    department: "HR Team",
    days: "30 Days",
    start: "01 Aug 2024",
    end: "30 Aug 2024",
    status: "Approved",
    year: "2024",
  },
  {
    id: "leave-page-8",
    name: "Priya Sharma",
    initials: "PS",
    leaveType: "Casual Leave",
    leaveTone: "green",
    department: "Production",
    days: "2 Days",
    start: "15 July 2024",
    end: "16 July 2024",
    status: "New",
    year: "2024",
  },
  {
    id: "leave-page-9",
    name: "Karthik Rao",
    initials: "KR",
    leaveType: "Sick Leave",
    leaveTone: "amber",
    department: "Quality Control",
    days: "3 Days",
    start: "08 July 2024",
    end: "10 July 2024",
    status: "Pending",
    year: "2024",
  },
  {
    id: "leave-page-10",
    name: "Neha Agarwal",
    initials: "NA",
    leaveType: "Earned Leave",
    leaveTone: "cyan",
    department: "Sales",
    days: "5 Days",
    start: "20 July 2024",
    end: "24 July 2024",
    status: "Approved",
    year: "2024",
  },
  {
    id: "leave-page-11",
    name: "Faisal Khan",
    initials: "FK",
    leaveType: "Casual Leave",
    leaveTone: "green",
    department: "Dispatch & Logistics",
    days: "1 Day",
    start: "18 July 2024",
    end: "18 July 2024",
    status: "New",
    year: "2024",
  },
  {
    id: "leave-page-12",
    name: "Ramesh Iyer",
    initials: "RI",
    leaveType: "Sick Leave",
    leaveTone: "amber",
    department: "Maintenance",
    days: "2 Days",
    start: "11 June 2023",
    end: "12 June 2023",
    status: "Approved",
    year: "2023",
  },
];

export const HR_PAYROLL_STATS = [
  {
    id: "total-payroll",
    value: "₹48.2L",
    label: "Total Payroll",
    change: "+4.2%",
    direction: "up",
    tone: "accent",
  },
  {
    id: "paid-employees",
    value: "1,154",
    label: "Paid Employees",
    change: "+1.8%",
    direction: "up",
    tone: "green",
  },
  {
    id: "pending-payouts",
    value: "52",
    label: "Pending Payouts",
    change: "-3.1%",
    direction: "down",
    tone: "amber",
  },
  {
    id: "deductions",
    value: "₹6.4L",
    label: "Total Deductions",
    change: "+0.9%",
    direction: "up",
    tone: "rose",
  },
];

export const HR_PAYROLL_MONTHS = [
  "July 2024",
  "June 2024",
  "May 2024",
  "April 2024",
];

export const HR_PAYROLL_STATUS_OPTIONS = ["Paid", "Pending", "Processing", "Failed"];

export const HR_PAYROLL_STATUS_TABS = [
  { id: "all", label: "All" },
  { id: "paid", label: "Paid" },
  { id: "pending", label: "Pending" },
  { id: "processing", label: "Processing" },
];

export const HR_PAYROLL_COLUMNS = [
  { key: "name", label: "Employee" },
  { key: "department", label: "Department" },
  { key: "basic", label: "Basic" },
  { key: "allowances", label: "Allowances" },
  { key: "deductions", label: "Deductions" },
  { key: "netPay", label: "Net Pay" },
  { key: "status", label: "Status" },
];

export const parsePayrollAmount = (value) =>
  Number(String(value || "").replace(/[₹,\s]/g, "")) || 0;

export const formatPayrollAmount = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

export const getDepartmentPayrollPayouts = (rows = [], month) => {
  const monthRows = month
    ? rows.filter((row) => row.month === month)
    : rows;

  return HR_ATTENDANCE_DEPARTMENTS.map((department) => {
    const departmentRows = monthRows.filter(
      (row) => row.department === department.name,
    );
    const totalPayout = departmentRows.reduce(
      (sum, row) => sum + parsePayrollAmount(row.netPay),
      0,
    );
    const paid = departmentRows.filter((row) => row.status === "Paid").length;
    const pending = departmentRows.filter(
      (row) => row.status === "Pending" || row.status === "Processing",
    ).length;
    const members = departmentRows
      .slice(0, 4)
      .map((row) => row.initials);

    return {
      ...department,
      employees: departmentRows.length,
      totalPayout,
      totalPayoutLabel: formatPayrollAmount(totalPayout),
      paid,
      pending,
      members,
    };
  }).filter((department) => department.employees > 0);
};

export const HR_PAYROLL_ROWS = [
  {
    id: "pay-1",
    name: "Rajesh Kumar",
    initials: "RK",
    department: "Production",
    basic: "₹72,000",
    allowances: "₹12,500",
    deductions: "₹8,200",
    netPay: "₹76,300",
    status: "Paid",
    month: "July 2024",
  },
  {
    id: "pay-2",
    name: "Priya Sharma",
    initials: "PS",
    department: "Production",
    basic: "₹48,000",
    allowances: "₹7,800",
    deductions: "₹5,100",
    netPay: "₹50,700",
    status: "Paid",
    month: "July 2024",
  },
  {
    id: "pay-3",
    name: "Sneha Reddy",
    initials: "SR",
    department: "Sales",
    basic: "₹55,000",
    allowances: "₹9,200",
    deductions: "₹6,400",
    netPay: "₹57,800",
    status: "Processing",
    month: "July 2024",
  },
  {
    id: "pay-4",
    name: "Neha Agarwal",
    initials: "NA",
    department: "Sales",
    basic: "₹68,000",
    allowances: "₹11,000",
    deductions: "₹7,600",
    netPay: "₹71,400",
    status: "Paid",
    month: "July 2024",
  },
  {
    id: "pay-5",
    name: "Vikram Singh",
    initials: "VS",
    department: "Stock & Inventory",
    basic: "₹36,000",
    allowances: "₹4,500",
    deductions: "₹3,200",
    netPay: "₹37,300",
    status: "Pending",
    month: "July 2024",
  },
  {
    id: "pay-6",
    name: "Lakshmi Pillai",
    initials: "LP",
    department: "Stock & Inventory",
    basic: "₹42,000",
    allowances: "₹5,800",
    deductions: "₹4,100",
    netPay: "₹43,700",
    status: "Paid",
    month: "July 2024",
  },
  {
    id: "pay-7",
    name: "Karthik Rao",
    initials: "KR",
    department: "Quality Control",
    basic: "₹70,000",
    allowances: "₹10,500",
    deductions: "₹7,900",
    netPay: "₹72,600",
    status: "Paid",
    month: "July 2024",
  },
  {
    id: "pay-8",
    name: "Meera Joshi",
    initials: "MJ",
    department: "Quality Control",
    basic: "₹46,000",
    allowances: "₹6,200",
    deductions: "₹4,800",
    netPay: "₹47,400",
    status: "Failed",
    month: "July 2024",
  },
  {
    id: "pay-9",
    name: "Faisal Khan",
    initials: "FK",
    department: "Dispatch & Logistics",
    basic: "₹52,000",
    allowances: "₹8,100",
    deductions: "₹5,700",
    netPay: "₹54,400",
    status: "Processing",
    month: "July 2024",
  },
  {
    id: "pay-10",
    name: "Aditya Patel",
    initials: "AP",
    department: "Dispatch & Logistics",
    basic: "₹34,000",
    allowances: "₹3,900",
    deductions: "₹2,800",
    netPay: "₹35,100",
    status: "Pending",
    month: "July 2024",
  },
  {
    id: "pay-11",
    name: "Divya Menon",
    initials: "DM",
    department: "Maintenance",
    basic: "₹44,000",
    allowances: "₹5,400",
    deductions: "₹3,900",
    netPay: "₹45,500",
    status: "Paid",
    month: "July 2024",
  },
  {
    id: "pay-12",
    name: "Ananya Iyer",
    initials: "AI",
    department: "HR Team",
    basic: "₹75,000",
    allowances: "₹13,200",
    deductions: "₹9,100",
    netPay: "₹79,100",
    status: "Paid",
    month: "July 2024",
  },
  {
    id: "pay-13",
    name: "Rohit Desai",
    initials: "RD",
    department: "HR Team",
    basic: "₹50,000",
    allowances: "₹7,000",
    deductions: "₹5,200",
    netPay: "₹51,800",
    status: "Pending",
    month: "July 2024",
  },
  {
    id: "pay-14",
    name: "Ramesh Iyer",
    initials: "RI",
    department: "Maintenance",
    basic: "₹58,000",
    allowances: "₹8,600",
    deductions: "₹6,100",
    netPay: "₹60,500",
    status: "Paid",
    month: "June 2024",
  },
  {
    id: "pay-15",
    name: "Sanjay Malhotra",
    initials: "SM",
    department: "Stock & Inventory",
    basic: "₹61,000",
    allowances: "₹9,400",
    deductions: "₹6,800",
    netPay: "₹63,600",
    status: "Paid",
    month: "June 2024",
  },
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
  {
    id: "hr-team",
    name: "HR Team",
    count: "11",
    members: ["AI", "RD", "KN"],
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
  { id: "year", label: "Year" },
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
  year: [
    { label: "Jan", oneTime: 62, late: 16, absent: 22 },
    { label: "Feb", oneTime: 54, late: 18, absent: 28 },
    { label: "Mar", oneTime: 68, late: 14, absent: 18 },
    { label: "Apr", oneTime: 48, late: 20, absent: 32 },
    { label: "May", oneTime: 64, late: 15, absent: 21 },
    { label: "Jun", oneTime: 52, late: 18, absent: 30 },
    { label: "Jul", oneTime: 70, late: 13, absent: 17 },
    { label: "Aug", oneTime: 55, late: 19, absent: 26 },
    { label: "Sep", oneTime: 72, late: 12, absent: 16 },
    { label: "Oct", oneTime: 46, late: 22, absent: 32 },
    { label: "Nov", oneTime: 66, late: 15, absent: 19 },
    { label: "Dec", oneTime: 54, late: 18, absent: 28 },
  ],
};

export const HR_EMPLOYEE_TYPE_TOTAL = 1000;

export const HR_EMPLOYEE_TYPES = [
  {
    id: "onsite",
    label: "Onsite",
    value: 800,
    color: "var(--accent)",
  },
  {
    id: "remote",
    label: "Remote",
    value: 105,
    color: "#f97316",
  },
  {
    id: "hybrid",
    label: "Hybrid",
    value: 301,
    color: "#38bdf8",
  },
];

export const HR_ATTENDANCE_DEPARTMENTS = [
  {
    id: "production",
    name: "Production",
    tone: "accent",
  },
  {
    id: "sales",
    name: "Sales",
    tone: "amber",
  },
  {
    id: "stock",
    name: "Stock & Inventory",
    tone: "cyan",
  },
  {
    id: "quality-control",
    name: "Quality Control",
    tone: "green",
  },
  {
    id: "dispatch",
    name: "Dispatch & Logistics",
    tone: "orange",
  },
  {
    id: "maintenance",
    name: "Maintenance",
    tone: "violet",
  },
  {
    id: "hr-team",
    name: "HR Team",
    tone: "rose",
  },
];

export const getDepartmentAttendanceStats = (employees = []) => {
  return employees.reduce(
    (stats, employee) => {
      if (employee.status === "Present") stats.present += 1;
      else if (employee.status === "Late") stats.late += 1;
      else stats.absent += 1;
      return stats;
    },
    { present: 0, late: 0, absent: 0 },
  );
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
  { id: "late", label: "Late" },
  { id: "absent", label: "Absent" },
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
  // Production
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
    id: "emp-14",
    name: "Amit Verma",
    email: "amit.verma@funwave.in",
    initials: "AV",
    role: "Machine Operator",
    roleTone: "neutral",
    department: "Production",
    status: "Present",
    joinDate: "Mar 18, 2024",
    contactNumber: "+91 98001 11220",
    permissions: ["View Products", "View Orders"],
  },
  {
    id: "emp-15",
    name: "Sunita Devi",
    email: "sunita.devi@funwave.in",
    initials: "SD",
    role: "Shift Lead",
    roleTone: "amber",
    department: "Production",
    status: "Late",
    joinDate: "Jun 2, 2024",
    contactNumber: "+91 98001 11221",
    permissions: ["View Users", "Manage Orders", "View Products"],
  },
  {
    id: "emp-16",
    name: "Imran Sheikh",
    email: "imran.sheikh@funwave.in",
    initials: "IS",
    role: "Operator",
    roleTone: "neutral",
    department: "Production",
    status: "Present",
    joinDate: "Aug 14, 2024",
    contactNumber: "+91 98001 11222",
    permissions: ["View Products"],
  },
  {
    id: "emp-17",
    name: "Farhan Ali",
    email: "farhan.ali@funwave.in",
    initials: "FA",
    role: "Technician",
    roleTone: "neutral",
    department: "Production",
    status: "Absent",
    joinDate: "Oct 9, 2024",
    contactNumber: "+91 98001 11223",
    permissions: ["View Products", "Manage Support"],
  },

  // Sales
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
    id: "emp-10",
    name: "Neha Agarwal",
    email: "neha.agarwal@funwave.in",
    initials: "NA",
    role: "Sales Manager",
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
  {
    id: "emp-18",
    name: "Arjun Mehta",
    email: "arjun.mehta@funwave.in",
    initials: "AM",
    role: "Sales Executive",
    roleTone: "neutral",
    department: "Sales",
    status: "Present",
    joinDate: "Jan 22, 2025",
    contactNumber: "+91 98002 22330",
    permissions: ["Manage Orders", "View Customers", "View Invoices"],
  },
  {
    id: "emp-19",
    name: "Pooja Gupta",
    email: "pooja.gupta@funwave.in",
    initials: "PG",
    role: "Account Manager",
    roleTone: "amber",
    department: "Sales",
    status: "Late",
    joinDate: "Apr 7, 2024",
    contactNumber: "+91 98002 22331",
    permissions: ["Manage Customers", "Manage Billing", "View Invoices"],
  },
  {
    id: "emp-20",
    name: "Rahul Verma",
    email: "rahul.verma@funwave.in",
    initials: "RV",
    role: "Sales Executive",
    roleTone: "neutral",
    department: "Sales",
    status: "Absent",
    joinDate: "Sep 16, 2024",
    contactNumber: "+91 98002 22332",
    permissions: ["View Orders", "View Customers"],
  },

  // Stock & Inventory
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
    id: "emp-9",
    name: "Manoj Tiwari",
    email: "manoj.tiwari@funwave.in",
    initials: "MT",
    role: "Coordinator",
    roleTone: "amber",
    department: "Stock & Inventory",
    status: "Late",
    joinDate: "Oct 1, 2024",
    contactNumber: "+91 99876 12345",
    permissions: ["View Products"],
  },
  {
    id: "emp-21",
    name: "Lakshmi Pillai",
    email: "lakshmi.pillai@funwave.in",
    initials: "LP",
    role: "Stock Controller",
    roleTone: "neutral",
    department: "Stock & Inventory",
    status: "Present",
    joinDate: "Feb 28, 2024",
    contactNumber: "+91 98003 33440",
    permissions: ["Manage Products", "View Orders"],
  },
  {
    id: "emp-22",
    name: "Sanjay Malhotra",
    email: "sanjay.malhotra@funwave.in",
    initials: "SM",
    role: "Warehouse Lead",
    roleTone: "accent",
    department: "Stock & Inventory",
    status: "Present",
    joinDate: "May 11, 2024",
    contactNumber: "+91 98003 33441",
    permissions: ["Manage Products", "Manage Orders", "View Users"],
  },
  {
    id: "emp-23",
    name: "Geeta Rao",
    email: "geeta.rao@funwave.in",
    initials: "GR",
    role: "Inventory Clerk",
    roleTone: "neutral",
    department: "Stock & Inventory",
    status: "Absent",
    joinDate: "Nov 3, 2024",
    contactNumber: "+91 98003 33442",
    permissions: ["View Products"],
  },

  // Quality Control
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
    id: "emp-6",
    name: "Meera Joshi",
    email: "meera.joshi@funwave.in",
    initials: "MJ",
    role: "Supervisor",
    roleTone: "neutral",
    department: "Quality Control",
    status: "Late",
    joinDate: "Jun 14, 2024",
    contactNumber: "+91 97321 65498",
    permissions: ["View Users", "Manage Products", "Manage Support"],
  },
  {
    id: "emp-24",
    name: "Nisha Kapoor",
    email: "nisha.kapoor@funwave.in",
    initials: "NK",
    role: "Quality Analyst",
    roleTone: "amber",
    department: "Quality Control",
    status: "Present",
    joinDate: "Jan 9, 2025",
    contactNumber: "+91 98004 44550",
    permissions: ["Manage Products", "View Orders"],
  },
  {
    id: "emp-25",
    name: "Harish Patel",
    email: "harish.patel@funwave.in",
    initials: "HP",
    role: "Inspector",
    roleTone: "neutral",
    department: "Quality Control",
    status: "Present",
    joinDate: "Jul 27, 2024",
    contactNumber: "+91 98004 44551",
    permissions: ["View Products"],
  },
  {
    id: "emp-26",
    name: "Ritu Saxena",
    email: "ritu.saxena@funwave.in",
    initials: "RS",
    role: "Lab Technician",
    roleTone: "neutral",
    department: "Quality Control",
    status: "Absent",
    joinDate: "Sep 5, 2024",
    contactNumber: "+91 98004 44552",
    permissions: ["View Products", "Manage Support"],
  },

  // Dispatch & Logistics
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
    id: "emp-27",
    name: "Faisal Khan",
    email: "faisal.khan@funwave.in",
    initials: "FK",
    role: "Dispatch Lead",
    roleTone: "accent",
    department: "Dispatch & Logistics",
    status: "Present",
    joinDate: "Mar 12, 2024",
    contactNumber: "+91 98005 55660",
    permissions: ["Manage Orders", "View Customers", "View Users"],
  },
  {
    id: "emp-28",
    name: "Anita Bose",
    email: "anita.bose@funwave.in",
    initials: "AB",
    role: "Logistics Coordinator",
    roleTone: "amber",
    department: "Dispatch & Logistics",
    status: "Present",
    joinDate: "May 30, 2024",
    contactNumber: "+91 98005 55661",
    permissions: ["Manage Orders", "View Customers"],
  },
  {
    id: "emp-29",
    name: "Deepak Yadav",
    email: "deepak.yadav@funwave.in",
    initials: "DY",
    role: "Driver Supervisor",
    roleTone: "neutral",
    department: "Dispatch & Logistics",
    status: "Late",
    joinDate: "Aug 21, 2024",
    contactNumber: "+91 98005 55662",
    permissions: ["View Orders"],
  },
  {
    id: "emp-30",
    name: "Suresh Nair",
    email: "suresh.nair@funwave.in",
    initials: "SN",
    role: "Route Planner",
    roleTone: "neutral",
    department: "Dispatch & Logistics",
    status: "Present",
    joinDate: "Dec 2, 2024",
    contactNumber: "+91 98005 55663",
    permissions: ["View Orders", "View Customers"],
  },

  // Maintenance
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
    id: "emp-31",
    name: "Ramesh Iyer",
    email: "ramesh.iyer@funwave.in",
    initials: "RI",
    role: "Maintenance Lead",
    roleTone: "accent",
    department: "Maintenance",
    status: "Present",
    joinDate: "Feb 4, 2024",
    contactNumber: "+91 98006 66770",
    permissions: ["Manage Support", "View Products", "View Users"],
  },
  {
    id: "emp-32",
    name: "Kunal Shah",
    email: "kunal.shah@funwave.in",
    initials: "KS",
    role: "Electrician",
    roleTone: "neutral",
    department: "Maintenance",
    status: "Late",
    joinDate: "Jun 19, 2024",
    contactNumber: "+91 98006 66771",
    permissions: ["Manage Support"],
  },
  {
    id: "emp-33",
    name: "Bhavna Joshi",
    email: "bhavna.joshi@funwave.in",
    initials: "BJ",
    role: "Mechanic",
    roleTone: "neutral",
    department: "Maintenance",
    status: "Present",
    joinDate: "Oct 15, 2024",
    contactNumber: "+91 98006 66772",
    permissions: ["View Products", "Manage Support"],
  },
  {
    id: "emp-34",
    name: "Prakash Das",
    email: "prakash.das@funwave.in",
    initials: "PD",
    role: "Technician",
    roleTone: "amber",
    department: "Maintenance",
    status: "Absent",
    joinDate: "Nov 28, 2024",
    contactNumber: "+91 98006 66773",
    permissions: ["Manage Support"],
  },

  // HR Team
  {
    id: "emp-11",
    name: "Ananya Iyer",
    email: "ananya.iyer@funwave.in",
    initials: "AI",
    role: "HR Manager",
    roleTone: "accent",
    department: "HR Team",
    status: "Present",
    joinDate: "Jan 15, 2024",
    contactNumber: "+91 98701 11223",
    permissions: [
      "Manage Users",
      "View Users",
      "Manage Settings",
      "Manage Support",
    ],
  },
  {
    id: "emp-12",
    name: "Rohit Desai",
    email: "rohit.desai@funwave.in",
    initials: "RD",
    role: "Recruiter",
    roleTone: "amber",
    department: "HR Team",
    status: "Present",
    joinDate: "May 8, 2024",
    contactNumber: "+91 98222 33445",
    permissions: ["View Users", "Manage Support"],
  },
  {
    id: "emp-13",
    name: "Kavya Nair",
    email: "kavya.nair@funwave.in",
    initials: "KN",
    role: "HR Coordinator",
    roleTone: "neutral",
    department: "HR Team",
    status: "Present",
    joinDate: "Jul 21, 2024",
    contactNumber: "+91 97665 44332",
    permissions: ["View Users", "View Orders"],
  },
  {
    id: "emp-35",
    name: "Ishita Banerjee",
    email: "ishita.banerjee@funwave.in",
    initials: "IB",
    role: "Payroll Specialist",
    roleTone: "amber",
    department: "HR Team",
    status: "Late",
    joinDate: "Mar 25, 2024",
    contactNumber: "+91 98007 77880",
    permissions: ["Manage Users", "View Billing", "Manage Settings"],
  },
  {
    id: "emp-36",
    name: "Nikhil Desai",
    email: "nikhil.desai@funwave.in",
    initials: "ND",
    role: "Talent Partner",
    roleTone: "neutral",
    department: "HR Team",
    status: "Present",
    joinDate: "Aug 6, 2024",
    contactNumber: "+91 98007 77881",
    permissions: ["View Users", "Manage Support"],
  },
  {
    id: "emp-37",
    name: "Shreya Kulkarni",
    email: "shreya.kulkarni@funwave.in",
    initials: "SK",
    role: "HR Associate",
    roleTone: "neutral",
    department: "HR Team",
    status: "Absent",
    joinDate: "Oct 18, 2024",
    contactNumber: "+91 98007 77882",
    permissions: ["View Users"],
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

export const PRODUCT_CATEGORIES = ["fries", "tiki", "chess ball"];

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

export const PRODUCT_LOW_STOCK_THRESHOLD = 10;

export const PRODUCTS = [
  {
    id: "prod-1",
    name: "Wave Starter Kit",
    description: "Entry pack for new storefronts",
    category: "fries",
    status: "Active",
    stock: 48,
    price: "$49.00",
    created: "Jan 12, 2025",
    icon: "layout",
    color: "var(--accent)",
  },
  {
    id: "prod-2",
    name: "Pro Dashboard Theme",
    description: "Dark analytics theme pack",
    category: "fries",
    status: "Active",
    stock: 32,
    price: "$79.00",
    created: "Jan 18, 2025",
    icon: "layout",
    color: "#38bdf8",
  },
  {
    id: "prod-3",
    name: "Inventory Module",
    description: "Stock tracking add-on",
    category: "tiki",
    status: "Active",
    stock: 24,
    price: "$129.00",
    created: "Feb 02, 2025",
    icon: "chart",
    color: "#22c55e",
  },
  {
    id: "prod-4",
    name: "Team License",
    description: "5-seat annual license",
    category: "chess ball",
    status: "Active",
    stock: 60,
    price: "$299.00",
    created: "Feb 10, 2025",
    icon: "users",
    color: "#a78bfa",
  },
  {
    id: "prod-5",
    name: "Growth Plan",
    description: "Monthly growth subscription",
    category: "fries",
    status: "Active",
    stock: 120,
    price: "$39.00",
    created: "Feb 14, 2025",
    icon: "chart",
    color: "var(--accent)",
  },
  {
    id: "prod-6",
    name: "POS Connector",
    description: "Point of sale integration",
    category: "tiki",
    status: "Active",
    stock: 18,
    price: "$89.00",
    created: "Mar 01, 2025",
    icon: "shield",
    color: "#f59e0b",
  },
  {
    id: "prod-7",
    name: "CRM Bundle",
    description: "Customer relationship pack",
    category: "tiki",
    status: "Active",
    stock: 27,
    price: "$149.00",
    created: "Mar 08, 2025",
    icon: "users",
    color: "#38bdf8",
  },
  {
    id: "prod-8",
    name: "Storefront Kit",
    description: "Ready-to-launch store theme",
    category: "fries",
    status: "Active",
    stock: 41,
    price: "$59.00",
    created: "Mar 15, 2025",
    icon: "layout",
    color: "#22c55e",
  },
  {
    id: "prod-9",
    name: "Security Shield",
    description: "Access control module",
    category: "tiki",
    status: "Active",
    stock: 15,
    price: "$99.00",
    created: "Mar 22, 2025",
    icon: "shield",
    color: "#ef4444",
  },
  {
    id: "prod-10",
    name: "Analytics Pro",
    description: "Advanced reporting suite",
    category: "fries",
    status: "Active",
    stock: 22,
    price: "$69.00",
    created: "Apr 02, 2025",
    icon: "chart",
    color: "var(--accent)",
  },
  {
    id: "prod-11",
    name: "Enterprise License",
    description: "Unlimited seat license",
    category: "chess ball",
    status: "Active",
    stock: 14,
    price: "$999.00",
    created: "Apr 10, 2025",
    icon: "users",
    color: "#a78bfa",
  },
  {
    id: "prod-12",
    name: "Barcode Labels",
    description: "Printable inventory labels",
    category: "tiki",
    status: "Active",
    stock: 8,
    price: "$19.00",
    created: "Apr 18, 2025",
    icon: "layout",
    color: "#f59e0b",
  },
  {
    id: "prod-13",
    name: "Warehouse Pack",
    description: "Ops templates for warehouses",
    category: "fries",
    status: "Draft",
    stock: 5,
    price: "$45.00",
    created: "May 01, 2025",
    icon: "layout",
    color: "#38bdf8",
  },
  {
    id: "prod-14",
    name: "Scanner Adapter",
    description: "USB barcode scanner kit",
    category: "tiki",
    status: "Active",
    stock: 3,
    price: "$75.00",
    created: "May 09, 2025",
    icon: "shield",
    color: "#f97316",
  },
  {
    id: "prod-15",
    name: "Legacy Theme",
    description: "Archived storefront theme",
    category: "fries",
    status: "Archived",
    stock: 0,
    price: "$29.00",
    created: "May 16, 2025",
    icon: "layout",
    color: "#94a3b8",
  },
];

export const getProductStockStats = (products = []) => {
  const threshold = PRODUCT_LOW_STOCK_THRESHOLD;
  return products.reduce(
    (stats, product) => {
      const stock = Number(product.stock) || 0;
      stats.total += 1;
      if (stock <= 0) stats.outOfStock += 1;
      else if (stock <= threshold) stats.lowStock += 1;
      else stats.inStock += 1;
      return stats;
    },
    { total: 0, inStock: 0, lowStock: 0, outOfStock: 0 },
  );
};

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
