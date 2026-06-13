import React, { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import FormField from '../components/ui/FormField';
import { getProfileData, saveProfile } from '../services/mockApi';

const ProfilePage = () => {
  const queryClient = useQueryClient();
  const { data = {}, isLoading, error } = useQuery({ queryKey: ['profile'], queryFn: getProfileData });
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: '',
    department: '',
    phone: '',
    location: '',
    team: '',
    bio: ''
  });

  useEffect(() => {
    if (data) {
      setForm({
        name: data.name ?? '',
        email: data.email ?? '',
        role: data.role ?? '',
        department: data.department ?? '',
        phone: data.phone ?? '',
        location: data.location ?? '',
        team: data.team ?? '',
        bio: data.bio ?? ''
      });
    }
  }, [data]);

  const mutation = useMutation({
    mutationFn: saveProfile,
    onSuccess: (profile) => {
      queryClient.setQueryData(['profile'], profile);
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

  if (isLoading) {
    return <div className="panel"><p>Loading profile…</p></div>;
  }

  if (error) {
    return <div className="panel"><p>Unable to load profile.</p></div>;
  }

  return (
    <div className="page-stack">
      <section className="grid two-column-grid">
        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Profile summary</p>
              <h2>{form.name}</h2>
            </div>
          </div>

          <div className="profile-summary">
            <div>
              <p className="muted">Role</p>
              <strong>{form.role}</strong>
            </div>
            <div>
              <p className="muted">Department</p>
              <strong>{form.department}</strong>
            </div>
            <div>
              <p className="muted">Location</p>
              <strong>{form.location}</strong>
            </div>
            <div>
              <p className="muted">Team</p>
              <strong>{form.team}</strong>
            </div>
          </div>

          <p className="muted">{form.bio}</p>
        </article>

        <article className="panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Edit profile</p>
              <h2>Update your details</h2>
            </div>
          </div>

          <form className="grid form-grid" onSubmit={handleSubmit}>
            <FormField label="Full name" name="name" value={form.name} onChange={handleChange} required />
            <FormField label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
            <FormField label="Role" name="role" value={form.role} onChange={handleChange} required />
            <FormField label="Department" name="department" value={form.department} onChange={handleChange} required />
            <FormField label="Phone" name="phone" value={form.phone} onChange={handleChange} required />
            <FormField label="Location" name="location" value={form.location} onChange={handleChange} required />
            <div className="full-width">
              <FormField label="Team" name="team" value={form.team} onChange={handleChange} required />
            </div>
            <div className="full-width">
              <FormField label="Bio" name="bio" value={form.bio} onChange={handleChange} textarea rows={5} />
            </div>
            <div className="modal-actions">
              <button type="submit" className="primary-button" disabled={mutation.isLoading}>
                {mutation.isLoading ? 'Saving…' : 'Save changes'}
              </button>
            </div>
          </form>
        </article>
      </section>
    </div>
  );
};

export default ProfilePage;
