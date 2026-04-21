'use client';

import { useState, useTransition, useEffect } from 'react';
import { useRouter } from 'next/navigation'; // Added for navigation
import { Search, UserPlus, Activity, X, Pencil, Trash2, Mail, Phone, Loader2, CheckCircle2 } from 'lucide-react';
import { addPatient, deletePatient, updatePatient } from '../../actions/patient'; 
import PatientForm from '../components/PatientForm';
import { ConfirmModal } from '../components/ConfirmModal'; // Import your custom modal

export default function PatientClient({ initialPatients }: { initialPatients: any[] }) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<any>(null);
  const [isPending, startTransition] = useTransition();
  
  // State for the custom delete confirmation modal
  const [patientToDelete, setPatientToDelete] = useState<string | null>(null);

  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const filteredPatients = initialPatients.filter((p) => {
    const searchStr = searchTerm.toLowerCase();
    return (
      p.name.toLowerCase().includes(searchStr) ||
      p.phone.includes(searchStr) ||
      p.email?.toLowerCase().includes(searchStr)
    );
  });

  const handleEdit = (e: React.MouseEvent, patient: any) => {
    e.stopPropagation(); // Stop navigation to details
    setEditingPatient(patient);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (isPending) return;
    setIsModalOpen(false);
    setEditingPatient(null);
  };

  const confirmDelete = async () => {
    if (!patientToDelete) return;
    
    startTransition(async () => {
      await deletePatient(patientToDelete);
      setNotification({ message: 'Patient record deleted successfully', type: 'success' });
      setPatientToDelete(null); // Close modal
    });
  };

  const handleFormAction = async (formData: FormData) => {
    startTransition(async () => {
      if (editingPatient) {
        await updatePatient(editingPatient.id, formData);
        setNotification({ message: 'Patient details updated successfully', type: 'success' });
      } else {
        await addPatient(formData);
        setNotification({ message: 'New patient registered successfully', type: 'success' });
      }
      closeModal();
    });
  };

  return (
    <div className="relative space-y-6 animate-in fade-in duration-500">
      
      {/* CONFIRM DELETE MODAL */}
      <ConfirmModal 
        isOpen={!!patientToDelete}
        onClose={() => setPatientToDelete(null)}
        onConfirm={confirmDelete}
        isLoading={isPending}
        title="Delete Patient?"
        description="This action cannot be undone. All clinical history for this patient will be permanently removed."
        variant="danger"
      />

      {/* NOTIFICATION TOAST */}
      {notification && (
        <div className="fixed top-6 right-6 z-[110] flex items-center gap-3 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl animate-in slide-in-from-right-10 duration-300">
          <CheckCircle2 className="text-emerald-400" size={20} />
          <span className="font-bold text-sm">{notification.message}</span>
        </div>
      )}

      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            Patient Directory
            {isPending && <Loader2 className="animate-spin text-blue-500" size={20} />}
          </h1>
          <p className="text-slate-500 font-medium mt-1">
            {filteredPatients.length} records found
          </p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
        >
          <UserPlus size={20} />
          Register Patient
        </button>
      </div>

      {/* SEARCH BAR */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <div className="relative max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, phone, or email..." 
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-50 outline-none transition-all text-slate-700 font-medium"
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-xs uppercase tracking-[0.2em] font-black border-b border-slate-100">
                <th className="px-10 py-6">Patient</th>
                <th className="px-6 py-6">Status</th>
                <th className="px-6 py-6">Contact Details</th>
                <th className="px-10 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredPatients.map((p) => (
                <tr 
                  key={p.id} 
                  onClick={() => router.push(`/patients/${p.id}`)} // DYNAMIC NAVIGATION
                  className="hover:bg-blue-50/40 transition-all group cursor-pointer"
                >
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-5">
                      <div className="h-14 w-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold text-xl shadow-lg">
                        {p.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-lg leading-tight">{p.name}</p>
                        <p className="text-xs font-bold text-slate-400 mt-1.5 uppercase">Age: {p.age}y</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 font-bold text-xs border border-emerald-100">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Registered
                    </span>
                  </td>
                  <td className="px-6 py-6">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-sm text-slate-700 font-bold">
                        <Phone size={14} className="text-blue-500" /> {p.phone}
                      </div>
                      {p.email && (
                        <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                          <Mail size={14} /> {p.email}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-10 py-6 text-right">
                    <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                      <button 
                        onClick={(e) => handleEdit(e, p)} // Passing event to stop propagation
                        className="p-3 bg-white border-2 border-slate-100 text-slate-600 rounded-2xl hover:border-blue-500 hover:text-blue-600 transition-all"
                      >
                        <Pencil size={18} />
                      </button>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation(); // Stop navigation to details
                          setPatientToDelete(p.id);
                        }}
                        className="p-3 bg-white border-2 border-slate-100 text-slate-400 rounded-2xl hover:border-red-500 hover:text-red-500 transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* REGISTRATION/EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 duration-300">
            <div className="p-10 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
              <div>
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">
                  {editingPatient ? 'Update Profile' : 'New Patient'}
                </h3>
                <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-1">
                  Clinical Data Management
                </p>
              </div>
              <button onClick={closeModal} className="h-12 w-12 flex items-center justify-center bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-red-500 transition-all">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-10">
              <PatientForm 
                action={handleFormAction}
                defaultValues={editingPatient}
                isEditing={!!editingPatient}
              />
              {isPending && (
                <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px] flex items-center justify-center z-10">
                  <Loader2 className="animate-spin text-blue-600" size={40} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}