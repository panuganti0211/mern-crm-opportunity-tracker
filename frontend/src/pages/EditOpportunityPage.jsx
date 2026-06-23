import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchOpportunity, updateOpportunity } from '../services/opportunityService.js';

const EditOpportunityPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const response = await fetchOpportunity(id);
        setForm({
          ...response.data,
          estimatedValue: response.data.estimatedValue,
          nextFollowUpDate: response.data.nextFollowUpDate?.substring(0, 10),
        });
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load opportunity');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await updateOpportunity(id, {
        ...form,
        estimatedValue: Number(form.estimatedValue),
      });
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update opportunity');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="rounded-3xl bg-white p-8 shadow-sm">Loading opportunity...</div>;
  }

  if (!form) {
    return <div className="rounded-3xl bg-white p-8 shadow-sm">Opportunity not found.</div>;
  }

  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-slate-900">Edit Opportunity</h2>
        <p className="text-sm text-slate-500">Update the opportunity details and save changes.</p>
      </div>
      {error && <div className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
      <form onSubmit={handleSubmit} className="grid gap-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Customer Name</span>
            <input
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Contact Name</span>
            <input
              name="contactName"
              value={form.contactName}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Contact Email</span>
            <input
              name="contactEmail"
              type="email"
              value={form.contactEmail}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Contact Phone</span>
            <input
              name="contactPhone"
              value={form.contactPhone}
              onChange={handleChange}
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
            />
          </label>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Requirement</span>
            <textarea
              name="requirement"
              value={form.requirement}
              onChange={handleChange}
              required
              rows="4"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
            />
          </label>
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Estimated Value</span>
              <input
                name="estimatedValue"
                type="number"
                min="0"
                value={form.estimatedValue}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Follow Up Date</span>
              <input
                name="nextFollowUpDate"
                type="date"
                value={form.nextFollowUpDate}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
              />
            </label>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Stage</span>
            <select
              name="stage"
              value={form.stage}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
            >
              {['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'].map((stage) => (
                <option key={stage} value={stage}>{stage}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Priority</span>
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
            >
              {['Low', 'Medium', 'High'].map((priority) => (
                <option key={priority} value={priority}>{priority}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Notes</span>
          <textarea
            name="notes"
            value={form.notes || ''}
            onChange={handleChange}
            rows="4"
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
          />
        </label>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button type="submit" disabled={saving} className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">
            {saving ? 'Updating...' : 'Update Opportunity'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditOpportunityPage;
