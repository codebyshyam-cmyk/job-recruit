import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Search, Briefcase, MapPin, DollarSign, Calendar, FileText, 
  User, Phone, GraduationCap, Printer, Mail, MessageSquare, 
  CheckCircle, ListFilter 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CandidateDashboard = () => {
  const {
    currentUser,
    companies,
    jobs,
    applications,
    messages,
    applyForJob,
    updateCandidateProfile,
    taxonomies
  } = useContext(AppContext);

  const [activeTab, setActiveTab] = useState('jobs');

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCompany, setFilterCompany] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterDesignation, setFilterDesignation] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [filterSalary, setFilterSalary] = useState('');
  const [filterExperience, setFilterExperience] = useState('');
  const [filterQualification, setFilterQualification] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([]);

  // Modal / Form state
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');

  // Resume Form State
  const [profileTitle, setProfileTitle] = useState(currentUser?.profile?.title || '');
  const [profilePhone, setProfilePhone] = useState(currentUser?.profile?.phone || '');
  const [profileLocation, setProfileLocation] = useState(currentUser?.profile?.location || '');
  const [profileExp, setProfileExp] = useState(currentUser?.profile?.experience || '');
  const [profileQual, setProfileQual] = useState(currentUser?.profile?.qualification || '');
  const [profileEducation, setProfileEducation] = useState(currentUser?.profile?.education || '');
  const [profileSummary, setProfileSummary] = useState(currentUser?.profile?.summary || '');
  const [profileSkills, setProfileSkills] = useState(currentUser?.profile?.skills || []);

  // --- Filtering Logic ---
  const filteredJobs = jobs.filter((job) => {
    const company = companies.find((c) => c.id === job.companyId);
    
    // Check search queries
    const matchesSearch = 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (company && company.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCompany = filterCompany ? job.companyId === filterCompany : true;
    const matchesCategory = filterCategory ? job.category === filterCategory : true;
    const matchesDesignation = filterDesignation ? job.designation === filterDesignation : true;
    const matchesLocation = filterLocation ? job.location === filterLocation : true;
    const matchesSalary = filterSalary ? job.salaryRange.toLowerCase().includes(filterSalary.toLowerCase()) : true;
    const matchesExperience = filterExperience ? job.experienceLevel.toLowerCase().includes(filterExperience.toLowerCase()) : true;
    const matchesQualification = filterQualification ? job.qualification.toLowerCase().includes(filterQualification.toLowerCase()) : true;
    
    const matchesSkills = selectedSkills.length > 0
      ? selectedSkills.every(skill => job.skills && job.skills.includes(skill))
      : true;

    return (
      matchesSearch &&
      matchesCompany &&
      matchesCategory &&
      matchesDesignation &&
      matchesLocation &&
      matchesSalary &&
      matchesExperience &&
      matchesQualification &&
      matchesSkills &&
      job.status === 'active'
    );
  });

  // --- Action Handlers ---
  const handleSkillToggle = (skill) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleProfileSkillToggle = (skill) => {
    setProfileSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleApplyClick = (job) => {
    // Check if already applied
    const alreadyApplied = applications.some(app => app.jobId === job.id && app.candidateId === currentUser.id);
    if (alreadyApplied) {
      alert("You have already applied for this job.");
      return;
    }
    
    // Check if resume is built
    if (!currentUser.profile || !currentUser.profile.title || !currentUser.profile.phone) {
      alert("Please update your Resume / Profile first before applying!");
      setActiveTab('resume');
      return;
    }

    setSelectedJob(job);
    setShowApplyModal(true);
  };

  const handleApplySubmit = (e) => {
    e.preventDefault();
    if (!selectedJob) return;

    const resumePayload = {
      name: currentUser.name,
      email: currentUser.email,
      phone: currentUser.profile.phone,
      location: currentUser.profile.location,
      title: currentUser.profile.title,
      education: currentUser.profile.education,
      experience: currentUser.profile.experience,
      skills: currentUser.profile.skills.join(', '),
      summary: currentUser.profile.summary
    };

    const success = applyForJob(selectedJob.id, currentUser.id, coverLetter, resumePayload);
    
    if (success) {
      // Trigger confetti celebration
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
      setShowApplyModal(false);
      setCoverLetter('');
      setSelectedJob(null);
      setActiveTab('applications');
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const profilePayload = {
      title: profileTitle,
      phone: profilePhone,
      location: profileLocation,
      experience: profileExp,
      qualification: profileQual,
      education: profileEducation,
      summary: profileSummary,
      skills: profileSkills
    };
    updateCandidateProfile(currentUser.id, profilePayload);
  };

  const handlePrintResume = () => {
    window.print();
  };

  // Get applications for current candidate
  const myApplications = applications.filter((app) => app.candidateId === currentUser.id);

  // Get notifications for current candidate
  const myNotifications = messages.filter(
    (msg) =>
      msg.recipientRole === 'candidates' &&
      (msg.recipientId === 'all' || msg.recipientId === currentUser.id)
  );

  return (
    <div className="dashboard-layout">
      {/* Sidebar navigation */}
      <aside className="glass-panel sidebar">
        <h3 style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>Candidate Hub</h3>
        <button className={`sidebar-btn ${activeTab === 'jobs' ? 'active' : ''}`} onClick={() => setActiveTab('jobs')}>
          <Search size={18} /> Search Jobs
        </button>
        <button className={`sidebar-btn ${activeTab === 'resume' ? 'active' : ''}`} onClick={() => setActiveTab('resume')}>
          <FileText size={18} /> Resume Builder
        </button>
        <button className={`sidebar-btn ${activeTab === 'applications' ? 'active' : ''}`} onClick={() => setActiveTab('applications')}>
          <CheckCircle size={18} /> My Applications ({myApplications.length})
        </button>
        <button className={`sidebar-btn ${activeTab === 'inbox' ? 'active' : ''}`} onClick={() => setActiveTab('inbox')}>
          <Mail size={18} /> Simulated Inbox ({myNotifications.length})
        </button>
      </aside>

      {/* Main panel content */}
      <main style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        
        {/* JOB SEARCH & FILTER TAB */}
        {activeTab === 'jobs' && (
          <div>
            <h2 style={{ marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Find Your Next Opportunity</h2>
            
            {/* Search Bar & Primary Filters */}
            <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ position: 'relative', width: '100%' }}>
                <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  className="form-control"
                  style={{ paddingLeft: '2.75rem', fontSize: '1rem' }}
                  placeholder="Search jobs by title, company, keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Grid Filters */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Company Wise</label>
                  <select className="form-control" value={filterCompany} onChange={(e) => setFilterCompany(e.target.value)}>
                    <option value="">All Companies</option>
                    {companies.filter(c => c.status === 'verified').map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Category Wise</label>
                  <select className="form-control" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                    <option value="">All Categories</option>
                    {taxonomies.categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Designation Wise</label>
                  <select className="form-control" value={filterDesignation} onChange={(e) => setFilterDesignation(e.target.value)}>
                    <option value="">All Designations</option>
                    {taxonomies.designations.map(des => (
                      <option key={des} value={des}>{des}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Location Wise</label>
                  <select className="form-control" value={filterLocation} onChange={(e) => setFilterLocation(e.target.value)}>
                    <option value="">All Locations</option>
                    {taxonomies.locations.map(loc => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Secondary Filters */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', borderTop: '1px solid var(--card-border)', paddingTop: '1rem' }}>
                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Salary Wise (e.g. 8,00,000)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Min salary text"
                    value={filterSalary}
                    onChange={(e) => setFilterSalary(e.target.value)}
                  />
                </div>

                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Experience Wise (e.g. 2 Years)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Experience level"
                    value={filterExperience}
                    onChange={(e) => setFilterExperience(e.target.value)}
                  />
                </div>

                <div>
                  <label className="form-label" style={{ fontSize: '0.75rem' }}>Qualification Wise (e.g. B.Tech)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Qualification"
                    value={filterQualification}
                    onChange={(e) => setFilterQualification(e.target.value)}
                  />
                </div>
              </div>

              {/* Skills filter */}
              <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '1rem' }}>
                <span className="form-label" style={{ fontSize: '0.75rem', display: 'block', marginBottom: '0.5rem' }}>Skills Wise Filter:</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {taxonomies.skills.map((skill) => {
                    const active = selectedSkills.includes(skill);
                    return (
                      <button
                        key={skill}
                        onClick={() => handleSkillToggle(skill)}
                        className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ borderRadius: 'var(--radius-xl)' }}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Jobs Cards Results */}
            <h3 style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}><ListFilter size={18} /> Available Openings ({filteredJobs.length})</h3>
            <div className="card-grid">
              {filteredJobs.map((job) => {
                const comp = companies.find((c) => c.id === job.companyId);
                const alreadyApplied = applications.some(app => app.jobId === job.id && app.candidateId === currentUser.id);

                return (
                  <div key={job.id} className="glass-panel card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <span className="badge badge-primary">{job.category}</span>
                      <span className="badge badge-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={12} /> {job.location}</span>
                    </div>

                    <h4 style={{ fontSize: '1.15rem', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>{job.title}</h4>
                    <span style={{ fontSize: '0.85rem', fontWeight: '500', color: 'var(--accent-cyan)' }}>{comp?.name || 'Recruiter'}</span>

                    <div style={{ margin: '1rem 0', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <DollarSign size={14} /> <span>{job.salaryRange}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Briefcase size={14} /> <span>{job.experienceLevel} Experience</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <GraduationCap size={14} /> <span>{job.qualification}</span>
                      </div>
                    </div>

                    <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', height: '3.6rem', marginBottom: '1.25rem', lineHeight: '1.4' }}>
                      {job.description}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '1.25rem' }}>
                      {job.skills && job.skills.map(s => (
                        <span key={s} className="badge badge-secondary" style={{ fontSize: '0.65rem' }}>{s}</span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--card-border)', paddingTop: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        <Calendar size={12} /> Posted on {job.datePosted}
                      </div>
                      <button
                        onClick={() => handleApplyClick(job)}
                        className={`btn ${alreadyApplied ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                        disabled={alreadyApplied}
                      >
                        {alreadyApplied ? 'Applied' : 'Apply Now'}
                      </button>
                    </div>
                  </div>
                );
              })}
              {filteredJobs.length === 0 && (
                <div style={{ gridColumn: '1 / -1', padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }} className="glass-panel">
                  No job openings match your active query criteria. Try clearing some filters.
                </div>
              )}
            </div>
          </div>
        )}

        {/* RESUME / PROFILE BUILDER TAB */}
        {activeTab === 'resume' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Interactive Resume & Profile Builder</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: '1.5rem' }}>
              
              {/* Form Input */}
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1.25rem' }}>Candidate Portfolio Form</h3>
                
                <form onSubmit={handleSaveProfile}>
                  <div className="form-group">
                    <label className="form-label">Professional Job Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Senior Frontend Engineer"
                      value={profileTitle}
                      onChange={(e) => setProfileTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                    <div style={{ flex: 1 }}>
                      <label className="form-label">Contact Phone</label>
                      <input
                        type="tel"
                        className="form-control"
                        placeholder="+91 99999 88888"
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        required
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label className="form-label">Current City</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Noida / Bangalore"
                        value={profileLocation}
                        onChange={(e) => setProfileLocation(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem' }}>
                    <div style={{ flex: 1 }}>
                      <label className="form-label">Total Experience</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. 2 Years"
                        value={profileExp}
                        onChange={(e) => setProfileExp(e.target.value)}
                        required
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label className="form-label">Highest Qualification</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. B.Tech in CSE"
                        value={profileQual}
                        onChange={(e) => setProfileQual(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">College / University Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Delhi Technological University"
                      value={profileEducation}
                      onChange={(e) => setProfileEducation(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Personal Summary</label>
                    <textarea
                      rows={3}
                      className="form-control"
                      placeholder="Describe your technical background, code projects, and career interests..."
                      value={profileSummary}
                      onChange={(e) => setProfileSummary(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <span className="form-label">Select Core Skills</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', maxHeight: '110px', overflowY: 'auto', padding: '0.5rem', background: 'rgba(0,0,0,0.15)', borderRadius: 'var(--radius-md)' }}>
                      {taxonomies.skills.map((skill) => {
                        const hasSkill = profileSkills.includes(skill);
                        return (
                          <button
                            type="button"
                            key={skill}
                            onClick={() => handleProfileSkillToggle(skill)}
                            className={`btn btn-sm ${hasSkill ? 'btn-primary' : 'btn-secondary'}`}
                            style={{ borderRadius: 'var(--radius-xl)', fontSize: '0.7rem', padding: '0.25rem 0.5rem' }}
                          >
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                    Save & Sync Resume
                  </button>
                </form>
              </div>

              {/* LIVE CV PREVIEW SHEET */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--text-secondary)' }}>Live CV Preview Sheet</span>
                  <button onClick={handlePrintResume} className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', gap: '0.25rem' }}>
                    <Printer size={14} /> Print / Export PDF
                  </button>
                </div>
                
                <div className="resume-preview resume-printable">
                  <div style={{ borderBottom: '2px solid #4f46e5', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: '800', color: '#111827', margin: 0 }}>{currentUser.name}</h1>
                    <p style={{ color: '#4f46e5', fontWeight: '600', fontSize: '0.95rem', marginTop: '0.25rem' }}>{profileTitle || 'Professional Job Title'}</p>
                    
                    <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem', fontSize: '0.8rem', color: '#4b5563' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Mail size={12} /> {currentUser.email}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Phone size={12} /> {profilePhone || 'Phone details'}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={12} /> {profileLocation || 'Location details'}</span>
                    </div>
                  </div>

                  <div className="resume-section">
                    <h3 style={{ textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em', color: '#4f46e5', marginBottom: '0.5rem' }}>Summary</h3>
                    <p style={{ fontSize: '0.85rem', color: '#374151' }}>{profileSummary || 'Professional biography goes here.'}</p>
                  </div>

                  <div className="resume-section" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div>
                      <h3 style={{ textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em', color: '#4f46e5', marginBottom: '0.5rem' }}>Education</h3>
                      <strong style={{ fontSize: '0.85rem', color: '#111827' }}>{profileQual || 'Degree details'}</strong>
                      <p style={{ fontSize: '0.8rem', color: '#4b5563' }}>{profileEducation || 'Institution name'}</p>
                    </div>
                    <div>
                      <h3 style={{ textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em', color: '#4f46e5', marginBottom: '0.5rem' }}>Professional Experience</h3>
                      <strong style={{ fontSize: '0.85rem', color: '#111827' }}>{profileExp || 'Total Experience'}</strong>
                      <p style={{ fontSize: '0.8rem', color: '#4b5563' }}>Active Industry Practitioner</p>
                    </div>
                  </div>

                  <div className="resume-section">
                    <h3 style={{ textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em', color: '#4f46e5', marginBottom: '0.5rem' }}>Key Competencies & Skills</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
                      {profileSkills.map(s => (
                        <span key={s} style={{ background: '#f3f4f6', color: '#1f2937', padding: '0.25rem 0.625rem', borderRadius: '10px', fontSize: '0.75rem', border: '1px solid #e5e7eb', fontWeight: '500' }}>
                          {s}
                        </span>
                      ))}
                      {profileSkills.length === 0 && (
                        <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>No skills selected.</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* APPLICATIONS TAB */}
        {activeTab === 'applications' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>My Job Applications</h2>
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <div className="table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Applied Position</th>
                      <th>Company</th>
                      <th>Applied Date</th>
                      <th>Review Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myApplications.map((app) => {
                      const job = jobs.find((j) => j.id === app.jobId);
                      const comp = job ? companies.find((c) => c.id === job.companyId) : null;
                      
                      let statusBadge = 'badge-secondary';
                      if (app.status === 'Shortlisted') statusBadge = 'badge-primary';
                      else if (app.status === 'Hired') statusBadge = 'badge-success';
                      else if (app.status === 'Rejected') statusBadge = 'badge-danger';
                      else if (app.status === 'Reviewing') statusBadge = 'badge-warning';

                      return (
                        <tr key={app.id}>
                          <td>
                            <strong>{job ? job.title : 'Deleted Job Opening'}</strong>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Location: {job?.location}</div>
                          </td>
                          <td>{comp ? comp.name : 'N/A'}</td>
                          <td>{app.appliedDate}</td>
                          <td>
                            <span className={`badge ${statusBadge}`}>{app.status}</span>
                          </td>
                        </tr>
                      );
                    })}
                    {myApplications.length === 0 && (
                      <tr>
                        <td colSpan="4" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                          You have not applied for any jobs yet. Check out the "Search Jobs" tab.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SIMULATED INBOX TAB */}
        {activeTab === 'inbox' && (
          <div>
            <h2 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Simulated SMS & Email Logs</h2>
            <div className="glass-panel" style={{ padding: '1.5rem' }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', borderLeft: '3px solid var(--accent-indigo)', paddingLeft: '0.75rem' }}>
                Since OTPs and mail servers are bypassed for this local demo, this inbox logs all simulated communications (Application confirmations, recruiter status updates, admin bulletins) sent to your account.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {myNotifications.map((msg) => (
                  <div key={msg.id} style={{ padding: '1rem', borderBottom: '1px solid var(--card-border)', background: 'rgba(255,255,255,0.01)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center' }}>
                      <span className={`badge ${msg.type === 'email' ? 'badge-primary' : 'badge-success'}`}>
                        {msg.type.toUpperCase()}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {new Date(msg.sentDate).toLocaleString()}
                      </span>
                    </div>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{msg.subject}</strong>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem', lineHeight: '1.4' }}>
                      {msg.content}
                    </p>
                  </div>
                ))}
                {myNotifications.length === 0 && (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
                    Your inbox is currently empty. Applied jobs and status triggers will record updates here.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* JOB APPLICATION MODAL */}
      {showApplyModal && selectedJob && (
        <div className="modal-overlay">
          <div className="glass-panel modal-content">
            <button className="modal-close-btn" onClick={() => { setShowApplyModal(false); setSelectedJob(null); }}><X size={20} /></button>
            <h3 style={{ marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Apply for Job</h3>
            <div style={{ padding: '1rem', background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
              <strong style={{ display: 'block', fontSize: '1rem' }}>{selectedJob.title}</strong>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Company: {companies.find(c => c.id === selectedJob.companyId)?.name}
              </span>
            </div>

            <form onSubmit={handleApplySubmit}>
              <div className="form-group">
                <label className="form-label">Resume Credentials Summary</label>
                <div style={{ padding: '0.75rem 1rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--card-border)', borderRadius: 'var(--radius-md)', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  <strong>Name:</strong> {currentUser.name} <br />
                  <strong>Title:</strong> {currentUser.profile.title} <br />
                  <strong>Phone:</strong> {currentUser.profile.phone} <br />
                  <strong>Highest Qualification:</strong> {currentUser.profile.qualification} ({currentUser.profile.education}) <br />
                  <strong>Skills:</strong> {currentUser.profile.skills.join(', ')}
                </div>
                <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  Info: These details are automatically extracted from your saved Resume Builder profile.
                </span>
              </div>

              <div className="form-group">
                <label className="form-label">Cover Letter / Pitch (Optional)</label>
                <textarea
                  rows={4}
                  className="form-control"
                  placeholder="Explain why you are the perfect match for this vacancy..."
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => { setShowApplyModal(false); setSelectedJob(null); }}>Cancel</button>
                <button type="submit" className="btn btn-primary">
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
