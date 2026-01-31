
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, ArrowRight, Chrome, AlertCircle, CheckCircle2, ChevronLeft, Loader2, Play } from 'lucide-react';
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    signInWithPopup, 
    sendPasswordResetEmail,
    updateProfile,
    User as FirebaseUser
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    theme: 'dark' | 'light';
    onMockLogin?: () => void; // New prop for demo login
}

type AuthView = 'login' | 'register' | 'forgot-password';

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, theme, onMockLogin }) => {
    const [view, setView] = useState<AuthView>('login');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);

    // Form States
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    const isDark = theme === 'dark';
    const textColor = isDark ? 'text-white' : 'text-slate-900';
    const subTextColor = isDark ? 'text-gray-400' : 'text-slate-500';
    const borderColor = isDark ? 'border-white/10' : 'border-black/10';
    const inputBg = isDark ? 'bg-white/5 border-white/10 focus:border-cyan-500' : 'bg-white border-slate-200 focus:border-cyan-500';

    const clearErrors = () => {
        setError(null);
        setSuccessMsg(null);
    };

    const handleGoogleLogin = async () => {
        if (!auth) return;
        setIsLoading(true);
        clearErrors();
        try {
            await signInWithPopup(auth, googleProvider);
            onClose();
        } catch (err: any) {
            setError(err.message || 'Failed to login with Google');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!auth) return;
        setIsLoading(true);
        clearErrors();

        try {
            if (view === 'login') {
                await signInWithEmailAndPassword(auth, email, password);
                onClose();
            } else if (view === 'register') {
                const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                if (name) {
                    await updateProfile(userCredential.user, { displayName: name });
                }
                onClose();
            } else if (view === 'forgot-password') {
                await sendPasswordResetEmail(auth, email);
                setSuccessMsg('Password reset link sent to your email.');
            }
        } catch (err: any) {
            // Firebase error codes mapping could go here
            let msg = 'An error occurred';
            if (err.code === 'auth/invalid-credential') msg = 'Invalid email or password.';
            if (err.code === 'auth/email-already-in-use') msg = 'Email already registered.';
            if (err.code === 'auth/weak-password') msg = 'Password should be at least 6 characters.';
            setError(msg);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-w-md p-8 rounded-2xl shadow-2xl relative overflow-hidden border ${isDark ? 'bg-[#0f1218] border-white/10' : 'bg-white border-slate-200'}`}
            >
                {/* Close Button */}
                <button 
                    onClick={onClose}
                    className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-slate-100 text-slate-400'}`}
                >
                    <X size={20} />
                </button>

                {/* Header */}
                <div className="text-center mb-8">
                    <h2 className={`text-2xl font-bold mb-2 ${textColor}`}>
                        {view === 'login' && 'Welcome Back'}
                        {view === 'register' && 'Create Account'}
                        {view === 'forgot-password' && 'Reset Password'}
                    </h2>
                    <p className={`text-sm ${subTextColor}`}>
                        {view === 'login' && 'Sign in to access your custom stacks and pro features.'}
                        {view === 'register' && 'Join the community of developers showcasing their skills.'}
                        {view === 'forgot-password' && 'Enter your email to receive a reset link.'}
                    </p>
                </div>

                {/* Social Login (Only for Login/Register) */}
                {view !== 'forgot-password' && (
                    <div className="mb-6 space-y-3">
                        <button
                            onClick={handleGoogleLogin}
                            disabled={isLoading}
                            className={`w-full flex items-center justify-center gap-3 py-2.5 rounded-xl border transition-all hover:scale-[1.02] active:scale-95 font-medium text-sm
                                ${isDark ? 'bg-white text-black border-transparent hover:bg-gray-200' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'}
                            `}
                        >
                            <Chrome size={18} />
                            Continue with Google
                        </button>
                        
                        {/* DEMO LOGIN BUTTON */}
                        {onMockLogin && (
                            <button
                                onClick={onMockLogin}
                                disabled={isLoading}
                                className={`w-full flex items-center justify-center gap-3 py-2.5 rounded-xl border border-dashed transition-all hover:scale-[1.02] active:scale-95 font-medium text-sm
                                    ${isDark ? 'border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10' : 'border-cyan-500 text-cyan-600 hover:bg-cyan-50'}
                                `}
                            >
                                <Play size={18} />
                                Demo Login (No Account)
                            </button>
                        )}
                        
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className={`w-full border-t ${borderColor}`}></div>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className={`px-2 ${isDark ? 'bg-[#0f1218] text-gray-500' : 'bg-white text-slate-400'}`}>Or continue with email</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name Input (Register Only) */}
                    <AnimatePresence>
                        {view === 'register' && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                            >
                                <div className="relative mb-4">
                                    <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${subTextColor}`} />
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required={view === 'register'}
                                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-all ${inputBg} ${textColor}`}
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Email Input */}
                    <div className="relative">
                        <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${subTextColor}`} />
                        <input
                            type="email"
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-all ${inputBg} ${textColor}`}
                        />
                    </div>

                    {/* Password Input (Not for Forgot Password) */}
                    {view !== 'forgot-password' && (
                        <div className="relative">
                            <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${subTextColor}`} />
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition-all ${inputBg} ${textColor}`}
                            />
                        </div>
                    )}

                    {/* Error / Success Messages */}
                    <AnimatePresence>
                        {error && (
                            <motion.div 
                                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-2 text-xs text-red-500"
                            >
                                <AlertCircle size={14} /> {error}
                            </motion.div>
                        )}
                        {successMsg && (
                            <motion.div 
                                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center gap-2 text-xs text-green-500"
                            >
                                <CheckCircle2 size={14} /> {successMsg}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Forgot Password Link */}
                    {view === 'login' && (
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => { setView('forgot-password'); clearErrors(); }}
                                className="text-xs text-cyan-500 hover:text-cyan-400 font-medium"
                            >
                                Forgot password?
                            </button>
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full py-3 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2
                            ${isLoading ? 'bg-gray-600 cursor-not-allowed' : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 hover:scale-[1.02] active:scale-95 shadow-cyan-500/20'}
                        `}
                    >
                        {isLoading ? (
                            <Loader2 size={18} className="animate-spin" />
                        ) : (
                            <>
                                {view === 'login' && 'Sign In'}
                                {view === 'register' && 'Create Account'}
                                {view === 'forgot-password' && 'Send Reset Link'}
                                {view !== 'forgot-password' && <ArrowRight size={16} />}
                            </>
                        )}
                    </button>
                </form>

                {/* Footer / Switch View */}
                <div className="mt-6 text-center text-sm">
                    {view === 'login' && (
                        <p className={subTextColor}>
                            Don't have an account?{' '}
                            <button onClick={() => { setView('register'); clearErrors(); }} className="text-cyan-500 font-bold hover:underline">
                                Sign up
                            </button>
                        </p>
                    )}
                    {view === 'register' && (
                        <p className={subTextColor}>
                            Already have an account?{' '}
                            <button onClick={() => { setView('login'); clearErrors(); }} className="text-cyan-500 font-bold hover:underline">
                                Sign in
                            </button>
                        </p>
                    )}
                    {view === 'forgot-password' && (
                        <button 
                            onClick={() => { setView('login'); clearErrors(); }} 
                            className={`flex items-center justify-center gap-1 mx-auto ${textColor} hover:text-cyan-500 transition-colors`}
                        >
                            <ChevronLeft size={16} /> Back to Sign In
                        </button>
                    )}
                </div>
            </motion.div>
        </div>
    );
};
