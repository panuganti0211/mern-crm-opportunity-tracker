import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { fetchOpportunities, deleteOpportunity } from '../services/opportunityService.js';

const stageOptions = ['', 'New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'];
const priorityOptions = ['', 'Low', 'Medium', 'High'];

const DashboardPage = () => {
  const { user } = useAuth();
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [stage, setStage] = useState('');
  const [priority, setPriority] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1, limit: 10 });

  const loadOpportunities = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchOpportunities({ stage, priority, search, page, limit: pagination.limit });
      setOpportunities(response.data.opportunities);
      setPagination(response.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load opportunities');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOpportunities();
  }, [stage, priority, search, page]);

  const stats = useMemo(() => {
    const total = opportunities.length;
    const pipelineValue = opportunities.reduce((sum, item) => sum + Number(item.estimatedValue || 0), 0);
    const won = opportunities.filter((item) => item.stage === 'Won').length;
    const highPriority = opportunities.filter((item) => item.priority === 'High').length;
    return { total, pipelineValue, won, highPriority };
  }, [opportunities]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this opportunity?')) return;
    try {
      await deleteOpportunity(id);
      loadOpportunities();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete');
    }
  };

  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total Opportunities</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{pagination.total}</p>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Pipeline Value</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">${stats.pipelineValue.toLocaleString()}</p>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Won Deals</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{stats.won}</p>
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">High Priority</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{stats.highPriority}</p>
        </div>
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-sm">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="text"
              placeholder="Search by customer"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
            />
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
            >
              {stageOptions.map((option) => (
                <option key={option} value={option}>{option || 'All stages'}</option>
              ))}
            </select>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
            >
              {priorityOptions.map((option) => (
                <option key={option} value={option}>{option || 'All priorities'}</option>
              ))}
            </select>
          </div>
        </div>
        {error && <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Customer</th>
                <th className="px-4 py-3 text-left font-medium">Contact</th>
                <th className="px-4 py-3 text-left font-medium">Stage</th>
                <th className="px-4 py-3 text-left font-medium">Priority</th>
                <th className="px-4 py-3 text-left font-medium">Value</th>
                <th className="px-4 py-3 text-left font-medium">Follow Up</th>
                <th className="px-4 py-3 text-left font-medium">Owner</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {loading ? (
                <tr>
                  <td colSpan="8" className="px-4 py-10 text-center text-slate-500">Loading opportunities...</td>
                </tr>
              ) : opportunities.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-4 py-10 text-center text-slate-500">No opportunities found.</td>
                </tr>
              ) : (
                opportunities.map((opportunity) => {
                  const owned = opportunity.owner?._id === user?.id;
                  return (
                    <tr key={opportunity._id} className={owned ? 'bg-slate-50' : ''}>
                      <td className="px-4 py-4">
                        <div className="font-semibold text-slate-900">{opportunity.customerName}</div>
                        <div className="text-slate-500">{opportunity.requirement}</div>
                      </td>
                      <td className="px-4 py-4">
                        <div>{opportunity.contactName}</div>
                        <div className="text-slate-500">{opportunity.contactEmail}</div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{opportunity.stage}</span>
                      </td>
                      <td className="px-4 py-4">{opportunity.priority}</td>
                      <td className="px-4 py-4">${Number(opportunity.estimatedValue).toLocaleString()}</td>
                      <td className="px-4 py-4">{new Date(opportunity.nextFollowUpDate).toLocaleDateString()}</td>
                      <td className="px-4 py-4">{opportunity.owner?.name || 'Unknown'}</td>
                      <td className="px-4 py-4 text-right">
                        {owned ? (
                          <div className="flex justify-end gap-2">
                            <Link to={`/edit/${opportunity._id}`} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                              Edit
                            </Link>
                            <button
                              onClick={() => handleDelete(opportunity._id)}
                              className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                            >
                              Delete
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-500">Read only</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate-500">Page {pagination.page} of {pagination.pages}</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page <= 1}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, pagination.pages))}
              disabled={page >= pagination.pages}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
