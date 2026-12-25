import React, { useEffect, useState, useCallback } from 'react';
import { apiRequest, clearAuth, getStoredAuth } from './api';
import AuthPage from './AuthPage';
import WarehouseChart from './WarehouseChart';

const NAV = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'products', label: 'Products & Categories' },
  { key: 'suppliers', label: 'Suppliers' },
  { key: 'warehouses', label: 'Warehouses' },
  { key: 'inventory', label: 'Stock In / Out' },
  { key: 'orders', label: 'Purchase Orders' },
  { key: 'alerts', label: 'Low Stock Alerts' },
  { key: 'reports', label: 'Reports & Analytics' },
  { key: 'users', label: 'Users', adminOnly: true }
];

export default function App() {
  const [auth, setAuth] = useState(getStoredAuth());
  const [tab, setTab] = useState('dashboard');
  const [msg, setMsg] = useState({ type: '', text: '' });

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [movements, setMovements] = useState([]);
  const [orders, setOrders] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [summary, setSummary] = useState({ totalSkus: 0, totalUnits: 0, totalValue: 0, lowStockCount: 0, stockByWarehouse: {} });
  const [users, setUsers] = useState([]);

  const [catForm, setCatForm] = useState({ name: '', description: '' });
  const [prodForm, setProdForm] = useState({ sku: '', name: '', categoryId: '', unitPrice: '', minThreshold: '15', description: '' });
  const [supForm, setSupForm] = useState({ name: '', contactPerson: '', email: '', phone: '', address: '' });
  const [whForm, setWhForm] = useState({ code: '', name: '', location: '', capacity: '5000', managerName: '' });
  const [stockForm, setStockForm] = useState({ itemKey: '', type: 'OUTWARD', quantity: '5', note: '' });
  const [poForm, setPoForm] = useState({ productId: '', supplierId: '', warehouseId: '', quantity: '25', unitCost: '100' });

  const isAdmin = auth?.role === 'ADMIN';

  const notify = (type, text) => {
    setMsg({ type, text });
    setTimeout(() => setMsg({ type: '', text: '' }), 4500);
  };

  const loadAll = useCallback(async () => {
    if (!auth) return;
    try {
      const [p, c, s, w, inv, mov, po, al, sum] = await Promise.all([
        apiRequest('/api/products'),
        apiRequest('/api/categories'),
        apiRequest('/api/suppliers'),
        apiRequest('/api/warehouses'),
        apiRequest('/api/inventory'),
        apiRequest('/api/inventory/movements'),
        apiRequest('/api/purchase-orders'),
        apiRequest('/api/notifications'),
        apiRequest('/api/inventory/reports/summary')
      ]);
      setProducts(p); setCategories(c); setSuppliers(s); setWarehouses(w);
      setInventory(inv); setMovements(mov); setOrders(po); setAlerts(al); setSummary(sum);
      if (auth.role === 'ADMIN') {
        const u = await apiRequest('/api/users');
        setUsers(u);
      }
    } catch (err) {
      notify('error', `Could not load data: ${err.message}`);
    }
  }, [auth]);

  useEffect(() => { loadAll(); }, [loadAll]);

  function handleLogout() {
    clearAuth();
    setAuth(null);
  }

  if (!auth) {
    return <AuthPage onLogin={(data) => { setAuth(data); setTab('dashboard'); }} />;
  }

  const unreadAlerts = alerts.filter((a) => a.status === 'UNREAD');

  async function addCategory(e) {
    e.preventDefault();
    try {
      await apiRequest('/api/categories', { method: 'POST', body: JSON.stringify(catForm) });
      setCatForm({ name: '', description: '' });
      notify('success', 'Category added.');
      loadAll();
    } catch (err) { notify('error', err.message); }
  }

  async function addProduct(e) {
    e.preventDefault();
    try {
      const qs = prodForm.categoryId ? `?categoryId=${prodForm.categoryId}` : '';
      await apiRequest(`/api/products${qs}`, {
        method: 'POST',
        body: JSON.stringify({
          sku: prodForm.sku,
          name: prodForm.name,
          unitPrice: Number(prodForm.unitPrice),
          minThreshold: Number(prodForm.minThreshold),
          description: prodForm.description
        })
      });
      setProdForm({ sku: '', name: '', categoryId: '', unitPrice: '', minThreshold: '15', description: '' });
      notify('success', 'Product created.');
      loadAll();
    } catch (err) { notify('error', err.message); }
  }

  async function deleteProduct(id) {
    try {
      await apiRequest(`/api/products/${id}`, { method: 'DELETE' });
      notify('success', 'Product deleted.');
      loadAll();
    } catch (err) { notify('error', err.message); }
  }

  async function addSupplier(e) {
    e.preventDefault();
    try {
      await apiRequest('/api/suppliers', { method: 'POST', body: JSON.stringify(supForm) });
      setSupForm({ name: '', contactPerson: '', email: '', phone: '', address: '' });
      notify('success', 'Supplier added.');
      loadAll();
    } catch (err) { notify('error', err.message); }
  }

  async function addWarehouse(e) {
    e.preventDefault();
    try {
      await apiRequest('/api/warehouses', { method: 'POST', body: JSON.stringify({ ...whForm, capacity: Number(whForm.capacity) }) });
      setWhForm({ code: '', name: '', location: '', capacity: '5000', managerName: '' });
      notify('success', 'Warehouse added.');
      loadAll();
    } catch (err) { notify('error', err.message); }
  }

  async function submitStockMovement(e) {
    e.preventDefault();
    const item = inventory.find((i) => String(i.id) === stockForm.itemKey);
    if (!item) return notify('error', 'Select an inventory item.');
    try {
      const endpoint = stockForm.type === 'INWARD' ? '/api/inventory/inward' : '/api/inventory/outward';
      await apiRequest(endpoint, {
        method: 'POST',
        body: JSON.stringify({
          productId: item.productId,
          warehouseId: item.warehouseId,
          quantity: Number(stockForm.quantity),
          note: stockForm.note || `${stockForm.type} via dashboard`
        })
      });
      setStockForm({ ...stockForm, quantity: '5', note: '' });
      notify('success', `Stock ${stockForm.type.toLowerCase()} recorded.`);
      loadAll();
    } catch (err) { notify('error', err.message); }
  }

  async function createPO(e) {
    e.preventDefault();
    const p = products.find((x) => String(x.id) === String(poForm.productId));
    const s = suppliers.find((x) => String(x.id) === String(poForm.supplierId));
    const w = warehouses.find((x) => String(x.id) === String(poForm.warehouseId));
    if (!p || !s || !w) return notify('error', 'Choose product, supplier, and warehouse.');
    try {
      await apiRequest('/api/purchase-orders', {
        method: 'POST',
        body: JSON.stringify({
          productId: p.id, productName: p.name,
          supplierId: s.id, supplierName: s.name,
          warehouseId: w.id, warehouseName: w.name,
          quantity: Number(poForm.quantity), unitCost: Number(poForm.unitCost)
        })
      });
      notify('success', 'Purchase order created.');
      loadAll();
    } catch (err) { notify('error', err.message); }
  }

  async function updatePOStatus(id, status) {
    try {
      await apiRequest(`/api/purchase-orders/${id}/status?status=${status}`, { method: 'PATCH' });
      notify('success', status === 'RECEIVED' ? 'PO received & warehouse automatically restocked!' : `PO marked ${status}.`);
      loadAll();
    } catch (err) { notify('error', err.message); }
  }

  async function resolveAlert(id) {
    try {
      await apiRequest(`/api/notifications/${id}/resolve`, { method: 'PATCH' });
      notify('success', 'Alert resolved.');
      loadAll();
    } catch (err) { notify('error', err.message); }
  }

  function startPoFromAlert(alert) {
    const p = products.find((x) => x.id === alert.productId);
    setPoForm({
      productId: String(alert.productId || ''),
      supplierId: String(suppliers[0]?.id || ''),
      warehouseId: String(alert.warehouseId || ''),
      quantity: String(alert.suggestedOrderQuantity || 25),
      unitCost: String(p?.unitPrice || 100)
    });
    setTab('orders');
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon" style={{ width: 32, height: 32, fontSize: 13 }}>SS</div>
          SmartStock IMS
        </div>
        {NAV.filter((n) => !n.adminOnly || isAdmin).map((n) => (
          <button key={n.key} className={`nav-btn ${tab === n.key ? 'active' : ''}`} onClick={() => setTab(n.key)}>
            <span>{n.label}</span>
            {n.key === 'alerts' && unreadAlerts.length > 0 && <span className="nav-pill">{unreadAlerts.length}</span>}
          </button>
        ))}
        <div className="sidebar-footer">
          <div className="user-chip">
            {auth.name}
            <small>{auth.email} · {auth.role}</small>
          </div>
          <button className="btn secondary full sm" onClick={handleLogout}>Sign Out</button>
        </div>
      </aside>

      <main className="main">
        {msg.text && <div className={`banner ${msg.type}`}>{msg.text}</div>}

        {tab === 'dashboard' && (
          <>
            <div className="hero-banner">
              <div>
                <h2>Welcome back, {auth.name}</h2>
                <p>Real-time inventory health &amp; low-stock telemetry across {warehouses.length} warehouses</p>
              </div>
              <button className="btn" onClick={loadAll}>Refresh Data</button>
            </div>
            <div className="kpi-grid">
              <div className="kpi-card"><div className="kpi-label">Total Products</div><div className="kpi-value">{products.length}</div></div>
              <div className="kpi-card"><div className="kpi-label">Total Units in Stock</div><div className="kpi-value">{summary.totalUnits}</div></div>
              <div className="kpi-card success"><div className="kpi-label">Inventory Value</div><div className="kpi-value">₹{Number(summary.totalValue || 0).toLocaleString('en-IN')}</div></div>
              <div className="kpi-card danger"><div className="kpi-label">Low Stock Alerts</div><div className="kpi-value">{unreadAlerts.length}</div></div>
              <div className="kpi-card"><div className="kpi-label">Warehouses</div><div className="kpi-value">{warehouses.length}</div></div>
            </div>

            <div className="grid-2">
              <div className="panel">
                <h3>Stock Distribution by Warehouse</h3>
                <WarehouseChart data={summary.stockByWarehouse} />
              </div>
              <div className="panel">
                <h3>Active Low-Stock Alerts</h3>
                {unreadAlerts.length === 0 ? <div className="empty">All stock levels are healthy.</div> : unreadAlerts.slice(0, 4).map((a) => (
                  <div className="alert-card" key={a.id}>
                    <div>
                      <p>{a.productName}</p>
                      <small>{a.warehouseName} · Qty {a.currentQuantity} / Min {a.minThreshold}</small>
                    </div>
                    {isAdmin && <button className="btn sm" onClick={() => startPoFromAlert(a)}>Create PO</button>}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {tab === 'products' && (
          <>
            <div className="page-header"><div><h2>Products &amp; Categories</h2><p>Manage product catalog and reorder thresholds</p></div></div>
            {isAdmin && (
              <div className="grid-2">
                <div className="panel">
                  <h3>Add Category</h3>
                  <form onSubmit={addCategory}>
                    <div className="form-group"><label>Name</label><input value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} required /></div>
                    <div className="form-group"><label>Description</label><input value={catForm.description} onChange={(e) => setCatForm({ ...catForm, description: e.target.value })} /></div>
                    <button className="btn" type="submit">Add Category</button>
                  </form>
                </div>
                <div className="panel">
                  <h3>Add Product</h3>
                  <form onSubmit={addProduct}>
                    <div className="form-row">
                      <div className="form-group"><label>SKU</label><input value={prodForm.sku} onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })} required /></div>
                      <div className="form-group"><label>Product Name</label><input value={prodForm.name} onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })} required /></div>
                    </div>
                    <div className="form-row">
                      <div className="form-group"><label>Category</label>
                        <select value={prodForm.categoryId} onChange={(e) => setProdForm({ ...prodForm, categoryId: e.target.value })}>
                          <option value="">Select...</option>
                          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                      </div>
                      <div className="form-group"><label>Unit Price (₹)</label><input type="number" min="0" value={prodForm.unitPrice} onChange={(e) => setProdForm({ ...prodForm, unitPrice: e.target.value })} required /></div>
                      <div className="form-group"><label>Min Threshold</label><input type="number" min="0" value={prodForm.minThreshold} onChange={(e) => setProdForm({ ...prodForm, minThreshold: e.target.value })} required /></div>
                    </div>
                    <button className="btn" type="submit">Add Product</button>
                  </form>
                </div>
              </div>
            )}
            <div className="panel">
              <h3>Product Catalog ({products.length})</h3>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>SKU</th><th>Name</th><th>Category</th><th>Unit Price</th><th>Min Threshold</th>{isAdmin && <th>Action</th>}</tr></thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td><span className="badge blue">{p.sku}</span></td>
                        <td><strong>{p.name}</strong></td>
                        <td>{p.category?.name || '-'}</td>
                        <td>₹{p.unitPrice}</td>
                        <td>{p.minThreshold}</td>
                        {isAdmin && <td><button className="btn sm danger" onClick={() => deleteProduct(p.id)}>Delete</button></td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === 'suppliers' && (
          <>
            <div className="page-header"><div><h2>Suppliers</h2><p>Approved vendor directory</p></div></div>
            {isAdmin && (
              <div className="panel">
                <h3>Add Supplier</h3>
                <form onSubmit={addSupplier}>
                  <div className="form-row">
                    <div className="form-group"><label>Company</label><input value={supForm.name} onChange={(e) => setSupForm({ ...supForm, name: e.target.value })} required /></div>
                    <div className="form-group"><label>Contact Person</label><input value={supForm.contactPerson} onChange={(e) => setSupForm({ ...supForm, contactPerson: e.target.value })} required /></div>
                    <div className="form-group"><label>Email</label><input type="email" value={supForm.email} onChange={(e) => setSupForm({ ...supForm, email: e.target.value })} required /></div>
                    <div className="form-group"><label>Phone</label><input value={supForm.phone} onChange={(e) => setSupForm({ ...supForm, phone: e.target.value })} required /></div>
                    <div className="form-group"><label>Address</label><input value={supForm.address} onChange={(e) => setSupForm({ ...supForm, address: e.target.value })} /></div>
                  </div>
                  <button className="btn" type="submit">Add Supplier</button>
                </form>
              </div>
            )}
            <div className="panel">
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Supplier</th><th>Contact</th><th>Email</th><th>Phone</th><th>Location</th></tr></thead>
                  <tbody>
                    {suppliers.map((s) => (
                      <tr key={s.id}><td><strong>{s.name}</strong></td><td>{s.contactPerson}</td><td>{s.email}</td><td>{s.phone}</td><td>{s.address}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === 'warehouses' && (
          <>
            <div className="page-header"><div><h2>Warehouses</h2><p>Storage locations and capacity</p></div></div>
            {isAdmin && (
              <div className="panel">
                <h3>Add Warehouse</h3>
                <form onSubmit={addWarehouse}>
                  <div className="form-row">
                    <div className="form-group"><label>Code</label><input value={whForm.code} onChange={(e) => setWhForm({ ...whForm, code: e.target.value })} required /></div>
                    <div className="form-group"><label>Name</label><input value={whForm.name} onChange={(e) => setWhForm({ ...whForm, name: e.target.value })} required /></div>
                    <div className="form-group"><label>Location</label><input value={whForm.location} onChange={(e) => setWhForm({ ...whForm, location: e.target.value })} required /></div>
                    <div className="form-group"><label>Capacity</label><input type="number" min="1" value={whForm.capacity} onChange={(e) => setWhForm({ ...whForm, capacity: e.target.value })} required /></div>
                    <div className="form-group"><label>Manager</label><input value={whForm.managerName} onChange={(e) => setWhForm({ ...whForm, managerName: e.target.value })} /></div>
                  </div>
                  <button className="btn" type="submit">Add Warehouse</button>
                </form>
              </div>
            )}
            <div className="panel">
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Code</th><th>Name</th><th>Location</th><th>Capacity</th><th>Manager</th></tr></thead>
                  <tbody>
                    {warehouses.map((w) => (
                      <tr key={w.id}><td><span className="badge blue">{w.code}</span></td><td><strong>{w.name}</strong></td><td>{w.location}</td><td>{w.capacity.toLocaleString()}</td><td>{w.managerName}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === 'inventory' && (
          <>
            <div className="page-header"><div><h2>Stock Inward / Outward &amp; Tracking</h2><p>Dispatches below minimum threshold automatically trigger low-stock alerts</p></div></div>
            <div className="panel">
              <h3>Record Stock Movement</h3>
              <form onSubmit={submitStockMovement}>
                <div className="form-row">
                  <div className="form-group"><label>Product &amp; Warehouse</label>
                    <select value={stockForm.itemKey} onChange={(e) => setStockForm({ ...stockForm, itemKey: e.target.value })} required>
                      <option value="">Select inventory item...</option>
                      {inventory.map((i) => <option key={i.id} value={i.id}>{i.productName} — {i.warehouseName} (Qty: {i.quantity})</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label>Type</label>
                    <select value={stockForm.type} onChange={(e) => setStockForm({ ...stockForm, type: e.target.value })}>
                      <option value="OUTWARD">OUTWARD (Dispatch)</option>
                      <option value="INWARD">INWARD (Receive)</option>
                    </select>
                  </div>
                  <div className="form-group"><label>Quantity</label><input type="number" min="1" value={stockForm.quantity} onChange={(e) => setStockForm({ ...stockForm, quantity: e.target.value })} required /></div>
                  <div className="form-group"><label>Reference Note</label><input value={stockForm.note} onChange={(e) => setStockForm({ ...stockForm, note: e.target.value })} placeholder="e.g., Customer order #12" /></div>
                </div>
                <button className="btn" type="submit">Submit Movement</button>
              </form>
            </div>

            <div className="panel">
              <h3>Current Inventory Levels</h3>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>SKU</th><th>Product</th><th>Warehouse</th><th>Qty</th><th>Min Threshold</th><th>Status</th></tr></thead>
                  <tbody>
                    {inventory.map((i) => (
                      <tr key={i.id}>
                        <td>{i.sku}</td><td><strong>{i.productName}</strong></td><td>{i.warehouseName}</td>
                        <td>{i.quantity}</td><td>{i.minThreshold}</td>
                        <td><span className={`badge ${i.quantity <= i.minThreshold ? 'red' : 'green'}`}>{i.quantity <= i.minThreshold ? 'LOW STOCK' : 'HEALTHY'}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="panel">
              <h3>Recent Stock Movements</h3>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Type</th><th>Product</th><th>Warehouse</th><th>Qty Change</th><th>Balance</th><th>Note</th><th>By</th></tr></thead>
                  <tbody>
                    {movements.length === 0 ? <tr><td colSpan={7} className="empty">No stock movements recorded yet.</td></tr> : movements.map((m) => (
                      <tr key={m.id}>
                        <td><span className={`badge ${m.movementType === 'INWARD' ? 'green' : 'amber'}`}>{m.movementType}</span></td>
                        <td>{m.productName}</td><td>{m.warehouseName}</td><td>{m.quantityChange}</td><td>{m.balanceAfter}</td><td>{m.referenceNote}</td><td>{m.performedBy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === 'orders' && (
          <>
            <div className="page-header"><div><h2>Purchase Orders</h2><p>Marking a PO as RECEIVED automatically restocks inventory via OpenFeign</p></div></div>
            {isAdmin && (
              <div className="panel">
                <h3>Create Purchase Order</h3>
                <form onSubmit={createPO}>
                  <div className="form-row">
                    <div className="form-group"><label>Product</label>
                      <select value={poForm.productId} onChange={(e) => setPoForm({ ...poForm, productId: e.target.value })} required>
                        <option value="">Select...</option>
                        {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                      </select>
                    </div>
                    <div className="form-group"><label>Supplier</label>
                      <select value={poForm.supplierId} onChange={(e) => setPoForm({ ...poForm, supplierId: e.target.value })} required>
                        <option value="">Select...</option>
                        {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                      </select>
                    </div>
                    <div className="form-group"><label>Warehouse</label>
                      <select value={poForm.warehouseId} onChange={(e) => setPoForm({ ...poForm, warehouseId: e.target.value })} required>
                        <option value="">Select...</option>
                        {warehouses.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
                      </select>
                    </div>
                    <div className="form-group"><label>Qty</label><input type="number" min="1" value={poForm.quantity} onChange={(e) => setPoForm({ ...poForm, quantity: e.target.value })} required /></div>
                    <div className="form-group"><label>Unit Cost (₹)</label><input type="number" min="0" value={poForm.unitCost} onChange={(e) => setPoForm({ ...poForm, unitCost: e.target.value })} required /></div>
                  </div>
                  <button className="btn" type="submit">Create Purchase Order</button>
                </form>
              </div>
            )}
            <div className="panel">
              <div className="table-wrap">
                <table>
                  <thead><tr><th>PO #</th><th>Product</th><th>Supplier</th><th>Warehouse</th><th>Qty</th><th>Total Cost</th><th>Status</th>{isAdmin && <th>Actions</th>}</tr></thead>
                  <tbody>
                    {orders.map((po) => (
                      <tr key={po.id}>
                        <td><strong>{po.poNumber}</strong></td><td>{po.productName}</td><td>{po.supplierName}</td><td>{po.warehouseName}</td>
                        <td>{po.quantity}</td><td>₹{Number(po.totalCost).toLocaleString('en-IN')}</td>
                        <td><span className={`badge ${po.status === 'RECEIVED' ? 'green' : po.status === 'APPROVED' ? 'blue' : 'amber'}`}>{po.status}</span></td>
                        {isAdmin && (
                          <td className="actions">
                            {po.status === 'PENDING' && <button className="btn sm" onClick={() => updatePOStatus(po.id, 'APPROVED')}>Approve</button>}
                            {(po.status === 'PENDING' || po.status === 'APPROVED') && <button className="btn sm success" onClick={() => updatePOStatus(po.id, 'RECEIVED')}>Mark Received</button>}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === 'alerts' && (
          <>
            <div className="page-header"><div><h2>Low Stock Alerts &amp; Notifications</h2><p>Consumed from Kafka topic <code>low-stock-alerts</code> (with REST fallback)</p></div></div>
            <div className="panel">
              {alerts.length === 0 ? <div className="empty">No alerts yet.</div> : alerts.map((a) => (
                <div className="alert-card" key={a.id} style={a.status === 'RESOLVED' ? { background: '#f8fafc', borderColor: '#e2e8f0' } : {}}>
                  <div>
                    <p style={a.status === 'RESOLVED' ? { color: '#475569' } : {}}>{a.message}</p>
                    <small style={a.status === 'RESOLVED' ? { color: '#64748b' } : {}}>
                      Source: {a.source} · Status: {a.status} · Suggested PO Qty: {a.suggestedOrderQuantity}
                    </small>
                  </div>
                  <div className="actions">
                    {isAdmin && a.status === 'UNREAD' && (
                      <>
                        <button className="btn sm" onClick={() => startPoFromAlert(a)}>Create PO</button>
                        <button className="btn sm secondary" onClick={() => resolveAlert(a.id)}>Resolve</button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'reports' && (
          <>
            <div className="page-header"><div><h2>Stock Reports &amp; Analytics</h2><p>Warehouse stock distribution and reorder risk report</p></div></div>
            <div className="grid-2">
              <div className="panel">
                <h3>Stock Units by Warehouse</h3>
                <WarehouseChart data={summary.stockByWarehouse} />
              </div>
              <div className="panel">
                <h3>Valuation Summary</h3>
                <table>
                  <tbody>
                    <tr><td>Total Active SKUs</td><td><strong>{summary.totalSkus}</strong></td></tr>
                    <tr><td>Total Units Stored</td><td><strong>{summary.totalUnits}</strong></td></tr>
                    <tr><td>Total Inventory Value</td><td><strong>₹{Number(summary.totalValue || 0).toLocaleString('en-IN')}</strong></td></tr>
                    <tr><td>Items Below Threshold</td><td><strong style={{ color: '#dc2626' }}>{summary.lowStockCount}</strong></td></tr>
                    <tr><td>Open Purchase Orders</td><td><strong>{orders.filter((o) => o.status !== 'RECEIVED').length}</strong></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {tab === 'users' && isAdmin && (
          <>
            <div className="page-header"><div><h2>Registered Users</h2><p>ADMIN-only RBAC management view</p></div></div>
            <div className="panel">
              <table>
                <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th></tr></thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}><td>{u.id}</td><td><strong>{u.name}</strong></td><td>{u.email}</td><td><span className={`badge ${u.role === 'ADMIN' ? 'blue' : 'green'}`}>{u.role}</span></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
