import React from 'react';
import { useQuery } from '@tanstack/react-query';
import Table from '../components/ui/Table';
import { getInventoryData } from '../services/mockApi';

const InventoryPage = () => {
  const { data = [], isLoading, error } = useQuery({ queryKey: ['inventory'], queryFn: getInventoryData });

  const columns = [
    { key: 'sku', label: 'SKU' },
    { key: 'item', label: 'Item' },
    { key: 'category', label: 'Category' },
    { key: 'quantity', label: 'Quantity' },
    { key: 'reorderLevel', label: 'Reorder level' },
    { key: 'status', label: 'Status' }
  ];

  if (isLoading) {
    return <div className="panel"><p>Loading inventory…</p></div>;
  }

  if (error) {
    return <div className="panel"><p>Unable to load inventory.</p></div>;
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Inventory control</p>
            <h2>Track stocking levels and replenishment status</h2>
          </div>
        </div>

        <div className="stats-strip">
          <div>
            <p>Total items</p>
            <strong>{data.length}</strong>
          </div>
          <div>
            <p>Low stock</p>
            <strong>{data.filter((item) => item.status === 'Low Stock').length}</strong>
          </div>
          <div>
            <p>Reorder soon</p>
            <strong>{data.filter((item) => item.status === 'Reorder Soon').length}</strong>
          </div>
        </div>

        <Table columns={columns} data={data} emptyMessage="No inventory records available." />
      </section>
    </div>
  );
};

export default InventoryPage;
