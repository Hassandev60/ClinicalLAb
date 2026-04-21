import { readDB } from '@/lib/db';
import ReportsClient from './ReportsClient';

export const revalidate = 0;

export default async function GlobalReportsPage() {
  const allTests = await readDB('tests');
  const allPatients = await readDB('patients');

  // Map patient names to tests for easier display
  const testsWithPatientData = allTests.map((test: any) => {
    const patient = allPatients.find((p: any) => p.id === test.patientId);
    return {
      ...test,
      patientName: patient?.name || 'Unknown Patient',
    };
  });

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Report Control Center</h1>
        <p className="text-slate-500 font-medium">Manage, update, and finalize laboratory results</p>
      </div>

      <ReportsClient initialTests={testsWithPatientData} />
    </div>
  );
}