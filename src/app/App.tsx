import { useState } from 'react';
import { Routes, Route, useNavigate, Navigate } from 'react-router';
import { UserPanel } from './components/panels/UserPanel';
import { AdminPanel } from './components/panels/AdminPanel';
import { AuthPanel } from './components/panels/AuthPanel';
import { Layout, ShieldCheck, User as UserIcon, LogOut } from 'lucide-react';
import { BusinessCardData, CardOrientation } from './types/card';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

// Move LayoutWrapper OUTSIDE of the App component to prevent re-mounting on every re-render
interface LayoutWrapperProps {
  children: React.ReactNode;
  isLoggedIn: boolean;
  userRole: 'admin' | 'user' | null;
  handleLogout: () => void;
}

const LayoutWrapper = ({ children, isLoggedIn, userRole, handleLogout }: LayoutWrapperProps) => {
  const navigate = useNavigate();
  return (
    <div className="h-screen w-full bg-[#fcfdfe] flex flex-col overflow-hidden text-gray-900">

      {/* Main Header */}
      <header className="h-16 border-b border-gray-100 bg-white/80 backdrop-blur-md flex items-center justify-between px-8 shrink-0 z-50">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-blue-600 text-white p-1.5 rounded-xl shadow-lg shadow-blue-200">
            <Layout className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight">Scanno Studio</h1>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-[-2px]">Pro Generator v2.0</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end mr-1">
                <span className="text-[10px] font-black uppercase text-slate-400 leading-none">Signed in as</span>
                <span className={`text-[11px] font-bold ${userRole === 'admin' ? 'text-indigo-600' : 'text-blue-600'}`}>
                  {userRole === 'admin' ? 'Administrator' : 'Verified User'}
                </span>
              </div>

              {userRole === 'admin' && (
                <button
                  onClick={() => navigate('/admin')}
                  className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-slate-100 flex items-center gap-2"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> Control Pane
                </button>
              )}

              <button
                onClick={handleLogout}
                className="p-2.5 bg-slate-50 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all border border-slate-100"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-slate-100"
            >
              <UserIcon className="w-4 h-4 text-blue-400" /> Sign In
            </button>
          )}
        </div>
      </header>
      {children}
    </div>
  );
};

function App() {
  const navigate = useNavigate();

  // --- Persistent State ---
  const [cardData, setCardData] = useState<BusinessCardData>({
    name: 'Rahul Sharma',
    title: 'CEO',
    company: 'Google',
    phone: '+1 650-253-0000',
    email: 'info@google.com',
    avatar: 'https://images.unsplash.com/photo-1629507208649-70919ca33793?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjE4MTg1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral', // Professional Avatar
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1024px-Google_%22G%22_logo.svg.png', // Google Logo
    links: {
      professional: [
        { type: 'LinkedIn', url: 'https://linkedin.com/company/google' },
        { type: 'Website', url: 'https://google.com' },
        { type: 'GitHub', url: 'https://github.com/google' },
      ],
      social: [
        { type: 'Instagram', url: 'https://instagram.com/google' },
        { type: 'Twitter', url: 'https://twitter.com/google' },
      ],
      media: [
        { type: 'YouTube', url: 'https://youtube.com/google' },
      ],
      booking: [
        { type: 'Calendly', url: 'https://calendly.com/google' },
        { type: 'WhatsApp', url: 'https://wa.me/919876543210' },
      ],
    },
  });

  const [selectedTemplate, setSelectedTemplate] = useState('');

  // --- Auth State ---
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'admin' | 'user' | null>(null);

  const handleLogin = (role: 'admin' | 'user') => {
    setIsLoggedIn(true);
    setUserRole(role);
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/');
      toast.success('Successfully logged in as User!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    navigate('/');
    toast.info('Logged out successfully');
  };

  return (
    <>
      <Toaster position="top-right" />
      <Routes>
      <Route path="/" element={
        <LayoutWrapper isLoggedIn={isLoggedIn} userRole={userRole} handleLogout={handleLogout}>
          <UserPanel
            cardData={cardData}
            setCardData={setCardData}
            selectedTemplate={selectedTemplate}
            setSelectedTemplate={setSelectedTemplate}
          />
        </LayoutWrapper>
      } />

      <Route path="/login" element={
        <AuthPanel
          onLogin={handleLogin}
          onCancel={() => navigate('/')}
        />
      } />

      <Route path="/admin" element={
        isLoggedIn && userRole === 'admin' ? (
          <AdminPanel onBack={() => navigate('/')} />
        ) : (
          <Navigate to="/login" replace />
        )
      } />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  );
}

export default App;
