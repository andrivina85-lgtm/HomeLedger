// HomeLedger's router and wiring: hash routes for the five pages, and the
// handlers that make every form and button on those pages do its job.

import { state, addTransaction, deleteTransaction, setBudget, addToGoal, addGoal, resetDemo } from './store.js';
import { renderDashboard, renderTransactions, renderBudgets, renderGoals, renderReports } from './views.js';
import { money } from './format.js';

const app = document.getElementById('app');
const nav = document.getElementById('main-nav');

const ROUTES = {
  '/': renderDashboard,
  '/transactions': renderTransactions,
  '/budgets': renderBudgets,
  '/goals': renderGoals,
  '/reports': renderReports,
};

let txFilter = { category: 'All', query: '' };

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  app.innerHTML = route === '/transactions' ? renderTransactions(txFilter) : ROUTES[route]();
  for (const link of nav.querySelectorAll('a')) {
    const href = link.getAttribute('href');
    if (href === '#' + route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  window.scrollTo(0, 0);
}

function download(filename, text, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function exportCsv() {
  const lines = ['Date,Description,Category,Type,Amount'];
  for (const t of [...state.transactions].sort((a, b) => a.date.localeCompare(b.date))) {
    const desc = '"' + t.description.replace(/"/g, '""') + '"';
    lines.push([t.date, desc, t.category, t.type, t.amount.toFixed(2)].join(','));
  }
  download('homeledger-november-2026.csv', lines.join('\n'), 'text/csv');
}

app.addEventListener('submit', (event) => {
  const form = event.target;
  event.preventDefault();

  if (form.id === 'add-form') {
    const data = new FormData(form);
    const amount = Number(data.get('amount'));
    if (!Number.isFinite(amount) || amount <= 0) return;
    addTransaction({
      date: String(data.get('date')),
      description: String(data.get('description')).trim(),
      category: String(data.get('category')),
      type: String(data.get('type')),
      amount,
    });
    document.getElementById('add-note').textContent = `Added ${money(amount)} — ${String(data.get('description')).trim()}.`;
    render();
    return;
  }

  if (form.classList.contains('budget-edit')) {
    const amount = Number(new FormData(form).get('amount'));
    if (Number.isFinite(amount) && amount >= 0) setBudget(form.dataset.category, amount);
    render();
    return;
  }

  if (form.classList.contains('goal-add')) {
    const amount = Number(new FormData(form).get('amount'));
    if (Number.isFinite(amount) && amount > 0) addToGoal(form.dataset.goal, amount);
    render();
    return;
  }

  if (form.id === 'goal-form') {
    const data = new FormData(form);
    const target = Number(data.get('target'));
    if (!Number.isFinite(target) || target <= 0) return;
    addGoal(String(data.get('name')).trim(), target);
    document.getElementById('goal-note').textContent = `Goal created: ${String(data.get('name')).trim()} — target ${money(target)}.`;
    render();
  }
});

app.addEventListener('click', (event) => {
  const del = event.target.closest('[data-delete]');
  if (del) {
    deleteTransaction(del.dataset.delete);
    render();
    return;
  }
  if (event.target.id === 'export-csv') exportCsv();
});

app.addEventListener('change', (event) => {
  if (event.target.id === 'filter-category') {
    txFilter.category = event.target.value;
    render();
  }
});

app.addEventListener('input', (event) => {
  if (event.target.id === 'filter-query') {
    txFilter.query = event.target.value;
    const route = currentRoute();
    if (route === '/transactions') {
      app.innerHTML = renderTransactions(txFilter);
      const box = document.getElementById('filter-query');
      box.focus();
      box.setSelectionRange(box.value.length, box.value.length);
    }
  }
});

document.getElementById('reset-demo').addEventListener('click', () => {
  resetDemo();
  txFilter = { category: 'All', query: '' };
  render();
});

window.addEventListener('hashchange', render);
render();
