import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  getDocs,
} from 'firebase/firestore'
import { db } from '../firebase.js'

// Subscribe to promotions belonging to one vendor.
export function subscribeToPromos(vendorId, ownerUid, onData, onError) {
  const q = query(
    collection(db, 'promos'),
    where('vendorId', '==', vendorId),
    where('ownerUid', '==', ownerUid)
  )

  return onSnapshot(
    q,
    (snapshot) => {
      const promos = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))
      onData(promos)
    },
    onError
  )
}

// Create a new promotion.
export function createPromo(vendorId, ownerUid, promo) {
  return addDoc(collection(db, 'promos'), {
    vendorId,
    ownerUid,
    code: promo.code.trim().toUpperCase(),
    discountType: promo.discountType,
    discountValue: Number(promo.discountValue),
    active: true,
    expiresAt: promo.expiresAt
      ? new Date(`${promo.expiresAt}T23:59:59`)
      : null,
    createdAt: serverTimestamp(),
  })
}

// Activate or deactivate a promotion.
export function setPromoActive(promoId, active) {
  return updateDoc(doc(db, 'promos', promoId), { active })
}

// Delete a promotion.
export function deletePromo(promoId) {
  return deleteDoc(doc(db, 'promos', promoId))
}

export async function validatePromo(vendorId, code) {
  const q = query(
    collection(db, 'promos'),
    where('vendorId', '==', vendorId),
    where('code', '==', code.trim().toUpperCase()),
    where('active', '==', true)
  )

  const snapshot = await getDocs(q)

  if (snapshot.empty) {
    return {
      valid: false,
      message: 'Invalid or inactive promo code.',
    }
  }

  const promo = {
    id: snapshot.docs[0].id,
    ...snapshot.docs[0].data(),
  }

  if (promo.expiresAt && promo.expiresAt.toDate() < new Date()) {
    return {
      valid: false,
      message: 'This promo code has expired.',
    }
  }

  return { valid: true, promo }
}

// Calculate discount.
export function calculateDiscount(subtotal, promo) {
  if (promo.discountType === 'percentage') {
    return Math.min(
      subtotal,
      subtotal * promo.discountValue / 100
    )
  }

  return Math.min(subtotal, promo.discountValue)
}
