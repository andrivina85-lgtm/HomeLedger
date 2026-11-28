// Seed data for HomeLedger: the Morgan family's November 2026 budget.
// Every figure on the site is computed from these lists, so the totals
// always agree with the transactions shown. Amounts are US dollars.

export const FAMILY_NAME = 'The Morgan Family';
export const MONTH_LABEL = 'November 2026';
export const MONTH_DAYS = 30;
export const DAYS_ELAPSED = 27;

export const CATEGORIES = [
  'Housing',
  'Groceries',
  'Utilities',
  'Transport',
  'Dining Out',
  'Health',
  'Entertainment',
  'Kids',
  'Pets',
  'Personal',
];

export const BUDGETS = {
  Housing: 1900,
  Groceries: 850,
  Utilities: 340,
  Transport: 320,
  'Dining Out': 220,
  Health: 150,
  Entertainment: 120,
  Kids: 250,
  Pets: 140,
  Personal: 180,
};

export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', description: 'Salary — Dana Morgan', category: 'Income', amount: 3400, type: 'income' },
  { id: 't02', date: '2026-11-01', description: 'Salary — Alex Morgan', category: 'Income', amount: 2450, type: 'income' },
  { id: 't03', date: '2026-11-01', description: 'Rent — Maple Street apartment', category: 'Housing', amount: 1850, type: 'expense' },
  { id: 't04', date: '2026-11-02', description: 'Whole Foods Market', category: 'Groceries', amount: 142.35, type: 'expense' },
  { id: 't05', date: '2026-11-02', description: 'Electric bill — City Power', category: 'Utilities', amount: 132.4, type: 'expense' },
  { id: 't06', date: '2026-11-03', description: 'Shell gas station', category: 'Transport', amount: 48.2, type: 'expense' },
  { id: 't07', date: '2026-11-03', description: 'Pharmacy — CVS', category: 'Health', amount: 36.75, type: 'expense' },
  { id: 't08', date: '2026-11-04', description: 'Internet — FiberLink', category: 'Utilities', amount: 65, type: 'expense' },
  { id: 't09', date: '2026-11-05', description: "Trader Joe's", category: 'Groceries', amount: 96.8, type: 'expense' },
  { id: 't10', date: '2026-11-06', description: 'School lunch — Lincoln Elementary', category: 'Kids', amount: 120, type: 'expense' },
  { id: 't11', date: '2026-11-07', description: 'Olive Garden dinner', category: 'Dining Out', amount: 64.5, type: 'expense' },
  { id: 't12', date: '2026-11-08', description: 'Phone — MobilePlus', category: 'Utilities', amount: 85, type: 'expense' },
  { id: 't13', date: '2026-11-09', description: 'Costco groceries', category: 'Groceries', amount: 178.4, type: 'expense' },
  { id: 't14', date: '2026-11-10', description: 'Bus passes (2)', category: 'Transport', amount: 60, type: 'expense' },
  { id: 't15', date: '2026-11-11', description: 'Movie night — AMC', category: 'Entertainment', amount: 42, type: 'expense' },
  { id: 't16', date: '2026-11-12', description: 'Water bill — City Water', category: 'Utilities', amount: 48.1, type: 'expense' },
  { id: 't17', date: '2026-11-12', description: 'Gas station — BP', category: 'Transport', amount: 52.15, type: 'expense' },
  { id: 't18', date: '2026-11-13', description: 'Gym membership — FitLife', category: 'Health', amount: 45, type: 'expense' },
  { id: 't19', date: '2026-11-14', description: 'Pet food — PetSmart', category: 'Pets', amount: 54.3, type: 'expense' },
  { id: 't20', date: '2026-11-15', description: 'Takeout — Thai Palace', category: 'Dining Out', amount: 38.75, type: 'expense' },
  { id: 't21', date: '2026-11-16', description: 'Kids clothes — Target', category: 'Kids', amount: 86.4, type: 'expense' },
  { id: 't22', date: '2026-11-17', description: 'Streaming — Netflix', category: 'Entertainment', amount: 15.49, type: 'expense' },
  { id: 't23', date: '2026-11-18', description: 'Groceries — Safeway', category: 'Groceries', amount: 118.6, type: 'expense' },
  { id: 't24', date: '2026-11-19', description: 'Car insurance — SafeDrive', category: 'Transport', amount: 118, type: 'expense' },
  { id: 't25', date: '2026-11-20', description: 'Household supplies — Target', category: 'Personal', amount: 63.25, type: 'expense' },
  { id: 't26', date: '2026-11-20', description: 'Vet visit — Dr. Paws', category: 'Pets', amount: 75, type: 'expense' },
  { id: 't27', date: '2026-11-21', description: 'Groceries — Whole Foods', category: 'Groceries', amount: 104.15, type: 'expense' },
  { id: 't28', date: '2026-11-22', description: 'Lunch — Chipotle', category: 'Dining Out', amount: 24.6, type: 'expense' },
  { id: 't29', date: '2026-11-23', description: 'Books — Barnes & Noble', category: 'Entertainment', amount: 28.4, type: 'expense' },
  { id: 't30', date: '2026-11-24', description: 'Gas — Chevron', category: 'Transport', amount: 46.8, type: 'expense' },
  { id: 't31', date: '2026-11-25', description: "Groceries — Trader Joe's", category: 'Groceries', amount: 88.9, type: 'expense' },
  { id: 't32', date: '2026-11-25', description: 'Haircut — Alex', category: 'Personal', amount: 35, type: 'expense' },
  { id: 't33', date: '2026-11-26', description: 'Coffee — Blue Bottle', category: 'Dining Out', amount: 18.4, type: 'expense' },
  { id: 't34', date: '2026-11-26', description: 'Pharmacy — Walgreens', category: 'Health', amount: 22.5, type: 'expense' },
  { id: 't35', date: '2026-11-27', description: 'Groceries — Costco', category: 'Groceries', amount: 96.3, type: 'expense' },
  { id: 't36', date: '2026-11-27', description: 'Dinner — Pizza night', category: 'Dining Out', amount: 41.2, type: 'expense' },
];

export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 8000, saved: 5250, note: 'Six months of essentials' },
  { id: 'g2', name: 'Family vacation — Florida', target: 2400, saved: 1150, note: 'July 2027, flights and hotel' },
  { id: 'g3', name: 'New laptop for Alex', target: 1200, saved: 640, note: 'For freelance design work' },
];

export const BILLS = [
  { name: 'Rent — Maple Street', due: 'Dec 1', amount: 1850 },
  { name: 'Electric — City Power', due: 'Dec 5', amount: 130 },
  { name: 'Internet — FiberLink', due: 'Dec 12', amount: 65 },
  { name: 'Car insurance — SafeDrive', due: 'Dec 15', amount: 118 },
  { name: 'Phone — MobilePlus', due: 'Dec 18', amount: 85 },
];

// Past months, for the Reports trend chart. November is computed live.
export const MONTHLY_HISTORY = [
  { month: 'Jun', income: 5850, spent: 3980 },
  { month: 'Jul', income: 5850, spent: 4215 },
  { month: 'Aug', income: 5850, spent: 3890 },
  { month: 'Sep', income: 5850, spent: 4075 },
  { month: 'Oct', income: 5850, spent: 3960 },
];
