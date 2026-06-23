import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
    <div className="rounded-3xl bg-white p-10 text-center shadow-lg">
      <h1 className="text-4xl font-semibold text-slate-900">404</h1>
      <p className="mt-4 text-lg text-slate-600">Page not found.</p>
      <Link to="/" className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-700">
        Return to dashboard
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
