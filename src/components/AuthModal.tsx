import { X, Terminal } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { signInWithGoogle } = useAuth();

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#13141a]/85 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-sm bg-[#1e1f26] border border-[#383946] rounded-2xl shadow-2xl shadow-black/50 overflow-hidden animate-scale-in">
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#5294d0]/[0.04] to-transparent pointer-events-none" />

        <div className="relative">
          <div className="flex items-center justify-between p-5 pb-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-br from-[#4080b5] to-[#2a5580] rounded-xl flex items-center justify-center shadow-lg shadow-[#3a6d9e]/15">
                <Terminal className="w-[18px] h-[18px] text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#f1f3f5] tracking-tight">Sign in</h2>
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

          <div className="p-5 pt-4 space-y-4">
            <p className="text-sm text-[#8b95a5] text-center leading-relaxed">
              Sign in to save your progress and access all features.
            </p>

            <button
              onClick={signInWithGoogle}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white hover:bg-gray-50 text-gray-800 font-semibold text-sm transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
            >
              <GoogleIcon />
              Continue with Google
            </button>

            <p className="text-center text-[11px] text-[#4a5260] leading-relaxed">
              By signing in you agree to our terms of service. Your Google profile info will be used to create your account.
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615Z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z" fill="#34A853"/>
      <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332Z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58Z" fill="#EA4335"/>
    </svg>
  );
}
