'use client';

import { useState } from 'react';
import { Search, Filter, CheckCircle2, Clock, Edit3, Save, X } from 'lucide-react';
import { updateTestResult } from '@/actions/test'; // We'll create this action next

export default function ReportsClient({ initialTests }: { initialTests: any[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempResult, setTempResult] = useState('');

  // Filter Logic
  const filteredTests = initialTests.filter((test) => {
    const matchesSearch = test.patientId.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          test.patientName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || test.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleSaveResult = async (testId: string) => {
    await updateTestResult(testId, tempResult, 'Completed');
    setEditingId(null);
    window.location.reload(); // Refresh to show updated data
  };

  return (
    <div className="space-y-6">
      {/* FILTERS BAR */}
      <div className="flex flex-col md:flex-row gap-4 bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="flex-1 relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text"
            placeholder="Search by Patient ID or Name..."
            className="w-full pl-14 pr-6 py-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 ring-blue-500 font-bold transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="px-6 py-4 bg-slate-50 rounded-2xl font-bold border-none outline-none ring-blue-500 focus:ring-2 appearance-none"
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* REPORTS TABLE */}
      <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Patient / ID</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Test Type</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Result</th>
              <th className="px-8 py-6 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredTests.map((test) => (
              <tr key={test.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-6">
                  <p className="font-black text-slate-900">{test.patientName}</p>
                  <p className="text-xs text-slate-400 font-bold">{test.patientId}</p>
                </td>
                <td className="px-8 py-6 font-bold text-slate-600">{test.testType}</td>
                <td className="px-8 py-6">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase border ${
                    test.status === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                  }`}>
                    {test.status === 'Completed' ? <CheckCircle2 size={12}/> : <Clock size={12}/>}
                    {test.status}
                  </span>
                </td>
                <td className="px-8 py-6">
                  {editingId === test.id ? (
                    <input 
                      autoFocus
                      className="px-3 py-2 border-2 border-blue-500 rounded-xl outline-none font-bold text-sm w-32"
                      value={tempResult}
                      onChange={(e) => setTempResult(e.target.value)}
                    />
                  ) : (
                    <p className={`font-black ${test.result === 'Pending' ? 'text-slate-300' : 'text-blue-600'}`}>
                      {test.result}
                    </p>
                  )}
                </td>
                <td className="px-8 py-6 text-right">
                  {editingId === test.id ? (
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleSaveResult(test.id)} className="p-2 bg-emerald-500 text-white rounded-lg shadow-md hover:bg-emerald-600">
                        <Save size={18} />
                      </button>
                      <button onClick={() => setEditingId(null)} className="p-2 bg-slate-100 text-slate-500 rounded-lg hover:bg-slate-200">
                        <X size={18} />
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => { setEditingId(test.id); setTempResult(test.result); }}
                      className="flex items-center gap-2 ml-auto px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-black uppercase text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-all shadow-sm"
                    >
                      <Edit3 size={14} /> Update Result
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}