import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Mail, User, ShieldCheck, Lock } from 'lucide-react';

export function ClaimBusiness() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Form states
  const [businessName, setBusinessName] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const handleInitClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/providers/claim/init`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ business_name: businessName, name, email })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to initialize claim.');
      setStep(2);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/providers/claim/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Invalid OTP.');
      setStep(3);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/providers/claim/password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to set password.');
      
      alert('Business successfully claimed! Please login with your new credentials.');
      navigate('/login');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] bg-[#FAFAFA] flex flex-col items-center justify-center py-16 px-4 sm:px-6 font-sans">
      
      {/* Sleek Header Section */}
      <div className="w-full max-w-[500px] mb-8 text-center">
        <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-teal-600 shadow-lg shadow-teal-500/30 mb-6">
          <ShieldCheck className="h-6 w-6 text-white" />
        </div>
        <h2 className="text-[28px] font-bold text-slate-900 tracking-tight mb-2">
          {step === 1 ? 'Claim Your Business' : step === 2 ? 'Verify Your Identity' : 'Secure Your Account'}
        </h2>
        <p className="text-[15px] text-slate-500 leading-relaxed px-4">
          {step === 1 && 'Establish your ownership to manage public presence, update details, and respond to potential clients.'}
          {step === 2 && `An authentication code was sent to ${email}. Please enter it carefully below.`}
          {step === 3 && 'Create a strong, unique administrative password to finalize your claim and secure your dashboard.'}
        </p>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-[500px] bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-8 sm:p-10 mb-8">
        
        {/* Subtle Step Indicator */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex bg-slate-100 rounded-full h-1.5 w-full overflow-hidden">
            <div className={`bg-teal-600 h-full transition-all duration-700 ease-in-out ${step === 1 ? 'w-1/3' : step === 2 ? 'w-2/3' : 'w-full'}`} />
          </div>
          <span className="ml-4 text-xs font-semibold text-slate-400 tracking-widest uppercase whitespace-nowrap">
            Step {step} of 3
          </span>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-50/50 border border-red-100 rounded-xl flex items-start">
            <div className="flex-shrink-0">
              <div className="h-5 w-5 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold text-xs">!</div>
            </div>
            <div className="ml-3">
              <p className="text-[13px] text-red-700 font-medium">{error}</p>
            </div>
          </div>
        )}

        {step === 1 && (
          <form className="space-y-6" onSubmit={handleInitClaim}>
            
            <div className="space-y-5">
              <div>
                <label className="block text-[13px] font-medium text-slate-700 mb-2">Business Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Building2 className="h-4 w-4 text-slate-400/80" />
                  </div>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 text-[14px] text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:ring-0 focus:border-teal-600 focus:bg-white transition-colors outline-none"
                    placeholder="E.g., Acme Corporation"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-slate-700 mb-2">Claimant Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-slate-400/80" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 text-[14px] text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:ring-0 focus:border-teal-600 focus:bg-white transition-colors outline-none"
                    placeholder="Jane Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-slate-700 mb-2">Corporate Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-400/80" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 text-[14px] text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:ring-0 focus:border-teal-600 focus:bg-white transition-colors outline-none"
                    placeholder="office@acmecorp.com"
                  />
                </div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-100 mt-8">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-3.5 px-4 rounded-xl text-[15px] font-semibold text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-600/20 disabled:opacity-50 transition-all shadow-sm"
              >
                {loading ? 'Processing...' : 'Continue to Verification'}
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <form className="space-y-8" onSubmit={handleVerifyOTP}>
            <div>
              <input
                type="text"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                className="block w-full text-center tracking-[0.5em] text-[32px] font-medium border-slate-200 rounded-xl focus:ring-0 focus:border-teal-600 py-6 bg-slate-50 focus:bg-white transition-colors outline-none text-slate-900"
                placeholder="------"
              />
              <p className="text-center text-[13px] text-slate-500 mt-4">
                Didn't receive it? <button type="button" className="text-teal-600 font-medium hover:text-teal-700 transition-colors" onClick={() => setStep(1)}>Go back</button> to check your email address.
              </p>
            </div>
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading || otp.length < 6}
                className="w-full flex justify-center py-3.5 px-4 rounded-xl text-[15px] font-semibold text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-600/20 disabled:opacity-50 transition-all shadow-sm"
              >
                {loading ? 'Verifying...' : 'Confirm Authentication Code'}
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <form className="space-y-6" onSubmit={handleSetPassword}>
            <div className="space-y-5">
              <div>
                <label className="block text-[13px] font-medium text-slate-700 mb-2">New Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-slate-400/80" />
                  </div>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-3 text-[14px] text-slate-900 bg-slate-50 border border-slate-200 rounded-xl focus:ring-0 focus:border-teal-600 focus:bg-white transition-colors outline-none"
                    placeholder="Minimum 6 characters"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[13px] font-medium text-slate-700 mb-2">Confirm Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-slate-400/80" />
                  </div>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`block w-full pl-10 pr-3 py-3 text-[14px] text-slate-900 bg-slate-50 border rounded-xl focus:ring-0 transition-colors outline-none ${
                        confirmPassword && password !== confirmPassword 
                        ? 'border-red-300 focus:border-red-500 focus:bg-red-50/30' 
                        : 'border-slate-200 focus:border-teal-600 focus:bg-white'
                    }`}
                    placeholder="Type password again"
                  />
                </div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-slate-100 mt-8">
              <button
                type="submit"
                disabled={loading || !password || password !== confirmPassword}
                className="w-full flex justify-center py-3.5 px-4 rounded-xl text-[15px] font-semibold text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-600/20 disabled:opacity-50 transition-all shadow-sm"
              >
                {loading ? 'Finalizing...' : 'Complete Registration'}
              </button>
            </div>
          </form>
        )}

      </div>
      
      {/* Footer Meta */}
      <div className="text-center text-[12px] text-slate-400 font-medium">
        <p>Protected by industry-standard encryption</p>
      </div>
    </div>
  );
}
