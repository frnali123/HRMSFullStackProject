export interface EmployeeDashboardData {
  personalDetails: {
    fullName: string;
    jobRole: string;
    department: string;
    employeeId: string;
    email: string;
    phoneNumber: string;
    joiningDate: string;
    fatherName: string;
    emergencyContact: string;
    address: string;
  };
  attendanceSummary: {
    presentDays: number;
    leaveDays: number;
    totalWorkingDays: number;
    holidays: number;
    absentDays: number;
    todaysStatus: string | null;
    totalHoursToday: string | null;
  };
  last7DaysAttendance: {
    day: string;
    punchIn: string;
    punchOut: string;
    hours: number;
  }[];
  leaveBalance: {
    currentMonthAvailable: number;
    carriedForward: number;
    totalUsable: number;
    leavesTakenThisMonth: number;
    balanceLeft: number;
  };
  salarySummary: {
    basicSalary: number;
    allowances: number;
    deductions: number;
    netSalary: number;
  };
  upcomingEvents: any[];
  employeeDocuments: {
    tenthPassCertificate: string;
    twelfthPassCertificate: string;
    graduationCertificate: string;
  }[];
}
