
const fs = require('fs');
const _ = require('lodash');

// Convert file text into expense objects
const parseExpenses = (text) => {
  return text.trim().split('\n').map((line) => {
    const parts = line.trim().split(',');

    return {
      category: parts[0],
      amount: Number(parts[1])
    };
  });
};

// Read file synchronously
console.time('sync read');

const text = fs.readFileSync('expenses.txt', 'utf8');

console.timeEnd('sync read');

// Convert text into an array
const expenses = parseExpenses(text);

console.log('First expense:', expenses[0]);


const totalSpent = expenses.reduce((total, e) => {
  return total + e.amount;
}, 0);

console.log('Total spent:', totalSpent);

const bigExpenses = expenses.filter((e) => {
  return e.amount > 500;
});

console.log('Big expenses:', bigExpenses);
console.log('Number of big expenses:', bigExpenses.length);

const withFee = expenses.map((e) => {
  return {
    ...e,
    amount: e.amount + 50
  };
});

console.log('Expenses with fee:', withFee);

console.log('Original first expense:', expenses[0]);
console.log('First expense with fee:', withFee[0]);
// Calculate total expenses for each category
const categoryTotals = {};

for (const expense of expenses) {
  if (categoryTotals[expense.category] === undefined) {
    categoryTotals[expense.category] = 0;
  }

  categoryTotals[expense.category] += expense.amount;
}

console.log('Category totals:', categoryTotals);

// Return a note for each category
function budgetNote(category) {
  switch (category) {
    case 'food':
      return 'Daily need';
    case 'travel':
      return 'Commute';
    case 'books':
      return 'Study';
    default:
      return 'Other';
  }
}

console.log('Food note:', budgetNote('food'));
console.log('Travel note:', budgetNote('travel'));
console.log('Books note:', budgetNote('books'));
console.log('Entertainment note:', budgetNote('entertainment'));
// Create a summary for each category
const categories = Object.keys(categoryTotals);

categories.forEach((category) => {
  const total = categoryTotals[category];

  const status = total > 1500 ? 'OVER 1500' : 'OK';

  console.log(`${category}: ₹${total} - ${status}`);
});
// Create a budget tracker using a closure
function createBudgetTracker(limit) {
  let spent = 0;

  return function (amount) {
    spent += amount;

    if (spent > limit) {
      console.log(`Over budget by ${spent - limit}`);
    } else {
      console.log(`Remaining: ${limit - spent}`);
    }
  };
}

// Set the budget limit to 1000
const trackBudget = createBudgetTracker(1000);

// Record three expenses
trackBudget(300);
trackBudget(500);
trackBudget(400);
// Asynchronous file reading
console.log('Async read started');

fs.readFile('expenses.txt', 'utf8', (err, data) => {
  if (err) {
    console.log('Error reading file:', err);
    return;
  }

  console.log('Async read finished');
});

// Run a loop while the file is being read
for (let i = 0; i < 1000000; i++) {
  // Loop work
}

console.log('Loop finished');