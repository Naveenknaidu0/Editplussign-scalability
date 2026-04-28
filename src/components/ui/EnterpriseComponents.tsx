import React from 'react';

/**
 * Enterprise UI Standards
 */

export const Card: React.FC<{ 
  title?: string, 
  children: React.ReactNode, 
  footer?: React.ReactNode, 
  className?: string, 
  headerAction?: React.ReactNode, 
  onClick?: () => void,
  style?: React.CSSProperties 
}> = ({ title, children, footer, className = "", headerAction, onClick, style }) => (
  <div 
    onClick={onClick}
    className={`bg-white border border-slate-200/60 rounded-xl shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex flex-col overflow-hidden ${onClick ? 'cursor-pointer hover:shadow-md transition-all duration-300' : ''} ${className}`} 
    style={style}
  >
    {(title || headerAction) && (
      <div className="px-5 py-3 border-b border-slate-50 flex items-center justify-between">
        {title && <h2 className="text-[13px] font-bold text-[#07282E] tracking-tight">{title}</h2>}
        {headerAction}
      </div>
    )}
    <div className="flex-1">
      {children}
    </div>
    {footer && <div className="mt-auto px-5 py-3 border-t border-slate-50 bg-slate-50/30">{footer}</div>}
  </div>
);

export const Button: React.FC<{ 
  children: React.ReactNode, 
  variant?: 'primary' | 'secondary' | 'danger' | 'outline', 
  onClick?: () => void, 
  disabled?: boolean, 
  className?: string 
}> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  disabled,
  className = ""
}) => {
  const variants = {
    primary: "bg-[#07282E] text-white hover:bg-[#0a353d]",
    secondary: "bg-[#849E92] text-white hover:bg-[#738a7f]",
    danger: "bg-white text-red-500 border border-red-200 hover:bg-red-50",
    outline: "bg-white text-[#07282E] border border-slate-200 hover:bg-slate-50"
  };
  
  const baseClass = variants[variant];
  
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${baseClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

export const Table: React.FC<{ 
  headers: string[], 
  children: React.ReactNode,
  className?: string
}> = ({ 
  headers, 
  children,
  className = ""
}) => (
  <div className={`overflow-x-auto rounded-lg border border-slate-200/60 ${className}`}>
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="bg-[#849E92]">
          {headers.map(h => (
            <th key={h} className="text-white text-[11px] font-semibold uppercase tracking-wider px-4 py-3 border-r border-white/10 last:border-0 italic">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">{children}</tbody>
    </table>
  </div>
);

export const FilterBar: React.FC<{
  activeFilter: string,
  onFilterChange: (filter: string) => void,
  options: { label: string, value: string }[],
  onSearch?: (term: string) => void
}> = ({ activeFilter, onFilterChange, options, onSearch }) => (
  <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4 px-1">
    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onFilterChange(opt.value)}
          className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded transition-all ${
            activeFilter === opt.value 
              ? 'bg-white text-sage-brand shadow-sm' 
              : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
    {onSearch && (
      <div className="relative w-full md:w-64">
        <input 
          type="text" 
          placeholder="Search..." 
          onChange={(e) => onSearch(e.target.value)}
          className="w-full pl-8 pr-4 py-2 text-[11px] border border-slate-200 rounded focus:border-sage-brand outline-none transition-all font-medium"
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30 text-[12px]">🔍</span>
      </div>
    )}
  </div>
);

export const ProgressBar: React.FC<{ 
  value: number, 
  label: string, 
  sublabel?: string, 
  color?: string 
}> = ({ value, label, sublabel, color = "bg-primary-brand" }) => (
  <div className="space-y-1 mb-4">
    <div className="flex justify-between text-[11px] font-medium">
      <span className="text-text-primary">{label}</span>
      <span className="text-text-secondary">{sublabel}</span>
    </div>
    <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
      <div 
        className={`${color} h-full transition-all duration-500`} 
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

export const Dialog: React.FC<{ 
  isOpen: boolean, 
  onClose: () => void, 
  title: string, 
  children: React.ReactNode, 
  footer?: React.ReactNode 
}> = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  footer 
}) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded overflow-hidden shadow-2xl w-full max-w-2xl flex flex-col animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between px-6 py-3 bg-primary-brand text-white">
          <h2 className="text-xs font-bold uppercase tracking-widest">{title}</h2>
          <button 
            onClick={onClose} 
            className="w-6 h-6 flex items-center justify-center bg-red-500 rounded-full hover:bg-red-600 transition-colors"
          >
            <span className="text-white text-[12px] leading-none">✕</span>
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[75vh]">
          {children}
        </div>
        {footer && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/50">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
