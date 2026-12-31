const dayjs = require('dayjs');
dayjs.extend(require('dayjs/plugin/customParseFormat'));

const RATE = 5; // rupees per late day

function calculateFine(dueDate, returnDate) {
  const due = dayjs(dueDate, 'YYYY-MM-DD', true);
  const returned = dayjs(returnDate, 'YYYY-MM-DD', true);
  if (!due.isValid() || !returned.isValid()) {
    throw new Error('Dates must be valid and in YYYY-MM-DD format');
  }
  const lateDays = Math.max(0, returned.diff(due, 'day'));
  return { lateDays, fine: lateDays * RATE };
}

module.exports = { calculateFine, RATE };
