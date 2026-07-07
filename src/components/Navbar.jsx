import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { LogOut, Briefcase, UserCheck, ShieldAlert, Award } from 'lucide-react';

export const Navbar = () => {
  const { currentUser, logout, companies } = useContext(AppContext);

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin':
        return <span className="badge badge-danger" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}><ShieldAlert size={12} /> Administrator</span>;
      case 'employee':
        return <span className="badge badge-warning" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}><Award size={12} /> Employee</span>;
      case 'employer':
        return <span className="badge badge-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}><Briefcase size={12} /> Employer Zone</span>;
      case 'candidate':
        return <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}><UserCheck size={12} /> Candidate</span>;
      default:
        return null;
    }
  };

  const getEmployerCompany = () => {
    if (currentUser && currentUser.role === 'employer') {
      const comp = companies.find(c => c.id === currentUser.companyId);
      return comp ? `(${comp.name})` : '';
    }
    return '';
  };

  return (
    <header className="glass-panel" style={{ borderRadius: '0', borderLeft: 'none', borderRight: 'none', borderTop: 'none', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: '0', zIndex: '999' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ background: 'var(--gradient-accent)', width: '36px', height: '36px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', color: 'white', fontWeight: '800', fontSize: '1.25rem', fontFamily: 'var(--font-heading)' }}>S</div>
        <span style={{ fontSize: '1.25rem', fontWeight: '800', fontFamily: 'var(--font-heading)', background: 'var(--gradient-accent)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.02em' }}>
          SHIVANI TECHNOLOGIES
        </span>
      </div>

      {currentUser ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                {currentUser.name} {getEmployerCompany()}
              </span>
              {getRoleBadge(currentUser.role)}
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{currentUser.email}</span>
          </div>

          <button onClick={logout} className="btn btn-secondary btn-sm" title="Log Out" style={{ padding: '0.5rem' }}>
            <LogOut size={16} />
          </button>
        </div>
      ) : (
        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
          Welcome Guest. Please log in or register.
        </div>
      )}
    </header>
  );
};
