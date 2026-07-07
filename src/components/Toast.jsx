import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export const ToastContainer = () => {
  const { toasts } = useContext(AppContext);

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => {
        let Icon = Info;
        let toastClass = 'toast-info';
        
        if (toast.type === 'success') {
          Icon = CheckCircle2;
          toastClass = 'toast-success';
        } else if (toast.type === 'warning') {
          Icon = AlertTriangle;
          toastClass = 'toast-warning';
        }

        return (
          <div key={toast.id} className={`toast ${toastClass}`}>
            <Icon size={18} className="flex-shrink-0 mt-0.5" />
            <div style={{ flexGrow: 1, fontSize: '0.875rem', fontWeight: 500 }}>
              {toast.message}
            </div>
          </div>
        );
      })}
    </div>
  );
};
