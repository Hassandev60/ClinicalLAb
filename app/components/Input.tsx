import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, icon, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {/* LABEL */}
        {label && (
          <label className="text-sm font-semibold text-slate-700 ml-1">
            {label} {props.required && <span className="text-red-500">*</span>}
          </label>
        )}

        {/* INPUT WRAPPER */}
        <div className="relative group">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
              {icon}
            </div>
          )}
          
          <input
            ref={ref}
            className={`
              w-full transition-all duration-200 outline-none
              bg-white border-2 rounded-xl py-2.5 px-4
              text-slate-900 placeholder:text-slate-400
              disabled:bg-slate-50 disabled:text-slate-500
              ${icon ? 'pl-11' : ''}
              ${error 
                ? 'border-red-500 focus:border-red-600 focus:ring-4 focus:ring-red-50/50' 
                : 'border-slate-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-50/50'
              }
              ${className}
            `}
            {...props}
          />
        </div>

        {/* ERROR OR HELPER TEXT */}
        {error ? (
          <p className="text-xs text-red-500 font-medium ml-1 animate-in fade-in slide-in-from-top-1">
            {error}
          </p>
        ) : helperText ? (
          <p className="text-xs text-slate-400 ml-1">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';