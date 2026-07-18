import { X, Terminal, Shield, Mail, Lock, User } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Mode = 'login' | 'register';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { signIn, signUp, signInWithGoogle } = useAuth();
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setError('');
      setEmail('');
      setPassword('');
      setFirstName('');
      setLastName('');
      setMode('login');
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await signIn(email, password);
      } else {
        await signUp(email, password, firstName, lastName);
      }
      onClose();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      await signInWithGoogle();
      // Redirect happens automatically — modal will close when auth state updates
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Google sign-in failed';
      setError(msg);
      setGoogleLoading(false);
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#13141a]/85 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#1e1f26] border border-[#383946] rounded-2xl shadow-2xl shadow-black/50 overflow-hidden animate-scale-in">
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#5294d0]/[0.04] to-transparent pointer-events-none" />

        <div className="relative">
          <div className="flex items-center justify-between p-5 pb-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-br from-[#4080b5] to-[#2a5580] rounded-xl flex items-center justify-center shadow-lg shadow-[#3a6d9e]/15">
                <Terminal className="w-[18px] h-[18px] text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#f1f3f5] tracking-tight">
                  {mode === 'login' ? 'Welcome back' : 'Create account'}
                </h2>
                <p className="text-xs text-[#7d8490]">JavaCodingPractice.com</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-[#7d8490] hover:text-[#d5d9e0] hover:bg-[#25262f] transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 space-y-3">
            {error && (
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-[#cf6679]/10 border border-[#cf6679]/20 text-xs text-[#cf6679]">
                <Shield className="w-3.5 h-3.5 flex-shrink-0" />
                {error}
              </div>
            )}

            {/* Google OAuth button */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={googleLoading || loading}
              className="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-lg font-medium text-sm bg-white hover:bg-gray-50 disabled:opacity-50 text-[#1f2937] border border-[#383946] transition-all shadow-sm"
            >
              {googleLoading ? (
                <span className="w-4 h-4 border-2 border-[#4285F4]/30 border-t-[#4285F4] rounded-full animate-spin" />
              ) : (
                <GoogleIcon />
              )}
              {mode === 'login' ? 'Sign in with Google' : 'Sign up with Google'}
            </button>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-[#383946]" />
              <span className="text-[11px] text-[#5d6472] font-medium">or</span>
              <div className="flex-1 h-px bg-[#383946]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {mode === 'register' && (
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5d6472]" />
                    <input
                      type="text"
                      placeholder="First name"
                      value={firstName}
                      onChange={e => setFirstName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#13141a] border border-[#383946] text-sm text-[#d5d9e0] placeholder-[#5d6472] focus:outline-none focus:border-[#4080b5] transition-colors"
                    />
                  </div>
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      placeholder="Last name"
                      value={lastName}
                      onChange={e => setLastName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-[#13141a] border border-[#383946] text-sm text-[#d5d9e0] placeholder-[#5d6472] focus:outline-none focus:border-[#4080b5] transition-colors"
                    />
                  </div>
                </div>
              )}

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5d6472]" />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#13141a] border border-[#383946] text-sm text-[#d5d9e0] placeholder-[#5d6472] focus:outline-none focus:border-[#4080b5] transition-colors"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5d6472]" />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#13141a] border border-[#383946] text-sm text-[#d5d9e0] placeholder-[#5d6472] focus:outline-none focus:border-[#4080b5] transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={loading || googleLoading}
                className="w-full py-2.5 rounded-lg font-semibold text-sm bg-[#4080b5] hover:bg-[#3a70a0] disabled:opacity-50 text-white transition-all"
              >
                {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
              </button>
            </form>

            <p className="text-center text-[11px] text-[#5d6472]">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
                className="text-[#4080b5] hover:text-[#6aadde] transition-colors"
              >
                {mode === 'login' ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
