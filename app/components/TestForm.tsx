'use client';

import { useState, useMemo } from 'react';
import { Plus, Trash2, Save, ReceiptIndianRupee } from 'lucide-react';
import { addMultipleTests } from '@/actions/test';

import { DIAGNOSTIC_TESTS } from '../../data/TestsList'; // Import your test catalog

export default function MultiTestForm({ patientId, onClose }: { patientId: string, onClose: () => void }) {
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState([{ testType: '', result: '', price: 0 }]);

  // Real-time Total Calculation
  const totalBill = useMemo(() => {
    return rows.reduce((sum, row) => sum + (row.price || 0), 0);
  }, [rows]);

  const addRow = () => {
    setRows([...rows, { testType: '', result: '', price: 0 }]);
  };

  const removeRow = (index: number) => {
    if (rows.length > 1) {
      setRows(rows.filter((_, i) => i !== index));
    }
  };

  const updateRow = (index: number, testName: string) => {
    const selectedTest = DIAGNOSTIC_TESTS.find(t => t.name === testName);
    const newRows = [...rows];
    newRows[index] = { 
      ...newRows[index], 
      testType: testName, 
      price: selectedTest?.price || 0,
      status: 'Pending' 
    };
    setRows(newRows);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Send the tests to your server action
      await addMultipleTests(patientId, rows);
      onClose();
    } catch (error) {
      alert("Error saving tests");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="max-h-[50vh] overflow-y-auto pr-2 space-y-4">
        {rows.map((row, index) => (
          <div key={index} className="flex flex-col md:flex-row gap-4 p-6 bg-slate-50 rounded-[2rem] border border-slate-100 relative items-end">
            
            <div className="flex-[2] w-full space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Select Test</label>
              <select
                required
                value={row.testType}
                onChange={(e) => updateRow(index, e.target.value)}
                className="w-full px-5 py-3 rounded-2xl border-2 border-white focus:border-blue-500 outline-none transition-all font-bold text-slate-700 shadow-sm appearance-none bg-white"
              >
                <option value="" disabled>Choose a test...</option>
                {DIAGNOSTIC_TESTS.map((test) => (
                  <option key={test.name} value={test.name}>
                    {test.name} — Rs. {test.price}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1 w-full space-y-2 text-right px-4 pb-3">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Price</p>
               <p className="font-black text-slate-900">Rs. {row.price}</p>
            </div>

            <div className="pb-1">
              <button
                type="button"
                onClick={() => removeRow(index)}
                disabled={rows.length === 1}
                className="p-3 text-red-400 hover:text-red-600 disabled:opacity-0 transition-all bg-white rounded-xl shadow-sm border border-slate-100"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* BILLING FOOTER */}
      <div className="bg-blue-600 p-8 rounded-[2.5rem] text-white flex justify-between items-center shadow-xl shadow-blue-100">
        <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                <ReceiptIndianRupee size={24} />
            </div>
            <div>
                <p className="text-blue-100 text-[10px] font-black uppercase tracking-widest">Total Bill Amount</p>
                <h4 className="text-3xl font-black">Rs. {totalBill.toLocaleString()}</h4>
            </div>
        </div>
        <button
          type="button"
          onClick={addRow}
          className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl font-bold transition-all flex items-center gap-2"
        >
          <Plus size={18} /> Add Test
        </button>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-bold hover:bg-slate-800 shadow-2xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 text-lg"
      >
        {loading ? "Processing..." : <><Save size={20} /> Confirm & Save Records</>}
      </button>
    </form>
  );
}