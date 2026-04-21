import { Input } from './Input';
import { User, Phone, Hash, Mail, Save } from 'lucide-react';

interface PatientFormProps {
  action: (formData: FormData) => void;
  defaultValues?: {
    name?: string;
    age?: string | number;
    phone?: string;
    email?: string;
  };
  isEditing?: boolean;
}

export default function PatientForm({ action, defaultValues, isEditing }: PatientFormProps) {
  return (
    <form action={action} className="space-y-5">
      <Input
        name="name"
        label="Patient Name"
        placeholder="Enter full name"
        defaultValue={defaultValues?.name}
        icon={<User size={18} />}
        required
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          name="age"
          label="Age"
          type="number"
          placeholder="00"
          defaultValue={defaultValues?.age}
          icon={<Hash size={18} />}
          required
        />
        <Input
          name="phone"
          label="WhatsApp Number"
          placeholder="+91..."
          defaultValue={defaultValues?.phone}
          icon={<Phone size={18} />}
          helperText="Required for automated report alerts"
          required
        />
      </div>

      <Input
        name="email"
        label="Email Address"
        type="email"
        placeholder="patient@example.com"
        defaultValue={defaultValues?.email}
        icon={<Mail size={18} />}
      />

      <button 
        type="submit" 
        className={`w-full flex items-center justify-center gap-2 font-bold py-4 rounded-2xl transition-all shadow-lg 
          ${isEditing 
            ? 'bg-slate-900 hover:bg-slate-800 shadow-slate-200' 
            : 'bg-blue-600 hover:bg-blue-700 shadow-blue-100'
          }`}
      >
        <Save size={20} />
        {isEditing ? 'Update Records' : 'Complete Registration'}
      </button>
    </form>
  );
}