import React, { useState } from 'react';
import { Lock, Mail, UserPlus, LogIn, ChevronRight, Users, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { toast } from 'sonner';

interface AuthPanelProps {
    onLogin: (role: 'admin' | 'user') => void;
    onCancel: () => void;
}

export function AuthPanel({ onLogin, onCancel }: AuthPanelProps) {
    const [isRegister, setIsRegister] = useState(true); // Default to register first per user request
    const [role, setRole] = useState<'admin' | 'user'>('user');
    const [formData, setFormData] = useState({ email: '', password: '', confirmPassword: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.email || !formData.password) {
            toast.error('Please fill in all fields');
            return;
        }
        if (isRegister && formData.password !== formData.confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        if (isRegister) {
            toast.success('Account created! Now please login.');
            setIsRegister(false); // Switch to login after registration
            setFormData({ ...formData, password: '', confirmPassword: '' }); // Clear passwords for security
        } else {
            toast.success(`Welcome back, ${role === 'admin' ? 'Administrator' : 'User'}!`);
            setTimeout(() => onLogin(role), 500);
        }
    };

    return (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
            <Card className="w-full max-w-md border-none shadow-2xl rounded-[2rem] overflow-hidden">
                <div className={`h-2 transition-colors duration-500 ${role === 'admin' ? 'bg-indigo-600' : 'bg-blue-600'}`} />
                <CardHeader className="pt-8 pb-4 text-center">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm border transition-all duration-300 ${role === 'admin' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                        {isRegister ? <UserPlus className="w-8 h-8" /> : role === 'admin' ? <ShieldCheck className="w-8 h-8" /> : <Users className="w-8 h-8" />}
                    </div>
                    <CardTitle className="text-3xl font-black tracking-tight">
                        {isRegister ? 'Join Scanno Studio' : 'Welcome Back'}
                    </CardTitle>
                    <CardDescription className="text-slate-500 font-medium">
                        {isRegister ? 'Create your profile to get started' : 'Access your professional workspace'}
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-8 pt-2">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Role Selection */}
                        <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Select Role</Label>
                            <div className="grid grid-cols-2 gap-2">
                                <button
                                    type="button"
                                    onClick={() => setRole('user')}
                                    className={`py-3 rounded-xl text-xs font-bold border transition-all ${role === 'user' ? 'bg-blue-50 border-blue-200 text-blue-700 shadow-sm' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'}`}
                                >
                                    User
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRole('admin')}
                                    className={`py-3 rounded-xl text-xs font-bold border transition-all ${role === 'admin' ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-200'}`}
                                >
                                    Admin
                                </button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Email Address</Label>
                            <Input
                                type="email"
                                placeholder="name@company.com"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:ring-2 focus:ring-blue-500/20"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Password</Label>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={e => setFormData({ ...formData, password: e.target.value })}
                                className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:ring-2 focus:ring-blue-500/20"
                            />
                        </div>
                        {isRegister && (
                            <div className="space-y-2">
                                <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Confirm Password</Label>
                                <Input
                                    type="password"
                                    placeholder="••••••••"
                                    value={formData.confirmPassword}
                                    onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:ring-2 focus:ring-blue-500/20"
                                />
                            </div>
                        )}

                        <Button className={`w-full h-14 rounded-2xl text-white font-black uppercase tracking-widest text-[11px] shadow-lg transition-all duration-300 ${role === 'admin' ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'}`}>
                            {isRegister ? 'Register' : 'Login'} <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-slate-50 flex flex-col gap-3">
                        <button
                            onClick={() => setIsRegister(!isRegister)}
                            className="text-xs text-slate-400 hover:text-blue-600 font-bold transition-colors"
                        >
                            {isRegister ? 'Already have an account? Login' : 'Need a new account? Register'}
                        </button>
                        <button
                            onClick={onCancel}
                            className="text-[10px] text-slate-300 hover:text-slate-500 font-black uppercase tracking-widest"
                        >
                            Cancel & Exit
                        </button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
