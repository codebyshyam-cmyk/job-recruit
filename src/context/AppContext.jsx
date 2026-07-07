import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

// Helper to load state from localStorage or fallback to seeded data
const getLocalStorage = (key, initialValue) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialValue;
  } catch (error) {
    console.error("Error loading localStorage key", key, error);
    return initialValue;
  }
};

export const AppProvider = ({ children }) => {
  // 1. Core State Hooks
  const [users, setUsers] = useState(() => getLocalStorage('shivani_users', []));
  const [companies, setCompanies] = useState(() => getLocalStorage('shivani_companies', []));
  const [taxonomies, setTaxonomies] = useState(() => getLocalStorage('shivani_taxonomies', {
    categories: [],
    designations: [],
    locations: [],
    skills: []
  }));
  const [jobs, setJobs] = useState(() => getLocalStorage('shivani_jobs', []));
  const [applications, setApplications] = useState(() => getLocalStorage('shivani_applications', []));
  const [messages, setMessages] = useState(() => getLocalStorage('shivani_messages', []));
  const [currentUser, setCurrentUser] = useState(() => getLocalStorage('shivani_current_user', null));
  const [toasts, setToasts] = useState([]);

  // 2. Synchronization Effects
  useEffect(() => {
    localStorage.setItem('shivani_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('shivani_companies', JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem('shivani_taxonomies', JSON.stringify(taxonomies));
  }, [taxonomies]);

  useEffect(() => {
    localStorage.setItem('shivani_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('shivani_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('shivani_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('shivani_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  // 3. Pre-seeding Logic
  useEffect(() => {
    // If no users, we perform pre-seeding
    if (users.length === 0) {
      const seededCompanies = [
        {
          id: 'c1',
          name: 'TechCorp Solutions',
          email: 'hr@techcorp.com',
          phone: '+91 98765 43210',
          description: 'A leading provider of enterprise software products and consulting.',
          website: 'www.techcorp.com',
          status: 'verified'
        },
        {
          id: 'c2',
          name: 'Innovate Labs',
          email: 'talent@innovatelabs.io',
          phone: '+91 99999 88888',
          description: 'An AI-first startup designing next-generation consumer intelligence solutions.',
          website: 'www.innovatelabs.io',
          status: 'verified'
        },
        {
          id: 'c3',
          name: 'Acura Inc',
          email: 'contact@acura.co',
          phone: '+91 91234 56789',
          description: 'Global design and automotive technical components manufacturer.',
          website: 'www.acurainc.co',
          status: 'pending_verification'
        }
      ];

      const seededUsers = [
        {
          id: 'u-admin',
          name: 'Shivani Admin',
          email: 'admin@shivani.com',
          password: 'admin123',
          role: 'admin',
          status: 'active'
        },
        {
          id: 'u-emp',
          name: 'Rohan Sharma',
          email: 'employee@shivani.com',
          password: 'emp123',
          role: 'employee',
          employeeRole: 'HR Specialist',
          status: 'active'
        },
        {
          id: 'u-employer-verified',
          name: 'Nisha Mehta (TechCorp HR)',
          email: 'employer@shivani.com',
          password: 'empzone123',
          role: 'employer',
          companyId: 'c1',
          status: 'active'
        },
        {
          id: 'u-employer-pending',
          name: 'Siddharth Singh (Acura)',
          email: 'pending_employer@shivani.com',
          password: 'pending123',
          role: 'employer',
          companyId: 'c3',
          status: 'active' // user is active, but company is pending verification
        },
        {
          id: 'u-candidate',
          name: 'Amit Patel',
          email: 'candidate@shivani.com',
          password: 'cand123',
          role: 'candidate',
          status: 'active',
          profile: {
            title: 'Full Stack JavaScript Engineer',
            phone: '+91 98888 77777',
            location: 'Noida',
            skills: ['React', 'Node.js', 'SQL', 'AWS'],
            experience: '2 Years',
            qualification: 'B.Tech CSE',
            education: 'Dr. A.P.J. Abdul Kalam Technical University',
            summary: 'Experienced Full Stack Engineer with expertise in building responsive web applications using React, Node, and AWS.'
          }
        }
      ];

      const seededTaxonomies = {
        categories: ['Software Development', 'Data Science', 'Product Management', 'Digital Marketing', 'Human Resources'],
        designations: ['Software Engineer', 'Senior Software Engineer', 'Product Manager', 'HR Executive', 'Marketing Lead'],
        locations: ['Noida', 'Bangalore', 'Hyderabad', 'Pune', 'Remote'],
        skills: ['React', 'Node.js', 'Python', 'SQL', 'AWS', 'UI/UX', 'SEO', 'Interpersonal Skills']
      };

      const seededJobs = [
        {
          id: 'j1',
          title: 'Frontend Developer (React)',
          companyId: 'c1',
          category: 'Software Development',
          designation: 'Software Engineer',
          location: 'Noida',
          skills: ['React', 'Node.js', 'UI/UX'],
          salaryRange: '₹8,00,000 - ₹12,00,000 P.A.',
          experienceLevel: '2-4 Years',
          qualification: 'B.Tech / MCA',
          description: 'We are looking for a skilled React developer to lead the implementation of our clean design workflows.',
          datePosted: '2026-07-01',
          status: 'active'
        },
        {
          id: 'j2',
          title: 'Senior Data Scientist',
          companyId: 'c2',
          category: 'Data Science',
          designation: 'Senior Software Engineer',
          location: 'Bangalore',
          skills: ['Python', 'SQL'],
          salaryRange: '₹18,00,000 - ₹24,00,000 P.A.',
          experienceLevel: '5+ Years',
          qualification: 'M.Tech / MS in CS or Statistics',
          description: 'Design and deploy deep learning models on large scale dataset servers.',
          datePosted: '2026-07-05',
          status: 'active'
        }
      ];

      const seededApplications = [
        {
          id: 'a1',
          jobId: 'j1',
          candidateId: 'u-candidate',
          appliedDate: '2026-07-06',
          status: 'Applied',
          coverLetter: 'I am excited to apply for the React developer position, as I have been building dashboard interfaces for 2 years.',
          resumeData: {
            name: 'Amit Patel',
            email: 'candidate@shivani.com',
            phone: '+91 98888 77777',
            location: 'Noida',
            title: 'Full Stack JavaScript Engineer',
            education: 'B.Tech CSE - AKTU',
            experience: '2 Years - Tech Intern at WebSolutions',
            skills: 'React, Node.js, SQL, AWS',
            summary: 'Experienced Full Stack Engineer with expertise in building responsive web applications using React, Node, and AWS.'
          }
        }
      ];

      const seededMessages = [
        {
          id: 'm1',
          senderId: 'u-admin',
          recipientRole: 'candidates',
          recipientId: 'all',
          type: 'email',
          subject: 'Welcome to Shivani Technologies Job Board',
          content: 'Hello Job Seekers, explore the premium jobs available in top tech cities.',
          sentDate: '2026-07-02T10:00:00.000Z'
        }
      ];

      setUsers(seededUsers);
      setCompanies(seededCompanies);
      setTaxonomies(seededTaxonomies);
      setJobs(seededJobs);
      setApplications(seededApplications);
      setMessages(seededMessages);
    }
  }, [users]);

  // 4. Toast helper
  const addToast = (message, type = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // 5. Auth Actions
  const login = (email, password) => {
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (user) {
      setCurrentUser(user);
      addToast(`Logged in successfully as ${user.name}!`, 'success');
      return { success: true, user };
    }
    return { success: false, message: 'Invalid email or password.' };
  };

  const logout = () => {
    setCurrentUser(null);
    addToast('Logged out successfully.', 'info');
  };

  const registerUser = (name, email, password, role, extra = {}) => {
    // Check if email already exists
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: 'Email address already registered.' };
    }

    const userId = 'u-' + Math.random().toString(36).substring(2, 9);
    let newCompanyId = null;

    if (role === 'employer') {
      const companyId = 'c-' + Math.random().toString(36).substring(2, 9);
      newCompanyId = companyId;
      const newCompany = {
        id: companyId,
        name: extra.companyName || 'Registered Company',
        email: email,
        phone: extra.companyPhone || '+91 99999 99999',
        description: extra.companyDescription || 'No description provided.',
        website: extra.companyWebsite || 'www.company.com',
        status: 'pending_verification' // initially pending
      };
      setCompanies(prev => [...prev, newCompany]);
      
      // Simulate mail receipt
      sendMailOrSms('email', 'recruitment_companies', companyId, 
        'Company Registration Received - Verification Required',
        `Hello ${extra.companyName || 'Employer'}, your registration has been received. Our Administrator will verify your company details via phone or mail shortly.`,
        true // silent log, do not double-toast during registration
      );
    }

    const newUser = {
      id: userId,
      name,
      email,
      password,
      role,
      status: 'active',
      ...(role === 'employer' ? { companyId: newCompanyId } : {}),
      ...(role === 'candidate' ? { 
        profile: {
          title: '',
          phone: extra.phone || '',
          location: '',
          skills: [],
          experience: '',
          qualification: '',
          education: '',
          summary: ''
        } 
      } : {})
    };

    setUsers(prev => [...prev, newUser]);
    addToast('Registration successful! Please login.', 'success');
    return { success: true };
  };

  // 6. Admin / Employer Actions for Company verification
  const verifyCompany = (companyId, newStatus) => {
    setCompanies(prev => prev.map(c => {
      if (c.id === companyId) {
        // Send email trigger simulated
        sendMailOrSms('email', 'recruitment_companies', companyId, 
          `Company Status Updated: ${newStatus.toUpperCase()}`,
          `Your company verification status is now updated to ${newStatus}. If approved, you can now post job openings.`,
          true
        );
        return { ...c, status: newStatus };
      }
      return c;
    }));
    addToast(`Company status updated to ${newStatus}.`, 'success');
  };

  // 7. Taxonomy Operations
  const addTaxonomy = (type, value) => {
    if (!value.trim()) return;
    setTaxonomies(prev => {
      const list = prev[type] || [];
      if (list.map(v => v.toLowerCase()).includes(value.toLowerCase())) {
        addToast(`${value} already exists in ${type}.`, 'warning');
        return prev;
      }
      addToast(`Added ${value} to ${type}.`, 'success');
      return {
        ...prev,
        [type]: [...list, value.trim()]
      };
    });
  };

  const deleteTaxonomy = (type, value) => {
    setTaxonomies(prev => {
      const list = prev[type] || [];
      addToast(`Removed ${value} from ${type}.`, 'info');
      return {
        ...prev,
        [type]: list.filter(item => item !== value)
      };
    });
  };

  // 8. Job CRUD Operations
  const addJob = (jobData) => {
    const newJob = {
      id: 'j-' + Math.random().toString(36).substring(2, 9),
      ...jobData,
      datePosted: new Date().toISOString().split('T')[0],
      status: 'active'
    };
    setJobs(prev => [newJob, ...prev]);
    addToast('Job opening created successfully!', 'success');
  };

  const editJob = (jobId, updatedData) => {
    setJobs(prev => prev.map(j => (j.id === jobId ? { ...j, ...updatedData } : j)));
    addToast('Job opening updated successfully!', 'success');
  };

  const deleteJob = (jobId) => {
    setJobs(prev => prev.filter(j => j.id !== jobId));
    addToast('Job opening deleted successfully.', 'info');
  };

  // 9. Employee Operations
  const addEmployee = (name, email, password, employeeRole) => {
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      addToast('Email already in use.', 'warning');
      return { success: false };
    }
    const newEmp = {
      id: 'u-' + Math.random().toString(36).substring(2, 9),
      name,
      email,
      password,
      role: 'employee',
      employeeRole,
      status: 'active'
    };
    setUsers(prev => [...prev, newEmp]);
    addToast(`Employee account created for ${name}.`, 'success');
    return { success: true };
  };

  // 10. Candidate Profile / Resume Update
  const updateCandidateProfile = (candidateId, profileData) => {
    setUsers(prev => prev.map(u => {
      if (u.id === candidateId) {
        return {
          ...u,
          profile: {
            ...u.profile,
            ...profileData
          }
        };
      }
      return u;
    }));
    // If current user is modified, update current user state
    if (currentUser && currentUser.id === candidateId) {
      setCurrentUser(prev => ({
        ...prev,
        profile: {
          ...prev.profile,
          ...profileData
        }
      }));
    }
    addToast('Profile & Resume updated successfully!', 'success');
  };

  // 11. Application Logic
  const applyForJob = (jobId, candidateId, coverLetter, resumeData) => {
    if (applications.some(app => app.jobId === jobId && app.candidateId === candidateId)) {
      addToast('You have already applied for this job!', 'warning');
      return false;
    }

    const job = jobs.find(j => j.id === jobId);
    const company = companies.find(c => c.id === job.companyId);

    const newApp = {
      id: 'a-' + Math.random().toString(36).substring(2, 9),
      jobId,
      candidateId,
      coverLetter,
      resumeData,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'Applied'
    };

    setApplications(prev => [newApp, ...prev]);
    addToast('Application submitted successfully!', 'success');

    // Simulate system triggers mail and sms to Candidate
    sendMailOrSms('email', 'candidates', candidateId,
      `Application Received: ${job.title}`,
      `Hello ${resumeData.name}, you have successfully applied for the post of ${job.title} at ${company?.name || 'Recruiter'}. We will get back to you shortly.`,
      true
    );

    sendMailOrSms('sms', 'candidates', candidateId,
      'SMS Alert',
      `ShivaniTech Alert: App submitted for ${job.title} at ${company?.name || 'Recruiter'}. Check dashboard for progress.`,
      true
    );

    return true;
  };

  const updateApplicationStatus = (appId, newStatus) => {
    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        const job = jobs.find(j => j.id === app.jobId);
        const company = companies.find(c => c.id === job.companyId);

        // Notify candidate
        sendMailOrSms('email', 'candidates', app.candidateId,
          `Application Status Update: ${job.title}`,
          `Good news! Your application status for ${job.title} at ${company?.name || 'Recruiter'} has been updated to "${newStatus}". Please check your dashboard for next steps.`,
          true
        );

        return { ...app, status: newStatus };
      }
      return app;
    }));
    addToast(`Application status updated to ${newStatus}.`, 'success');
  };

  // 12. Communications Console (Bulk / Single Mail / SMS)
  const sendMailOrSms = (type, recipientRole, recipientId, subject, content, silent = false) => {
    const newMessage = {
      id: 'msg-' + Math.random().toString(36).substring(2, 9),
      senderId: currentUser ? currentUser.id : 'system',
      recipientRole, // 'candidates' | 'employees' | 'recruitment_companies'
      recipientId,   // 'all' or user/company ID
      type,          // 'email' | 'sms'
      subject,
      content,
      sentDate: new Date().toISOString()
    };

    setMessages(prev => [newMessage, ...prev]);

    if (!silent) {
      const displayRole = recipientRole.replace('_', ' ');
      const mode = type.toUpperCase();
      addToast(`${mode} sent successfully to ${recipientId === 'all' ? 'all' : ''} ${displayRole}!`, 'success');
    }
  };

  return (
    <AppContext.Provider value={{
      users,
      companies,
      taxonomies,
      jobs,
      applications,
      messages,
      currentUser,
      toasts,
      login,
      logout,
      registerUser,
      verifyCompany,
      addTaxonomy,
      deleteTaxonomy,
      addJob,
      editJob,
      deleteJob,
      addEmployee,
      updateCandidateProfile,
      applyForJob,
      updateApplicationStatus,
      sendMailOrSms,
      addToast
    }}>
      {children}
    </AppContext.Provider>
  );
};
