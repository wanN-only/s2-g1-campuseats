// Feature: surplus · owner 2419671
// Firestore service for surplus food deals: leftover dishes a vendor sells cheaper
// before closing. Each deal stores its shopId, so the feature works on every shop.
// Collection: surplus/{dealId}

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../../firebase.js'

const list = (snapshot) => snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))

// A deal is live while it has stock left and its pickup time has not passed.
export function isLive(deal, now = new Date()) {
  const until = deal.availableUntil?.toDate?.()
  return deal.quantity > 0 && (!until || until > now)
}

// Turn "HH:MM" into today's Date at that time.
export function todayAt(time) {
  const [h, m] = time.split(':').map(Number)
  const date = new Date()
  date.setHours(h, m, 0, 0)
  return date
}

// Every deal from every shop (students browse these on /surplus).
export function subscribeToAllSurplus(onData, onError) {
  return onSnapshot(collection(db, 'surplus'), (s) => onData(list(s)), onError)
}

// Deals of one shop (the vendor page and the vendor dashboard).
export function subscribeToShopSurplus(shopId, onData, onError) {
  const q = query(collection(db, 'surplus'), where('shopId', '==', shopId))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}

// Vendor posts a new deal for their own shop.
export function createSurplus(vendor, ownerUid, values) {
  return addDoc(collection(db, 'surplus'), {
    shopId: vendor.id,
    shopName: vendor.name,
    ownerUid,
    itemName: values.itemName.trim(),
    originalPrice: Number(values.originalPrice),
    surplusPrice: Number(values.surplusPrice),
    quantity: Number(values.quantity),
    availableUntil: todayAt(values.pickupUntil),
    // Optional photo link (no uploads); the service worker caches it for offline.
    photoUrl: values.photoUrl?.trim() || null,
    createdAt: serverTimestamp(),
  })
}

// Vendor changes how many portions are left (0 = sold out).
export const setSurplusQuantity = (dealId, quantity) =>
  updateDoc(doc(db, 'surplus', dealId), { quantity: Math.max(0, quantity) })

export const deleteSurplus = (dealId) => deleteDoc(doc(db, 'surplus', dealId))
