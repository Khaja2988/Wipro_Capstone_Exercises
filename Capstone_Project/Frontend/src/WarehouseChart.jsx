import React from 'react';

export default function WarehouseChart({ data = {} }) {
  const entries = Object.entries(data);
  if (entries.length === 0) {
    return <div className="empty">No warehouse stock data yet.</div>;
  }
  const maxVal = Math.max(...entries.map(([, v]) => v), 1);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {entries.map(([name, qty]) => {
        const pct = Math.round((qty / maxVal) * 100);
        return (
          <div key={name}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}>
              <strong>{name}</strong>
              <span style={{ color: '#64748b' }}>{qty} units</span>
            </div>
            <div style={{ height: 12, background: '#e2e8f0', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${pct}%`, background: '#4f46e5', borderRadius: 99 }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
