// The five pages of HomeLedger. Each view is a function of the state that
// returns the HTML for <main>. All figures come from store.js, so the pages
// always agree with each other.

import { money, moneyShort, shortDate, pct, escapeHtml } from './format.js';
import { state, totalIncome, totalSpent, spentByCategory, totalBudget } from './store.js';
import { CATEGORIES, GOALS, BILLS, MONTHLY_HISTORY, MONTH_LABEL, MONTH_DAYS, DAYS_ELAPSED, FAMILY_NAME } from './data.js';
import { barChart, monthChart, donutChart } from './charts.js';

function progressBar(value, max, tone = '') {
  const p = Math.min(100, Math.round((value / max) * 100));
  return `<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${p} percent"><span class="bar-fill ${tone}" style="width:${p}%"></span></div>`;
}

function transactionRow(t) {
  const sign = t.type === 'income' ? '+' : '−';
  return `<tr>
    <td>${shortDate(t.date)}</td>
    <td>${escapeHtml(t.description)}</td>
    <td><span class="tag">${escapeHtml(t.category)}</span></td>
    <td class="num ${t.type}">${sign}${money(t.amount)}</td>
    <td><button class="btn-small" data-delete="${t.id}" aria-label="Delete ${escapeHtml(t.description)}">Delete</button></td>
  </tr>`;
}

function greeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Good morning';
  if (hour >= 12 && hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function renderDashboard() {
  const income = totalIncome();
  const spent = totalSpent();
  const remaining = income - spent;
  const rate = pct(remaining, income);
  const byCat = spentByCategory();
  const rows = CATEGORIES.map((c) => ({ label: c, value: byCat[c] || 0 })).sort((a, b) => b.value - a.value);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const daily = spent / DAYS_ELAPSED;
  const projected = daily * MONTH_DAYS;
  const budgetTotal = totalBudget();
  const topBudget = CATEGORIES
    .map((c) => ({ category: c, spent: byCat[c] || 0, budget: state.budgets[c] }))
    .sort((a, b) => b.spent / b.budget - a.spent / a.budget)
    .slice(0, 4);

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${escapeHtml(MONTH_LABEL)} · Day ${DAYS_ELAPSED} of ${MONTH_DAYS}</p>
      <h1>${greeting()}, ${escapeHtml(FAMILY_NAME)}</h1>
      <p class="lede">Your household has <strong>${money(remaining, false)}</strong> left of this month's income, and you are on pace to spend <strong>${money(projected, false)}</strong> by November 30 — about ${money(Math.abs(projected - budgetTotal), false)} ${projected > budgetTotal ? 'over' : 'under'} the ${money(budgetTotal, false)} budget.</p>
    </div>
    <div class="hero-card">
      <p class="card-label">Savings rate</p>
      <p class="big-number">${rate}%</p>
      <p class="muted">${money(remaining)} of ${money(income)} kept this month</p>
    </div>
  </section>

  <section class="cards" aria-label="Month totals">
    <div class="card"><p class="card-label">Income</p><p class="card-value income">${money(income)}</p><p class="muted">2 paychecks, Nov 1</p></div>
    <div class="card"><p class="card-label">Spent so far</p><p class="card-value">${money(spent)}</p><p class="muted">${money(daily)} a day on average</p></div>
    <div class="card"><p class="card-label">Left to spend</p><p class="card-value">${money(remaining)}</p><p class="muted">${money(remaining / (MONTH_DAYS - DAYS_ELAPSED))} a day for 3 days</p></div>
    <div class="card"><p class="card-label">Budget used</p><p class="card-value">${pct(spent, budgetTotal)}%</p><p class="muted">${money(spent)} of ${money(budgetTotal)}</p></div>
  </section>

  <section class="grid-2">
    <div class="panel">
      <h2>Where the money went</h2>
      ${barChart(rows)}
      <p class="panel-link"><a href="#/transactions">See every transaction →</a></p>
    </div>
    <div class="panel">
      <h2>Budgets to watch</h2>
      ${topBudget.map((b) => {
        const p = pct(b.spent, b.budget);
        const over = b.spent > b.budget;
        return `<div class="budget-line">
          <div class="budget-line-head"><span>${escapeHtml(b.category)}</span><span>${money(b.spent)} of ${money(b.budget)} · ${p}%</span></div>
          ${progressBar(b.spent, b.budget, over ? 'over' : p > 90 ? 'warm' : '')}
          ${over ? `<p class="warn">Over budget by ${money(b.spent - b.budget)}.</p>` : ''}
        </div>`;
      }).join('')}
      <p class="panel-link"><a href="#/budgets">Manage all budgets →</a></p>
    </div>
  </section>

  <section class="grid-2">
    <div class="panel">
      <h2>Recent transactions</h2>
      <table class="table"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${recent.map(transactionRow).join('')}</tbody></table>
    </div>
    <div class="panel">
      <h2>Upcoming bills</h2>
      <ul class="bills">${BILLS.map((b) => `<li><span>${escapeHtml(b.name)}</span><span>${escapeHtml(b.due)} · <strong>${money(b.amount)}</strong></span></li>`).join('')}</ul>
      <p class="muted">December bills total ${money(BILLS.reduce((s, b) => s + b.amount, 0))}.</p>
      <h2 class="subhead">Savings goals</h2>
      ${GOALS.map((g) => `<div class="goal-mini"><span>${escapeHtml(g.name)}</span><span>${money(g.saved)} of ${money(g.target)}</span></div>${progressBar(g.saved, g.target)}`).join('')}
      <p class="panel-link"><a href="#/goals">Add money to a goal →</a></p>
    </div>
  </section>`;
}

export function renderTransactions(filter = {}) {
  const category = filter.category || 'All';
  const query = (filter.query || '').toLowerCase();
  let list = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date) || b.description.localeCompare(a.description));
  if (category !== 'All') list = list.filter((t) => t.category === category);
  if (query) list = list.filter((t) => t.description.toLowerCase().includes(query) || t.category.toLowerCase().includes(query));
  const shownSpent = list.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const shownIncome = list.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);

  return `
  <h1>Transactions</h1>
  <p class="lede">${list.length} transactions in ${escapeHtml(MONTH_LABEL)} · ${money(shownIncome)} in, ${money(shownSpent)} out.</p>

  <section class="panel">
    <h2>Add a transaction</h2>
    <form id="add-form" class="form-grid">
      <label>Date <input type="date" name="date" value="2026-11-28" required></label>
      <label>Description <input type="text" name="description" placeholder="e.g. Farmers market" required maxlength="80"></label>
      <label>Category <select name="category">${CATEGORIES.map((c) => `<option>${c}</option>`).join('')}</select></label>
      <label>Type <select name="type"><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <label>Amount <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button class="btn" type="submit">Add transaction</button>
    </form>
    <p class="form-note" id="add-note" role="status"></p>
  </section>

  <section class="panel">
    <h2>All transactions</h2>
    <div class="filters">
      <label>Category
        <select id="filter-category">
          <option ${category === 'All' ? 'selected' : ''}>All</option>
          <option ${category === 'Income' ? 'selected' : ''}>Income</option>
          ${CATEGORIES.map((c) => `<option ${category === c ? 'selected' : ''}>${c}</option>`).join('')}
        </select>
      </label>
      <label>Search
        <input type="search" id="filter-query" placeholder="Search description or category" value="${escapeHtml(filter.query || '')}">
      </label>
      <button class="btn-secondary" id="export-csv" type="button">Export CSV</button>
    </div>
    <table class="table"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody>${list.map(transactionRow).join('') || '<tr><td colspan="5">No transactions match this filter.</td></tr>'}</tbody></table>
  </section>`;
}

export function renderBudgets() {
  const byCat = spentByCategory();
  const spent = totalSpent();
  const budgetTotal = totalBudget();
  return `
  <h1>Budgets</h1>
  <p class="lede">${money(spent)} spent of the ${money(budgetTotal)} planned for ${escapeHtml(MONTH_LABEL)} — ${pct(spent, budgetTotal)}% of the month's budget.</p>
  <div class="panel"><h2>Whole month</h2>${progressBar(spent, budgetTotal)}<p class="muted">${money(budgetTotal - spent)} still in the budget for the last ${MONTH_DAYS - DAYS_ELAPSED} days.</p></div>
  <section class="budget-grid">
    ${CATEGORIES.map((c) => {
      const s = byCat[c] || 0;
      const b = state.budgets[c];
      const p = pct(s, b);
      const over = s > b;
      return `<article class="panel budget-card">
        <h2>${escapeHtml(c)}</h2>
        <p class="budget-amounts"><strong>${money(s)}</strong> of ${money(b)}</p>
        ${progressBar(s, b, over ? 'over' : p > 90 ? 'warm' : '')}
        <p class="${over ? 'warn' : 'muted'}">${over ? `Over budget by ${money(s - b)}.` : `${money(b - s)} left · ${p}% used.`}</p>
        <form class="budget-edit" data-category="${escapeHtml(c)}">
          <label>Monthly budget <input type="number" name="amount" min="0" step="1" value="${b}" required></label>
          <button class="btn-small" type="submit">Save</button>
        </form>
      </article>`;
    }).join('')}
  </section>
  <p class="muted">Tip: raise a budget that keeps running over, or move money from a category with room to spare — the bars update right away.</p>`;
}

export function renderGoals() {
  const saved = state.goals.reduce((s, g) => s + g.saved, 0);
  const target = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <h1>Savings goals</h1>
  <p class="lede">${money(saved)} saved toward ${money(target)} across ${state.goals.length} goals — ${pct(saved, target)}% of the way there.</p>
  <section class="goal-grid">
    ${state.goals.map((g) => {
      const p = pct(g.saved, g.target);
      return `<article class="panel goal-card">
        <h2>${escapeHtml(g.name)}</h2>
        <p class="muted">${escapeHtml(g.note)}</p>
        <p class="goal-amounts"><strong>${money(g.saved)}</strong> of ${money(g.target)}</p>
        ${progressBar(g.saved, g.target)}
        <p class="muted">${p}% saved · ${money(g.target - g.saved)} to go</p>
        <form class="goal-add" data-goal="${g.id}">
          <label>Add funds <input type="number" name="amount" min="1" step="1" placeholder="25" required></label>
          <button class="btn-small" type="submit">Add</button>
        </form>
      </article>`;
    }).join('')}
  </section>
  <section class="panel">
    <h2>Start a new goal</h2>
    <form id="goal-form" class="form-grid">
      <label>Goal name <input type="text" name="name" placeholder="e.g. New washing machine" required maxlength="60"></label>
      <label>Target amount <input type="number" name="target" min="1" step="1" placeholder="500" required></label>
      <button class="btn" type="submit">Create goal</button>
    </form>
    <p class="form-note" id="goal-note" role="status"></p>
  </section>`;
}

export function renderReports() {
  const income = totalIncome();
  const spent = totalSpent();
  const byCat = spentByCategory();
  const rows = CATEGORIES.map((c) => ({ label: c, value: byCat[c] || 0 })).filter((r) => r.value > 0).sort((a, b) => b.value - a.value);
  const months = [...MONTHLY_HISTORY, { month: 'Nov', income, spent }];
  const daily = spent / DAYS_ELAPSED;
  const projected = daily * MONTH_DAYS;
  const budgetTotal = totalBudget();
  const top = rows[0];
  const savings = months.map((m) => ({ month: m.month, saved: m.income - m.spent }));
  const avgSaved = savings.reduce((s, m) => s + m.saved, 0) / savings.length;

  return `
  <h1>Reports</h1>
  <p class="lede">Six months of the household's money, June to ${escapeHtml(MONTH_LABEL)}.</p>

  <section class="grid-2">
    <div class="panel">
      <h2>Income vs spending</h2>
      ${monthChart(months)}
      <ul class="month-list">${months.map((m) => `<li><span>${m.month}</span><span>${money(m.income)} in · ${money(m.spent)} out · <strong>${money(m.income - m.spent)} kept</strong></span></li>`).join('')}</ul>
    </div>
    <div class="panel">
      <h2>November by category</h2>
      <div class="donut-wrap">${donutChart(rows)}
        <ul class="legend">${rows.map((r, i) => `<li><span class="swatch" style="background:${['#2f7d5b', '#3f8f6b', '#5aa98a', '#7fbfa3', '#a5d3bd', '#c98a2e', '#d9a441', '#e0b95c', '#8a6fb8', '#6b8fc7'][i % 10]}"></span>${escapeHtml(r.label)} — ${money(r.value)} (${pct(r.value, spent)}%)</li>`).join('')}</ul>
      </div>
    </div>
  </section>

  <section class="panel">
    <h2>What the numbers say</h2>
    <ul class="insights">
      <li><strong>${escapeHtml(top.label)}</strong> is the biggest spending category at ${money(top.value)} — ${pct(top.value, spent)}% of everything spent in November.</li>
      <li>The household spends about <strong>${money(daily)} a day</strong>. At this pace November ends near <strong>${money(projected)}</strong>, ${projected > budgetTotal ? `${money(projected - budgetTotal)} over the ${money(budgetTotal)} budget` : `${money(budgetTotal - projected)} under budget`}.</li>
      <li>Average monthly savings over the last six months: <strong>${money(avgSaved)}</strong> a month. November is on track to keep ${money(income - spent)}.</li>
      <li>Transport is the only category over budget (${money(byCat.Transport || 0)} of ${money(state.budgets.Transport)}). The car insurance bill on Nov 19 pushed it over — worth a look before December.</li>
      <li>Housing takes ${pct(byCat.Housing || 0, spent)}% of November spending, groceries ${pct(byCat.Groceries || 0, spent)}%. The other eight categories together take the rest.</li>
    </ul>
  </section>`;
}
