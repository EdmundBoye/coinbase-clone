import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const steps = ['Account', 'Personal', 'Security'];

const SignUp = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    country: 'US',
    password: '',
    confirmPassword: '',
    agree: false,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validateStep = () => {
    const newErrors = {};

    if (step === 0) {
      if (!form.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Enter a valid email';
    }

    if (step === 1) {
      if (!form.firstName.trim()) newErrors.firstName = 'First name is required';
      if (!form.lastName.trim()) newErrors.lastName = 'Last name is required';
      if (!form.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    }

    if (step === 2) {
      if (!form.password) newErrors.password = 'Password is required';
      else if (form.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
      if (!form.confirmPassword) newErrors.confirmPassword = 'Please confirm your password';
      else if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
      if (!form.agree) newErrors.agree = 'You must agree to the terms';
    }

    return newErrors;
  };

  const handleNext = (e) => {
    e.preventDefault();
    const newErrors = validateStep();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (step < steps.length - 1) {
      setStep(s => s + 1);
    } else {
      // Final submit
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        navigate('/');
      }, 2000);
    }
  };

  const passwordStrength = (pwd) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  };

  const strength = passwordStrength(form.password);
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthColor = ['', 'bg-cb-red', 'bg-yellow-500', 'bg-yellow-400', 'bg-cb-green'];

  return (
    <div className="min-h-screen bg-cb-dark flex">
      {/* Left form panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20">
        <div className="w-full max-w-sm">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 rounded-full bg-cb-blue flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-white opacity-90"></div>
            </div>
            <span className="text-white font-bold text-xl">Coinbase</span>
          </Link>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              {steps.map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    i < step ? 'bg-cb-green text-white' :
                    i === step ? 'bg-cb-blue text-white' :
                    'bg-cb-dark-3 border border-cb-border text-cb-gray'
                  }`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className={`text-xs font-medium hidden sm:block ${
                    i === step ? 'text-white' : 'text-cb-gray'
                  }`}>{s}</span>
                  {i < steps.length - 1 && (
                    <div className={`w-8 sm:w-16 h-px mx-1 transition-all ${i < step ? 'bg-cb-green' : 'bg-cb-border'}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="h-1 bg-cb-dark-3 rounded-full overflow-hidden">
              <div
                className="h-full bg-cb-blue rounded-full transition-all duration-500"
                style={{ width: `${((step) / (steps.length - 1)) * 100}%` }}
              />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-white mb-1">
            {step === 0 ? 'Create your account' : step === 1 ? 'Personal information' : 'Secure your account'}
          </h1>
          <p className="text-cb-gray-light text-sm mb-7">
            {step === 0 ? (
              <>Already have an account?{' '}
                <Link to="/signin" className="text-cb-blue hover:underline font-semibold">Sign in</Link>
              </>
            ) : step === 1 ? 'We need this to verify your identity.' : 'Choose a strong password.'}
          </p>

          <form onSubmit={handleNext} className="space-y-4">
            {/* Step 1: Email */}
            {step === 0 && (
              <>
                <Input
                  label="Email address"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange('email')}
                  error={errors.email}
                />
                <div className="flex gap-3">
                  <button type="button" className="flex-1 flex items-center justify-center gap-2 bg-cb-dark-2 border border-cb-border text-white py-3 rounded-xl hover:border-gray-500 transition-colors text-sm">
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Sign up with Google
                  </button>
                </div>
              </>
            )}

            {/* Step 2: Personal info */}
            {step === 1 && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    label="First name"
                    placeholder="John"
                    value={form.firstName}
                    onChange={handleChange('firstName')}
                    error={errors.firstName}
                  />
                  <Input
                    label="Last name"
                    placeholder="Doe"
                    value={form.lastName}
                    onChange={handleChange('lastName')}
                    error={errors.lastName}
                  />
                </div>
                <Input
                  label="Date of birth"
                  type="date"
                  value={form.dateOfBirth}
                  onChange={handleChange('dateOfBirth')}
                  error={errors.dateOfBirth}
                />
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-cb-gray-light">Country</label>
                  <select
                    value={form.country}
                    onChange={handleChange('country')}
                    className="input-field"
                  >
                    <option value="US">🇺🇸 United States</option>
                    <option value="GB">🇬🇧 United Kingdom</option>
                    <option value="CA">🇨🇦 Canada</option>
                    <option value="AU">🇦🇺 Australia</option>
                    <option value="DE">🇩🇪 Germany</option>
                    <option value="FR">🇫🇷 France</option>
                    <option value="GH">🇬🇭 Ghana</option>
                    <option value="NG">🇳🇬 Nigeria</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </>
            )}

            {/* Step 3: Password */}
            {step === 2 && (
              <>
                <div>
                  <Input
                    label="Password"
                    type="password"
                    placeholder="Min. 8 characters"
                    value={form.password}
                    onChange={handleChange('password')}
                    error={errors.password}
                  />
                  {/* Password strength meter */}
                  {form.password && (
                    <div className="mt-2">
                      <div className="flex gap-1 mb-1">
                        {[1, 2, 3, 4].map(i => (
                          <div
                            key={i}
                            className={`flex-1 h-1 rounded-full transition-all ${
                              i <= strength ? strengthColor[strength] : 'bg-cb-dark-3'
                            }`}
                          />
                        ))}
                      </div>
                      <p className={`text-xs ${strength <= 1 ? 'text-cb-red' : strength === 2 ? 'text-yellow-500' : strength === 3 ? 'text-yellow-400' : 'text-cb-green'}`}>
                        {strengthLabel[strength]}
                      </p>
                    </div>
                  )}
                </div>
                <Input
                  label="Confirm password"
                  type="password"
                  placeholder="Repeat your password"
                  value={form.confirmPassword}
                  onChange={handleChange('confirmPassword')}
                  error={errors.confirmPassword}
                />
                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.agree}
                      onChange={handleChange('agree')}
                      className="mt-0.5 w-4 h-4 accent-cb-blue"
                    />
                    <span className="text-cb-gray-light text-xs leading-relaxed">
                      I agree to Coinbase's{' '}
                      <a href="#" className="text-cb-blue hover:underline">User Agreement</a>
                      {' '}and{' '}
                      <a href="#" className="text-cb-blue hover:underline">Privacy Policy</a>.
                      I am at least 18 years old.
                    </span>
                  </label>
                  {errors.agree && <p className="text-cb-red text-xs mt-1">{errors.agree}</p>}
                </div>
              </>
            )}

            <div className="pt-2 flex gap-3">
              {step > 0 && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setStep(s => s - 1)}
                  className="flex-1"
                >
                  Back
                </Button>
              )}
              <Button
                type="submit"
                fullWidth={step === 0}
                className={step > 0 ? 'flex-1' : ''}
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Creating account...
                  </span>
                ) : step === steps.length - 1 ? 'Create account' : 'Continue'}
              </Button>
            </div>
          </form>
        </div>
      </div>

      {/* Right branding panel */}
      <div className="hidden lg:flex flex-1 bg-cb-dark-2 border-l border-cb-border flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cb-blue/10 to-purple-900/10" />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-cb-blue/10 blur-[100px] rounded-full" />

        <div className="relative z-10 max-w-sm text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Join 110 million+ people on Coinbase
          </h2>

          <div className="space-y-4 text-left mb-10">
            {[
              { icon: '💰', title: 'Buy crypto instantly', desc: 'Fund your account and buy crypto in minutes.' },
              { icon: '📊', title: 'Track your portfolio', desc: 'Monitor your assets with real-time price data.' },
              { icon: '🔒', title: 'Industry-leading security', desc: 'Your funds are protected with AES-256 encryption.' },
              { icon: '🎁', title: 'Earn rewards', desc: 'Stake assets and earn up to 5% annually.' },
            ].map(item => (
              <div key={item.title} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-cb-blue/10 flex items-center justify-center text-lg flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{item.title}</p>
                  <p className="text-cb-gray-light text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className="flex -space-x-2">
              {['#0052FF', '#05B169', '#9945FF', '#F7931A', '#627EEA'].map((color, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-cb-dark-2"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <p className="text-cb-gray-light text-xs">
              Join <span className="text-white font-semibold">110M+</span> verified users
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
