import { useState } from 'react';
import { Download, Mail } from 'lucide-react';
import { api } from '../api/client.js';
import PageHeader from '../components/PageHeader.jsx';
import { downloadReport } from '../utils/download.js';

const reportTypes = [
  { key: 'students', title: 'Student Directory', description: 'Complete student records with status and admission dates.' },
  { key: 'attendance', title: 'Attendance Report', description: 'Attendance history by student, course, date, and status.' },
  { key: 'results', title: 'Results Report', description: 'Marks, percentages, grades, exams, and courses.' }
];

export default function Reports() {
  const [email, setEmail] = useState({ to: '', subject: 'Student Management Notification', message: '' });
  const [status, setStatus] = useState('');

  async function sendEmail(event) {
    event.preventDefault();
    setStatus('');
    const { data } = await api.post('/notifications/email', email);
    setStatus(data.sent ? 'Email sent successfully.' : `Email could not be sent: ${data.error}`);
  }

  return (
    <>
      <PageHeader title="Reports & Notifications" subtitle="Export PDF/Excel reports and send email notifications." />
      <div className="grid gap-5 xl:grid-cols-3">
        {reportTypes.map((report) => (
          <section className="panel" key={report.key}>
            <h2 className="text-base font-bold">{report.title}</h2>
            <p className="mt-2 min-h-12 text-sm text-slate-500 dark:text-slate-400">{report.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button className="btn-secondary" onClick={() => downloadReport(report.key, 'pdf')}><Download size={18} /> PDF</button>
              <button className="btn-primary" onClick={() => downloadReport(report.key, 'excel')}><Download size={18} /> Excel</button>
            </div>
          </section>
        ))}
      </div>
      <section className="panel mt-5 max-w-3xl">
        <h2 className="mb-4 text-base font-bold">Email Notification</h2>
        {status && <div className="mb-4 rounded-md bg-blue-50 p-3 text-sm text-blue-700 dark:bg-blue-950 dark:text-blue-200">{status}</div>}
        <form onSubmit={sendEmail} className="grid gap-3">
          <input className="input" type="email" placeholder="Recipient email" value={email.to} onChange={(event) => setEmail({ ...email, to: event.target.value })} required />
          <input className="input" placeholder="Subject" value={email.subject} onChange={(event) => setEmail({ ...email, subject: event.target.value })} required />
          <textarea className="input h-32 py-2" placeholder="Message" value={email.message} onChange={(event) => setEmail({ ...email, message: event.target.value })} required />
          <div>
            <button className="btn-primary"><Mail size={18} /> Send Email</button>
          </div>
        </form>
      </section>
    </>
  );
}
