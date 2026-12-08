## 2419091 (Aznil) — Feature: `favorites`
- **Tool Used:** Gemini
- **My Work:** Designed and implemented the `favorites` feature (`useFavorites.js`, `FavoriteButton.jsx`, `FavoritesPage.jsx`), set up the `/favorites` route and navbar link, and integrated the favorite toggle button into `MenuItemCard`.
- **AI Assistance:** Used Gemini to debug state/prop passing errors (`shopId` propagation from `VendorPage` to `MenuItemCard`), resolve Firestore permission issues, and verify the `favorites` security rule syntax in `firestore.rules`.
- **Verification:** Manually tested real time bookmarking, unbookmarking, cross-shop persistence, and Firestore rule enforcement locally using `npm run dev`.