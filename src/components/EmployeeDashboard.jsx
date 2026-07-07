import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Briefcase, Users, CheckCircle, MessageSquare, Award, 
  FileText, ShieldCheck, Check, X 
} from 'lucide-react';

export const EmployeeDashboard = () => {
  const {
    currentUser,
    jobs,
    applications,
    companies,
    users,
    updateApplicationStatus,
    addToast
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('vacancies');
  const [selectedApp, setSelectedApp] = useState(null);
  const [reviewNote, setReviewNote] = useState('');
  const [appNotes, setAppNotes] = useState({}); // Local state for demo notes storage

  // Stats
  const activeVacanciesCount = jobs.filter(j => j.status === 'active').length;
  const underReviewCount = applications.filter(a => a.status === 'Reviewing' || a.status === 'Applied').length;
  const processedCount = applications.filter(a => a.status === 'Shortlisted' || a.status === 'Hired' || a.status === 'Rejected').length;

  const handleSaveNotes = (appId) => {
    if (!reviewNote.trim()) return;
    setAppNotes(prev => ({
      ...prev,
      [appId]: reviewNote
    }));
    addToast('Review and interview comments logged successfully.', 'success');
    setReviewNote('');
    setSelectedApp(null);
  };

  const handleStatusChange = (appId, newStatus) => {
    updateApplicationStatus(appId, newStatus);
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar Navigation */}
      <aside className="glass-panel sidebar">
        <div style={{ padding: '0.5rem 1rem', borderBottom: '1px solid var(--card-border)', marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>Staff Desk</span>
          <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--accent-amber)', marginTop: '0.25rem' }}>
            {currentUser.employeeRole || 'Recruitment Officer'}
          </div>
        </div>
        
        <button className={`sidebar-btn ${activeTab === 'vacancies' ? 'active' : ''}`} onClick={() => setActiveTab('vacancies')}>
          <Briefcase size={18} /> Active Vacancies ({activeVacanciesCount})
        </button>
        <button className={`sidebar-btn ${activeTab === 'review' ? 'active' : ''}`} onClick={() => setActiveTab('review')}>
          <Users size={18} /> Assigned Candidates ({underReviewCount})
        </button>
      </aside>

      {/* Main panel content */}
      <main style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* OVERVIEW METRICS */}
        <div className="stat-card-grid">
          <div className="glass-panel stat-card">
            <div className="stat-icon"><Briefcase size={22} /></div>
            <div>
              <div className="stat-val">{activeVacanciesCount}</div>
              <div className="stat-label">Active Openings</div>
            </div>
          </div>
          <div className="glass-panel stat-card">
            <div className="stat-icon" style={{ color: 'var(--accent-amber)' }}><Clock size={22} style={{ color: 'var(--accent-amber)' }} /></div>
            <div>
              <div className="stat-val" style={{ color: 'var(--accent-amber)' }}>{underReviewCount}</div>
              <div className="stat-label">Applications Pending</div>
            </div>
          </div>
          <div className="glass-panel stat-card" style={{ border: processedCount > 0 ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--card-border)' }}>
            <div className="stat-icon" style={{ color: 'var(--accent-emerald)' }}><CheckCircle size={22} /></div>
            <div>
              <div className="stat-val" style={{ color: 'var(--accent-emerald)' }}>{processedCount}</div>
              <div className="stat-label">Candidates Decided</div>
            </div>
          </div>
        </div>

        {/* VACANCIES TAB */}
        {activeTab === 'vacancies' && (
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Active Vacancy Pool</h3>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Position Title</th>
                    <th>Partner Company</th>
                    <th>Location</th>
                    <th>Details</th>
                    <th>Action Link</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job) => {
                    const comp = companies.find(c => c.id === job.companyId);
                    return (
                      <tr key={job.id}>
                        <td><strong>{job.title}</strong></td>
                        <td>{comp ? comp.name : 'N/A'}</td>
                        <td>{job.location}</td>
                        <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          Exp: {job.experienceLevel} | Sal: {job.salaryRange}
                        </td>
                        <td>
                          <button 
                            className="btn btn-secondary btn-sm"
                            onClick={() => {
                              setActiveTab('review');
                              addToast(`Showing candidate applications for ${job.title}`, 'info');
                            }}
                          >
                            Track Applications
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {jobs.length === 0 && (
                    <tr>
                      <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No active vacancies registered in system.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ASSIGNED CANDIDATES REVIEW TAB */}
        {activeTab === 'review' && (
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Review Pipeline</h3>
            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Job Applied</th>
                    <th>Current Status</th>
                    <th>Staff Note logs</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => {
                    const job = jobs.find(j => j.id === app.jobId);
                    const comp = job ? companies.find(c => c.id === job.companyId) : null;
                    
                    let statusBadge = 'badge-secondary';
                    if (app.status === 'Shortlisted') statusBadge = 'badge-primary';
                    else if (app.status === 'Hired') statusBadge = 'badge-success';
                    else if (app.status === 'Rejected') statusBadge = 'badge-danger';
                    else if (app.status === 'Reviewing') statusBadge = 'badge-warning';

                    return (
                      <tr key={app.id}>
                        <td>
                          <strong>{app.resumeData?.name}</strong>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{app.resumeData?.email}</div>
                          <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>Qual: {app.resumeData?.education}</div>
                        </td>
                        <td>
                          <strong>{job ? job.title : 'Deleted Position'}</strong>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{comp?.name}</div>
                        </td>
                        <td>
                          <span className={`badge ${statusBadge}`}>{app.status}</span>
                        </td>
                        <td style={{ maxWidth: '200px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                          {appNotes[app.id] ? (
                            <span style={{ fontStyle: 'italic', background: 'rgba(255,255,255,0.03)', padding: '0.2rem 0.4rem', borderRadius: '4px', display: 'block' }}>
                              "{appNotes[app.id]}"
                            </span>
                          ) : (
                            <span style={{ color: 'var(--text-muted)' }}>No feedback notes.</span>
                          )}
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center' }}>
                            <button 
                              onClick={() => {
                                setSelectedApp(app);
                                setReviewNote(appNotes[app.id] || '');
                              }} 
                              className="btn btn-secondary btn-sm"
                              title="Add Feedback / Review Note"
                              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                            >
                              <MessageSquare size={12} /> Notes
                            </button>
                            
                            <select 
                              className="form-control" 
                              style={{ width: '120px', padding: '0.3rem 0.5rem', fontSize: '0.75rem', height: 'auto' }}
                              value={app.status}
                              onChange={(e) => handleStatusChange(app.id, e.target.value)}
                            >
                              <option value="Applied">Applied</option>
                              <option value="Reviewing">Reviewing</option>
                              <option value="Shortlisted">Shortlist</option>
                              <option value="Hired">Hire</option>
                              <option value="Rejected">Reject</option>
                            </select>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {applications.length === 0 && (
                    <tr>
                      <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No applications received in pipeline yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      {/* FEEDBACK / INTERVIEW NOTES MODAL */}
      {selectedApp && (
        <div className="modal-overlay">
          <div className="glass-panel modal-content">
            <button className="modal-close-btn" onClick={() => setSelectedApp(null)}><X size={20} /></button>
            <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Coordinate Candidate Application</h3>
            
            <div style={{ padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
              <strong>Applicant:</strong> {selectedApp.resumeData?.name} <br />
              <strong>Position:</strong> {jobs.find(j => j.id === selectedApp.jobId)?.title} <br />
              <strong>Education/Experience:</strong> {selectedApp.resumeData?.education} | {selectedApp.resumeData?.experience}
            </div>

            <div className="form-group">
              <label className="form-label">Internal Recruiter Review & Interview Notes</label>
              <textarea
                rows={4}
                className="form-control"
                placeholder="Log notes about communication quality, tech skills rating, interview scheduling dates..."
                value={reviewNote}
                onChange={(e) => setReviewNote(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setSelectedApp(null)}>Cancel</button>
              <button type="button" className="btn btn-primary" onClick={() => handleSaveNotes(selectedApp.id)}>
                Log Staff Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
