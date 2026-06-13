import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import FormField from '../components/ui/FormField';
import Table from '../components/ui/Table';
import { createTicket, getTicketsData } from '../services/mockApi';

const emptyForm = {
  title: '',
  priority: 'Medium',
  asset: 'Laptop Fleet 12',
  status: 'Open',
  description: ''
};

const TicketsPage = () => {
  const queryClient = useQueryClient();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['tickets'], queryFn: getTicketsData });
  const [form, setForm] = useState(emptyForm);

  const mutation = useMutation({
    mutationFn: createTicket,
    onSuccess: (ticket) => {
      queryClient.setQueryData(['tickets'], (current = []) => [
        {
          ...ticket,
          id: ticket.id ?? `TK-${Date.now().toString().slice(-4)}`,
          created: 'Just now'
        },
        ...current
      ]);
      setForm(emptyForm);
    }
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    mutation.mutate(form);
  };

  const columns = [
    { key: 'id', label: 'Ticket ID' },
    { key: 'title', label: 'Title' },
    { key: 'priority', label: 'Priority' },
    { key: 'asset', label: 'Asset' },
    { key: 'status', label: 'Status' },
    { key: 'created', label: 'Created' }
  ];

  if (isLoading) {
    return <div className="panel"><p>Loading tickets…</p></div>;
  }

  if (error) {
    return <div className="panel"><p>Unable to load tickets.</p></div>;
  }

  return (
    <div className="page-stack">
      <section className="grid two-column-grid">
        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Ticket creation</p>
              <h2>Create a support request</h2>
            </div>
          </div>

          <form className="grid form-grid" onSubmit={handleSubmit}>
            <FormField label="Issue title" name="title" value={form.title} onChange={handleChange} required />
            <FormField label="Priority" name="priority" value={form.priority} onChange={handleChange} type="select" options={[{ value: 'Low', label: 'Low' }, { value: 'Medium', label: 'Medium' }, { value: 'High', label: 'High' }]} />
            <FormField label="Asset" name="asset" value={form.asset} onChange={handleChange} required />
            <FormField label="Status" name="status" value={form.status} onChange={handleChange} type="select" options={[{ value: 'Open', label: 'Open' }, { value: 'In Progress', label: 'In Progress' }, { value: 'Resolved', label: 'Resolved' }]} />
            <div className="full-width">
              <FormField label="Description" name="description" value={form.description} onChange={handleChange} textarea rows={5} />
            </div>
            <div className="modal-actions">
              <button type="submit" className="primary-button" disabled={mutation.isLoading}>
                {mutation.isLoading ? 'Submitting…' : 'Create ticket'}
              </button>
            </div>
          </form>
        </article>

        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Ticket queue</p>
              <h2>Current support requests</h2>
            </div>
          </div>
          <Table columns={columns} data={data} emptyMessage="No tickets have been created yet." />
        </article>
      </section>
    </div>
  );
};

export default TicketsPage;
