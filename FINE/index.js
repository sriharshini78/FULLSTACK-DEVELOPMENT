const { calculateFine } = require('./fine');

const records = [
  { student: 'Asha',  book: 'Node.js Guide', due: '2026-12-01', returned: '2026-12-08' },
  { student: 'Ravi',  book: 'Java Basics',   due: '2026-12-10', returned: '2026-12-09' },
  { student: 'Meena', book: 'DBMS',          due: '2026-11-28', returned: '2026-12-10' }
];

const report = records.map((r) => ({ ...r, ...calculateFine(r.due, r.returned) }));
console.table(report);
console.log('Total fine: ₹' + report.reduce((sum, r) => sum + r.fine, 0));
