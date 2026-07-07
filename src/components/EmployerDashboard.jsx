import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Plus, Users, Briefcase, Clock, Phone, ShieldAlert, 
  Globe, FileText, Check, X, GraduationCap, MapPin, 
  DollarSign, Mail, CheckCircle2 
} from 'lucide-react';

export const EmployerDashboard = () => {
  const {
    currentUser,
    companies,
    jobs,
    applications,
    users,
    addJob,
    updateApplicationStatus,
    taxonomies
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('overview');
  const [selectedApplicantResume, setSelectedApplicantResume] = useState(null);

  // Job Posting Form State
  const [jobTitle, setJobTitle] = useState('');
  const [jobCategory, setJobCategory] = useState('');
  const [jobDesignation, setJobDesignation] = useState('');
  const [jobLocation, setJobLocation] = useState('');
  const [jobSkills, setJobSkills] = useState([]);
  const [jobSalary, setJobSalary] = useState('');
  const [jobExp, setJobExp] = useState('');
  const [jobQual, setJobQual] = useState('');
  const [jobDesc, setJobDesc] = useState('');

  // 1. Get associated company
  const company = companies.find(c => c.id === currentUser.companyId);

  // If company is not found or is pending verification, show the verification block page.
  if (!company || company.status !== 'verified') {
    return (
      <div className="auth-wrapper" style={{ minHeight: '80vh' }}>
        <div className="glass-panel-glow" style={{ padding: '2.5rem', maxWidth: '600px', width: '100%', textAlign: 'center' }}>
          <ShieldAlert size={60} style={{ color: 'var(--accent-amber)', marginBottom: '1rem' }} />
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', marginBottom: '0.75rem' }}>Account Verification Pending</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            Hello <strong>{currentUser.name}</strong>, your request to register <strong>{company?.name || 'Recruitment Company'}</strong> is received.
            To prevent fraud, our Administrator verifies all corporate profiles manually.
          </p>

          <div style={{ padding: '1rem', background: 'rgba(245,158,11,0.05)', border: '1px dashed rgba(245,158,11,0.2)', borderRadius: 'var(--radius-md)', textAlign: 'left', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
            <strong style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--accent-amber)' }}>Verification Procedure:</strong>
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.25rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <li>Administrator conducts a telephonic callback to <strong>{company?.phone || 'registered line'}</strong>.</li>
              <li>A verification code or validation link is cross-referenced over corporate mail (<strong>{company?.email}</strong>).</li>
              <li>Access is granted to post job vacancies upon review.</li>
            </ul>
          </div>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Phone size={14} /> Callback Support Active</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Globe size={14} /> Website: {company?.website}</span>
          </div>
        </div>
      </div>
    );
  }

  // --- Verified Company Operations ---

  // Get company posted jobs
  const companyJobs = jobs.filter(j => j.companyId === company.id);
  const companyJobIds = companyJobs.map(j => j.id);

  // Get company job applications
  const companyApplications = applications.filter(app => companyJobIds.includes(app.jobId));

  // --- Handlers ---
  const handleJobSubmit = (e) => {
    e.preventDefault();
    const payload = {
      title: jobTitle,
      companyId: company.id,
      category: jobCategory,
      designation: jobDesignation,
      location: jobLocation,
      skills: jobSkills,
      salaryRange: jobSalary,
      experienceLevel: jobExp,
      qualification: jobQual,
      description: jobDesc
    };
    addJob(payload);

    // Reset Form
    setJobTitle('');
    setJobCategory('');
    setJobDesignation('');
    setJobLocation('');
    setJobSkills([]);
    setJobSalary('');
    setJobExp('');
    setJobQual('');
    setJobDesc('');

    setActiveTab('overview');
  };

  const handleStatusChange = (appId, newStatus) => {
    updateApplicationStatus(appId, newStatus);
  };

  const openResumeModal = (app) => {
    setSelectedApplicantResume(app);
  };

  const closeResumeModal = () => {
    setSelectedApplicantResume(null);
  };

  // Stats
  const activePostsCount = companyJobs.length;
  const applicantsCount = companyApplications.length;
  const shortlistedCount = companyApplications.filter(a => a.status === 'Shortlisted').length;
  const hiredCount = companyApplications.filter(a => a.status === 'Hired').length;

  return (
    <div className="dashboard-layout">
      {/* Sidebar navigation */}
      <aside className="glass-panel sidebar">
        <h3 style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>Employer Zone</h3>
        <button className={`sidebar-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
          <Briefcase size={18} /> Company Profile
        </button>
        <button className={`sidebar-btn ${activeTab === 'post_job' ? 'active' : ''}`} onClick={() => setActiveTab('post_job')}>
          <Plus size={18} /> Post a Job
        </button>
        <button className={`sidebar-btn ${activeTab === 'applicants' ? 'active' : ''}`} onClick={() => setActiveTab('applicants')}>
          <Users size={18} /> Review Applicants {applicantsCount > 0 && <span className="badge badge-primary" style={{ marginLeft: 'auto', padding: '0.1rem 0.4rem', fontSize: '0.65rem' }}>{applicantsCount}</span>}
        </button>
      </aside>

      {/* Main panel content */}
      <main style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* PROFILE OVERVIEW */}
        {activeTab === 'overview' && (
          <div>
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', marginBottom: '0.25rem' }}>{company.name}</h2>
                  <span className="badge badge-success" style={{ marginBottom: '1rem' }}><CheckCircle2 size={12} style={{ marginRight: '0.25rem' }} /> Verified Recruitment Partner</span>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5', maxWidth: '800px' }}>{company.description}</p>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <div><strong>Email:</strong> {company.email}</div>
                  <div><strong>Phone:</strong> {company.phone}</div>
                  <div><strong>Website:</strong> {company.website}</div>
                </div>
              </div>
            </div>

            <div className="stat-card-grid">
              <div className="glass-panel stat-card">
                <div className="stat-icon"><Briefcase size={22} /></div>
                <div>
                  <div className="stat-val">{activePostsCount}</div>
                  <div className="stat-label">Active Job Posts</div>
                </div>
              </div>
              <div className="glass-panel stat-card">
                <div className="stat-icon"><Users size={22} /></div>
                <div>
                  <div className="stat-val">{applicantsCount}</div>
                  <div className="stat-label">Applications Received</div>
                </div>
              </div>
              <div className="glass-panel stat-card">
                <div className="stat-icon" style={{ color: 'var(--accent-indigo)' }}><Clock size={22} /></div>
                <div>
                  <div className="stat-val">{shortlistedCount}</div>
                  <div className="stat-label">Shortlisted Candidates</div>
                </div>
              </div>
              <div className="glass-panel stat-card" style={{ border: hiredCount > 0 ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--card-border)' }}>
                <div className="stat-icon" style={{ color: 'var(--accent-emerald)' }}><Check size={22} /></div>
                <div>
                  <div className="stat-val" style={{ color: 'var(--accent-emerald)' }}>{hiredCount}</div>
                  <div className="stat-label">Candidates Hired</div>
                </div>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Active Openings Overview</h3>
              <div className="table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Job Title</th>
                      <th>Location</th>
                      <th>Category</th>
                      <th>Experience Required</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {companyJobs.map(job => (
                      <tr key={job.id}>
                        <td><strong>{job.title}</strong></td>
                        <td>{job.location}</td>
                        <td>{job.category}</td>
                        <td>{job.experienceLevel}</td>
                        <td><span className="badge badge-success">{job.status}</span></td>
                      </tr>
                    ))}
                    {companyJobs.length === 0 && (
                      <tr>
                        <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No jobs posted yet. Click "Post a Job" to get started.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* POST JOB OPENING TAB */}
        {activeTab === 'post_job' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Post A New Job Opening</h2>
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <form onSubmit={handleJobSubmit}>
                <div className="form-group">
                  <label className="form-label">Vacant Job Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Senior Frontend Engineer"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    required
                  />
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div style={{ flex: 1 }}>
                    <label className="form-label">Job Category</label>
                    <select className="form-control" value={jobCategory} onChange={(e) => setJobCategory(e.target.value)} required>
                      <option value="">Select Category</option>
                      {taxonomies.categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className="form-label">Job Designation</label>
                    <select className="form-control" value={jobDesignation} onChange={(e) => setJobDesignation(e.target.value)} required>
                      <option value="">Select Designation</option>
                      {taxonomies.designations.map(des => (
                        <option key={des} value={des}>{des}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div style={{ flex: 1 }}>
                    <label className="form-label">Job Location</label>
                    <select className="form-control" value={jobLocation} onChange={(e) => setJobLocation(e.target.value)} required>
                      <option value="">Select Location</option>
                      {taxonomies.locations.map(loc => (
                        <option key={loc} value={loc}>{loc}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className="form-label">Annual Salary Range</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. ₹10,00,000 - ₹15,00,000 P.A."
                      value={jobSalary}
                      onChange={(e) => setJobSalary(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div style={{ flex: 1 }}>
                    <label className="form-label">Experience Required</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. 3-6 Years"
                      value={jobExp}
                      onChange={(e) => setJobExp(e.target.value)}
                      required
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label className="form-label">Minimum Qualification</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. B.Tech, MCA, MSc"
                      value={jobQual}
                      onChange={(e) => setJobQual(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Job Skills Required (Hold Ctrl / Cmd to select multiple)</label>
                  <select
                    multiple
                    className="form-control"
                    style={{ height: '110px' }}
                    value={jobSkills}
                    onChange={(e) => setJobSkills(Array.from(e.target.selectedOptions, opt => opt.value))}
                    required
                  >
                    {taxonomies.skills.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Full Job Description & Core Duties</label>
                  <textarea
                    rows={5}
                    className="form-control"
                    placeholder="Write detailed responsibilities, prerequisites, and shift guidelines..."
                    value={jobDesc}
                    onChange={(e) => setJobDesc(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                  Deploy Job vacancy
                </button>
              </form>
            </div>
          </div>
        )}

        {/* REVIEW APPLICANTS TAB */}
        {activeTab === 'applicants' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Job Application Tracker</h2>
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <div className="table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Job Post</th>
                      <th>Candidate Details</th>
                      <th>Date Applied</th>
                      <th>Status</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {companyApplications.map((app) => {
                      const job = jobs.find(j => j.id === app.jobId);
                      const candidate = users.find(u => u.id === app.candidateId);
                      
                      let statusBadge = 'badge-secondary';
                      if (app.status === 'Shortlisted') statusBadge = 'badge-primary';
                      else if (app.status === 'Hired') statusBadge = 'badge-success';
                      else if (app.status === 'Rejected') statusBadge = 'badge-danger';
                      else if (app.status === 'Reviewing') statusBadge = 'badge-warning';

                      return (
                        <tr key={app.id}>
                          <td>
                            <strong>{job ? job.title : 'Deleted Position'}</strong>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Location: {job?.location}</div>
                          </td>
                          <td>
                            <strong>{app.resumeData?.name || candidate?.name}</strong>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{app.resumeData?.title || 'No Title'}</div>
                            
                            {/* Brief cover letter link */}
                            {app.coverLetter && (
                              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', fontStyle: 'italic', background: 'rgba(0,0,0,0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                                " {app.coverLetter} "
                              </div>
                            )}
                          </td>
                          <td>{app.appliedDate}</td>
                          <td>
                            <span className={`badge ${statusBadge}`}>{app.status}</span>
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <div style={{ display: 'inline-flex', gap: '0.4rem', alignItems: 'center' }}>
                              
                              <button onClick={() => openResumeModal(app)} className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                                <FileText size={12} /> CV Sheet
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
                    {companyApplications.length === 0 && (
                      <tr>
                        <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                          No applications received yet for your job openings.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* INSPECT RESUME MODAL */}
      {selectedApplicantResume && (
        <div className="modal-overlay">
          <div className="glass-panel modal-content" style={{ maxWidth: '750px', background: 'var(--bg-secondary)' }}>
            <button className="modal-close-btn" onClick={closeResumeModal}><X size={20} /></button>
            <h3 style={{ marginBottom: '1.25rem', fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>Inspect Candidate Resume</h3>
            
            <div style={{ background: 'white', color: '#1f2937', padding: '2.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              
              <div style={{ borderBottom: '2px solid #6366f1', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
                <h1 style={{ fontSize: '1.5rem', color: '#111827', margin: '0 0 0.25rem 0', fontWeight: '800' }}>
                  {selectedApplicantResume.resumeData?.name}
                </h1>
                <p style={{ color: '#6366f1', fontWeight: '600', fontSize: '0.9rem', margin: 0 }}>
                  {selectedApplicantResume.resumeData?.title || 'Software Professional'}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem', fontSize: '0.75rem', color: '#4b5563' }}>
                  <span><strong>Email:</strong> {selectedApplicantResume.resumeData?.email}</span>
                  <span><strong>Phone:</strong> {selectedApplicantResume.resumeData?.phone}</span>
                  <span><strong>Location:</strong> {selectedApplicantResume.resumeData?.location}</span>
                </div>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em', color: '#6366f1', marginBottom: '0.25rem' }}>Executive Summary</h4>
                <p style={{ fontSize: '0.8rem', color: '#374151', margin: 0 }}>{selectedApplicantResume.resumeData?.summary || 'No summary registered.'}</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1rem' }}>
                <div>
                  <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em', color: '#6366f1', marginBottom: '0.25rem' }}>Academics</h4>
                  <p style={{ fontSize: '0.8rem', color: '#374151', margin: 0 }}>{selectedApplicantResume.resumeData?.education || 'N/A'}</p>
                </div>
                <div>
                  <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em', color: '#6366f1', marginBottom: '0.25rem' }}>Professional Standing</h4>
                  <p style={{ fontSize: '0.8rem', color: '#374151', margin: 0 }}>{selectedApplicantResume.resumeData?.experience || 'N/A'}</p>
                </div>
              </div>

              <div>
                <h4 style={{ textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em', color: '#6366f1', marginBottom: '0.25rem' }}>Core Skills</h4>
                <p style={{ fontSize: '0.8rem', color: '#374151', margin: 0 }}>{selectedApplicantResume.resumeData?.skills || 'N/A'}</p>
              </div>

            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button type="button" className="btn btn-secondary" onClick={closeResumeModal}>Close Window</button>
              <button 
                type="button" 
                className="btn btn-success" 
                onClick={() => {
                  handleStatusChange(selectedApplicantResume.id, 'Shortlisted');
                  closeResumeModal();
                }}
                disabled={selectedApplicantResume.status === 'Shortlisted'}
              >
                Shortlist Candidate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
