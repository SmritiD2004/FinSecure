export interface UserData {
  id: string;
  name: string;
  riskScore: number;
  intent: "Malicious" | "Suspicious" | "Normal";
  department: string;
  role: string;
  cohort: string;
  action: string;
  avatar: string;
}

export const mockUsers: UserData[] = [
  { id: "USR-001", name: "Rajiv Mehta", riskScore: 89, intent: "Malicious", department: "Retail Banking", role: "Senior Analyst", cohort: "Cluster B", action: "Restrict", avatar: "RM" },
  { id: "USR-002", name: "Priya Sharma", riskScore: 72, intent: "Suspicious", department: "IT Operations", role: "System Admin", cohort: "Cluster A", action: "Investigate", avatar: "PS" },
  { id: "USR-003", name: "Sanjay Patel", riskScore: 65, intent: "Suspicious", department: "Compliance", role: "Compliance Officer", cohort: "Cluster C", action: "Monitor", avatar: "SP" },
  { id: "USR-004", name: "Vikram Singh", riskScore: 58, intent: "Suspicious", department: "Treasury", role: "Portfolio Manager", cohort: "Cluster A", action: "Monitor", avatar: "VS" },
  { id: "USR-005", name: "Ananya Roy", riskScore: 45, intent: "Normal", department: "HR", role: "HR Manager", cohort: "Cluster D", action: "None", avatar: "AR" },
  { id: "USR-006", name: "Deepak Gupta", riskScore: 91, intent: "Malicious", department: "Loans", role: "Credit Analyst", cohort: "Cluster B", action: "Restrict", avatar: "DG" },
  { id: "USR-007", name: "Kavita Nair", riskScore: 38, intent: "Normal", department: "Finance", role: "Financial Analyst", cohort: "Cluster C", action: "None", avatar: "KN" },
  { id: "USR-008", name: "Amit Sharma", riskScore: 77, intent: "Suspicious", department: "IT Operations", role: "Network Engineer", cohort: "Cluster A", action: "Investigate", avatar: "AS" },
  { id: "USR-009", name: "Sunita Verma", riskScore: 22, intent: "Normal", department: "Customer Service", role: "Relationship Manager", cohort: "Cluster D", action: "None", avatar: "SV" },
  { id: "USR-010", name: "Rahul Kumar", riskScore: 83, intent: "Malicious", department: "Risk Management", role: "Risk Analyst", cohort: "Cluster B", action: "Restrict", avatar: "RK" },
  { id: "USR-011", name: "Neha Joshi", riskScore: 15, intent: "Normal", department: "Marketing", role: "Marketing Executive", cohort: "Cluster E", action: "None", avatar: "NJ" },
  { id: "USR-012", name: "Arun Menon", riskScore: 69, intent: "Suspicious", department: "Digital Banking", role: "Product Manager", cohort: "Cluster A", action: "Investigate", avatar: "AM" },
  { id: "USR-013", name: "Pooja Singh", riskScore: 33, intent: "Normal", department: "Operations", role: "Operations Analyst", cohort: "Cluster C", action: "None", avatar: "PS" },
  { id: "USR-014", name: "Karan Malhotra", riskScore: 86, intent: "Malicious", department: "Retail Banking", role: "Branch Manager", cohort: "Cluster B", action: "Restrict", avatar: "KM" },
  { id: "USR-015", name: "Meena Iyer", riskScore: 55, intent: "Suspicious", department: "Compliance", role: "Internal Auditor", cohort: "Cluster C", action: "Monitor", avatar: "MI" },
];

export const riskEvolutionData = Array.from({ length: 24 }).map((_, i) => ({
  time: `${i.toString().padStart(2, '0')}:00`,
  risk: Math.floor(30 + Math.random() * 40 + (i > 18 ? 20 : 0)) // Spike towards end
}));

export const getRiskColor = (score: number) => {
  if (score >= 67) return "text-destructive bg-destructive/10 border-destructive/20";
  if (score >= 34) return "text-warning bg-warning/10 border-warning/20";
  return "text-success bg-success/10 border-success/20";
};

export const getStatusColor = (intent: string) => {
  switch(intent) {
    case "Malicious": return "bg-destructive text-destructive-foreground";
    case "Suspicious": return "bg-warning text-warning-foreground";
    case "Normal": return "bg-success text-success-foreground";
    default: return "bg-muted text-muted-foreground";
  }
};
