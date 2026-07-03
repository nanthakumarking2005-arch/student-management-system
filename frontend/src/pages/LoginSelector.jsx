import { Navigate } from 'react-router-dom';
import { GraduationCap, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginSelector() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) return <Navigate to="/" replace />;

  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-brand/10 to-slate-100 p-4 dark:from-brand/5 dark:to-slate-950">
      <div className="w-full max-w-2xl">
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <div className="grid size-16 place-items-center rounded-lg bg-brand text-white shadow-lg">
              <GraduationCap size={32} />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">EduAdmin</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Student Management System</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Admin Login */}
          <a href="/login/admin" className="group">
            <div className="rounded-lg border-2 border-slate-200 bg-white p-8 transition-all duration-300 hover:border-brand hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex justify-center">
                <div className="grid size-12 place-items-center rounded-md bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all dark:bg-blue-950 dark:text-blue-400">
                  <Users size={24} />
                </div>
              </div>
              <h2 className="text-center text-xl font-semibold text-slate-900 dark:text-white">Administrator</h2>
              <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">System administration and management</p>
            </div>
          </a>

          {/* Teacher Login */}
          <a href="/login/teacher" className="group">
            <div className="rounded-lg border-2 border-slate-200 bg-white p-8 transition-all duration-300 hover:border-brand hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex justify-center">
                <div className="grid size-12 place-items-center rounded-md bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all dark:bg-green-950 dark:text-green-400">
                  <GraduationCap size={24} />
                </div>
              </div>
              <h2 className="text-center text-xl font-semibold text-slate-900 dark:text-white">Teacher</h2>
              <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">Access teaching tools and materials</p>
            </div>
          </a>
        </div>
      </div>
    </main>
  );
}
