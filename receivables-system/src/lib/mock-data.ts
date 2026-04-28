export type ReceivableStatus = "Paid" | "Current" | "Due Soon" | "Overdue";

export interface StudentReceivable {
  enrollNo: string;
  studentName: string;
  grade: string;
  parentCode: string;
  totalContract: number;
  overdueBalance: number;
  status: ReceivableStatus;
}

export const mockStudents: StudentReceivable[] = [
  {
    enrollNo: "AHIS-2024-001",
    studentName: "Layla Al-Mansoori",
    grade: "Grade 10",
    parentCode: "PRT-1042",
    totalContract: 18500,
    overdueBalance: 0,
    status: "Paid",
  },
  {
    enrollNo: "AHIS-2024-002",
    studentName: "Omar El-Sayed",
    grade: "Grade 7",
    parentCode: "PRT-1058",
    totalContract: 14200,
    overdueBalance: 0,
    status: "Current",
  },
  {
    enrollNo: "AHIS-2024-003",
    studentName: "Sophia Reyes",
    grade: "Grade 12",
    parentCode: "PRT-0931",
    totalContract: 21750,
    overdueBalance: 1450,
    status: "Due Soon",
  },
  {
    enrollNo: "AHIS-2024-004",
    studentName: "Ethan Caldwell",
    grade: "Grade 5",
    parentCode: "PRT-1133",
    totalContract: 11200,
    overdueBalance: 3200,
    status: "Overdue",
  },
  {
    enrollNo: "AHIS-2024-005",
    studentName: "Aisha Rahman",
    grade: "Grade 9",
    parentCode: "PRT-0874",
    totalContract: 16400,
    overdueBalance: 0,
    status: "Current",
  },
  {
    enrollNo: "AHIS-2024-006",
    studentName: "Marco Bianchi",
    grade: "Grade 11",
    parentCode: "PRT-1002",
    totalContract: 19800,
    overdueBalance: 4950,
    status: "Overdue",
  },
  {
    enrollNo: "AHIS-2024-007",
    studentName: "Hana Tanaka",
    grade: "Grade 6",
    parentCode: "PRT-1187",
    totalContract: 12750,
    overdueBalance: 850,
    status: "Due Soon",
  },
  {
    enrollNo: "AHIS-2024-008",
    studentName: "Noah Williams",
    grade: "Grade 8",
    parentCode: "PRT-0762",
    totalContract: 15300,
    overdueBalance: 0,
    status: "Paid",
  },
  {
    enrollNo: "AHIS-2024-009",
    studentName: "Zara Hassan",
    grade: "Grade 4",
    parentCode: "PRT-1205",
    totalContract: 10800,
    overdueBalance: 0,
    status: "Current",
  },
  {
    enrollNo: "AHIS-2024-010",
    studentName: "Lucas Fernández",
    grade: "Grade 12",
    parentCode: "PRT-0918",
    totalContract: 21750,
    overdueBalance: 7250,
    status: "Overdue",
  },
];
