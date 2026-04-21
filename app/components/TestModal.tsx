'use client';

import { useState } from 'react';
import { X, FlaskConical,Plus } from 'lucide-react';
import MultiTestForm from './TestForm'; // Import the form you provided

export default function TestModal({ patientId }: { patientId: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* 1. The Trigger Button (Matches your design) */}
      <button 
        onClick={() => setIsOpen(true)}
        className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-blue-600 transition-all shadow-lg active:scale-95 flex items-center gap-2"
      >
        <Plus size={18} /> Schedule New Test
      </button>

      {/* 2. The Popup Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" 
            onClick={() => setIsOpen(false)} 
          />
          
          {/* Modal Box */}
          <div className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500 text-white rounded-2xl">
                  <FlaskConical size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Add New Tests</h2>
                  <p className="text-slate-500 font-medium text-sm">Fill in the details for one or more tests</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-slate-200 rounded-full transition-colors"
              >
                <X size={24} className="text-slate-500" />
              </button>
            </div>

            {/* YOUR FORM GOES HERE */}
            <div className="p-8">
              <MultiTestForm 
                patientId={patientId} 
                onClose={() => setIsOpen(false)} 
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}