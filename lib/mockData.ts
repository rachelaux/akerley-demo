// Mock data for Akerley Technologies app

export interface Employee {
  id: string;
  name: string;
  role: 'owner' | 'office_manager' | 'project_manager' | 'field_staff';
  hourlyRate: number;
}

export type BillingStatus = 
  | 'not_started'
  | 'ready_for_50'
  | 'billed_50'
  | 'paid_50'
  | 'ready_for_final'
  | 'billed_final'
  | 'paid_final'
  | 'archived';

// Progress stages for visual display
export const BILLING_STAGES = [
  { key: 'not_started', label: 'Active', shortLabel: 'Active' },
  { key: 'ready_for_50', label: 'Ready for 50%', shortLabel: '50% ready' },
  { key: 'billed_50', label: '50% billed', shortLabel: '50% billed' },
  { key: 'paid_50', label: '50% paid', shortLabel: '50% paid' },
  { key: 'ready_for_final', label: 'Ready for final', shortLabel: 'Final ready' },
  { key: 'billed_final', label: 'Final billed', shortLabel: 'Final billed' },
  { key: 'paid_final', label: 'Paid in full', shortLabel: 'Paid' },
  { key: 'archived', label: 'Archived', shortLabel: 'Archived' },
] as const;

export const getBillingStageIndex = (status: BillingStatus): number => {
  return BILLING_STAGES.findIndex(s => s.key === status);
};

export interface Job {
  id: string;
  name: string;
  number: string;
  client: string;
  budget: number;
  type: 'T&M' | 'Fixed Price';
  status: 'active' | 'completed' | 'on-hold';
  billingStatus: BillingStatus;
  fieldwireUrl?: string;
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

// Mock employees for Akerley Technologies
export const mockEmployees: Employee[] = [
  { id: 'e1', name: 'Bruce Akerley', role: 'owner', hourlyRate: 85 },
  { id: 'e2', name: 'Lesley Shaw', role: 'office_manager', hourlyRate: 55 },
  { id: 'e3', name: 'Rich Frampton', role: 'project_manager', hourlyRate: 65 },
  { id: 'e4', name: 'John Smith', role: 'field_staff', hourlyRate: 45 },
];

// Mock jobs - Low voltage, nurse call, paging systems
export const mockJobs: Job[] = [
  {
    id: 'j1',
    name: 'Chester County Hospital - Nurse Call System',
    number: 'AT-2024-001',
    client: 'Chester County Health System',
    budget: 185000,
    type: 'Fixed Price',
    status: 'active',
    billingStatus: 'ready_for_50',
    fieldwireUrl: 'https://app.fieldwire.com/projects/chester-hospital',
  },
  {
    id: 'j2',
    name: 'Main Street Medical - Paging System Install',
    number: 'AT-2024-002',
    client: 'Main Street Medical Associates',
    budget: 67500,
    type: 'T&M',
    status: 'active',
    billingStatus: 'not_started',
    fieldwireUrl: 'https://app.fieldwire.com/projects/mainstreet-medical',
  },
  {
    id: 'j3',
    name: 'Exton Corporate Center - Low Voltage Cabling',
    number: 'AT-2024-003',
    client: 'Exton Properties LLC',
    budget: 125000,
    type: 'Fixed Price',
    status: 'active',
    billingStatus: 'billed_50',
    fieldwireUrl: 'https://app.fieldwire.com/projects/exton-corporate',
  },
  {
    id: 'j4',
    name: 'Valley Forge Senior Living - Nurse Call Upgrade',
    number: 'AT-2023-045',
    client: 'Senior Care Partners',
    budget: 92000,
    type: 'T&M',
    status: 'completed',
    billingStatus: 'billed_final',
    fieldwireUrl: 'https://app.fieldwire.com/projects/valley-forge-senior',
  },
  {
    id: 'j5',
    name: 'Downingtown School District - Intercom System',
    number: 'AT-2024-004',
    client: 'Downingtown Area School District',
    budget: 78000,
    type: 'Fixed Price',
    status: 'active',
    billingStatus: 'not_started',
    fieldwireUrl: 'https://app.fieldwire.com/projects/downingtown-schools',
  },
];

// Mock time entries
export const mockTimeEntries: TimeEntry[] = [
  {
    id: 't1',
    employeeId: 'e3',
    jobId: 'j1',
    date: '2024-12-15',
    hours: 8,
    approved: true,
    submittedBy: 'e3',
  },
  {
    id: 't2',
    employeeId: 'e4',
    jobId: 'j1',
    date: '2024-12-15',
    hours: 8,
    approved: true,
    submittedBy: 'e3',
  },
  {
    id: 't3',
    employeeId: 'e4',
    jobId: 'j2',
    date: '2024-12-16',
    hours: 7.5,
    approved: false,
    submittedBy: 'e4',
  },
  {
    id: 't4',
    employeeId: 'e3',
    jobId: 'j2',
    date: '2024-12-16',
    hours: 8,
    approved: false,
    submittedBy: 'e3',
  },
];

// Mock expenses
export const mockExpenses: Expense[] = [
  {
    id: 'ex1',
    employeeId: 'e4',
    jobId: 'j1',
    date: '2024-12-14',
    amount: 125.99,
    category: 'Materials',
    description: 'CAT6 cables and RJ45 connectors',
    approved: true,
  },
  {
    id: 'ex2',
    employeeId: 'e3',
    jobId: 'j2',
    date: '2024-12-15',
    amount: 285.50,
    category: 'Materials',
    description: 'Nurse call station components',
    approved: false,
  },
  {
    id: 'ex3',
    employeeId: 'e4',
    jobId: 'j1',
    date: '2024-12-16',
    amount: 42.00,
    category: 'Fuel',
    description: 'Mileage to Chester County Hospital',
    approved: false,
  },
];

// Mock T&M tickets
export const mockTMTickets: TMTicket[] = [
  {
    id: 'tm1',
    jobId: 'j2',
    date: '2024-12-14',
    submittedBy: 'e3',
    laborHours: 16,
    materials: [
      { item: 'CAT6 Plenum Cable (1000ft)', quantity: 2, cost: 189.99 },
      { item: 'Nurse Call Pillow Speakers', quantity: 24, cost: 45.00 },
      { item: 'Cable Termination Kit', quantity: 1, cost: 89.99 },
    ],
    notes: 'Additional cabling for expanded patient wing',
    signedBy: 'Sarah Mitchell - Facilities Director',
    signature: 'data:image/png;base64,mockSignature',
    approved: true,
  },
  {
    id: 'tm2',
    jobId: 'j2',
    date: '2024-12-16',
    submittedBy: 'e3',
    laborHours: 8,
    materials: [
      { item: 'Dome Lights for Corridor', quantity: 12, cost: 35.00 },
      { item: 'Master Station Display', quantity: 1, cost: 450.00 },
    ],
    notes: 'Master station upgrade per client request',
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

export const getJob = (id: string) => {
  return mockJobs.find(j => j.id === id);
};

export const getBillingStatusLabel = (status: BillingStatus): string => {
  switch (status) {
    case 'not_started':
      return 'Active';
    case 'ready_for_50':
      return 'Ready for 50% billing';
    case 'billed_50':
      return '50% billed';
    case 'paid_50':
      return '50% payment received';
    case 'ready_for_final':
      return 'Ready for final billing';
    case 'billed_final':
      return 'Final billed';
    case 'paid_final':
      return 'Paid in full';
    case 'archived':
      return 'Archived';
    default:
      return status;
  }
};

export const getBillingStatusColor = (status: BillingStatus): string => {
  switch (status) {
    case 'not_started':
      return 'bg-gray-100 text-gray-700';
    case 'ready_for_50':
      return 'bg-orange-100 text-orange-800';
    case 'billed_50':
      return 'bg-blue-100 text-blue-800';
    case 'paid_50':
      return 'bg-green-100 text-green-800';
    case 'ready_for_final':
      return 'bg-orange-100 text-orange-800';
    case 'billed_final':
      return 'bg-blue-100 text-blue-800';
    case 'paid_final':
      return 'bg-green-100 text-green-800';
    case 'archived':
      return 'bg-gray-200 text-gray-600';
    default:
      return 'bg-gray-100 text-gray-700';
  }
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
