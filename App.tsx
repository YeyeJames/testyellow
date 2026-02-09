
import React, { useEffect, useState, useCallback } from 'react';
import { ViewState, Therapist, Treatment, Appointment, User } from './types.ts';
import { DataService } from './services/dataService.ts';
import { ScheduleView } from './views/ScheduleView.tsx';
import { SettingsView } from './views/SettingsView.tsx';
import { ReportsView } from './views/ReportsView.tsx';
import { LoginView } from './views/LoginView.tsx';
import { Calendar, Settings, Activity, Menu, LogOut, User as UserIcon, BarChart3 } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('schedule');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // App Data State
  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // 1. 初始化資料
  useEffect(() => {
    setTherapists(DataService.getTherapists());
    setTreatments(DataService.getTreatments());
    setAppointments(DataService.getAppointments());
    setUsers(DataService.getUsers());
    setIsInitialized(true);
  }, []);

  // 2. 自動保存副作用
  useEffect(() => {
    if (!isInitialized) return;
    DataService.saveTherapists(therapists);
  }, [therapists, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    DataService.saveTreatments(treatments);
  }, [treatments, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    DataService.saveAppointments(appointments);
  }, [appointments, isInitialized]);

  useEffect(() => {
    if (!isInitialized) return;
    DataService.saveUsers(users);
  }, [users, isInitialized]);

  const handleUpdateTherapists = useCallback((data: Therapist[]) => {
    setTherapists(data);
  }, []);

  const handleUpdateTreatments = useCallback((data: Treatment[]) => {
    setTreatments(data);
  }, []);

  const handleUpdateUsers = useCallback((data: User[]) => {
    setUsers(data);
  }, []);

  const handleAddAppointment = useCallback((newApt: Omit<Appointment, 'id' | 'createdAt'>) => {
    const apt: Appointment = {
        ...newApt,
        id: `apt_${Date.now()}`,
        createdAt: Date.now()
    };
    setAppointments(prev => [...prev, apt]);
  }, []);

  const handleUpdateAppointment = useCallback((id: string, updates: Partial<Appointment>) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  }, []);

  const handleDeleteAppointment = useCallback((id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentView('schedule');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsSidebarOpen(false);
  };

  if (!currentUser) {
    return <LoginView users={users} onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#fffdf0] flex flex-col md:flex-row font-medium">
      {/* Mobile Header */}
      <div className="bg-white border-b border-stone-200 p-4 md:hidden flex justify-between items-center sticky top-0 z-30">
         <div className="flex items-center gap-2 text-amber-600 font-black text-xl">
             <Activity size={24} strokeWidth={3} /> 佳樂診所
         </div>
         <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-stone-600 p-2 bg-stone-100 rounded-lg">
            <Menu size={24} />
         </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-stone-900 text-white transform transition-transform duration-300 ease-out md:translate-x-0 md:static md:h-screen flex flex-col shadow-2xl md:shadow-none
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-8 flex items-center gap-4 border-b border-stone-800/50">
            <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-xl text-white shadow-lg shadow-amber-900/40">
                <Activity size={22} strokeWidth={3} />
            </div>
            <div>
                <h1 className="font-black text-xl tracking-tight leading-tight">Jiale Clinic</h1>
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Scheduler System</p>
            </div>
        </div>

        <nav className="p-6 space-y-3 mt-4 flex-1 overflow-y-auto">
            <button 
                onClick={() => { setCurrentView('schedule'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl text-sm font-bold transition-all ${currentView === 'schedule' ? 'bg-amber-500 text-white shadow-xl shadow-amber-900/40 translate-x-1' : 'text-stone-400 hover:bg-stone-800 hover:text-white'}`}
            >
                <Calendar size={18} strokeWidth={2.5} />
                預約排程
            </button>
            
            {currentUser.role === 'admin' && (
              <button 
                  onClick={() => { setCurrentView('reports'); setIsSidebarOpen(false); }}
                  className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl text-sm font-bold transition-all ${currentView === 'reports' ? 'bg-amber-500 text-white shadow-xl shadow-amber-900/40 translate-x-1' : 'text-stone-400 hover:bg-stone-800 hover:text-white'}`}
              >
                  <BarChart3 size={18} strokeWidth={2.5} />
                  統計月報表
              </button>
            )}

            <button 
                onClick={() => { setCurrentView('settings'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-xl text-sm font-bold transition-all ${currentView === 'settings' ? 'bg-amber-500 text-white shadow-xl shadow-amber-900/40 translate-x-1' : 'text-stone-400 hover:bg-stone-800 hover:text-white'}`}
            >
                <Settings size={18} strokeWidth={2.5} />
                {currentUser.role === 'admin' ? '基本資料設定' : '備份 / 資料管理'}
            </button>
        </nav>

        <div className="p-6 border-t border-stone-800 space-y-6">
             <div className="flex items-center gap-4 px-2">
                 <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-stone-700 to-stone-800 flex items-center justify-center text-amber-400 shadow-inner">
                    <UserIcon size={20} strokeWidth={2.5} />
                 </div>
                 <div className="overflow-hidden">
                     <p className="text-sm font-black truncate">{currentUser.name}</p>
                     <p className="text-[10px] text-stone-500 font-black uppercase tracking-wider">{currentUser.role === 'admin' ? '管理員' : '櫃檯人員'}</p>
                 </div>
             </div>
             
             <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-stone-800 text-stone-400 text-xs font-bold hover:bg-red-950/30 hover:text-red-400 transition-all border border-stone-700/50"
             >
                <LogOut size={16} strokeWidth={2.5} />
                登出系統
             </button>
        </div>
      </aside>

      {isSidebarOpen && (
        <div 
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-30 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-10 overflow-y-auto h-[calc(100vh-65px)] md:h-screen">
        <div className="max-w-6xl mx-auto space-y-8">
            {currentView === 'schedule' && (
                <ScheduleView 
                    appointments={appointments}
                    therapists={therapists}
                    treatments={treatments}
                    onAddAppointment={handleAddAppointment}
                    onUpdateAppointment={handleUpdateAppointment}
                    onDeleteAppointment={handleDeleteAppointment}
                />
            )}
            {currentView === 'reports' && (
                <ReportsView 
                    appointments={appointments}
                    therapists={therapists}
                    treatments={treatments}
                />
            )}
            {currentView === 'settings' && (
                <SettingsView 
                    currentUser={currentUser}
                    therapists={therapists}
                    treatments={treatments}
                    users={users}
                    onUpdateTherapists={handleUpdateTherapists}
                    onUpdateTreatments={handleUpdateTreatments}
                    onUpdateUsers={handleUpdateUsers}
                />
            )}
        </div>
      </main>
    </div>
  );
};

export default App;
