export const mockDashboard = {
  summary: [
    { label: 'Active Assets', value: '128', change: '+8% this month' },
    { label: 'Open Tickets', value: '14', change: '-3 from yesterday' },
    { label: 'Inventory Turns', value: '94%', change: '+6% vs last week' },
    { label: 'Critical Alerts', value: '3', change: '1 requires attention' }
  ],
  maintenanceTrend: [
    { label: 'Mon', value: 22 },
    { label: 'Tue', value: 36 },
    { label: 'Wed', value: 18 },
    { label: 'Thu', value: 44 },
    { label: 'Fri', value: 28 },
    { label: 'Sat', value: 16 }
  ],
  assetHealth: [
    { label: 'Healthy', value: 72 },
    { label: 'Monitor', value: 18 },
    { label: 'Critical', value: 10 }
  ],
  ticketStatus: [
    { label: 'New', value: 5 },
    { label: 'In Progress', value: 6 },
    { label: 'Resolved', value: 12 }
  ],
  alerts: [
    { title: 'Battery replacement due', detail: 'Server rack A-03 needs attention in 2 days.' },
    { title: 'Inventory reorder', detail: 'Printer toner stock has reached the reorder threshold.' },
    { title: 'Shift handoff pending', detail: 'Maintenance notes are still waiting for approval.' }
  ]
};

export const mockAssets = [
  { id: 'AS-1001', name: 'Laptop Fleet 12', category: 'Hardware', location: 'HQ - Floor 2', status: 'Operational', owner: 'Nina', lastCheck: 'Today 09:10' },
  { id: 'AS-1002', name: 'Printer Cluster B', category: 'Office', location: 'HQ - Floor 1', status: 'Maintenance', owner: 'Aarav', lastCheck: 'Yesterday 16:40' },
  { id: 'AS-1003', name: 'Data Cabinet 04', category: 'Network', location: 'Server Room', status: 'Operational', owner: 'Amina', lastCheck: 'Today 08:05' },
  { id: 'AS-1004', name: 'Docking Station 19', category: 'Accessories', location: 'Remote', status: 'Pending Review', owner: 'Pranav', lastCheck: 'Today 12:20' }
];

export const mockInventory = [
  { sku: 'INV-001', item: 'Printer toner', category: 'Consumables', quantity: 112, reorderLevel: 40, status: 'Healthy' },
  { sku: 'INV-002', item: 'USB-C cables', category: 'Accessories', quantity: 28, reorderLevel: 30, status: 'Low Stock' },
  { sku: 'INV-003', item: 'Network switch', category: 'Infrastructure', quantity: 7, reorderLevel: 12, status: 'Reorder Soon' },
  { sku: 'INV-004', item: 'Laptop battery', category: 'Spare Parts', quantity: 18, reorderLevel: 20, status: 'Low Stock' }
];

export const mockTickets = [
  { id: 'TK-001', title: 'Display not charging', priority: 'High', asset: 'Laptop Fleet 12', status: 'Open', created: 'Today 10:15' },
  { id: 'TK-002', title: 'Printer jammed', priority: 'Medium', asset: 'Printer Cluster B', status: 'In Progress', created: 'Today 11:05' },
  { id: 'TK-003', title: 'WiFi drop on remote desk', priority: 'High', asset: 'Data Cabinet 04', status: 'Open', created: 'Yesterday 17:20' }
];

export const mockProfile = {
  name: 'Alex Morgan',
  email: 'alex.morgan@knovista.io',
  role: 'Operations Manager',
  department: 'IT Support',
  phone: '+1 (555) 0148',
  location: 'New York, NY',
  team: 'Field Operations',
  bio: 'Focused on delivering reliable asset experiences with clear visibility across teams.'
};
