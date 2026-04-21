import { readDB } from '@/lib/db';
import PatientClient from './PatientClient';

export const dynamic = 'force-dynamic';

export default async function PatientsPage() {
  // Fetch real data from your JSON database
  const patients = await readDB('patients');

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      <PatientClient initialPatients={patients} />
    </div>
  );
}