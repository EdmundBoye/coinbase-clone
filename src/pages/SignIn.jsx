import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const SignIn = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Enter a valid email';
    if (!form.password) newErrors.password = 'Password is required';
    else if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setLoading(true);
    // Simulate sign in
    setTimeout(() => {
      setLoading(false);
      navigate('/');
    }, 1500);
  };

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  return (
    <div className="min-h-screen bg-cb-dark flex">
      {/* Left panel - form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20">
        <div className="w-full max-w-sm">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 rounded-full bg-cb-blue flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-white opacity-90"></div>
            </div>
            <span className="text-white font-bold text-xl">Coinbase</span>
          </Link>

          <h1 className="text-3xl font-bold text-white mb-2">Sign in</h1>
          <p className="text-cb-gray-light mb-8">
            Don't have an account?{' '}
            <Link to="/signup" className="text-cb-blue hover:underline font-semibold">
              Sign up
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange('email')}
              error={errors.email}
            />

            <div>
              <Input
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange('password')}
                error={errors.password}
              />
              <div className="flex justify-end mt-1.5">
                <a href="#" className="text-cb-blue text-xs font-medium hover:underline">
                  Forgot password?
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                fullWidth
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Signing in...
                  </span>
                ) : 'Sign in'}
              </Button>
            </div>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-cb-border"></div>
            <span className="text-cb-gray text-xs">or continue with</span>
            <div className="flex-1 h-px bg-cb-border"></div>
          </div>

          {/* Social sign in */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 bg-cb-dark-2 border border-cb-border text-white py-3 rounded-xl hover:border-gray-500 transition-colors text-sm font-medium">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 bg-cb-dark-2 border border-cb-border text-white py-3 rounded-xl hover:border-gray-500 transition-colors text-sm font-medium">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Apple
            </button>
          </div>

          <p className="text-cb-gray text-xs mt-8 text-center leading-relaxed">
            This site is protected by reCAPTCHA and the Google{' '}
            <a href="#" className="text-cb-blue hover:underline">Privacy Policy</a>
            {' '}and{' '}
            <a href="#" className="text-cb-blue hover:underline">Terms of Service</a> apply.
          </p>
        </div>
      </div>

      {/* Right panel - branding */}
      <div className="hidden lg:flex flex-1 bg-cb-dark-2 border-l border-cb-border flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cb-blue/10 to-purple-900/10" />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cb-blue/10 blur-[80px] rounded-full" />

        <div className="relative z-10 text-center max-w-sm">
          <div className="w-20 h-20 rounded-full bg-cb-blue flex items-center justify-center mx-auto mb-8">
            <div className="w-10 h-10 rounded-full bg-white opacity-90"></div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Welcome back to Coinbase
          </h2>
          <p className="text-cb-gray-light leading-relaxed">
            Access your portfolio, track prices, and manage your crypto — all in one place.
          </p>

          {/* Trust badges */}
          <div className="mt-10 grid grid-cols-2 gap-4 text-left">
            {[
              { icon: '🛡️', label: 'Bank-grade security' },
              { icon: '⚡', label: 'Instant trades' },
              { icon: '🌍', label: '100+ countries' },
              { icon: '📞', label: '24/7 support' },
            ].map(badge => (
              <div key={badge.label} className="flex items-center gap-2 text-sm text-cb-gray-light">
                <span>{badge.icon}</span>
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
