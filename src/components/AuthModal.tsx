import { X, Terminal, Shield, Mail, Lock, User } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Mode = 'login' | 'register';

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
      const axiosMsg = (err as { response?: { data?: { error?: string } } })?.response?.data?.error;
      setError(axiosMsg || msg);
    } finally {
      setLoading(false);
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

          <form onSubmit={handleSubmit} className="p-5 space-y-3">
            {error && (
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-[#cf6679]/10 border border-[#cf6679]/20 text-xs text-[#cf6679]">
                <Shield className="w-3.5 h-3.5 flex-shrink-0" />
                {error}
              </div>
            )}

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
              disabled={loading}
              className="w-full py-2.5 rounded-lg font-semibold text-sm bg-[#4080b5] hover:bg-[#3a70a0] disabled:opacity-50 text-white transition-all"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>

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
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
}
