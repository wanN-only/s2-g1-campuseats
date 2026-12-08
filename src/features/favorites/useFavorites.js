// Feature: favorites
// Owner: 2419091 (Aznil)
// Custom hook to read and toggle a signed-in student's favorite menu items in Firestore.

import { useEffect, useState } from 'react'
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore'
import { db } from '../../firebase.js'
import { useAuth } from '../../hooks/useAuth.js'

export function useFavorites() {
  const { user } = useAuth()
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      setFavorites([])
      setLoading(false)
      return
    }

    const q = query(
      collection(db, 'favorites'),
      where('userId', '==', user.uid)
    )

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
        setFavorites(list)
        setLoading(false)
      },
      () => {
        setLoading(false)
      }
    )

    return () => unsubscribe()
  }, [user])

  function isFavorite(itemId) {
    return favorites.some((fav) => fav.itemId === itemId)
  }

  async function toggleFavorite(item) {
    if (!user || !item?.id) return

    const docId = `${user.uid}_${item.id}`
    const ref = doc(db, 'favorites', docId)

    if (isFavorite(item.id)) {
      await deleteDoc(ref)
    } else {
      await setDoc(ref, {
        userId: user.uid,
        shopId: item.shopId || item.vendorId || 'unknown-shop',
        vendorId: item.vendorId || item.shopId || 'unknown-shop',
        shopName: item.vendorName || '',
        vendorOwnerUid: item.vendorOwnerUid ?? null,
        itemId: item.id,
        itemName: item.name,
        price: Number(item.price) || 0,
        category: item.category || '',
        description: item.description || '',
        available: item.available ?? true,
        createdAt: serverTimestamp(),
      })
    }
  }

  return { favorites, loading, isFavorite, toggleFavorite }
}