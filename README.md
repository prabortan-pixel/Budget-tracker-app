# Pocket Budget — Daily Student Budget & Pocket Money Tracker

A clean, modern, mobile-first expense tracker built for students managing their monthly pocket money. Track income and daily spending in Indian Rupees (₹), see exactly how much you can safely spend today, and review any day of the month with an interactive calendar.

## 🔗 Live Demo
[View Live Website](https://student-budget-track-71dm.bolt.host)

## Features

- **Income & Expense entries** — record pocket money, extra cash, and daily spending with amount, category, optional note, and date.
- **Dashboard** — net remaining balance, monthly allowance, total spent this month, and a spending progress bar.
- **Daily Safe Limit** — automatically calculates remaining balance ÷ days left in the month, so you always know what today's budget is.
- **Interactive Calendar** — tap any date to open a daily breakdown with totals and transactions. Color-coded dots show days within budget (green), over budget (red), or income-only (blue).
- **Category Breakdown** — simple bar chart showing where the money went (Transport/Auto, Canteen/Food, Prints/Stationery, Hangout, Misc).
- **Quick Entry** — prominent floating "+" button with preset category chips for fast one-handed entry.
- **Dark mode friendly** — clean UI that adapts to your system theme.
- **Offline persistence** — all data is saved automatically in your browser's local storage. No account or internet connection needed.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Lucide React icons

## Getting Started

```bash
npm install
npm run dev
```

Open the app in your browser and set your monthly allowance from the dashboard to start tracking.

## Project Structure

```
src/
  components/   UI components (dashboard, calendar, sheets, forms)
  hooks/        Budget state management with local storage sync
  lib/          Budget math, date helpers, money formatting, categories
  types.ts      Shared TypeScript types
```

## License

MIT
