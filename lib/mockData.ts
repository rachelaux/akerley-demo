// Mock data for Akerley Technologies app

// Materials database for T&M entries - organized by manufacturer
export interface Material {
  id: string;
  manufacturer: string;
  partNumber: string;      // Visible to office manager only
  description: string;     // What field staff sees
  category: 'cable' | 'connector' | 'hardware' | 'device' | 'accessory';
  defaultUnitCost?: number;
}

export const mockMaterials: Material[] = [
  // Siemens - Data/Network
  { id: 'm1', manufacturer: 'Siemens', partNumber: 'SIE-CAT6A-1000', description: 'Cat 6A Shielded Cable (1000ft)', category: 'cable', defaultUnitCost: 189.99 },
  { id: 'm2', manufacturer: 'Siemens', partNumber: 'SIE-CAT6A-500', description: 'Cat 6A Shielded Cable (500ft)', category: 'cable', defaultUnitCost: 99.99 },
  { id: 'm3', manufacturer: 'Siemens', partNumber: 'SIE-CAT6-1000', description: 'Cat 6 Plenum Cable (1000ft)', category: 'cable', defaultUnitCost: 149.99 },
  { id: 'm4', manufacturer: 'Siemens', partNumber: 'SIE-RJ45-100', description: 'RJ45 Connectors (100 pack)', category: 'connector', defaultUnitCost: 45.00 },
  { id: 'm5', manufacturer: 'Siemens', partNumber: 'SIE-JACK-WH', description: 'Cat 6A Data Jack - White', category: 'connector', defaultUnitCost: 12.50 },
  { id: 'm6', manufacturer: 'Siemens', partNumber: 'SIE-JACK-IV', description: 'Cat 6A Data Jack - Ivory', category: 'connector', defaultUnitCost: 12.50 },
  { id: 'm7', manufacturer: 'Siemens', partNumber: 'SIE-PATCH-2', description: 'Patch Panel 24-Port', category: 'hardware', defaultUnitCost: 125.00 },
  { id: 'm8', manufacturer: 'Siemens', partNumber: 'SIE-PATCH-4', description: 'Patch Panel 48-Port', category: 'hardware', defaultUnitCost: 225.00 },
  
  // Siemens - Nurse Call
  { id: 'm9', manufacturer: 'Siemens', partNumber: 'SIE-NC-PIL', description: 'Nurse Call Pillow Speaker', category: 'device', defaultUnitCost: 45.00 },
  { id: 'm10', manufacturer: 'Siemens', partNumber: 'SIE-NC-CORD', description: 'Nurse Call Cord Set', category: 'accessory', defaultUnitCost: 18.00 },
  { id: 'm11', manufacturer: 'Siemens', partNumber: 'SIE-NC-DOME', description: 'Dome Light - Corridor', category: 'device', defaultUnitCost: 35.00 },
  { id: 'm12', manufacturer: 'Siemens', partNumber: 'SIE-NC-MAST', description: 'Master Station Display', category: 'device', defaultUnitCost: 450.00 },
  { id: 'm13', manufacturer: 'Siemens', partNumber: 'SIE-NC-STAT', description: 'Nurse Call Station', category: 'device', defaultUnitCost: 275.00 },
  { id: 'm14', manufacturer: 'Siemens', partNumber: 'SIE-NC-PULL', description: 'Pull Cord Station', category: 'device', defaultUnitCost: 125.00 },
  
  // Superior Essex - Cable
  { id: 'm15', manufacturer: 'Superior Essex', partNumber: 'SE-CAT6A-1000', description: 'Cat 6A Cable (1000ft)', category: 'cable', defaultUnitCost: 175.00 },
  { id: 'm16', manufacturer: 'Superior Essex', partNumber: 'SE-CAT6-1000', description: 'Cat 6 Cable (1000ft)', category: 'cable', defaultUnitCost: 135.00 },
  { id: 'm17', manufacturer: 'Superior Essex', partNumber: 'SE-CAT5E-1000', description: 'Cat 5E Cable (1000ft)', category: 'cable', defaultUnitCost: 95.00 },
  { id: 'm18', manufacturer: 'Superior Essex', partNumber: 'SE-FIBER-OM3', description: 'Fiber OM3 (1000ft)', category: 'cable', defaultUnitCost: 425.00 },
  { id: 'm19', manufacturer: 'Superior Essex', partNumber: 'SE-FIBER-OM4', description: 'Fiber OM4 (1000ft)', category: 'cable', defaultUnitCost: 525.00 },
  
  // Caddy - Hardware/J-hooks
  { id: 'm20', manufacturer: 'Caddy', partNumber: 'CAD-JH-1', description: 'J-Hook 1" (Box of 100)', category: 'hardware', defaultUnitCost: 85.00 },
  { id: 'm21', manufacturer: 'Caddy', partNumber: 'CAD-JH-2', description: 'J-Hook 2" (Box of 100)', category: 'hardware', defaultUnitCost: 95.00 },
  { id: 'm22', manufacturer: 'Caddy', partNumber: 'CAD-JH-4', description: 'J-Hook 4" (Box of 50)', category: 'hardware', defaultUnitCost: 75.00 },
  { id: 'm23', manufacturer: 'Caddy', partNumber: 'CAD-CLIP-BC', description: 'Beam Clamp (Box of 50)', category: 'hardware', defaultUnitCost: 45.00 },
  { id: 'm24', manufacturer: 'Caddy', partNumber: 'CAD-STRAP-1', description: 'Cable Strap 1" (100 pack)', category: 'hardware', defaultUnitCost: 25.00 },
  { id: 'm25', manufacturer: 'Caddy', partNumber: 'CAD-STRAP-2', description: 'Cable Strap 2" (100 pack)', category: 'hardware', defaultUnitCost: 35.00 },
  { id: 'm26', manufacturer: 'Caddy', partNumber: 'CAD-ROD-THD', description: 'Threaded Rod 3/8" (10ft)', category: 'hardware', defaultUnitCost: 12.00 },
  { id: 'm27', manufacturer: 'Caddy', partNumber: 'CAD-TRAY-12', description: 'Cable Tray 12" (10ft section)', category: 'hardware', defaultUnitCost: 65.00 },
  
  // Chatsworth - Racks & Enclosures
  { id: 'm28', manufacturer: 'Chatsworth', partNumber: 'CPI-RACK-42U', description: '42U Server Rack', category: 'hardware', defaultUnitCost: 850.00 },
  { id: 'm29', manufacturer: 'Chatsworth', partNumber: 'CPI-RACK-24U', description: '24U Wall Mount Rack', category: 'hardware', defaultUnitCost: 425.00 },
  { id: 'm30', manufacturer: 'Chatsworth', partNumber: 'CPI-SHELF-1U', description: 'Rack Shelf 1U', category: 'hardware', defaultUnitCost: 45.00 },
  { id: 'm31', manufacturer: 'Chatsworth', partNumber: 'CPI-SHELF-2U', description: 'Rack Shelf 2U', category: 'hardware', defaultUnitCost: 65.00 },
  { id: 'm32', manufacturer: 'Chatsworth', partNumber: 'CPI-PDU-V', description: 'Vertical PDU', category: 'hardware', defaultUnitCost: 175.00 },
  { id: 'm33', manufacturer: 'Chatsworth', partNumber: 'CPI-PDU-H', description: 'Horizontal PDU 1U', category: 'hardware', defaultUnitCost: 125.00 },
  { id: 'm34', manufacturer: 'Chatsworth', partNumber: 'CPI-PANEL-BL', description: 'Blank Panel 1U', category: 'hardware', defaultUnitCost: 15.00 },
  { id: 'm35', manufacturer: 'Chatsworth', partNumber: 'CPI-MGMT-1U', description: 'Cable Management 1U', category: 'hardware', defaultUnitCost: 35.00 },
  
  // Control Wire
  { id: 'm36', manufacturer: 'General Cable', partNumber: 'GC-18-2', description: '18/2 Control Wire (1000ft)', category: 'cable', defaultUnitCost: 85.00 },
  { id: 'm37', manufacturer: 'General Cable', partNumber: 'GC-18-3', description: '18/3 Control Wire (1000ft)', category: 'cable', defaultUnitCost: 95.00 },
  { id: 'm38', manufacturer: 'General Cable', partNumber: 'GC-18-4', description: '18/4 Control Wire (1000ft)', category: 'cable', defaultUnitCost: 115.00 },
  { id: 'm39', manufacturer: 'General Cable', partNumber: 'GC-22-2', description: '22/2 Control Wire (1000ft)', category: 'cable', defaultUnitCost: 65.00 },
  { id: 'm40', manufacturer: 'General Cable', partNumber: 'GC-22-4', description: '22/4 Control Wire (1000ft)', category: 'cable', defaultUnitCost: 85.00 },
  
  // Paging/Intercom
  { id: 'm41', manufacturer: 'Bogen', partNumber: 'BOG-SPKR-CEIL', description: 'Ceiling Speaker 8"', category: 'device', defaultUnitCost: 65.00 },
  { id: 'm42', manufacturer: 'Bogen', partNumber: 'BOG-SPKR-HORN', description: 'Horn Speaker Outdoor', category: 'device', defaultUnitCost: 95.00 },
  { id: 'm43', manufacturer: 'Bogen', partNumber: 'BOG-AMP-60', description: 'Amplifier 60W', category: 'device', defaultUnitCost: 225.00 },
  { id: 'm44', manufacturer: 'Bogen', partNumber: 'BOG-AMP-120', description: 'Amplifier 120W', category: 'device', defaultUnitCost: 375.00 },
  { id: 'm45', manufacturer: 'Bogen', partNumber: 'BOG-MIC-DESK', description: 'Desktop Microphone', category: 'device', defaultUnitCost: 145.00 },
  
  // Miscellaneous
  { id: 'm46', manufacturer: 'Panduit', partNumber: 'PAN-LABEL-100', description: 'Cable Labels (100 pack)', category: 'accessory', defaultUnitCost: 25.00 },
  { id: 'm47', manufacturer: 'Panduit', partNumber: 'PAN-TIE-1000', description: 'Cable Ties (1000 pack)', category: 'accessory', defaultUnitCost: 35.00 },
  { id: 'm48', manufacturer: 'Panduit', partNumber: 'PAN-VELCRO-25', description: 'Velcro Straps (25ft roll)', category: 'accessory', defaultUnitCost: 22.00 },
  { id: 'm49', manufacturer: 'Klein', partNumber: 'KLN-TERM-KIT', description: 'Cable Termination Kit', category: 'accessory', defaultUnitCost: 89.99 },
  { id: 'm50', manufacturer: 'Klein', partNumber: 'KLN-TEST-NET', description: 'Network Cable Tester', category: 'accessory', defaultUnitCost: 125.00 },
];

// Helper to get materials grouped by manufacturer
export const getMaterialsByManufacturer = () => {
  const grouped: Record<string, Material[]> = {};
  mockMaterials.forEach(m => {
    if (!grouped[m.manufacturer]) grouped[m.manufacturer] = [];
    grouped[m.manufacturer].push(m);
  });
  return grouped;
};

// Search materials by description or manufacturer
export const searchMaterials = (query: string): Material[] => {
  const lowerQuery = query.toLowerCase();
  return mockMaterials.filter(m => 
    m.description.toLowerCase().includes(lowerQuery) ||
    m.manufacturer.toLowerCase().includes(lowerQuery)
  );
};

export interface Employee {
  id: string;
  name: string;
  role: 'owner' | 'office_manager' | 'project_manager' | 'field_staff';
  hourlyRate: number;
}

export type BillingStatus = 
  | 'not_started'
  // Quoted job statuses
  | 'ready_for_50'
  | 'billed_50'
  | 'paid_50'
  | 'ready_for_final'
  | 'billed_final'
  | 'paid_final'
  // T&M and Budgetary job statuses
  | 'ready_to_bill'
  | 'billed'
  | 'paid'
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

export type JobType = 'tm' | 'quoted' | 'budgetary';

export interface Job {
  id: string;
  name: string;
  number: string;
  client: string;
  budget: number;
  type: 'T&M' | 'Fixed Price'; // Legacy display type
  jobType: JobType; // New job type classification
  status: 'active' | 'completed' | 'on-hold';
  billingStatus: BillingStatus;
  fieldwireUrl?: string;
  // Type-specific fields
  quotedAmount?: number;        // For quoted jobs - the fixed price
  purchaseOrderNumber?: string; // For quoted jobs - PO number
  budgetaryAmount?: number;     // For budgetary jobs - "not to exceed" amount
}

// Billing stages for T&M / Budgetary jobs (simplified flow)
export const TM_BILLING_STAGES = [
  { key: 'not_started', label: 'Active', shortLabel: 'Active' },
  { key: 'ready_to_bill', label: 'Ready to bill', shortLabel: 'Ready' },
  { key: 'billed', label: 'Billed', shortLabel: 'Billed' },
  { key: 'paid', label: 'Paid', shortLabel: 'Paid' },
  { key: 'archived', label: 'Archived', shortLabel: 'Archived' },
] as const;

export type TMBillingStatus = 'not_started' | 'ready_to_bill' | 'billed' | 'paid' | 'archived';

// Get billing stages based on job type
export const getBillingStagesForJob = (jobType: JobType) => {
  return jobType === 'quoted' ? BILLING_STAGES : TM_BILLING_STAGES;
};

// Get job type display name
export const getJobTypeLabel = (jobType: JobType): string => {
  switch (jobType) {
    case 'tm': return 'T&M';
    case 'quoted': return 'Quoted';
    case 'budgetary': return 'Budgetary';
    default: return jobType;
  }
};

// Check if job is over budget (for budgetary jobs)
export const checkBudgetStatus = (job: Job, actualCost: number): 'under' | 'approaching' | 'over' => {
  if (job.jobType !== 'budgetary' || !job.budgetaryAmount) return 'under';
  const percent = (actualCost / job.budgetaryAmount) * 100;
  if (percent >= 100) return 'over';
  if (percent >= 80) return 'approaching';
  return 'under';
};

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
  { id: 'e5', name: 'Rob Martinez', role: 'field_staff', hourlyRate: 45 },
  { id: 'e6', name: 'Mike Chen', role: 'field_staff', hourlyRate: 42 },
  { id: 'e7', name: 'Dave Wilson', role: 'field_staff', hourlyRate: 42 },
];

// Field technicians for help desk assignment
export const fieldTechs = mockEmployees.filter(e => e.role === 'field_staff');

// Mock jobs - Low voltage, nurse call, paging systems
export const mockJobs: Job[] = [
  {
    id: 'j1',
    name: 'Chester County Hospital - Nurse Call System',
    number: 'QWAQ-847291',
    client: 'Chester County Health System',
    budget: 185000,
    type: 'Fixed Price',
    jobType: 'quoted',
    status: 'active',
    billingStatus: 'ready_for_50',
    fieldwireUrl: 'https://app.fieldwire.com/projects/chester-hospital',
    quotedAmount: 185000,
    purchaseOrderNumber: 'PO-CHH-2024-0142',
  },
  {
    id: 'j2',
    name: 'Main Street Medical - Paging System Install',
    number: 'HD-2024-018',
    client: 'Main Street Medical Associates',
    budget: 4500,
    type: 'T&M',
    jobType: 'tm',
    status: 'active',
    billingStatus: 'ready_to_bill',
    fieldwireUrl: 'https://app.fieldwire.com/projects/mainstreet-medical',
  },
  {
    id: 'j3',
    name: 'Exton Corporate Center - Low Voltage Cabling',
    number: 'QWAQ-851034',
    client: 'Exton Properties LLC',
    budget: 125000,
    type: 'Fixed Price',
    jobType: 'quoted',
    status: 'active',
    billingStatus: 'billed_50',
    fieldwireUrl: 'https://app.fieldwire.com/projects/exton-corporate',
    quotedAmount: 125000,
    purchaseOrderNumber: 'PO-EXT-2024-0087',
  },
  {
    id: 'j4',
    name: 'Valley Forge Senior Living - Nurse Call Upgrade',
    number: 'HD-2024-012',
    client: 'Senior Care Partners',
    budget: 8500,
    type: 'T&M',
    jobType: 'budgetary',
    status: 'active',
    billingStatus: 'billed',
    fieldwireUrl: 'https://app.fieldwire.com/projects/valley-forge-senior',
    budgetaryAmount: 8500, // "Do not exceed" amount Bruce quoted
  },
  {
    id: 'j5',
    name: 'Downingtown School District - Intercom System',
    number: 'QWAQ-852198',
    client: 'Downingtown Area School District',
    budget: 78000,
    type: 'Fixed Price',
    jobType: 'quoted',
    status: 'active',
    billingStatus: 'not_started',
    fieldwireUrl: 'https://app.fieldwire.com/projects/downingtown-schools',
    quotedAmount: 78000,
    purchaseOrderNumber: 'PO-DSD-2024-0203',
  },
  {
    id: 'j6',
    name: 'L&D Department - Data Jack Install',
    number: 'HD-2024-022',
    client: 'Chester County Health System',
    budget: 2400,
    type: 'T&M',
    jobType: 'budgetary',
    status: 'active',
    billingStatus: 'ready_to_bill',
    budgetaryAmount: 2400, // Bruce quoted "$1,200 per dual"
  },
  {
    id: 'j7',
    name: 'Brandywine Medical Center - Access Control',
    number: 'QWAQ-853421',
    client: 'Brandywine Health Partners',
    budget: 45000,
    type: 'Fixed Price',
    jobType: 'quoted',
    status: 'active',
    billingStatus: 'paid_50',
    fieldwireUrl: 'https://app.fieldwire.com/projects/brandywine-medical',
    quotedAmount: 45000,
    purchaseOrderNumber: 'PO-BHP-2024-0089',
  },
  {
    id: 'j8',
    name: 'Coatesville VA - Intercom Repair',
    number: 'HD-2024-019',
    client: 'US Dept of Veterans Affairs',
    budget: 3200,
    type: 'T&M',
    jobType: 'tm',
    status: 'active',
    billingStatus: 'billed',
  },
  {
    id: 'j9',
    name: 'Paoli Hospital - Emergency Paging',
    number: 'HD-2024-015',
    client: 'Main Line Health',
    budget: 6800,
    type: 'T&M',
    jobType: 'tm',
    status: 'completed',
    billingStatus: 'paid',
  },
  {
    id: 'j10',
    name: 'West Chester University - Classroom AV',
    number: 'QWAQ-849876',
    client: 'PASSHE',
    budget: 92000,
    type: 'Fixed Price',
    jobType: 'quoted',
    status: 'completed',
    billingStatus: 'paid_final',
    quotedAmount: 92000,
    purchaseOrderNumber: 'PO-WCU-2024-0156',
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
    // T&M and Budgetary statuses
    case 'ready_to_bill':
      return 'Ready to bill';
    case 'billed':
      return 'Billed';
    case 'paid':
      return 'Paid';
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
    case 'ready_to_bill':
      return 'bg-orange-100 text-orange-800';
    case 'billed_50':
    case 'billed':
      return 'bg-blue-100 text-blue-800';
    case 'paid_50':
    case 'paid':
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

// Help Desk Tickets
export interface TicketAttachment {
  id: string;
  name: string;
  type: 'image' | 'pdf' | 'document';
  url: string;
  size: string;
}

export interface TicketMessage {
  id: string;
  from: 'customer' | 'team';
  senderName: string;
  message: string;
  timestamp: string;
  attachments?: TicketAttachment[];
}

export interface HelpDeskTicket {
  id: string;
  ticketNumber: string;
  customerEmail: string;
  customerName?: string;
  subject: string;
  description: string;
  urgency: 'low' | 'normal' | 'urgent';
  status: 'new' | 'in_progress' | 'waiting_customer' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  linkedJobId?: string;
  autoJobCreated?: boolean; // True if job was auto-created when ticket submitted
  autoJobNumber?: string; // The auto-generated job number
  emailConfirmationSent?: boolean; // True if confirmation email was sent
  attachments?: TicketAttachment[];
  correspondence: TicketMessage[];
}

export const mockHelpDeskTickets: HelpDeskTicket[] = [
  // NEW TICKETS (unassigned, need action)
  {
    id: 'hd1',
    ticketNumber: 'HD-2026-007',
    customerEmail: 'emergencydept@chesterregional.org',
    customerName: 'Maria Garcia',
    subject: 'URGENT: Multiple nurse call stations down in ER',
    description: 'Four nurse call stations in the emergency department are not responding. This is affecting patient care. We need immediate assistance.',
    urgency: 'urgent',
    status: 'new',
    createdAt: '2026-01-29T07:45:00Z',
    updatedAt: '2026-01-29T07:45:00Z',
    linkedJobId: 'auto-hd1',
    autoJobCreated: true,
    autoJobNumber: 'QWAQ-290731',
    emailConfirmationSent: true,
    attachments: [
      { id: 'a1', name: 'er-layout-affected-rooms.pdf', type: 'pdf', url: '#', size: '245 KB' },
    ],
    correspondence: [
      {
        id: 'c1',
        from: 'customer',
        senderName: 'Maria Garcia',
        message: 'Four nurse call stations in the emergency department are not responding. Rooms E-101, E-102, E-105, and E-108. This started about an hour ago. This is affecting patient care and we need immediate assistance.',
        timestamp: '2026-01-29T07:45:00Z',
        attachments: [
          { id: 'a1', name: 'er-layout-affected-rooms.pdf', type: 'pdf', url: '#', size: '245 KB' },
        ],
      },
    ],
  },
  {
    id: 'hd2',
    ticketNumber: 'HD-2026-006',
    customerEmail: 'facilities@chestervalleymedical.com',
    customerName: 'Tom Reynolds',
    subject: 'Need quote for additional data drops in new wing',
    description: 'We are expanding our administrative offices and need 24 additional Cat6 data drops installed. Can you provide a quote and timeline?',
    urgency: 'normal',
    status: 'new',
    createdAt: '2026-01-29T06:00:00Z',
    updatedAt: '2026-01-29T06:00:00Z',
    linkedJobId: 'auto-hd2',
    autoJobCreated: true,
    autoJobNumber: 'QWAQ-290601',
    emailConfirmationSent: true,
    attachments: [
      { id: 'a2', name: 'office-floorplan.pdf', type: 'pdf', url: '#', size: '1.2 MB' },
      { id: 'a3', name: 'data-drop-locations.jpg', type: 'image', url: '#', size: '890 KB' },
    ],
    correspondence: [
      {
        id: 'c2',
        from: 'customer',
        senderName: 'Tom Reynolds',
        message: 'We are expanding our administrative offices and need 24 additional Cat6 data drops installed. Can you provide a quote and timeline? I\'ve attached the floor plan with proposed locations marked.',
        timestamp: '2026-01-29T06:00:00Z',
        attachments: [
          { id: 'a2', name: 'office-floorplan.pdf', type: 'pdf', url: '#', size: '1.2 MB' },
          { id: 'a3', name: 'data-drop-locations.jpg', type: 'image', url: '#', size: '890 KB' },
        ],
      },
    ],
  },
  {
    id: 'hd3',
    ticketNumber: 'HD-2026-005',
    customerEmail: 'maintenance@mapleviewsenior.org',
    customerName: 'Robert Harris',
    subject: 'Intercom not working in front lobby',
    description: 'The intercom at the front entrance is not transmitting audio to the nurses station. Visitors cannot announce themselves.',
    urgency: 'normal',
    status: 'new',
    createdAt: '2026-01-28T16:30:00Z',
    updatedAt: '2026-01-28T16:30:00Z',
    correspondence: [
      {
        id: 'c3',
        from: 'customer',
        senderName: 'Robert Harris',
        message: 'The intercom at the front entrance is not transmitting audio to the nurses station. Visitors cannot announce themselves. This has been happening since yesterday afternoon.',
        timestamp: '2026-01-28T16:30:00Z',
      },
    ],
  },
  // IN PROGRESS TICKETS (assigned, work underway)
  {
    id: 'hd4',
    ticketNumber: 'HD-2026-004',
    customerEmail: 'smitchell@brandywinehospital.org',
    customerName: 'Sarah Mitchell',
    subject: 'Nurse call system not responding in Room 312',
    description: 'The nurse call button in Room 312 is not lighting up at the nurses station when pressed.',
    urgency: 'urgent',
    status: 'in_progress',
    createdAt: '2026-01-28T09:15:00Z',
    updatedAt: '2026-01-29T08:30:00Z',
    assignedTo: 'e5',
    linkedJobId: 'j-hd004',
    correspondence: [
      {
        id: 'c4',
        from: 'customer',
        senderName: 'Sarah Mitchell',
        message: 'The nurse call button in Room 312 is not lighting up at the nurses station when pressed. This started happening yesterday afternoon. Patient is unable to call for assistance.',
        timestamp: '2026-01-28T09:15:00Z',
      },
      {
        id: 'c5',
        from: 'team',
        senderName: 'Rich Frampton',
        message: 'Hi Sarah, thank you for reporting this. We\'ve assigned Rob Martinez to look at this today. He should be on site within the hour. In the meantime, please use the backup call method.',
        timestamp: '2026-01-28T09:45:00Z',
      },
      {
        id: 'c6',
        from: 'customer',
        senderName: 'Sarah Mitchell',
        message: 'Thank you for the quick response! When should we expect Rob to arrive?',
        timestamp: '2026-01-28T10:30:00Z',
      },
      {
        id: 'c7',
        from: 'team',
        senderName: 'Rich Frampton',
        message: 'Rob is finishing up at another site and will be there around 11 AM. I\'ll have him check in at the nurses station when he arrives.',
        timestamp: '2026-01-28T10:45:00Z',
      },
      {
        id: 'c8',
        from: 'team',
        senderName: 'Rob Martinez',
        message: 'Hi Sarah, I\'m on site now. Found a loose connection at the pillow speaker junction. Repairing now and will test the full circuit.',
        timestamp: '2026-01-29T08:30:00Z',
      },
    ],
  },
  {
    id: 'hd5',
    ticketNumber: 'HD-2026-003',
    customerEmail: 'it@valleyclinic.com',
    customerName: 'David Park',
    subject: 'Network switch in server room making noise',
    description: 'The network switch we installed last month is making a loud buzzing noise. Fan might be failing.',
    urgency: 'normal',
    status: 'in_progress',
    createdAt: '2026-01-27T14:00:00Z',
    updatedAt: '2026-01-28T11:00:00Z',
    assignedTo: 'e6',
    linkedJobId: 'j-hd003',
    correspondence: [
      {
        id: 'c9',
        from: 'customer',
        senderName: 'David Park',
        message: 'The network switch we installed last month is making a loud buzzing noise. I think the fan might be failing. It\'s in the server room so it\'s pretty annoying.',
        timestamp: '2026-01-27T14:00:00Z',
      },
      {
        id: 'c10',
        from: 'team',
        senderName: 'Rich Frampton',
        message: 'Thanks for letting us know, David. That switch is still under warranty. I\'m sending Mike Chen out tomorrow to swap it with a replacement unit.',
        timestamp: '2026-01-27T15:30:00Z',
      },
      {
        id: 'c11',
        from: 'team',
        senderName: 'Mike Chen',
        message: 'Hi David, I have the replacement switch and will be there tomorrow morning around 9 AM. The swap should take about 30 minutes with minimal downtime.',
        timestamp: '2026-01-28T11:00:00Z',
      },
    ],
  },
  // AWAITING REPLY TICKETS (waiting on customer)
  {
    id: 'hd6',
    ticketNumber: 'HD-2026-002',
    customerEmail: 'jthompson@sunrisesenior.org',
    customerName: 'Janet Thompson',
    subject: 'Paging system feedback/static noise',
    description: 'Our overhead paging system has been producing static and feedback noise for the past week.',
    urgency: 'normal',
    status: 'waiting_customer',
    createdAt: '2026-01-26T11:20:00Z',
    updatedAt: '2026-01-27T16:00:00Z',
    assignedTo: 'e7',
    correspondence: [
      {
        id: 'c12',
        from: 'customer',
        senderName: 'Janet Thompson',
        message: 'Our overhead paging system has been producing static and feedback noise for the past week. It\'s very disruptive to residents. We tried adjusting the volume but the issue persists.',
        timestamp: '2026-01-26T11:20:00Z',
      },
      {
        id: 'c13',
        from: 'team',
        senderName: 'Rich Frampton',
        message: 'Hi Janet, this sounds like it could be a microphone issue or a grounding problem. Can you tell me - does the static happen only when someone is speaking, or is it constant?',
        timestamp: '2026-01-26T14:00:00Z',
      },
      {
        id: 'c14',
        from: 'customer',
        senderName: 'Janet Thompson',
        message: 'It happens mostly when someone speaks, but there\'s also a low hum even when no one is using the system.',
        timestamp: '2026-01-26T16:30:00Z',
      },
      {
        id: 'c15',
        from: 'team',
        senderName: 'Rich Frampton',
        message: 'Thanks for the details. This sounds like a grounding issue with the amplifier. I have Dave Wilson available to come out Thursday or Friday. Which day works better for you?',
        timestamp: '2026-01-27T16:00:00Z',
      },
    ],
  },
  {
    id: 'hd7',
    ticketNumber: 'HD-2026-001',
    customerEmail: 'admin@stfrancisclinic.org',
    customerName: 'Linda Chen',
    subject: 'Security camera coverage question',
    description: 'We want to add cameras to our parking lot. Need to know what would be involved.',
    urgency: 'low',
    status: 'waiting_customer',
    createdAt: '2026-01-25T10:00:00Z',
    updatedAt: '2026-01-26T09:00:00Z',
    correspondence: [
      {
        id: 'c16',
        from: 'customer',
        senderName: 'Linda Chen',
        message: 'We want to add cameras to our parking lot to improve security. Can you tell me what would be involved? We have about 40 parking spaces.',
        timestamp: '2026-01-25T10:00:00Z',
      },
      {
        id: 'c17',
        from: 'team',
        senderName: 'Rich Frampton',
        message: 'Hi Linda, I\'d be happy to help. For a lot that size, we\'d typically recommend 4-6 cameras depending on the layout. Do you have existing conduit from the building to the parking area, or would we need to trench?',
        timestamp: '2026-01-26T09:00:00Z',
      },
    ],
  },
  // RESOLVED TICKETS (completed)
  {
    id: 'hd8',
    ticketNumber: 'HD-2025-089',
    customerEmail: 'facilities@mapleviewsenior.org',
    customerName: 'Robert Harris',
    subject: 'Annual fire alarm inspection',
    description: 'Need to schedule annual fire alarm system inspection for compliance.',
    urgency: 'normal',
    status: 'resolved',
    createdAt: '2026-01-20T09:00:00Z',
    updatedAt: '2026-01-24T16:00:00Z',
    assignedTo: 'e4',
    linkedJobId: 'j-hd089',
    correspondence: [
      {
        id: 'c18',
        from: 'customer',
        senderName: 'Robert Harris',
        message: 'Hi, we need to schedule our annual fire alarm system inspection. Our certificate expires February 15th.',
        timestamp: '2026-01-20T09:00:00Z',
      },
      {
        id: 'c19',
        from: 'team',
        senderName: 'Rich Frampton',
        message: 'Hi Robert, I have John Smith available next week. Does January 23rd work for the inspection?',
        timestamp: '2026-01-20T11:00:00Z',
      },
      {
        id: 'c20',
        from: 'customer',
        senderName: 'Robert Harris',
        message: 'January 23rd works great. Please have him check in at the main office when he arrives.',
        timestamp: '2026-01-20T14:00:00Z',
      },
      {
        id: 'c21',
        from: 'team',
        senderName: 'John Smith',
        message: 'Inspection completed. All devices passed. I\'ve left the compliance certificate with the front desk. You\'re good for another year!',
        timestamp: '2026-01-24T16:00:00Z',
      },
    ],
  },
  {
    id: 'hd9',
    ticketNumber: 'HD-2025-088',
    customerEmail: 'it@valleyclinic.com',
    customerName: 'David Park',
    subject: 'Add network drops to exam room 4',
    description: 'We need two additional network drops in exam room 4 for new equipment.',
    urgency: 'normal',
    status: 'resolved',
    createdAt: '2026-01-18T13:00:00Z',
    updatedAt: '2026-01-22T15:00:00Z',
    assignedTo: 'e6',
    linkedJobId: 'j-hd088',
    correspondence: [
      {
        id: 'c22',
        from: 'customer',
        senderName: 'David Park',
        message: 'We need two additional network drops in exam room 4 for new diagnostic equipment we\'re installing next month.',
        timestamp: '2026-01-18T13:00:00Z',
      },
      {
        id: 'c23',
        from: 'team',
        senderName: 'Rich Frampton',
        message: 'No problem, David. Mike can be there Wednesday. He\'ll need access to the IDF closet and exam room 4.',
        timestamp: '2026-01-18T14:00:00Z',
      },
      {
        id: 'c24',
        from: 'team',
        senderName: 'Mike Chen',
        message: 'All done! Two Cat6 drops installed and tested. Both showing gigabit connection. Invoice will follow.',
        timestamp: '2026-01-22T15:00:00Z',
      },
    ],
  },
];

// Job Applications
export interface JobApplication {
  id: string;
  position: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  availability: string;
  submittedAt: string;
  status: 'new' | 'reviewed' | 'interested' | 'not_qualified' | 'hired';
  handbookSent: boolean;
  notes?: string;
}

export const mockJobApplications: JobApplication[] = [
  {
    id: 'app1',
    position: 'Low Voltage Technician',
    name: 'Michael Rodriguez',
    email: 'mrodriguez@email.com',
    phone: '(610) 555-0142',
    experience: '5 years experience in structured cabling and fire alarm systems. Certified in Siemens nurse call systems. Previous employer: Valley Electric.',
    availability: 'Available immediately, prefer full-time',
    submittedAt: '2026-01-28T10:30:00Z',
    status: 'interested',
    handbookSent: true,
    notes: 'Strong candidate - has Siemens certification. Schedule interview.',
  },
  {
    id: 'app2',
    position: 'Low Voltage Technician',
    name: 'David Chen',
    email: 'dchen.tech@email.com',
    phone: '(484) 555-0198',
    experience: '3 years in residential and light commercial cabling. BICSI certified. Looking to transition to healthcare sector.',
    availability: 'Two weeks notice needed at current job',
    submittedAt: '2026-01-27T14:15:00Z',
    status: 'reviewed',
    handbookSent: false,
  },
  {
    id: 'app3',
    position: 'Apprentice Technician',
    name: 'Jessica Williams',
    email: 'jwilliams.apply@email.com',
    phone: '(610) 555-0231',
    experience: 'Recent graduate from Delaware County Community College electronics program. Eager to learn low voltage systems.',
    availability: 'Flexible, can start anytime',
    submittedAt: '2026-01-26T09:00:00Z',
    status: 'new',
    handbookSent: false,
  },
  {
    id: 'app4',
    position: 'Project Manager',
    name: 'Robert Taylor',
    email: 'rtaylor.pm@email.com',
    phone: '(215) 555-0177',
    experience: '8 years project management in telecom. PMP certified. Managed teams of 5-10 technicians on large hospital installations.',
    availability: 'Available in 30 days',
    submittedAt: '2026-01-25T16:45:00Z',
    status: 'not_qualified',
    handbookSent: false,
    notes: 'Overqualified for current needs - no PM openings.',
  },
];

export const getTicketStatusLabel = (status: HelpDeskTicket['status']): string => {
  switch (status) {
    case 'new': return 'New';
    case 'in_progress': return 'In progress';
    case 'waiting_customer': return 'Awaiting reply';
    case 'resolved': return 'Resolved';
    case 'closed': return 'Closed';
    default: return status;
  }
};

export const getApplicationStatusLabel = (status: JobApplication['status']): string => {
  switch (status) {
    case 'new': return 'New';
    case 'reviewed': return 'Reviewed';
    case 'interested': return 'Interested';
    case 'not_qualified': return 'Not qualified';
    case 'hired': return 'Hired';
    default: return status;
  }
};
