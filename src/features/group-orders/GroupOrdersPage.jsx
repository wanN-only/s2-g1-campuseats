// Feature: group-orders · owner 2415575
// Firestore service for group orders (groupOrders/{id} and its items).

import { useEffect, useState } from 'react'
import { useAuth } from '../../hooks/useAuth.js'
import {
  addGroupOrderItem,
  createGroupOrder,
  fetchApprovedVendors,
  joinGroupOrder,
  removeGroupOrderItem,
  submitGroupOrder,
  subscribeToGroupOrder,
  subscribeToGroupOrderItems,
  subscribeToMyGroupOrders,
} from './groupOrderService.js'

function GroupOrdersPage() {
  const { user } = useAuth()
  const [vendors, setVendors] = useState([])
  const [vendorsLoading, setVendorsLoading] = useState(true)
  const [myOrders, setMyOrders] = useState([])
  const [activeOrderId, setActiveOrderId] = useState(null)
  const [activeOrder, setActiveOrder] = useState(null)
  const [items, setItems] = useState([])
  const [title, setTitle] = useState('')
  const [selectedVendorId, setSelectedVendorId] = useState('')
  const [joinCode, setJoinCode] = useState('')
  const [error, setError] = useState('')
  const [pendingAction, setPendingAction] = useState('')

  useEffect(() => {
    let active = true
    fetchApprovedVendors()
      .then((list) => {
        if (!active) return
        setVendors(list)
        setSelectedVendorId(list[0]?.id ?? '')
      })
      .catch((err) => {
        if (active) setError(`Could not load shops: ${err.message}`)
      })
      .finally(() => {
        if (active) setVendorsLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!user) {
      setMyOrders([])
      return
    }
    return subscribeToMyGroupOrders(
      user.uid,
      setMyOrders,
      (err) => setError(`Could not load your group orders: ${err.message}`),
    )
  }, [user])

  useEffect(() => {
    if (!activeOrderId) {
      setActiveOrder(null)
      setItems([])
      return
    }

    const handleSubscriptionError = (err) => {
      setError(
        `Could not load this group order. Make sure you joined it with a valid invite code. ${err.message}`,
      )
    }
    const unsubscribeOrder = subscribeToGroupOrder(
      activeOrderId,
      (order) => {
        setActiveOrder(order)
        if (!order) setError('That group order could not be found.')
      },
      handleSubscriptionError,
    )
    const unsubscribeItems = subscribeToGroupOrderItems(
      activeOrderId,
      setItems,
      handleSubscriptionError,
    )
    return () => {
      unsubscribeOrder()
      unsubscribeItems()
    }
  }, [activeOrderId])

  async function handleCreate(event) {
    event.preventDefault()
    setError('')
    const vendor = vendors.find((item) => item.id === selectedVendorId)
    if (!title.trim() || !vendor || !user) return

    setPendingAction('create')
    try {
      const newOrderId = await createGroupOrder({
        title: title.trim(),
        vendorId: vendor.id,
        vendorName: vendor.name,
        user,
      })
      setTitle('')
      setActiveOrderId(newOrderId)
    } catch (err) {
      setError(`Could not create the group order: ${err.message}`)
    } finally {
      setPendingAction('')
    }
  }

  async function handleJoin(event) {
    event.preventDefault()
    setError('')
    if (!joinCode.trim() || !user) return

    setPendingAction('join')
    try {
      const orderId = joinCode.trim()
      await joinGroupOrder(orderId, user)
      setJoinCode('')
      setActiveOrderId(orderId)
    } catch (err) {
      setError(`Could not join the group order: ${err.message}`)
    } finally {
      setPendingAction('')
    }
  }

  async function handleAddItem(menuItem) {
    setError('')
    setPendingAction(`add-${menuItem.id}`)
    try {
      await addGroupOrderItem(activeOrder.id, menuItem, user)
    } catch (err) {
      setError(`Could not add ${menuItem.name}: ${err.message}`)
    } finally {
      setPendingAction('')
    }
  }

  async function handleRemoveItem(itemId) {
    setError('')
    setPendingAction(`remove-${itemId}`)
    try {
      await removeGroupOrderItem(activeOrder.id, itemId)
    } catch (err) {
      setError(`Could not remove this item: ${err.message}`)
    } finally {
      setPendingAction('')
    }
  }

  async function handleSubmit() {
    setError('')
    setPendingAction('submit')
    try {
      await submitGroupOrder(activeOrder.id)
    } catch (err) {
      setError(`Could not submit the group order: ${err.message}`)
    } finally {
      setPendingAction('')
    }
  }

  const activeVendor = vendors.find(
    (vendor) => vendor.id === activeOrder?.vendorId,
  )
  const totalAmount = items.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0,
  )
  const isHost = activeOrder?.hostUid === user?.uid
  const isOpen = activeOrder?.status === 'open'

  return (
    <section className="group-orders">
      <h2 className="section-title">Group Orders</h2>
      <p className="muted">
        Start one shared order for your mahallah floor or club. Invite members
        to add their own items.
      </p>

      {error && (
        <p className="field-error group-order-error" role="alert">
          {error}
        </p>
      )}

      {activeOrderId && activeOrder ? (
        <div className="card group-order-room">
          <div className="group-order-heading">
            <div>
              <button
                type="button"
                className="group-order-back"
                onClick={() => {
                  setError('')
                  setActiveOrderId(null)
                }}
              >
                &larr; Back to your group orders
              </button>
              <h3>{activeOrder.title}</h3>
              <p className="muted">
                {activeOrder.vendorName} · {activeOrder.memberUids?.length ?? 1}{' '}
                member(s) · {activeOrder.status}
              </p>
            </div>
            <div className="group-order-invite">
              <span className="muted">Share this invite code</span>
              <code>{activeOrder.id}</code>
            </div>
          </div>

          {isOpen && activeVendor && (
            <div>
              <h3 className="section-title">
                Menu from {activeVendor.name}
              </h3>
              {activeVendor.menu.filter((item) => item.available !== false)
                .length === 0 ? (
                <p className="muted">This shop has no available menu items.</p>
              ) : (
                <div className="grid">
                  {activeVendor.menu
                    .filter((item) => item.available !== false)
                    .map((menuItem) => (
                      <article
                        key={menuItem.id}
                        className="card group-order-menu-item"
                      >
                        <div>
                          <h4>{menuItem.name}</h4>
                          <p className="price">
                            RM {Number(menuItem.price).toFixed(2)}
                          </p>
                        </div>
                        <button
                          type="button"
                          className="btn"
                          disabled={pendingAction === `add-${menuItem.id}`}
                          onClick={() => handleAddItem(menuItem)}
                        >
                          {pendingAction === `add-${menuItem.id}`
                            ? 'Adding…'
                            : 'Add to group order'}
                        </button>
                      </article>
                    ))}
                </div>
              )}
            </div>
          )}

          {!activeVendor && isOpen && (
            <p className="muted">
              This shop is no longer available. You can still view the items
              already added to this group order.
            </p>
          )}

          <div>
            <h3 className="section-title">Shared items ({items.length})</h3>
            {items.length === 0 ? (
              <p className="muted">No items added yet.</p>
            ) : (
              <ul className="group-order-items">
                {items.map((item) => (
                  <li key={item.id}>
                    <div>
                      <strong>{item.name}</strong>
                      <p className="muted">Added by {item.addedByName}</p>
                    </div>
                    <span>
                      RM{' '}
                      {(Number(item.price) * Number(item.quantity)).toFixed(2)}
                    </span>
                    {isOpen &&
                      (item.addedByUid === user.uid || isHost) && (
                        <button
                          type="button"
                          className="link danger"
                          disabled={pendingAction === `remove-${item.id}`}
                          onClick={() => handleRemoveItem(item.id)}
                        >
                          Remove
                        </button>
                      )}
                  </li>
                ))}
              </ul>
            )}

            <div className="group-order-total">
              <strong>Total: RM {totalAmount.toFixed(2)}</strong>
              {isOpen && isHost && items.length > 0 && (
                <button
                  type="button"
                  className="btn group-order-submit"
                  disabled={pendingAction === 'submit'}
                  onClick={handleSubmit}
                >
                  {pendingAction === 'submit'
                    ? 'Submitting…'
                    : 'Submit Group Order'}
                </button>
              )}
            </div>
          </div>
        </div>
      ) : activeOrderId ? (
        <div className="card">
          <p className="muted">
            {error || 'Loading group order...'}
          </p>
          <button
            type="button"
            className="group-order-back"
            onClick={() => {
              setError('')
              setActiveOrderId(null)
            }}
          >
            &larr; Back to your group orders
          </button>
        </div>
      ) : (
        <>
          <div className="group-order-forms">
            <form
              onSubmit={handleCreate}
              className="card form group-order-form"
            >
              <h3>Start a group order</h3>
              <label htmlFor="group-order-title">
                Mahallah floor or club name
              </label>
              <input
                id="group-order-title"
                type="text"
                maxLength={100}
                placeholder="e.g. Faruq Block C Level 3"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
              />
              <label htmlFor="group-order-vendor">Shop</label>
              <select
                id="group-order-vendor"
                value={selectedVendorId}
                onChange={(event) => setSelectedVendorId(event.target.value)}
                disabled={vendorsLoading || vendors.length === 0}
                required
              >
                {vendors.map((vendor) => (
                  <option key={vendor.id} value={vendor.id}>
                    {vendor.name} ({vendor.location})
                  </option>
                ))}
              </select>
              {vendors.length === 0 && !vendorsLoading && (
                <p className="muted">There are no approved shops available.</p>
              )}
              <button
                type="submit"
                className="btn"
                disabled={
                  vendorsLoading ||
                  vendors.length === 0 ||
                  pendingAction === 'create'
                }
              >
                {pendingAction === 'create'
                  ? 'Creating…'
                  : 'Create group order'}
              </button>
            </form>

            <form onSubmit={handleJoin} className="card form group-order-form">
              <h3>Join a group order</h3>
              <label htmlFor="group-order-code">Invite code</label>
              <input
                id="group-order-code"
                type="text"
                placeholder="Paste the code shared by your group"
                value={joinCode}
                onChange={(event) => setJoinCode(event.target.value)}
                required
              />
              <p className="muted">
                You can join while the group order is still open.
              </p>
              <button
                type="submit"
                className="btn"
                disabled={pendingAction === 'join'}
              >
                {pendingAction === 'join' ? 'Joining…' : 'Join group order'}
              </button>
            </form>
          </div>

          <h3 className="section-title">Your group orders</h3>
          {myOrders.length === 0 ? (
            <p className="muted">
              You are not in any group orders yet. Create one or join with an
              invite code.
            </p>
          ) : (
            <div className="grid">
              {myOrders.map((order) => (
                <button
                  type="button"
                  key={order.id}
                  className="card group-order-list-item"
                  onClick={() => {
                    setError('')
                    setActiveOrderId(order.id)
                  }}
                >
                  <span className="group-order-list-heading">
                    <strong>{order.title}</strong>
                    <span className="tag">{order.status}</span>
                  </span>
                  <span className="muted">{order.vendorName}</span>
                  <span className="muted">
                    {order.memberUids?.length ?? 1} member(s) · {order.status}
                  </span>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default GroupOrdersPage
