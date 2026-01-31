import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Activity, Users, Calendar, AlertCircle, TrendingUp, TrendingDown } from 'lucide-react';

export default function App() {
  const [timeRange, setTimeRange] = useState('week');

  const admissionData = [
    { date: 'Mon', admissions: 45, discharges: 38, emergency: 12 },
    { date: 'Tue', admissions: 52, discharges: 41, emergency: 15 },
    { date: 'Wed', admissions: 48, discharges: 45, emergency: 10 },
    { date: 'Thu', admissions: 61, discharges: 39, emergency: 18 },
    { date: 'Fri', admissions: 55, discharges: 50, emergency: 14 },
    { date: 'Sat', admissions: 38, discharges: 44, emergency: 9 },
    { date: 'Sun', admissions: 42, discharges: 40, emergency: 11 }
  ];

  const departmentData = [
    { name: 'Emergency', occupancy: 78, capacity: 100 },
    { name: 'ICU', occupancy: 24, capacity: 30 },
    { name: 'Surgery', occupancy: 42, capacity: 50 },
    { name: 'Pediatrics', occupancy: 56, capacity: 80 },
    { name: 'Cardiology', occupancy: 33, capacity: 40 },
    { name: 'General', occupancy: 145, capacity: 200 }
  ];

  const ageDistribution = [
    { name: '0-18', value: 145, color: '#3b82f6' },
    { name: '19-35', value: 312, color: '#10b981' },
    { name: '36-55', value: 428, color: '#f59e0b' },
    { name: '56-75', value: 389, color: '#ef4444' },
    { name: '75+', value: 276, color: '#8b5cf6' }
  ];

  const metrics = [
    { title: 'Total Patients', value: '1,550', change: '+12%', trend: 'up', icon: Users, color: 'bg-blue-500' },
    { title: 'Bed Occupancy', value: '76%', change: '+3%', trend: 'up', icon: Activity, color: 'bg-green-500' },
    { title: 'Avg Wait Time', value: '18 min', change: '-8%', trend: 'down', icon: Calendar, color: 'bg-orange-500' },
    { title: 'Critical Cases', value: '23', change: '+2', trend: 'up', icon: AlertCircle, color: 'bg-red-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Healthcare Dashboard</h1>
          <p className="text-gray-600">Real-time patient and facility metrics</p>
        </div>

        <div className="mb-6 flex gap-2">
          {['day', 'week', 'month'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                timeRange === range ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div className={`${metric.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1">
                    {metric.trend === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
                <h3 className="text-gray-600 text-sm mb-1">{metric.title}</h3>
                <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Patient Flow</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={admissionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" dataKey="admissions" stroke="#3b82f6" strokeWidth={2} name="Admissions" />
                <Line type="monotone" dataKey="discharges" stroke="#10b981" strokeWidth={2} name="Discharges" />
                <Line type="monotone" dataKey="emergency" stroke="#ef4444" strokeWidth={2} name="Emergency" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Patient Age Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ageDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  dataKey="value"
                >
                  {ageDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Department Occupancy</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="occupancy" fill="#3b82f6" name="Current Occupancy" />
              <Bar dataKey="capacity" fill="#e5e7eb" name="Total Capacity" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Department Status</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Occupancy</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Capacity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Utilization</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {departmentData.map((dept, index) => {
                  const utilization = (dept.occupancy / dept.capacity) * 100;
                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{dept.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{dept.occupancy}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{dept.capacity}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{utilization.toFixed(1)}%</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          utilization >= 90 ? 'bg-red-100 text-red-800' : 
                          utilization >= 75 ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-green-100 text-green-800'
                        }`}>
                          {utilization >= 90 ? 'Critical' : utilization >= 75 ? 'High' : 'Normal'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}