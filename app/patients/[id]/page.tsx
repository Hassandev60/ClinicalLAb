import { getPatientById, getPatientTests } from '../../../lib/db';
import TestHistoryTable from '../../components/TestHistoryTable';
import { Calendar, Phone, Mail, User, Activity, FlaskConical, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import TestModal from '../../components/TestModal';
// Force the page to be dynamic so it always reads the latest JSON data
export const revalidate = 0;

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PatientDetailPage({ params }: PageProps) {
  // 1. Resolve the params Promise (Crucial for Next.js 15+)
  const resolvedParams = await params;
  const id = resolvedParams.id;

  // 2. Fetch data
  const patient = await getPatientById(id);
  const tests = await getPatientTests(id);

  // 3. Handle "Patient Not Found" gracefully
  if (!patient) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="p-6 bg-red-50 rounded-full text-red-500">
          <User size={48} />
        </div>
        <h1 className="text-2xl font-black text-slate-900">Patient Not Found</h1>
        <p className="text-slate-500 font-medium">The record for ID "{id}" does not exist.</p>
        <Link href="/patients" className="flex items-center gap-2 text-blue-600 font-bold hover:underline">
          <ArrowLeft size={18} /> Back to Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      
      {/* NAVIGATION BREADCRUMB */}
      <Link href="/patients" className="inline-flex items-center gap-2 text-slate-400 font-bold text-sm hover:text-slate-900 transition-colors">
        <ArrowLeft size={16} /> BACK TO DIRECTORY
      </Link>

      {/* 1. PROFILE HEADER */}
      <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm flex flex-col md:flex-row gap-8 items-center">
        <div className="h-32 w-32 rounded-[2.5rem] bg-slate-900 text-white flex items-center justify-center text-5xl font-black shadow-2xl">
          {patient.name?.charAt(0) || '?'}
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-2">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">{patient.name}</h1>
            <span className="px-4 py-1 bg-emerald-50 text-emerald-600 rounded-full text-sm font-bold self-center border border-emerald-100">
              Active Patient
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="flex items-center justify-center md:justify-start gap-3 text-slate-500 font-bold">
              <div className="p-2 bg-slate-50 rounded-xl"><Phone size={18} /></div>
              {patient.phone}
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3 text-slate-500 font-bold">
              <div className="p-2 bg-slate-50 rounded-xl"><Mail size={18} /></div>
              {patient.email || 'No email provided'}
            </div>
            <div className="flex items-center justify-center md:justify-start gap-3 text-slate-500 font-bold">
              <div className="p-2 bg-slate-50 rounded-xl"><Calendar size={18} /></div>
              Age: {patient.age} Years
            </div>
          </div>
        </div>
      </div>

      {/* 2. CLINICAL STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={<FlaskConical className="text-blue-500" />} 
          label="Total Tests" 
          value={tests.length.toString()} 
          sub="Lifetime diagnostic records"
        />
        <StatCard 
          icon={<Activity className="text-emerald-500" />} 
          label="Last Activity" 
          value={tests[0] ? new Date(tests[0].createdAt).toLocaleDateString() : 'No Tests'} 
          sub={tests[0] ? tests[0].testType : 'Pending first screening'}
        />
        <StatCard 
          icon={<User className="text-purple-500" />} 
          label="Patient ID" 
          value={patient.id.split('-')[1]?.toUpperCase() || patient.id} 
          sub="Hospital Reference Code"
        />
      </div>

      {/* 3. RELATED TESTS SECTION */}
      <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl overflow-hidden">
        <div className="p-10 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Diagnostic History</h2>
            <p className="text-slate-500 font-medium">View and manage all laboratory reports</p>
          </div>
          <TestModal patientId={patient.id} />
        </div>
        
        <TestHistoryTable 
  tests={tests} 
  patientName={patient.name} 
  patientPhone={patient.phone} 
/>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, sub }: { icon: React.ReactNode, label: string, value: string, sub: string }) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm transition-all hover:shadow-md">
      <div className="h-12 w-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-4">
        {icon}
      </div>
      <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">{label}</p>
      <h3 className="text-3xl font-black text-slate-900 mt-1">{value}</h3>
      <p className="text-slate-400 text-sm mt-2 font-medium">{sub}</p>
    </div>
  );
}