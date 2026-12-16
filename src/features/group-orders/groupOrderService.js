// Feature: group-orders · owner 2415575
// Firestore service for group orders (groupOrders/{id} and its items).

import { db } from '../../firebase.js'
import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'

export async function createGroupOrder({ title, vendorId, vendorName, user }) {
  const docRef = await addDoc(collection(db, 'groupOrders'), {
    title,
    vendorId,
    vendorName,
    hostUid: user.uid,
    hostName: user.displayName || user.email || 'Student',
    memberUids: [user.uid],
    status: 'open',
    createdAt: serverTimestamp(),
  })
  return docRef.id
}

export async function joinGroupOrder(orderId, user) {
  await updateDoc(doc(db, 'groupOrders', orderId.trim()), {
    memberUids: arrayUnion(user.uid),
  })
}

export function subscribeToMyGroupOrders(uid, onData, onError) {
  const ordersQuery = query(
    collection(db, 'groupOrders'),
    where('memberUids', 'array-contains', uid),
  )
  return onSnapshot(
    ordersQuery,
    (snapshot) => {
      const orders = snapshot.docs.map((snapshotDoc) => ({
        id: snapshotDoc.id,
        ...snapshotDoc.data(),
      }))
      orders.sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0),
      )
      onData(orders)
    },
    onError,
  )
}

export function subscribeToGroupOrder(orderId, onData, onError) {
  return onSnapshot(
    doc(db, 'groupOrders', orderId),
    (snapshot) =>
      onData(
        snapshot.exists()
          ? { id: snapshot.id, ...snapshot.data() }
          : null,
      ),
    onError,
  )
}

export function subscribeToGroupOrderItems(orderId, onData, onError) {
  return onSnapshot(
    collection(db, 'groupOrders', orderId, 'items'),
    (snapshot) =>
      onData(
        snapshot.docs.map((snapshotDoc) => ({
          id: snapshotDoc.id,
          ...snapshotDoc.data(),
        })),
      ),
    onError,
  )
}

export async function addGroupOrderItem(orderId, menuItem, user) {
  await addDoc(collection(db, 'groupOrders', orderId, 'items'), {
    menuItemId: menuItem.id,
    name: menuItem.name,
    price: Number(menuItem.price),
    quantity: 1,
    addedByUid: user.uid,
    addedByName: user.displayName || user.email || 'Student',
    createdAt: serverTimestamp(),
  })
}

export function removeGroupOrderItem(orderId, itemId) {
  return deleteDoc(doc(db, 'groupOrders', orderId, 'items', itemId))
}

export function submitGroupOrder(orderId) {
  return updateDoc(doc(db, 'groupOrders', orderId), {
    status: 'submitted',
  })
}

export async function fetchApprovedVendors() {
  const vendorsQuery = query(
    collection(db, 'vendors'),
    where('approved', '==', true),
  )
  const vendorsSnapshot = await getDocs(vendorsQuery)

  return Promise.all(
    vendorsSnapshot.docs.map(async (vendorDoc) => {
      const menuSnapshot = await getDocs(
        collection(db, 'vendors', vendorDoc.id, 'menu'),
      )
      return {
        id: vendorDoc.id,
        ...vendorDoc.data(),
        menu: menuSnapshot.docs.map((menuDoc) => ({
          id: menuDoc.id,
          ...menuDoc.data(),
        })),
      }
    }),
  )
}
