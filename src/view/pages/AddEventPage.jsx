import { useState } from 'react';
import { useAdminActions } from '../../controller/AdminController.js';

const EMPTY = { name: '', location: '', startDate: '', multiDay: false, endDate: '', link: '' };

export default function AddEventPage() {
  const { submitEvent } = useAdminActions();
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const update = (e) => {
    const { name, type, checked, value } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.multiDay && form.endDate && form.endDate < form.startDate) {
      setError('End date must be after the start date.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await submitEvent(form);
    } catch {
      setError('Could not save the event. Please try again.');
      setSaving(false);
    }
  };

  return (
    <form className="admin-form" onSubmit={onSubmit}>
      <label>
        Event Title
        <input name="name" value={form.name} onChange={update} required />
      </label>
      <label>
        Location
        <input name="location" value={form.location} onChange={update} />
      </label>
      <label>
        Start
        <input type="datetime-local" name="startDate" value={form.startDate} onChange={update} required />
      </label>
      <label className="checkbox">
        <input type="checkbox" name="multiDay" checked={form.multiDay} onChange={update} />
        Is this event a series?
      </label>
      {form.multiDay && (
        <label>
          End
          <input type="datetime-local" name="endDate" value={form.endDate} onChange={update} required />
        </label>
      )}
      <label>
        Event Link
        <input type="url" name="link" value={form.link} onChange={update} placeholder="https://" />
      </label>
      {error && <p className="error">{error}</p>}
      <button className="btn btn-outline" type="submit" disabled={saving}>
        {saving ? 'Saving…' : 'Submit'}
      </button>
    </form>
  );
}
