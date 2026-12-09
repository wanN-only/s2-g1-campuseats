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