## 2419091 (Aznil) — Feature: `favorites`
- **Tool Used:** Gemini
- **My Work:** Designed and implemented the `favorites` feature (`useFavorites.js`, `FavoriteButton.jsx`, `FavoritesPage.jsx`), set up the `/favorites` route and navbar link, and integrated the favorite toggle button into `MenuItemCard`.
- **AI Assistance:** Used Gemini to debug state/prop passing errors (`shopId` propagation from `VendorPage` to `MenuItemCard`), resolve Firestore permission issues, and verify the `favorites` security rule syntax in `firestore.rules`.
- **Verification:** Manually tested real time bookmarking, unbookmarking, cross-shop persistence, and Firestore rule enforcement locally using `npm run dev`.



## 2329805 (Anas Nazri) — Feature: `promotions`

- **Tool Used:** ChatGPT
- **My Work:** Designed and implemented the `promotions` feature for Kik Foodie (`2329805-Kik-Foodie`). Developed `PromotionsManager.jsx` and `promos.js`, integrated the Promotions Manager into `DashboardPage.jsx`, implemented promotion creation, percentage and fixed-amount discounts, activation and deactivation, and deletion. Integrated promo code application into student checkout through `CheckoutForm.jsx` and `CartPage.jsx`, and updated `orders.js` to calculate and save discount details and final order totals.
- **AI Assistance:** Used ChatGPT to plan the promotions feature structure, generate and refine React components and Firestore service functions, troubleshoot Firestore permission errors, configure promotions security rules, integrate promo code validation into checkout, debug discount calculations and order storage, and guide Git branching and commit workflow.
- **Verification:** Manually tested promotion creation through the vendor dashboard, successfully created the `KIK10` promo code, tested promo code application and discount calculation during checkout, tested order placement, and ran `npm run build` successfully. Committed changes to `feature-promotions-2329805` (`741deb3`).

## 2419671 (Izzat Hamim) — Feature: `surplus`

- **Tool Used:** Claude
- **My Work:** Chose the surplus food feature for Thousand Sunny (`2419671-Thousand-Sunny`): vendors post leftover dishes at a lower price before closing, students browse and order them. Files in `src/features/surplus/` (`surplus.js`, `SurplusManager.jsx`, `SurplusPage.jsx`, `SurplusDeals.jsx`, `ShopSurplus.jsx`), the `/surplus` route and nav link, the dashboard panel, the vendor-page section, and the `surplus` rule block with the `shopOwner(shopId)` helper in `firestore.rules`.
- **AI Assistance:** Used Claude to read the group guides, plan the data model (each deal stores `shopId`, so it works on every shop), generate the components and service functions, and write the security rule.
- **Verification:** Ran `npm run lint` and `npm run build`. Tested as a vendor: posted, changed portions and removed a deal on Thousand Sunny. Tested as a student: saw the deal on /surplus and on the shop page, added it to the cart and checked out; the order reached my dashboard. Checked Mee Tarik Nyawa as a second shop. Rules Playground: create on my own shop allowed, create on 2419091-Mee-Tarik denied.

## 24198507 (Zakwan Yusof) — Feature: `notes`

- **Tool Used:** Claude
- **My Work:** Chose the order notes feature (`2418507-[name]`): students add a note to [each item / the whole order] in the cart, and it is saved with the order and shown to [students / vendors]. Files in `src/features/notes/` (`CartItem.jsx`, `CartPage.jsx`, `CartProvider.jsx`, `orders.js`, `OrdersPage.jsx`).
- **AI Assistance:** Used Claude to write a `notes` security rule, merge the group's Firestore rules after a publish overwrote newer ones, and troubleshoot Firebase deploy and Git pull errors. 
- **Verification:** Ran `npm run lint` and `npm run build`. Tested as a student: added a note, checked out and saw it on the order. Tested as [vendor]: [checked the note that comes with order in the dashboard page].

## 2415575 (Afiq Malek) - Feature: 'Group-Orders'

- **Tool Used:** Gemini and Github Copilot
- **My Work:** Built the `group-orders` feature for CampusEats (s2-g1-campuseats). Created the Group Orders UI components and Firestore service files inside `src/features/group-orders/`, added the `/group-orders` route in `src/main.jsx`, added the navigation link in `src/components/Header.jsx`, and updated `src/index.css` for styling. Also configured firestore.rules so only authenticated group members can read and update shared group order rooms.

- **AI Assistance:** Used Gemini for overall feature planning, generating the React components and Firestore service functions, configuring Firestore security rules, and guiding the Git branching, conflict resolution, and Pull Request workflow. Used GitHub Copilot in VS Code to help debug code issues and refine local edits.

- **Verification:** Manually tested creating a Group Order room locally on http://localhost:5173/group-orders, confirmed invite code generation and Firestore data saving without permission errors, resolved the `Header.jsx` merge conflict with main, and pushed the completed branch to `feature-group-orders-v2`.
