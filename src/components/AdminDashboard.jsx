import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  BarChart3, Briefcase, Building2, FolderKanban, Mail, 
  Users, Plus, Trash2, Edit2, Check, X, Send, UserPlus 
} from 'lucide-react';

export const AdminDashboard = () => {
  const {
    users,
    companies,
    taxonomies,
    jobs,
    messages,
    addTaxonomy,
    deleteTaxonomy,
    addJob,
    editJob,
    deleteJob,
    verifyCompany,
    addEmployee,
    sendMailOrSms
  } = useContext(AppContext);

  // Active Admin Sub-tab
  const [activeTab, setActiveTab] = useState('overview');

  // Job Form State
  const [showJobModal, setShowJobModal] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);
  const [jobTitle, setJobTitle] = useState('');
  const [jobCompany, setJobCompany] = useState('');
  const [jobCategory, setJobCategory] = useState('');
  const [jobDesignation, setJobDesignation] = useState('');
  const [jobLocation, setJobLocation] = useState('');
  const [jobSkills, setJobSkills] = useState([]);
  const [jobSalary, setJobSalary] = useState('');
  const [jobExp, setJobExp] = useState('');
  const [jobQual, setJobQual] = useState('');
  const [jobDesc, setJobDesc] = useState('');

  // Taxonomy forms
  const [taxInput, setTaxInput] = useState('');
  const [taxType, setTaxType] = useState('categories');

  // Employee Form State
  const [empName, setEmpName] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empPassword, setEmpPassword] = useState('');
  const [empRole, setEmpRole] = useState('Recruiting Specialist');

  // Communications Form State
  const [commType, setCommType] = useState('email'); // 'email' | 'sms'
  const [commRecipientRole, setCommRecipientRole] = useState('candidates'); // 'candidates' | 'employees' | 'recruitment_companies'
  const [commRecipientId, setCommRecipientId] = useState('all'); // 'all' or specific ID
  const [commSubject, setCommSubject] = useState('');
  const [commContent, setCommContent] = useState('');

  // Recruitment Company creation form state (Manual Creation)
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [newCompName, setNewCompName] = useState('');
  const [newCompEmail, setNewCompEmail] = useState('');
  const [newCompPhone, setNewCompPhone] = useState('');
  const [newCompWebsite, setNewCompWebsite] = useState('');
  const [newCompDesc, setNewCompDesc] = useState('');

  // --- Handlers ---
  const handleJobSubmit = (e) => {
    e.preventDefault();
    const jobPayload = {
      title: jobTitle,
      companyId: jobCompany,
      category: jobCategory,
      designation: jobDesignation,
      location: jobLocation,
      skills: jobSkills,
      salaryRange: jobSalary,
      experienceLevel: jobExp,
      qualification: jobQual,
      description: jobDesc
    };

    if (editingJobId) {
      editJob(editingJobId, jobPayload);
    } else {
      addJob(jobPayload);
    }

    closeJobModal();
  };

  const openEditJob = (job) => {
    setEditingJobId(job.id);
    setJobTitle(job.title);
    setJobCompany(job.companyId);
    setJobCategory(job.category);
    setJobDesignation(job.designation);
    setJobLocation(job.location);
    setJobSkills(job.skills || []);
    setJobSalary(job.salaryRange);
    setJobExp(job.experienceLevel);
    setJobQual(job.qualification);
    setJobDesc(job.description);
    setShowJobModal(true);
  };

  const closeJobModal = () => {
    setEditingJobId(null);
    setJobTitle('');
    setJobCompany('');
    setJobCategory('');
    setJobDesignation('');
    setJobLocation('');
    setJobSkills([]);
    setJobSalary('');
    setJobExp('');
    setJobQual('');
    setJobDesc('');
    setShowJobModal(false);
  };

  const handleCreateCompany = (e) => {
    e.preventDefault();
    const { registerUser } = useContext(AppContext); // reference helper directly
  };

  const handleTaxonomySubmit = (e) => {
    e.preventDefault();
    if (!taxInput.trim()) return;
    addTaxonomy(taxType, taxInput.trim());
    setTaxInput('');
  };

  const handleEmployeeSubmit = (e) => {
    e.preventDefault();
    const res = addEmployee(empName, empEmail, empPassword, empRole);
    if (res.success) {
      setEmpName('');
      setEmpEmail('');
      setEmpPassword('');
    }
  };

  const handleCommSubmit = (e) => {
    e.preventDefault();
    sendMailOrSms(commType, commRecipientRole, commRecipientId, commSubject, commContent);
    // Reset Form
    setCommSubject('');
    setCommContent('');
  };

  const getRecipientOptions = () => {
    if (commRecipientRole === 'candidates') {
      return users.filter(u => u.role === 'candidate');
    } else if (commRecipientRole === 'employees') {
      return users.filter(u => u.role === 'employee');
    } else if (commRecipientRole === 'recruitment_companies') {
      return companies;
    }
    return [];
  };

  // Stats calculations
  const totalJobs = jobs.length;
  const totalCandidates = users.filter(u => u.role === 'candidate').length;
  const totalEmployees = users.filter(u => u.role === 'employee').length;
  const totalCompanies = companies.length;
  const pendingCompaniesCount = companies.filter(c => c.status === 'pending_verification').length;

  return (
    <div className="dashboard-layout">
      {/* Sidebar Navigation */}
      <aside className="glass-panel sidebar">
        <h3 style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>Control Panel</h3>
        <button className={`sidebar-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
          <BarChart3 size={18} /> Overview
        </button>
        <button className={`sidebar-btn ${activeTab === 'jobs' ? 'active' : ''}`} onClick={() => setActiveTab('jobs')}>
          <FolderKanban size={18} /> Jobs Manager
        </button>
        <button className={`sidebar-btn ${activeTab === 'companies' ? 'active' : ''}`} onClick={() => setActiveTab('companies')}>
          <Building2 size={18} /> Recruitment Companies {pendingCompaniesCount > 0 && <span className="badge badge-danger" style={{ marginLeft: 'auto', padding: '0.1rem 0.4rem', fontSize: '0.65rem' }}>{pendingCompaniesCount}</span>}
        </button>
        <button className={`sidebar-btn ${activeTab === 'taxonomies' ? 'active' : ''}`} onClick={() => setActiveTab('taxonomies')}>
          <Plus size={18} /> Taxonomy Editor
        </button>
        <button className={`sidebar-btn ${activeTab === 'mailer' ? 'active' : ''}`} onClick={() => setActiveTab('mailer')}>
          <Mail size={18} /> Communications Outbox
        </button>
        <button className={`sidebar-btn ${activeTab === 'employees' ? 'active' : ''}`} onClick={() => setActiveTab('employees')}>
          <Users size={18} /> Manage Employees
        </button>
      </aside>

      {/* Main Panel Content */}
      <main style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Administrative Overview</h2>
            <div className="stat-card-grid">
              <div className="glass-panel stat-card">
                <div className="stat-icon"><Briefcase size={22} /></div>
                <div>
                  <div className="stat-val">{totalJobs}</div>
                  <div className="stat-label">Active Job Openings</div>
                </div>
              </div>
              <div className="glass-panel stat-card">
                <div className="stat-icon"><Users size={22} /></div>
                <div>
                  <div className="stat-val">{totalCandidates}</div>
                  <div className="stat-label">Registered Candidates</div>
                </div>
              </div>
              <div className="glass-panel stat-card">
                <div className="stat-icon"><Building2 size={22} /></div>
                <div>
                  <div className="stat-val">{totalCompanies}</div>
                  <div className="stat-label">Recruitment Partners</div>
                </div>
              </div>
              <div className="glass-panel stat-card" style={{ border: pendingCompaniesCount > 0 ? '1px solid rgba(244, 63, 94, 0.3)' : '1px solid var(--card-border)' }}>
                <div className="stat-icon" style={{ color: pendingCompaniesCount > 0 ? 'var(--accent-rose)' : 'var(--accent-cyan)' }}><Building2 size={22} /></div>
                <div>
                  <div className="stat-val" style={{ color: pendingCompaniesCount > 0 ? 'var(--accent-rose)' : 'inherit' }}>{pendingCompaniesCount}</div>
                  <div className="stat-label">Verification Needed</div>
                </div>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
              <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Mail size={18} /> Recent Communication Broadcasts</h3>
              <div className="table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Method</th>
                      <th>Group</th>
                      <th>Subject / Content</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.slice(0, 5).map((m) => (
                      <tr key={m.id}>
                        <td style={{ whiteSpace: 'nowrap' }}>{new Date(m.sentDate).toLocaleDateString()}</td>
                        <td><span className={`badge ${m.type === 'email' ? 'badge-primary' : 'badge-success'}`}>{m.type}</span></td>
                        <td>{m.recipientRole} ({m.recipientId})</td>
                        <td>
                          <strong>{m.subject || 'SMS Alert'}</strong> - <span style={{ color: 'var(--text-secondary)' }}>{m.content}</span>
                        </td>
                      </tr>
                    ))}
                    {messages.length === 0 && (
                      <tr>
                        <td colSpan="4" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No communication logs recorded yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* JOBS MANAGER TAB */}
        {activeTab === 'jobs' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)' }}>Jobs Openings</h2>
              <button onClick={() => setShowJobModal(true)} className="btn btn-primary">
                <Plus size={16} /> Create Job Opening
              </button>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <div className="table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Company</th>
                      <th>Taxonomy</th>
                      <th>Details</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jobs.map((job) => {
                      const comp = companies.find(c => c.id === job.companyId);
                      return (
                        <tr key={job.id}>
                          <td>
                            <strong style={{ fontSize: '0.95rem' }}>{job.title}</strong>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Posted on: {job.datePosted}</div>
                          </td>
                          <td>{comp ? comp.name : 'Unknown Partner'}</td>
                          <td>
                            <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                              <span className="badge badge-secondary">{job.category}</span>
                              <span className="badge badge-secondary">{job.location}</span>
                            </div>
                          </td>
                          <td>
                            <div style={{ fontSize: '0.75rem' }}>Exp: {job.experienceLevel} | Sal: {job.salaryRange}</div>
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                              <button onClick={() => openEditJob(job)} className="btn btn-secondary btn-sm" title="Edit Opening"><Edit2 size={12} /></button>
                              <button onClick={() => deleteJob(job.id)} className="btn btn-danger btn-sm" title="Delete Opening"><Trash2 size={12} /></button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {jobs.length === 0 && (
                      <tr>
                        <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No job openings found. Click "Create Job Opening" to add one.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* COMPANIES VERIFICATION TAB */}
        {activeTab === 'companies' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Recruitment Partners</h2>
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <div className="table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Company Details</th>
                      <th>Contact Info</th>
                      <th>Status</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {companies.map((comp) => (
                      <tr key={comp.id}>
                        <td>
                          <strong>{comp.name}</strong>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{comp.website}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{comp.description}</div>
                        </td>
                        <td>
                          <div>Email: {comp.email}</div>
                          <div>Phone: {comp.phone}</div>
                        </td>
                        <td>
                          <span className={`badge ${comp.status === 'verified' ? 'badge-success' : comp.status === 'pending_verification' ? 'badge-warning' : 'badge-danger'}`}>
                            {comp.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          {comp.status === 'pending_verification' ? (
                            <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                              <button
                                onClick={() => verifyCompany(comp.id, 'verified')}
                                className="btn btn-success btn-sm"
                                style={{ display: 'inline-flex', gap: '0.25rem', alignItems: 'center' }}
                              >
                                <Check size={12} /> Verify
                              </button>
                              <button
                                onClick={() => verifyCompany(comp.id, 'rejected')}
                                className="btn btn-danger btn-sm"
                                style={{ display: 'inline-flex', gap: '0.25rem', alignItems: 'center' }}
                              >
                                <X size={12} /> Reject
                              </button>
                            </div>
                          ) : comp.status === 'verified' ? (
                            <button
                              onClick={() => verifyCompany(comp.id, 'rejected')}
                              className="btn btn-secondary btn-sm"
                              style={{ display: 'inline-flex', gap: '0.25rem', alignItems: 'center' }}
                            >
                              <X size={12} /> Revoke Access
                            </button>
                          ) : (
                            <button
                              onClick={() => verifyCompany(comp.id, 'verified')}
                              className="btn btn-success btn-sm"
                              style={{ display: 'inline-flex', gap: '0.25rem', alignItems: 'center' }}
                            >
                              <Check size={12} /> Re-verify
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAXONOMY EDITOR TAB */}
        {activeTab === 'taxonomies' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Taxonomy Management</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem' }}>
              {/* Creator Form */}
              <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content' }}>
                <h3 style={{ marginBottom: '1.25rem' }}>Create Taxonomy Item</h3>
                <form onSubmit={handleTaxonomySubmit}>
                  <div className="form-group">
                    <label className="form-label">Taxonomy Category</label>
                    <select
                      className="form-control"
                      value={taxType}
                      onChange={(e) => setTaxType(e.target.value)}
                    >
                      <option value="categories">Job Categories</option>
                      <option value="designations">Job Designations</option>
                      <option value="locations">Locations</option>
                      <option value="skills">Skills</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Taxonomy Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. AWS DevOps, Pune, Remote"
                      value={taxInput}
                      onChange={(e) => setTaxInput(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                    <Plus size={16} /> Create Taxonomy
                  </button>
                </form>
              </div>

              {/* Lists Panel */}
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1.25rem' }}>Active Taxonomies</h3>
                
                {Object.keys(taxonomies).map((type) => (
                  <div key={type} style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ textTransform: 'capitalize', color: 'var(--accent-cyan)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                      {type.replace('categories', 'Job Categories')}
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {taxonomies[type].map((val) => (
                        <span 
                          key={val} 
                          className="badge badge-secondary" 
                          style={{ paddingRight: '0.4rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                        >
                          {val}
                          <X 
                            size={12} 
                            style={{ cursor: 'pointer', color: 'var(--text-muted)' }} 
                            onClick={() => deleteTaxonomy(type, val)} 
                          />
                        </span>
                      ))}
                      {taxonomies[type].length === 0 && (
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Empty. Add taxonomy items.</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* COMMUNICATIONS OUTBOX (MAILER/SMS PANEL) */}
        {activeTab === 'mailer' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Communications Broadcasts</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem' }}>
              
              {/* Send Form */}
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1.25rem' }}>Dispatch Email or SMS Alerts</h3>
                <form onSubmit={handleCommSubmit}>
                  
                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                    <div style={{ flex: 1 }}>
                      <label className="form-label">Delivery Channel</label>
                      <select className="form-control" value={commType} onChange={(e) => setCommType(e.target.value)}>
                        <option value="email">Email</option>
                        <option value="sms">SMS Text Alert</option>
                      </select>
                    </div>
                    <div style={{ flex: 1 }}>
                      <label className="form-label">Recipient User Group</label>
                      <select className="form-control" value={commRecipientRole} onChange={(e) => {
                        setCommRecipientRole(e.target.value);
                        setCommRecipientId('all'); // reset to bulk default
                      }}>
                        <option value="candidates">Candidates / Students</option>
                        <option value="employees">Employees</option>
                        <option value="recruitment_companies">Recruitment Companies</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Recipient Scope (Bulk or Single)</label>
                    <select className="form-control" value={commRecipientId} onChange={(e) => setCommRecipientId(e.target.value)}>
                      <option value="all">Bulk Broadcast (All users in group)</option>
                      {getRecipientOptions().map(opt => (
                        <option key={opt.id} value={opt.id}>
                          Single: {opt.name} ({opt.email})
                        </option>
                      ))}
                    </select>
                  </div>

                  {commType === 'email' && (
                    <div className="form-group">
                      <label className="form-label">Email Subject</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Subject Line"
                        value={commSubject}
                        onChange={(e) => setCommSubject(e.target.value)}
                        required={commType === 'email'}
                      />
                    </div>
                  )}

                  <div className="form-group">
                    <label className="form-label">Message Body</label>
                    <textarea
                      rows={5}
                      className="form-control"
                      placeholder="Write your email/SMS content here..."
                      value={commContent}
                      onChange={(e) => setCommContent(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                    <Send size={16} /> Broadcast Message
                  </button>
                </form>
              </div>

              {/* Short guidelines */}
              <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content' }}>
                <h3 style={{ marginBottom: '0.75rem', color: 'var(--accent-indigo)' }}>Audit Standards</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '1rem' }}>
                  All bulk messages are audited. The candidate or recruitment company will receive in-app simulated confirmations when logs are generated.
                </p>
                <div style={{ borderLeft: '3px solid var(--accent-cyan)', paddingLeft: '0.75rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Note: SMS content should not exceed 160 characters for compliance reasons (simulated check).
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MANAGE EMPLOYEES TAB */}
        {activeTab === 'employees' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Employee Management</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '1.5rem' }}>
              
              {/* Create Staff Account */}
              <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content' }}>
                <h3 style={{ marginBottom: '1.25rem' }}><UserPlus size={18} style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} /> Create Employee Account</h3>
                <form onSubmit={handleEmployeeSubmit}>
                  <div className="form-group">
                    <label className="form-label">Employee Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Jane Doe"
                      value={empName}
                      onChange={(e) => setEmpName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Corporate Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="jane.doe@shivani.com"
                      value={empEmail}
                      onChange={(e) => setEmpEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Temporary Password</label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Minimum 6 characters"
                      value={empPassword}
                      onChange={(e) => setEmpPassword(e.target.value)}
                      minLength={6}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Designated Staff Role</label>
                    <select className="form-control" value={empRole} onChange={(e) => setEmpRole(e.target.value)}>
                      <option value="HR Specialist">HR Specialist</option>
                      <option value="Recruiting Coordinator">Recruiting Coordinator</option>
                      <option value="Technical Reviewer">Technical Reviewer</option>
                    </select>
                  </div>
                  
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                    Create Staff Credentials
                  </button>
                </form>
              </div>

              {/* Staff List */}
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1.25rem' }}>Shivani Staff Members</h3>
                <div className="table-container">
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Staff Profile</th>
                        <th>Assigned Role</th>
                        <th>Credentials status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.filter(u => u.role === 'employee').map(emp => (
                        <tr key={emp.id}>
                          <td>
                            <strong>{emp.name}</strong>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{emp.email}</div>
                          </td>
                          <td>
                            <span className="badge badge-primary">{emp.employeeRole || 'Recruiter'}</span>
                          </td>
                          <td>
                            <span className="badge badge-success">Active Login</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* CREATE/EDIT JOB MODAL */}
      {showJobModal && (
        <div className="modal-overlay">
          <div className="glass-panel modal-content">
            <button className="modal-close-btn" onClick={closeJobModal}><X size={20} /></button>
            <h3 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>
              {editingJobId ? 'Edit Job Opening' : 'Create New Job Opening'}
            </h3>
            
            <form onSubmit={handleJobSubmit}>
              <div className="form-group">
                <label className="form-label">Job Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Senior React Developer"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ flex: 1 }}>
                  <label className="form-label">Employer Company</label>
                  <select className="form-control" value={jobCompany} onChange={(e) => setJobCompany(e.target.value)} required>
                    <option value="">Select Company</option>
                    {companies.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.status})</option>
                    ))}
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label className="form-label">Job Category</label>
                  <select className="form-control" value={jobCategory} onChange={(e) => setJobCategory(e.target.value)} required>
                    <option value="">Select Category</option>
                    {taxonomies.categories.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ flex: 1 }}>
                  <label className="form-label">Designation</label>
                  <select className="form-control" value={jobDesignation} onChange={(e) => setJobDesignation(e.target.value)} required>
                    <option value="">Select Designation</option>
                    {taxonomies.designations.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label className="form-label">Location</label>
                  <select className="form-control" value={jobLocation} onChange={(e) => setJobLocation(e.target.value)} required>
                    <option value="">Select Location</option>
                    {taxonomies.locations.map(l => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Required Skills (Hold Ctrl / Cmd to select multiple)</label>
                <select
                  multiple
                  className="form-control"
                  style={{ height: '100px' }}
                  value={jobSkills}
                  onChange={(e) => setJobSkills(Array.from(e.target.selectedOptions, option => option.value))}
                  required
                >
                  {taxonomies.skills.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ flex: 1 }}>
                  <label className="form-label">Annual Salary Range</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. ₹6,00,000 - ₹10,00,000 P.A."
                    value={jobSalary}
                    onChange={(e) => setJobSalary(e.target.value)}
                    required
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label className="form-label">Required Experience</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. 2-5 Years"
                    value={jobExp}
                    onChange={(e) => setJobExp(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Minimum Qualification Required</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. B.Tech CSE, MCA, MBA"
                  value={jobQual}
                  onChange={(e) => setJobQual(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Job Description & Core Responsibilities</label>
                <textarea
                  rows={4}
                  className="form-control"
                  placeholder="Write clear, comprehensive guidelines for application..."
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={closeJobModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">
                  {editingJobId ? 'Save Changes' : 'Create opening'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
