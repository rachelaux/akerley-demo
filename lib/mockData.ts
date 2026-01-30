// Mock data for Spectra Electrical Construction app

export interface Employee {
  id: string;
  name: string;
  role: 'foreman' | 'contractor' | 'pm' | 'owner';
  hourlyRate: number;
}

export interface Job {
  id: string;
  name: string;
  number: string;
  client: string;
  budget: number;
  type: 'T&M' | 'Fixed Price';
  status: 'active' | 'completed' | 'on-hold';
}

export interface TimeEntry {
  id: string;
  employeeId: string;
  jobId: string;
  date: string;
  hours: number;
  approved: boolean;
  submittedBy: string;
}

export interface Expense {
  id: string;
  employeeId: string;
  jobId: string;
  date: string;
  amount: number;
  category: string;
  description: string;
  approved: boolean;
  receipt?: string;
}

export interface TMTicket {
  id: string;
  jobId: string;
  date: string;
  submittedBy: string;
  laborHours: number;
  materials: Array<{
    item: string;
    quantity: number;
    cost: number;
  }>;
  notes: string;
  signedBy?: string;
  signature?: string;
  approved: boolean;
}

// Mock employees
export const mockEmployees: Employee[] = [
  { id: 'e1', name: 'John Smith', role: 'foreman', hourlyRate: 45 },
  { id: 'e2', name: 'Mike Johnson', role: 'contractor', hourlyRate: 38 },
  { id: 'e3', name: 'Sarah Williams', role: 'contractor', hourlyRate: 38 },
  { id: 'e4', name: 'Tom Davis', role: 'foreman', hourlyRate: 45 },
  { id: 'e5', name: 'Lisa Brown', role: 'pm', hourlyRate: 65 },
  { id: 'e6', name: 'Robert Miller', role: 'owner', hourlyRate: 75 },
];

// Mock jobs
export const mockJobs: Job[] = [
  {
    id: 'j1',
    name: 'West Chester Office Building',
    number: 'SP-2024-001',
    client: 'Chester Properties LLC',
    budget: 125000,
    type: 'Fixed Price',
    status: 'active',
  },
  {
    id: 'j2',
    name: 'Downingtown Warehouse Expansion',
    number: 'SP-2024-002',
    client: 'Industrial Holdings Inc',
    budget: 87500,
    type: 'T&M',
    status: 'active',
  },
  {
    id: 'j3',
    name: 'Malvern Retail Complex',
    number: 'SP-2024-003',
    client: 'Main Street Development',
    budget: 215000,
    type: 'Fixed Price',
    status: 'active',
  },
  {
    id: 'j4',
    name: 'Exton Medical Center',
    number: 'SP-2023-045',
    client: 'Healthcare Realty Trust',
    budget: 165000,
    type: 'T&M',
    status: 'completed',
  },
];

// Mock time entries
export const mockTimeEntries: TimeEntry[] = [
  {
    id: 't1',
    employeeId: 'e1',
    jobId: 'j1',
    date: '2024-12-15',
    hours: 8,
    approved: true,
    submittedBy: 'e1',
  },
  {
    id: 't2',
    employeeId: 'e2',
    jobId: 'j1',
    date: '2024-12-15',
    hours: 8,
    approved: true,
    submittedBy: 'e1',
  },
  {
    id: 't3',
    employeeId: 'e3',
    jobId: 'j2',
    date: '2024-12-16',
    hours: 7.5,
    approved: false,
    submittedBy: 'e4',
  },
  {
    id: 't4',
    employeeId: 'e4',
    jobId: 'j2',
    date: '2024-12-16',
    hours: 8,
    approved: false,
    submittedBy: 'e4',
  },
];

// Mock expenses
export const mockExpenses: Expense[] = [
  {
    id: 'ex1',
    employeeId: 'e2',
    jobId: 'j1',
    date: '2024-12-14',
    amount: 45.99,
    category: 'Tools',
    description: 'Wire strippers and connectors',
    approved: true,
  },
  {
    id: 'ex2',
    employeeId: 'e3',
    jobId: 'j2',
    date: '2024-12-15',
    amount: 125.50,
    category: 'Materials',
    description: 'Conduit and fittings',
    approved: false,
  },
  {
    id: 'ex3',
    employeeId: 'e1',
    jobId: 'j1',
    date: '2024-12-16',
    amount: 28.00,
    category: 'Fuel',
    description: 'Mileage to site',
    approved: false,
  },
];

// Mock T&M tickets
export const mockTMTickets: TMTicket[] = [
  {
    id: 'tm1',
    jobId: 'j2',
    date: '2024-12-14',
    submittedBy: 'e4',
    laborHours: 16,
    materials: [
      { item: '12-2 Romex Wire (250ft)', quantity: 2, cost: 89.99 },
      { item: 'Junction Boxes', quantity: 12, cost: 3.50 },
      { item: 'Wire Nuts (Assorted)', quantity: 1, cost: 15.99 },
    ],
    notes: 'Additional wiring needed for server room expansion',
    signedBy: 'Mike Stevens - Facilities Manager',
    signature: 'data:image/png;base64,mockSignature',
    approved: true,
  },
  {
    id: 'tm2',
    jobId: 'j2',
    date: '2024-12-16',
    submittedBy: 'e4',
    laborHours: 8,
    materials: [
      { item: 'LED Panel Lights', quantity: 6, cost: 45.00 },
      { item: 'Light Switches', quantity: 4, cost: 12.99 },
    ],
    notes: 'Lighting upgrades as per client request',
    approved: false,
  },
];

// Helper functions
export const getEmployeeName = (id: string) => {
  return mockEmployees.find(e => e.id === id)?.name || 'Unknown';
};

export const getJobName = (id: string) => {
  return mockJobs.find(j => j.id === id)?.name || 'Unknown Job';
};

export const getJobNumber = (id: string) => {
  return mockJobs.find(j => j.id === id)?.number || 'N/A';
};

export const calculateJobCosts = (jobId: string) => {
  const timeEntries = mockTimeEntries.filter(t => t.jobId === jobId);
  const expenses = mockExpenses.filter(e => e.jobId === jobId);
  const tmTickets = mockTMTickets.filter(t => t.jobId === jobId);

  const laborCost = timeEntries.reduce((sum, entry) => {
    const employee = mockEmployees.find(e => e.id === entry.employeeId);
    return sum + (entry.hours * (employee?.hourlyRate || 0));
  }, 0);

  const expenseCost = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const materialCost = tmTickets.reduce((sum, ticket) => {
    return sum + ticket.materials.reduce((matSum, mat) => matSum + (mat.quantity * mat.cost), 0);
  }, 0);

  return {
    labor: laborCost,
    expenses: expenseCost,
    materials: materialCost,
    total: laborCost + expenseCost + materialCost,
  };
};
