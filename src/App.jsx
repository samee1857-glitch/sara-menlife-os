import React, { useState, useEffect } from "react";
import {
  Home, Search, PenLine, BookOpen, Inbox, CalendarDays, Heart, Flower2,
  Send, ArrowLeft, Trash2, Plus, Loader2, MessageCircle, X, Star,
  DollarSign, Target, Activity, GraduationCap, Sparkles, Smile, Briefcase,
  Archive, RefreshCw, Layers, CheckCircle2, Circle, Clock, Sun, TrendingUp,
  BookOpenCheck, Users, Moon, Coffee, Wallet, Camera, Gift, Video, Sliders
} from "lucide-react";

// --- Mock Storage ---
if (typeof window !== "undefined" && !window.storage) {
  window.storage = {
    get: async (key) => {
      const val = localStorage.getItem(key);
      return val ? { status: "fulfilled", value: val } : null;
    },
    set: async (key, value) => {
      localStorage.setItem(key, value);
      return { status: "fulfilled" };
    }
  };
}

// --- สี Luxury Minimalist ---
const COLORS = {
  bg: "#F9F8F6",          
  bgCard: "#FFFFFF",      
  border: "#EAE5DE",      
  ink: "#2C2A28",         
  inkMuted: "#8C8781",    
  accent: "#A39171",      
  sage: "#8C9A8B",        
  blush: "#B59898",       
};

const THAI_MONTHS = ["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];

function formatThaiDate(iso) {
  const d = new Date(iso);
  return `${d.getDate()} ${THAI_MONTHS[d.getMonth()]} ${d.getFullYear() + 543}`;
}

// --- โครงสร้างหมวดหมู่ ---
const LIFE_MODULES = [
  {
    id: "daily",
    title: "Routine & Core",
    subtitle: "ระบบที่ต้องเปิดใช้ทุกวัน",
    color: COLORS.accent,
    icon: Sun,
    items: [
      { name: "Daily Planner", icon: Clock },
      { name: "Command Center", icon: Target },
      { name: "Calendar", icon: CalendarDays }
    ]
  },
  {
    id: "memory",
    title: "Journal & Memories",
    subtitle: "พื้นที่เก็บความรู้สึก",
    color: COLORS.blush,
    icon: BookOpen,
    items: [
      { name: "Daily Diary", icon: PenLine },
      { name: "Memories (Polaroid)", icon: Camera },
      { name: "Gratitude", icon: Heart },
      { name: "My Love", icon: Users }
    ]
  },
  {
    id: "finance",
    title: "Wealth & Finance",
    subtitle: "บริหารจัดการการเงิน",
    color: COLORS.sage,
    icon: Wallet,
    items: [
      { name: "Budget & Cashflow", icon: DollarSign },
      { name: "Debt Payoff Plan", icon: TrendingUp },
      { name: "Gold Savings", icon: Sparkles },
      { name: "Wishlist", icon: Gift }
    ]
  },
  {
    id: "goals",
    title: "Life Goals",
    subtitle: "ทิศทางและเป้าหมาย",
    color: COLORS.ink,
    icon: Target,
    items: [
      { name: "Yearly Goals", icon: Target },
      { name: "5-Year Life Plan", icon: Layers }
    ]
  },
  {
    id: "health",
    title: "Health & Habits",
    subtitle: "ดูแลร่างกายและจิตใจ",
    color: COLORS.sage,
    icon: Activity,
    items: [
      { name: "Habit Tracker", icon: CheckCircle2 },
      { name: "Health & Weight", icon: Activity },
      { name: "Beauty Bible", icon: Smile }
    ]
  },
  {
    id: "learning",
    title: "Knowledge Base",
    subtitle: "คลังสมองและการเรียนรู้",
    color: COLORS.accent,
    icon: GraduationCap,
    items: [
      { name: "Dental Learning", icon: BookOpenCheck },
      { name: "General Knowledge", icon: BookOpen },
      { name: "English Plan", icon: MessageCircle },
      { name: "Islamic Planner", icon: Moon }
    ]
  },
  {
    id: "wedding",
    title: "Wedding Project",
    subtitle: "โปรเจกต์วันสำคัญ",
    color: COLORS.blush,
    icon: Heart,
    items: [
      { name: "Wedding Planner", icon: CalendarDays },
      { name: "Wedding Homework", icon: PenLine }
    ]
  },
  {
    id: "lifestyle",
    title: "Lifestyle & Assets",
    subtitle: "จัดการชีวิตด้านอื่นๆ",
    color: COLORS.ink,
    icon: Home,
    items: [
      { name: "Documents", icon: Archive },
      { name: "Idea Vault", icon: Flower2 },
      { name: "Home Maintenance", icon: Home },
      { name: "Career & Network", icon: Briefcase }
    ]
  },
  {
    id: "inbox",
    title: "Inbox & Broadcast",
    subtitle: "จุดพักข้อมูลและงานไลฟ์สด",
    color: COLORS.accent,
    icon: Inbox,
    items: [
      { name: "Main Inbox", icon: Inbox },
      { name: "Live Studio Queue", icon: Video },
      { name: "Broadcasting Setup", icon: Sliders },
      { name: "Brain Dump", icon: Trash2 }
    ]
  }
];

// ----------------- UI COMPONENTS ----------------- //

function Card({ children, className = "", onClick }) {
  return (
    <div 
      onClick={onClick}
      className={`bg-white rounded-2xl p-6 transition-all duration-300 border hover:shadow-lg ${onClick ? "cursor-pointer hover:-translate-y-1" : ""} ${className}`}
      style={{ borderColor: COLORS.border, boxShadow: "0 4px 20px rgba(0,0,0,0.02)" }}
    >
      {children}
    </div>
  );
}

function SectionTitle({ title, icon: Icon, color = COLORS.ink }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      {Icon && <Icon size={16} style={{ color }} />}
      <h3 className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color }}>{title}</h3>
    </div>
  );
}

function TopBar({ onBack, title }) {
  return (
    <div className="flex items-center justify-between py-6">
      {onBack ? (
        <button onClick={onBack} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-70" style={{ color: COLORS.ink }}>
          <ArrowLeft size={16} /> กลับ
        </button>
      ) : (
        <div className="font-display text-2xl font-bold tracking-tight" style={{ color: COLORS.ink }}>
          Sara<span style={{ color: COLORS.accent }}>.</span>OS
        </div>
      )}
      {title && <span className="text-xs font-bold tracking-[0.15em] uppercase" style={{ color: COLORS.inkMuted }}>{title}</span>}
      <button className="w-10 h-10 rounded-full bg-white border flex items-center justify-center shadow-sm" style={{ borderColor: COLORS.border }}>
        <span className="font-display font-bold text-sm" style={{ color: COLORS.ink }}>S</span>
      </button>
    </div>
  );
}

function BottomNav({ view, setView, onAsk }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 flex justify-center pb-6 px-4 z-40 pointer-events-none">
      <div className="flex items-center justify-between max-w-[300px] w-full rounded-full px-6 py-3 shadow-2xl backdrop-blur-xl pointer-events-auto border" style={{ background: "rgba(255, 255, 255, 0.85)", borderColor: "rgba(255,255,255,0.5)" }}>
        <button onClick={() => setView("home")} className="flex flex-col items-center gap-1 transition-all" style={{ color: view === "home" ? COLORS.ink : COLORS.inkMuted }}>
          <Home size={20} strokeWidth={view === "home" ? 2.5 : 1.5} />
        </button>
        <button onClick={onAsk} className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-transform active:scale-95 -mt-8" style={{ background: COLORS.ink }}>
          <Sparkles size={18} color={COLORS.accent} />
        </button>
        <button onClick={() => setView("lifebook")} className="flex flex-col items-center gap-1 transition-all" style={{ color: view === "lifebook" ? COLORS.ink : COLORS.inkMuted }}>
          <Layers size={20} strokeWidth={view === "lifebook" ? 2.5 : 1.5} />
        </button>
      </div>
    </div>
  );
}

// ----------------- MAIN APP COMPONENT ----------------- //

export default function App() {
  const [view, setView] = useState("home");
  const [time, setTime] = useState(new Date());

  const [entries, setEntries] = useState([]);
  const [inboxItems, setInboxItems] = useState([]);
  const [subViewData, setSubViewData] = useState({ title: "", icon: null, color: "" });

  const [draftEntry, setDraftEntry] = useState("");
  const [draftInbox, setDraftInbox] = useState("");

  const [askOpen, setAskOpen] = useState(false);

  // Mock Data
  const netSavings = 48800;
  const [todos, setTodos] = useState([
    { id: 1, text: "วางสคริปต์สำหรับธุรกิจไลฟ์สด", done: false },
    { id: 2, text: "อัปเดต Wedding Planner", done: true },
    { id: 3, text: "บันทึกบัญชีรายรับ-รายจ่าย", done: false },
  ]);
  const [habits, setHabits] = useState([
    { id: 1, name: "Morning Reflection", done: true },
    { id: 2, name: "อ่านหนังสือ 15 นาที", done: false },
    { id: 3, name: "จดไดอารี่", done: false },
  ]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddEntry = () => {
    if (!draftEntry.trim()) return;
    setEntries([{ id: Date.now(), date: new Date().toISOString(), content: draftEntry.trim() }, ...entries]);
    setDraftEntry("");
  };

  const handleAddInbox = () => {
    if (!draftInbox.trim()) return;
    setInboxItems([{ id: Date.now(), date: new Date().toISOString(), content: draftInbox.trim() }, ...inboxItems]);
    setDraftInbox("");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const toggleHabit = (id) => {
    setHabits(habits.map(h => h.id === id ? { ...h, done: !h.done } : h));
  };

  return (
    <div className="min-h-screen text-left antialiased font-body selection:bg-stone-200" style={{ background: COLORS.bg, color: COLORS.ink }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Noto+Sans+Thai:wght@300;400;500;600&display=swap');
        .font-display { font-family: 'Playfair Display', serif; }
        .font-body { font-family: 'Noto Sans Thai', sans-serif; }
        
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #EAE5DE; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #D1CCC5; }
      `}</style>

      <div className="max-w-6xl mx-auto px-6 pb-32">
        <TopBar onBack={view !== "home" ? () => setView("home") : null} title={view === "lifebook" ? "System Core" : ""} />

        {/* ================= HOME PAGE ================= */}
        {view === "home" && (
          <div className="space-y-8 animate-fade-in">
            <div className="py-10 border-b" style={{ borderColor: COLORS.border }}>
              <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight leading-tight max-w-2xl mb-4">
                "ความเรียบง่าย คือความหรูหรา<br/>ที่แท้จริงของการใช้ชีวิต"
              </h1>
              <div className="flex items-center gap-4 text-xs tracking-[0.15em] uppercase font-bold" style={{ color: COLORS.inkMuted }}>
                <span>{formatThaiDate(time.toISOString())}</span>
                <span className="w-1 h-1 rounded-full bg-stone-300"></span>
                <span>{time.toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4 space-y-8">
                <Card className="bg-transparent border-none shadow-none p-0 hover:shadow-none hover:translate-y-0">
                  <SectionTitle title="Quick Capture" icon={Inbox} />
                  <div className="relative">
                    <input 
                      type="text" 
                      value={draftInbox} 
                      onChange={(e) => setDraftInbox(e.target.value)} 
                      onKeyDown={(e) => e.key === "Enter" && handleAddInbox()} 
                      placeholder="จดไอเดียหรือสิ่งที่ต้องทำ..." 
                      className="w-full bg-white border rounded-2xl px-5 py-4 text-sm outline-none transition-shadow focus:shadow-md" 
                      style={{ borderColor: COLORS.border }} 
                    />
                    <button onClick={handleAddInbox} className="absolute right-2 top-2 bottom-2 aspect-square rounded-xl flex items-center justify-center text-white transition-transform active:scale-95" style={{ background: COLORS.ink }}>
                      <Plus size={16} />
                    </button>
                  </div>
                </Card>

                <Card>
                  <SectionTitle title="Today's Focus" icon={Target} />
                  <div className="space-y-3">
                    {todos.map(todo => (
                      <div key={todo.id} onClick={() => toggleTodo(todo.id)} className="flex items-start gap-3 group cursor-pointer">
                        <div className="mt-0.5">
                          {todo.done ? <CheckCircle2 size={18} className="text-stone-300" /> : <Circle size={18} className="text-stone-300 group-hover:text-stone-400 transition-colors" />}
                        </div>
                        <span className={`text-sm leading-relaxed ${todo.done ? "line-through text-stone-400" : ""}`}>{todo.text}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <div className="lg:col-span-8 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <Card className="flex flex-col justify-between">
                    <SectionTitle title="Wealth Overview" icon={Wallet} color={COLORS.accent} />
                    <div className="mt-4">
                      <div className="text-[10px] uppercase font-bold tracking-widest mb-1" style={{ color: COLORS.inkMuted }}>Net Savings</div>
                      <div className="font-display text-4xl font-semibold">฿{netSavings.toLocaleString()}</div>
                    </div>
                    <div className="mt-6 h-1 w-full bg-stone-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: '65%', background: COLORS.accent }}></div>
                    </div>
                  </Card>

                  <Card className="flex flex-col justify-between">
                    <SectionTitle title="Health & Recovery" icon={Moon} color={COLORS.sage} />
                    <div className="mt-4 flex justify-between items-end">
                      <div>
                        <div className="text-[10px] uppercase font-bold tracking-widest mb-1" style={{ color: COLORS.inkMuted }}>Sleep Quality</div>
                        <div className="font-display text-4xl font-semibold">7.5<span className="text-xl text-stone-400 ml-1 font-body">hrs</span></div>
                      </div>
                      <div className="text-xs font-medium px-3 py-1 rounded-full bg-green-50 text-green-700 border border-green-100">
                        Optimal
                      </div>
                    </div>
                  </Card>
                </div>

                <Card>
                  <SectionTitle title="Evening Routine" icon={Coffee} />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider mb-3 text-stone-400">Habits</div>
                      <div className="space-y-3">
                        {habits.map(habit => (
                          <div key={habit.id} onClick={() => toggleHabit(habit.id)} className="flex items-center gap-3 text-sm cursor-pointer">
                            {habit.done ? <div className="w-2 h-2 rounded-full" style={{ background: COLORS.accent }}></div> : <div className="w-2 h-2 rounded-full border-2 border-stone-300"></div>}
                            <span className={habit.done ? "text-stone-500" : ""}>{habit.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="border-l pl-8" style={{ borderColor: COLORS.border }}>
                       <div className="text-xs font-bold uppercase tracking-wider mb-3 text-stone-400">Quick Journal</div>
                       <textarea 
                          value={draftEntry} 
                          onChange={(e) => setDraftEntry(e.target.value)} 
                          rows={3} 
                          placeholder="วันนี้รู้สึกอย่างไรบ้าง..." 
                          className="w-full bg-transparent resize-none text-sm outline-none placeholder-stone-300 leading-relaxed"
                       />
                       <div className="flex justify-end mt-2">
                          <button onClick={handleAddEntry} className="text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-70" style={{ color: COLORS.accent }}>บันทึก</button>
                       </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* ================= LIFE BOOK PAGE ================= */}
        {view === "lifebook" && (
          <div className="animate-fade-in">
            <div className="mb-10 text-center max-w-xl mx-auto">
              <h2 className="font-display text-3xl font-medium mb-3">Life Architecture</h2>
              <p className="text-sm leading-relaxed" style={{ color: COLORS.inkMuted }}>
                ระบบถูกออกแบบมาให้เป็นส่วนหนึ่งของชีวิต แบ่งหมวดหมู่เพื่อให้คุณโฟกัสในสิ่งที่สำคัญได้อย่างมีสติและสงบ
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {LIFE_MODULES.map((module) => (
                <Card key={module.id} className="group flex flex-col h-full">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-stone-50 transition-colors group-hover:bg-white" style={{ border: `1px solid ${COLORS.border}` }}>
                      <module.icon size={18} style={{ color: module.color }} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold mb-1">{module.title}</h3>
                    <p className="text-[11px] uppercase tracking-wider font-bold mb-4" style={{ color: COLORS.inkMuted }}>{module.subtitle}</p>
                  </div>
                  <div className="space-y-2 mt-auto pt-4 border-t" style={{ borderColor: COLORS.border }}>
                    {module.items.map((item, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => setSubViewData({ title: item.name, icon: item.icon, color: module.color })}
                        className="w-full flex items-center gap-3 p-2 rounded-lg text-sm transition-colors hover:bg-stone-50 group/btn"
                      >
                        <item.icon size={14} className="text-stone-400 group-hover/btn:text-stone-600" />
                        <span style={{ color: COLORS.ink }}>{item.name}</span>
                      </button>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ================= DYNAMIC SUBVIEW ================= */}
        {subViewData.title && (
          <div className="fixed inset-0 bg-stone-900/20 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
            <div className="bg-white rounded-[2rem] max-w-md w-full p-8 shadow-2xl relative border" style={{ borderColor: COLORS.border }}>
              <button onClick={() => setSubViewData({ title: "", icon: null, color: "" })} className="absolute top-6 right-6 p-2 rounded-full bg-stone-50 hover:bg-stone-100 transition-colors">
                <X size={16} className="text-stone-500" />
              </button>
              
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-stone-50 mb-6" style={{ border: `1px solid ${COLORS.border}` }}>
                {subViewData.icon && <subViewData.icon size={20} style={{ color: subViewData.color }} />}
              </div>
              
              <h3 className="font-display text-2xl font-bold mb-2">{subViewData.title}</h3>
              <p className="text-sm leading-relaxed mb-8" style={{ color: COLORS.inkMuted }}>
                พื้นที่ทำงานสำหรับ {subViewData.title} โครงสร้างนี้เตรียมพร้อมสำหรับการปรับแต่งและเชื่อมต่อกับฐานข้อมูลหลักในอนาคต
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-100 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ background: subViewData.color }}></div>
                  <span className="text-xs font-bold uppercase tracking-wider text-stone-500">Module Status: Active</span>
                </div>
                <button onClick={() => { alert(`บันทึกข้อมูล ${subViewData.title} สำเร็จ!`); setSubViewData({ title: "", icon: null, color: "" }); }} className="w-full py-4 text-white font-bold rounded-2xl shadow-md transition-transform active:scale-[0.98]" style={{ background: COLORS.ink }}>
                  Save Configuration
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <BottomNav view={view} setView={setView} onAsk={() => setAskOpen(!askOpen)} />

      {/* AI Chat Panel */}
      {askOpen && (
        <div className="fixed bottom-24 right-4 md:right-8 w-[350px] bg-white rounded-3xl shadow-2xl border z-50 overflow-hidden animate-fade-in flex flex-col" style={{ height: '500px', borderColor: COLORS.border }}>
          <div className="p-5 border-b flex justify-between items-center bg-stone-50" style={{ borderColor: COLORS.border }}>
            <div className="flex items-center gap-2">
              <Sparkles size={16} color={COLORS.accent} />
              <span className="font-display font-bold">AI Assistant</span>
            </div>
            <button onClick={() => setAskOpen(false)}><X size={16} className="text-stone-400" /></button>
          </div>
          <div className="flex-1 p-5 flex flex-col justify-center items-center text-center">
            <p className="text-sm leading-relaxed text-stone-500">
              สวัสดีค่ะซาร่า พี่ AI พร้อมช่วยวิเคราะห์ข้อมูลและวางแผนให้ระบบทั้งหมดแล้วค่ะ 🤍
            </p>
          </div>
          <div className="p-4 border-t bg-stone-50" style={{ borderColor: COLORS.border }}>
            <div className="bg-white border rounded-full px-4 py-2 flex items-center gap-2" style={{ borderColor: COLORS.border }}>
              <input type="text" placeholder="Ask anything..." className="flex-1 text-sm outline-none" />
              <button className="w-8 h-8 rounded-full flex items-center justify-center text-white" style={{ background: COLORS.ink }}><Send size={12} /></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}