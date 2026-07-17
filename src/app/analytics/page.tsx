"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const data = [
  { name: 'Mon', hours: 2.5 },
  { name: 'Tue', hours: 3.8 },
  { name: 'Wed', hours: 1.5 },
  { name: 'Thu', hours: 4.2 },
  { name: 'Fri', hours: 2.0 },
  { name: 'Sat', hours: 5.5 },
  { name: 'Sun', hours: 3.2 },
];

export default function AnalyticsPage() {
  return (
    <main aria-labelledby="analytics-heading" className="max-w-5xl mx-auto animate-fade-up space-y-8">
      <div>
        <h1 id="analytics-heading" className="text-3xl font-extrabold text-white font-display mb-2">Analytics</h1>
        <p className="text-gray-400">Track your learning progress and study habits.</p>
      </div>

      <section aria-labelledby="overview-heading" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <h2 id="overview-heading" className="sr-only">Overview Statistics</h2>
        <article className="glass p-6 rounded-3xl">
          <h3 className="text-gray-400 font-medium mb-1 text-sm uppercase tracking-wider">Weekly Study Time</h3>
          <p className="text-3xl font-bold text-white">22.7 <span className="text-lg text-gray-500">hours</span></p>
          <div className="mt-2 text-emerald-400 text-sm font-semibold flex items-center" aria-label="Up 12% vs last week">
            <span aria-hidden="true">↑ 12% vs last week</span>
          </div>
        </article>
        <article className="glass p-6 rounded-3xl">
          <h3 className="text-gray-400 font-medium mb-1 text-sm uppercase tracking-wider">Current Streak</h3>
          <p className="text-3xl font-bold text-white">12 <span className="text-lg text-gray-500">days</span></p>
          <div className="mt-2 text-amber-500 text-sm font-semibold flex items-center">Personal best: 14 days</div>
        </article>
        <article className="glass p-6 rounded-3xl">
          <h3 className="text-gray-400 font-medium mb-1 text-sm uppercase tracking-wider">Avg Quiz Score</h3>
          <p className="text-3xl font-bold text-white">88%</p>
          <div className="mt-2 text-blue-400 text-sm font-semibold flex items-center">Top 15% of users</div>
        </article>
      </section>

      <section aria-labelledby="activity-heading" className="glass p-8 rounded-3xl">
        <h2 id="activity-heading" className="text-lg font-bold text-white mb-6">Study Activity (Past 7 Days)</h2>
        
        {/* Screen Reader Table Alternative */}
        <table className="sr-only">
          <caption>Study hours per day for the past week</caption>
          <thead>
            <tr>
              <th scope="col">Day</th>
              <th scope="col">Hours Studied</th>
            </tr>
          </thead>
          <tbody>
            {data.map(d => (
              <tr key={d.name}>
                <td>{d.name}</td>
                <td>{d.hours}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="h-72 w-full" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="name" stroke="#9CA3AF" tick={{fill: '#9CA3AF'}} axisLine={false} tickLine={false} />
              <YAxis stroke="#9CA3AF" tick={{fill: '#9CA3AF'}} axisLine={false} tickLine={false} />
              <Tooltip 
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
                contentStyle={{backgroundColor: '#1E293B', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)'}}
              />
              <Bar dataKey="hours" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </main>
  );
}
