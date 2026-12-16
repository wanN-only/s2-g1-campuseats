Firebase project ID: campuseats-2418507

# CampusEats — Section 2 Group 1 (`s2-g1-campuseats`)

## Group Members

-**2418507** (Zakwan) — Shop: `2418507-Nasi Bangla` | Feature: `notes` (`src/features/notes/`)

- **2415575** (Afiq Malek) - Shop: `2415575_mawarcafe` | Feature: `Group Orders (Feature #5)` (`src/features/group-orders/`)

- **2329805** (Anas Nazri) — Shop: `2329805-Kik-Foodie` | Feature: `Promotions (Feature #10)` (`src/components/PromotionsManager.jsx, src/services/promos.js`)
  
- **2419671** (Izzat Hamim) — Shop: `2419671-Thousand-Sunny` | Feature: `surplus` (Surplus food deals) | Branch: `feature-surplus` (`src/features/surplus/`)

- **2419091** (Aznil) — Shop: `2419091-Mee-Tarik` | Feature: `favorites` (`src/features/favorites/`)

# CampusEats: Week 5 starter (BICS 3301)

The end-of-Week-5 CampusEats app: everything from Weeks 1–4 (custom hooks, cart context,
routing) plus Firebase Authentication (register, log in with email or Google, log out,
protected cart and orders pages). Use it if your own app is not ready for Week 6
(Route B in "W05_Choose_Your_Route_v2" on iTa'LeeM).

## How to use it
Follow Step 3 of the "Choose your route" guide. In short:
1. Keep your own repo. Tag `react-done` (M1) and push it first.
2. Replace your app files with these. Keep your own `.git`, `README.md`, `AI_USAGE.md`,
   `REFLECTION.md` and `.env.local`.
3. Put your own shop back into `public/api/vendors.json` and bring your personal feature across.
4. No `.env.local` yet? Copy `.env.example` to `.env.local` and paste the six values from
   your own Firebase project (pre-work Part 4). Turn on Email/Password and Google sign-in.
5. `npm install`, then `npm run dev`. Register an account, log in, log out.
6. Add "Base: switched to the Week 5 starter on <date>" to your README and commit
   `Switch to Week 5 starter`.

## Deploying Firestore rules

Group Orders requires the rules in `firestore.rules` to be deployed to the same Firebase
project used by the app (`VITE_FIREBASE_PROJECT_ID` in `.env.local`); editing this file
locally does not update the project's rules. After signing in to Firebase CLI with
access to that project, deploy them from the repository root:

```sh
firebase deploy --only firestore:rules --project YOUR_FIREBASE_PROJECT_ID
```

## Marks
- M1 and Weeks 1–4: your own work at your own tags. Unchanged.
- Firebase marks count from Week 6, for everyone. The starter itself earns and loses no marks.
- Students who did Lab 5 themselves (their own `week-5` tag with working login) get a bonus mark.
