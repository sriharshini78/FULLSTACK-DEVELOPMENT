const students = [
  { name: 'Asha',  marks: [85, 90, 80] },
  { name: 'Ravi',  marks: [70, 65, 72] },
  { name: 'Sita',  marks: [50, 45, 55] },
  { name: 'Kiran', marks: [30, 35, 28] },
  { name: 'Meena', marks: [92, 88, 95] }
];

const total = (marks) => marks.reduce((sum, m) => sum + m, 0);
const percentage = (marks) => total(marks) / marks.length;
const grade = (p) => (p >= 75 ? 'A' : p >= 60 ? 'B' : p >= 40 ? 'C' : 'Fail');

const results = students.map(({ name, marks }) => {
  const p = percentage(marks);
  return { name, total: total(marks), percentage: Number(p.toFixed(2)), grade: grade(p) };
});

console.log('All results:');
console.table(results);

const passed = results.filter((s) => s.grade !== 'Fail');
console.log('Passed:', passed.map((s) => s.name).join(', '));

const average = students.reduce((sum, s) => sum + percentage(s.marks), 0) / students.length;
console.log('Class average: ' + average.toFixed(2) + '%');
