'use client';

import { FileText, Download, Share2, FlaskConical, CheckCircle2, Clock } from 'lucide-react';

interface Test {
  id: string;
  testType: string;
  status: string;
  result: string;
  createdAt: string;
}

export default function TestHistoryTable({ tests, patientName, patientPhone }: { 
  tests: Test[], 
  patientName: string, 
  patientPhone: string 
}) {
  
  const handleWhatsAppShare = (test: Test) => {
    const message = `*Clinical Report Update*%0A%0A` +
      `*Patient:* ${patientName}%0A` +
      `*Test:* ${test.testType}%0A` +
      `*Result:* ${test.result}%0A` +
      `*Status:* ${test.status}%0A` +
      `*Date:* ${new Date(test.createdAt).toLocaleDateString()}%0A%0A` +
      `_Please contact the laboratory for detailed analysis._`;
    
    // Clean the phone number (remove spaces/dashes)
    const cleanPhone = patientPhone.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank');
  };

  if (tests.length === 0) {
    return (
      <div className="p-20 text-center text-slate-400">
        <FileText size={48} className="mx-auto mb-4 opacity-20" />
        <p className="font-bold uppercase tracking-widest text-xs">No records found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="text-slate-400 text-xs uppercase tracking-[0.2em] font-black border-b border-slate-100">
            <th className="px-10 py-6">Test Type</th>
            <th className="px-6 py-6">Report Date</th>
            <th className="px-6 py-6">Status</th>
            <th className="px-6 py-6">Result</th>
            <th className="px-10 py-6 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {tests.map((test) => (
            <tr key={test.id} className="hover:bg-slate-50/80 transition-all group">
              <td className="px-10 py-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                    <FlaskConical size={20} />
                  </div>
                  <p className="font-bold text-slate-900 leading-tight">{test.testType}</p>
                </div>
              </td>
              <td className="px-6 py-6 text-sm font-bold text-slate-500">
                {new Date(test.createdAt).toLocaleDateString(undefined, { 
                    year: 'numeric', month: 'short', day: 'numeric' 
                })}
              </td>
              <td className="px-6 py-6">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase border ${
                  test.status.toLowerCase() === 'completed' 
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                    : 'bg-amber-50 text-amber-600 border-amber-100'
                }`}>
                  {test.status.toLowerCase() === 'completed' ? <CheckCircle2 size={12}/> : <Clock size={12}/>}
                  {test.status}
                </span>
              </td>
              <td className="px-6 py-6">
                <span className={`font-black ${
                    test.result.toLowerCase() === 'normal' ? 'text-slate-700' : 'text-red-500'
                }`}>
                    {test.result}
                </span>
              </td>
              <td className="px-10 py-6 text-right">
                <div className="flex justify-end gap-2">
              <button 
  onClick={() => window.print()} // Triggers browser print/save as PDF
  title="Download PDF"
  className="p-3 bg-white border border-slate-200 text-slate-400 rounded-2xl hover:text-blue-600 hover:border-blue-500 transition-all shadow-sm"
>
  <Download size={18} />
</button>
                  <button 
                    onClick={() => handleWhatsAppShare(test)}
                    title="Share via WhatsApp"
                    className="p-3 bg-white border border-slate-200 text-emerald-500 rounded-2xl hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all shadow-sm"
                  >
                    <Share2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}