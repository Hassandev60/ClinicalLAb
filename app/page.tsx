import { readDB } from '@/lib/db';
import { 
  Users, Beaker, FileText, Activity, Clock, 
  CheckCircle2, AlertCircle, ArrowUpRight 
} from 'lucide-react';
import Link from 'next/link';

// CRITICAL: Prevent Next.js from caching the JSON data
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Dashboard() {
  // 1. Fetch Real Data
  const patients = await readDB('patients') || [];
  const tests = await readDB('tests') || [];

  // 2. Logic for Stats
  const pendingTests = tests.filter((t: any) => t.completed === false);
  const completedTests = tests.filter((t: any) => t.completed === true);
  
  const completionRate = tests.length > 0 
    ? Math.round((completedTests.length / tests.length) * 100) 
    : 0;

  const stats = [
    { name: 'Total Patients', value: patients.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', trend: 'Live' },
    { name: 'Tests Conducted', value: tests.length, icon: Beaker, color: 'text-purple-600', bg: 'bg-purple-50', trend: 'Total' },
    { name: 'Pending Reports', value: pendingTests.length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'Waitlist' },
    { name: 'Completion Rate', value: `${completionRate}%`, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: 'Efficiency' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-10 p-4">
      
      {/* 1. HEADER SECTION */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Clinical Dashboard</h1>
          <p className="text-slate-500 mt-1">Reading from: <code className="text-blue-600 font-bold">data/patients.json</code> & <code className="text-blue-600 font-bold">tests.json</code></p>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-sm font-medium text-slate-400 uppercase tracking-widest">Active Session</p>
          <p className="text-lg font-bold text-slate-700">{new Date().toLocaleDateString()}</p>
        </div>
      </div>

      {/* 2. TOP STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item) => (
          <div key={item.name} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${item.bg} ${item.color}`}>
                <item.icon size={24} />
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${item.color} bg-opacity-10 uppercase`}>
                {item.trend}
              </span>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{item.name}</p>
              <h3 className="text-3xl font-black text-slate-900 mt-1">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 3. RECENT PATIENTS (Left Column - Bottom) */}
        <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                        <Activity size={18} className="text-blue-500" />
                        Patient Database
                    </h3>
                    <Link href="/patients" className="text-sm font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1">
                        Manage Patients <ArrowUpRight size={14} />
                    </Link>
                </div>
                <div className="divide-y divide-slate-100">
                    {patients.length > 0 ? patients.slice(-5).reverse().map((p: any) => (
                    <div key={p.id} className="p-5 flex items-center justify-between hover:bg-slate-50">
                        <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-700 font-bold shadow-inner">
                            {p.name?.charAt(0) || 'P'}
                        </div>
                        <div>
                            <p className="font-bold text-slate-900">{p.name}</p>
                            <p className="text-sm text-slate-500">Age: {p.age} • Mob: {p.phone}</p>
                        </div>
                        </div>
                        <span className="text-xs font-mono text-slate-400 bg-slate-50 px-2 py-1 rounded">ID: {p.id}</span>
                    </div>
                    )) : (
                        <div className="p-10 text-center text-slate-400">No patients found in patients.json</div>
                    )}
                </div>
            </div>
        </div>

        {/* 4. LAB STATUS / PENDING REPORTS (Right Column - Bottom) */}
        <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden h-fit">
          <div className="relative z-10">
            <h3 className="font-bold text-xl mb-6 flex items-center gap-2">
              <AlertCircle size={20} className="text-amber-400" />
              Pending Lab Action
            </h3>
            
            <div className="space-y-4">
              {pendingTests.length > 0 ? (
                pendingTests.map((test: any) => {
                    // Match patientId from test to id in patients
                    const patient = patients.find((p: any) => String(p.id) === String(test.patientId));
                    return (
                        <div key={test.id} className="bg-white/10 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                            <p className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">{test.testType}</p>
                            <p className="font-semibold text-white">{patient?.name || 'Unknown Patient'}</p>
                            <div className="flex justify-between items-center mt-3">
                                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded text-slate-300">ID: {test.id}</span>
                                <div className="flex items-center gap-2">
                                    <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
                                    <button className="text-xs font-bold text-blue-400">Process</button>
                                </div>
                            </div>
                        </div>
                    );
                })
              ) : (
                <div className="text-center py-10">
                    <CheckCircle2 size={40} className="mx-auto text-emerald-400 mb-2 opacity-50" />
                    <p className="text-slate-400">No pending reports in tests.json</p>
                </div>
              )}
            </div>

            <button className="w-full mt-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all shadow-lg shadow-blue-900/50">
              Refresh Lab Data
            </button>
          </div>
          <div className="absolute -bottom-10 -right-10 h-40 w-40 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>

      </div>
    </div>
  );
}