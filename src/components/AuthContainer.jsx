import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Mail, Lock, User, Phone, Globe, Building2, Briefcase, ChevronRight, UserPlus } from 'lucide-react';

export const AuthContainer = () => {
  const { login, registerUser } = useContext(AppContext);
  const [isLogin, setIsLogin] = useState(true);
  const [signupTab, setSignupTab] = useState('candidate'); // 'candidate' | 'employer'

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Signup form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  // Employer specific signup state
  const [companyName, setCompanyName] = useState('');
  const [companyPhone, setCompanyPhone] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [companyDesc, setCompanyDesc] = useState('');

  // Demo Login Helper
  const demoUsers = [
    { label: 'Administrator', email: 'admin@shivani.com', pass: 'admin123' },
    { label: 'Candidate / Student', email: 'candidate@shivani.com', pass: 'cand123' },
    { label: 'Company (Verified)', email: 'employer@shivani.com', pass: 'empzone123' },
    { label: 'Company (Pending)', email: 'pending_employer@shivani.com', pass: 'pending123' },
    { label: 'Employee / HR', email: 'employee@shivani.com', pass: 'emp123' }
  ];

  const handleQuickLogin = (emailVal, passVal) => {
    login(emailVal, passVal);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    login(loginEmail, loginPassword);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    let result;
    if (signupTab === 'candidate') {
      result = registerUser(name, email, password, 'candidate', { phone });
    } else {
      result = registerUser(name, email, password, 'employer', {
        companyName,
        companyPhone,
        companyWebsite,
        companyDescription: companyDesc
      });
    }

    if (result.success) {
      setIsLogin(true);
      // Reset forms
      setName('');
      setEmail('');
      setPassword('');
      setPhone('');
      setCompanyName('');
      setCompanyPhone('');
      setCompanyWebsite('');
      setCompanyDesc('');
      // Autocomplete login for convenience
      setLoginEmail(email);
      setLoginPassword(password);
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="glass-panel-glow auth-card">
        <div className="auth-header">
          <div className="auth-logo">SHIVANI TECHNOLOGIES</div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            {isLogin ? 'Sign in to access your customized dashboard' : 'Join our professional recruitment ecosystem'}
          </p>
        </div>

        {/* Tab Selection */}
        <div style={{ display: 'flex', background: 'rgba(0,0,0,0.2)', padding: '4px', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
          <button
            onClick={() => setIsLogin(true)}
            style={{
              flex: 1,
              padding: '0.625rem',
              border: 'none',
              background: isLogin ? 'var(--gradient-accent)' : 'transparent',
              color: isLogin ? 'white' : 'var(--text-secondary)',
              borderRadius: 'calc(var(--radius-md) - 2px)',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            style={{
              flex: 1,
              padding: '0.625rem',
              border: 'none',
              background: !isLogin ? 'var(--gradient-accent)' : 'transparent',
              color: !isLogin ? 'white' : 'var(--text-secondary)',
              borderRadius: 'calc(var(--radius-md) - 2px)',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            Register
          </button>
        </div>

        {isLogin ? (
          /* LOGIN FORM */
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="login-email">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  id="login-email"
                  type="email"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="name@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="login-password">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  id="login-password"
                  type="password"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Sign In <ChevronRight size={16} />
            </button>
          </form>
        ) : (
          /* REGISTRATION FORM WITH ROLE SUBTABS */
          <div>
            {/* Subtabs: Candidate vs Employer */}
            <div style={{ display: 'flex', borderBottom: '1px solid var(--card-border)', marginBottom: '1.25rem' }}>
              <button
                onClick={() => setSignupTab('candidate')}
                style={{
                  flex: 1,
                  padding: '0.5rem 0',
                  border: 'none',
                  borderBottom: signupTab === 'candidate' ? '2px solid var(--accent-cyan)' : '2px solid transparent',
                  background: 'transparent',
                  color: signupTab === 'candidate' ? 'var(--text-primary)' : 'var(--text-muted)',
                  fontWeight: '600',
                  fontSize: '0.875rem',
                  cursor: 'pointer'
                }}
              >
                Candidate / Student
              </button>
              <button
                onClick={() => setSignupTab('employer')}
                style={{
                  flex: 1,
                  padding: '0.5rem 0',
                  border: 'none',
                  borderBottom: signupTab === 'employer' ? '2px solid var(--accent-cyan)' : '2px solid transparent',
                  background: 'transparent',
                  color: signupTab === 'employer' ? 'var(--text-primary)' : 'var(--text-muted)',
                  fontWeight: '600',
                  fontSize: '0.875rem',
                  cursor: 'pointer'
                }}
              >
                Employer Zone
              </button>
            </div>

            <form onSubmit={handleSignupSubmit}>
              {/* Common Fields */}
              <div className="form-group">
                <label className="form-label" htmlFor="reg-name">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    id="reg-name"
                    type="text"
                    className="form-control"
                    style={{ paddingLeft: '2.5rem' }}
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-email">Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    id="reg-email"
                    type="email"
                    className="form-control"
                    style={{ paddingLeft: '2.5rem' }}
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-password">Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input
                    id="reg-password"
                    type="password"
                    className="form-control"
                    style={{ paddingLeft: '2.5rem' }}
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={6}
                    required
                  />
                </div>
              </div>

              {signupTab === 'candidate' ? (
                /* Candidate Specific Fields */
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-phone">Phone Number</label>
                  <div style={{ position: 'relative' }}>
                    <Phone size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                      id="reg-phone"
                      type="tel"
                      className="form-control"
                      style={{ paddingLeft: '2.5rem' }}
                      placeholder="+91 XXXXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>
              ) : (
                /* Employer Specific Fields */
                <>
                  <div className="form-group">
                    <label className="form-label" htmlFor="reg-comp-name">Company Name</label>
                    <div style={{ position: 'relative' }}>
                      <Building2 size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <input
                        id="reg-comp-name"
                        type="text"
                        className="form-control"
                        style={{ paddingLeft: '2.5rem' }}
                        placeholder="Tech Innovations Ltd"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="reg-comp-phone">Company Official Phone</label>
                    <div style={{ position: 'relative' }}>
                      <Phone size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <input
                        id="reg-comp-phone"
                        type="tel"
                        className="form-control"
                        style={{ paddingLeft: '2.5rem' }}
                        placeholder="+91 120 XXXXXXX"
                        value={companyPhone}
                        onChange={(e) => setCompanyPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="reg-comp-web">Company Website URL</label>
                    <div style={{ position: 'relative' }}>
                      <Globe size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                      <input
                        id="reg-comp-web"
                        type="text"
                        className="form-control"
                        style={{ paddingLeft: '2.5rem' }}
                        placeholder="www.mycompany.com"
                        value={companyWebsite}
                        onChange={(e) => setCompanyWebsite(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="reg-comp-desc">Brief Company Profile</label>
                    <textarea
                      id="reg-comp-desc"
                      rows={3}
                      className="form-control"
                      placeholder="Describe your company industry, operations, and hiring standards..."
                      value={companyDesc}
                      onChange={(e) => setCompanyDesc(e.target.value)}
                      required
                    />
                  </div>
                </>
              )}

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.25rem' }}>
                Create Account <UserPlus size={16} />
              </button>
            </form>
          </div>
        )}

        {/* DEMO ACCOUNTS HELPER */}
        <div className="auth-demo-helper">
          <span style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--accent-indigo)', letterSpacing: '0.05em' }}>
            Client Preview Shortcuts
          </span>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Click to fill credentials and login instantly for any user role:
          </p>
          <div className="auth-demo-grid">
            {demoUsers.map((du, index) => (
              <button
                key={index}
                onClick={() => handleQuickLogin(du.email, du.pass)}
                className="btn btn-secondary btn-sm"
                style={{
                  fontSize: '0.7rem',
                  padding: '0.35rem 0.5rem',
                  justifyContent: 'flex-start',
                  fontWeight: '500',
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap'
                }}
                title={`Login as ${du.label}`}
              >
                {du.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
