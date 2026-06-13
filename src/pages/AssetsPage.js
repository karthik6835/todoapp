import React, { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import FormField from '../components/ui/FormField';
import Table from '../components/ui/Table';
import { createAsset, getAssetsData, updateAsset } from '../services/mockApi';

const emptyForm = {
  name: '',
  category: 'Hardware',
  location: 'HQ - Floor 2',
  status: 'Operational',
  owner: '',
  lastCheck: 'Today'
};

const AssetsPage = () => {
  const queryClient = useQueryClient();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['assets'], queryFn: getAssetsData });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAsset, setEditingAsset] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (!isModalOpen) {
      setEditingAsset(null);
      setForm(emptyForm);
    }
  }, [isModalOpen]);

  const mutation = useMutation({
    mutationFn: editingAsset ? updateAsset : createAsset,
    onSuccess: (savedAsset) => {
      queryClient.setQueryData(['assets'], (current = []) => {
        if (editingAsset) {
          return current.map((asset) => (asset.id === savedAsset.id ? savedAsset : asset));
        }

        return [
          {
            ...savedAsset,
            id: savedAsset.id ?? `AS-${Date.now().toString().slice(-4)}`
          },
          ...current
        ];
      });
      setIsModalOpen(false);
    }
  });

  const stats = useMemo(() => {
    return {
      total: data.length,
      operational: data.filter((asset) => asset.status === 'Operational').length,
      maintenance: data.filter((asset) => asset.status === 'Maintenance').length
    };
  }, [data]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const openAddModal = () => {
    setEditingAsset(null);
    setForm(emptyForm);
    setIsModalOpen(true);
  };

  const openEditModal = (asset) => {
    setEditingAsset(asset);
    setForm({
      name: asset.name,
      category: asset.category,
      location: asset.location,
      status: asset.status,
      owner: asset.owner,
      lastCheck: asset.lastCheck
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      id: editingAsset?.id ?? `AS-${Date.now().toString().slice(-4)}`
    };

    mutation.mutate(payload);
  };

  const columns = [
    { key: 'id', label: 'Asset ID' },
    { key: 'name', label: 'Name' },
    { key: 'category', label: 'Category' },
    { key: 'location', label: 'Location' },
    { key: 'status', label: 'Status' },
    { key: 'owner', label: 'Owner' },
    {
      key: 'actions',
      label: 'Actions',
      render: (asset) => (
        <button className="ghost-button" onClick={() => openEditModal(asset)}>
          Edit
        </button>
      )
    }
  ];

  if (isLoading) {
    return <div className="panel"><p>Loading assets…</p></div>;
  }

  if (error) {
    return <div className="panel"><p>Unable to load assets.</p></div>;
  }

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Asset registry</p>
            <h2>Manage your connected devices</h2>
          </div>
          <button className="primary-button" onClick={openAddModal}>Add asset</button>
        </div>

        <div className="stats-strip">
          <div>
            <p>Total assets</p>
            <strong>{stats.total}</strong>
          </div>
          <div>
            <p>Operational</p>
            <strong>{stats.operational}</strong>
          </div>
          <div>
            <p>Maintenance</p>
            <strong>{stats.maintenance}</strong>
          </div>
        </div>

        <Table columns={columns} data={data} emptyMessage="No assets have been added yet." />
      </section>

      {isModalOpen ? (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-card" onClick={(event) => event.stopPropagation()}>
            <div className="panel-header">
              <div>
                <p className="eyebrow">{editingAsset ? 'Edit asset' : 'Add asset'}</p>
                <h3>{editingAsset ? 'Update asset details' : 'Create a new asset record'}</h3>
              </div>
              <button className="icon-button" onClick={() => setIsModalOpen(false)}>×</button>
            </div>

            <form className="grid form-grid" onSubmit={handleSubmit}>
              <FormField label="Asset name" name="name" value={form.name} onChange={handleChange} required />
              <FormField label="Category" name="category" value={form.category} onChange={handleChange} type="select" options={[{ value: 'Hardware', label: 'Hardware' }, { value: 'Office', label: 'Office' }, { value: 'Network', label: 'Network' }, { value: 'Accessories', label: 'Accessories' }]} />
              <FormField label="Location" name="location" value={form.location} onChange={handleChange} required />
              <FormField label="Status" name="status" value={form.status} onChange={handleChange} type="select" options={[{ value: 'Operational', label: 'Operational' }, { value: 'Maintenance', label: 'Maintenance' }, { value: 'Pending Review', label: 'Pending Review' }]} />
              <FormField label="Owner" name="owner" value={form.owner} onChange={handleChange} required />
              <FormField label="Last check" name="lastCheck" value={form.lastCheck} onChange={handleChange} required />

              <div className="modal-actions">
                <button type="button" className="ghost-button" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="primary-button" disabled={mutation.isLoading}>
                  {mutation.isLoading ? 'Saving…' : editingAsset ? 'Update asset' : 'Create asset'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default AssetsPage;
