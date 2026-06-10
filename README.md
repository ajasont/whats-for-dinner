# 🍽️ What's for Dinner?

A weekly grocery and meal planner for two, with a budget tracker and a meal-idea
generator that suggests recipes based on the ingredients already on your list.

## Features

- **Weekly grocery list** — add items with price estimates and categories
  (with quick-add suggestions and typical prices for ~90 common items),
  adjust quantities, and check items off as you shop.
- **Budget tracking** — set a weekly budget and watch *planned* vs. *actually
  spent* bars per week, plus a monthly roll-up across all weeks of the month.
- **Meal ideas** — 36 built-in recipes ranked by how many of their ingredients
  are already on your grocery list. Filter by style (quick, vegetarian, date
  night, budget…), see what's missing, and add the missing ingredients to your
  list in one click with an estimated cost.
- **Week plan** — assign suggested recipes (or your own custom meals,
  leftovers, takeout) to each day of the week.
- **Month view** — see every week of the month at a glance: item counts,
  planned meals, and budget status.
- **Shared data** — everything is saved in your browser (localStorage).
  Use Export / Import to move your plan between devices or share it with
  your partner.

## Running it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

The production build is fully static — host `dist/` anywhere (GitHub Pages,
Netlify, a USB stick…).

## How the two of you might use it

1. Set your weekly budget on the **Month & Budget** tab.
2. Add what you want to buy on the **Groceries** tab — the running total shows
   how much budget is left.
3. Open **Meal Ideas** to see what you can cook with what you're buying; add
   any missing ingredients (the budget bars update instantly).
4. Assign meals to days on the **Week Plan** tab.
5. While shopping, check items off — the *spent* bar tracks your real total.
