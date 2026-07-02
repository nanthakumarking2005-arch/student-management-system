import { useEffect, useState } from 'react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BookOpen, TrendingUp, UserRoundCheck, UsersRound } from 'lucide-react';
import { api } from '../api/client.js';
import PageHeader from '../components/PageHeader.jsx';
import StatCard from '../components/StatCard.jsx';

export default function Dashboard() {
  const [data, setData] = useState({ totals: {}, attendance: [], performance: [], monthlyAttendance: [] });

  useEffect(() => {
    api.get('/dashboard').then((response) => setData(response.data));
  }, []);

  const present = data.attendance.find((item) => item.status === 'Present')?.total || 0;
  const attendanceTotal = data.attendance.reduce((sum, item) => sum + Number(item.total), 0);
  const presentRate = attendanceTotal ? Math.round((present / attendanceTotal) * 100) : 0;
  const colors = ['#2563eb', '#0f9f7a', '#f9735b', '#f59e0b'];

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Operational overview for students, courses, attendance, and performance." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Students" value={data.totals.students} icon={UsersRound} />
        <StatCard label="Total Courses" value={data.totals.courses} icon={BookOpen} tone="mint" />
        <StatCard label="Attendance Rate" value={`${presentRate}%`} icon={UserRoundCheck} tone="coral" />
        <StatCard label="Tracked Records" value={attendanceTotal} icon={TrendingUp} />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <section className="panel xl:col-span-2">
          <h2 className="mb-4 text-base font-bold">Monthly Attendance</h2>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={data.monthlyAttendance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="present" stackId="1" stroke="#0f9f7a" fill="#0f9f7a" />
                <Area type="monotone" dataKey="absent" stackId="1" stroke="#f9735b" fill="#f9735b" />
                <Area type="monotone" dataKey="late" stackId="1" stroke="#f59e0b" fill="#f59e0b" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="panel">
          <h2 className="mb-4 text-base font-bold">Attendance Overview</h2>
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={data.attendance} dataKey="total" nameKey="status" innerRadius={55} outerRadius={90} label>
                  {data.attendance.map((_, index) => <Cell key={index} fill={colors[index % colors.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="panel mt-5">
        <h2 className="mb-4 text-base font-bold">Performance Analytics</h2>
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={data.performance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="course" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="average" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </>
  );
}
