import { ReactNode, useState } from "react";
import { AppSidebar } from "@/AddSide"; 
import { useTheme } from "@/pages/admin/contexts/ThemeProvider";
import { Moon, Sun, Menu, BookOpen, ShieldCheck } from "lucide-react"; // استيراد ShieldCheck
import { Button } from "../ui/button"; 
import Footer from "@/pages/admin/pages/Footer";
import "@/AdminApp.css";
import "@/AdminIndex.css";
// استيراد الشعار
import sloganLogo from "@/pages/library/components/assest/slogan.jpeg";
import logo from "@/pages/library/components/assest/Logo.jpeg";

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // قراءة اسم المستخدم والدور من التخزين المحلي ليكون حيويّاً
  const userName = localStorage.getItem("userName") || "الموظف";

  return (
    <div className="min-h-screen flex flex-col w-full bg-slate-50 dark:bg-slate-950 text-right" dir="rtl">
      
      {/* ─── Header الهوية الموحدة والرسمية ─── */}
      <header className="h-24 sticky top-0 z-40 flex items-center justify-between px-6
        bg-white dark:bg-slate-900 
        border-b-4 border-indigo-600 shadow-lg"> {/* خط سفلي سميك يعطي طابعاً رسمياً */}

        {/* 1. القسم الأيمن: الهوية الشخصية والتحكم */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(true)}
            className="w-11 h-11 text-slate-500 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded-xl transition-colors"
          >
            <Menu className="w-7 h-7" />
          </Button>

          {/* بطاقة المستخدم: تظهر الاسم والدور بشكل احترافي */}
          <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-700">
             <div className="w-11 h-11 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center border-2 border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400">
               <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-black text-slate-900 dark:text-slate-100 leading-tight">
                {userName}
              </span>
            
            </div>
          </div>
        </div>

        {/* 2. القسم الأوسط: هوية البلدية والنظام (الاسم الشامل والصورة) */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-5">
            <div className="flex items-center gap-4 bg-indigo-50 dark:bg-indigo-950/50 px-3 py-2 rounded-full border-2 border-dashed border-indigo-200 dark:border-indigo-800">
                <img
                  src={sloganLogo} 
                  className="w-12 h-12 rounded-full object-cover shadow-md border-4 border-white dark:border-slate-800"
                  alt="شعار البلدية والمكتبة"
                />
                <div className="w-px h-4 bg-indigo-200 dark:bg-indigo-800" />
                <div className="flex flex-col items-start">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">بلدية طولكرم</span>
                    <span className="text-lg font-black text-indigo-700 dark:text-indigo-300 leading-tight">
                      المنظومة الإلكترونية لإدارة المكتبة
                    </span>
                </div>
                <img
                  src={logo} 
                  className="w-12 h-12 rounded-full object-cover shadow-md border-4 border-white dark:border-slate-800"
                  alt="شعار البلدية والمكتبة"
                />
              
            </div>
        </div>

        {/* 3. القسم الأيسر: الأدوات وشعار المكتبة التقني */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="w-11 h-11 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-all"
          >
            {theme === "dark" ? <Sun className="w-6 h-6 text-amber-400" /> : <Moon className="w-6 h-6" />}
          </Button>
          
          <div className="w-px h-10 bg-slate-200 dark:bg-slate-700" />

          {/* شعار المكتبة كأيقونة تقنية */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-black text-slate-700 dark:text-slate-200 hidden md:block">مكتبة البلدية</span>
            <div className="w-11 h-11 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none ring-4 ring-indigo-50 dark:ring-indigo-900/30">
               <BookOpen className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 relative overflow-hidden">
        <AppSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 flex flex-col min-w-0 bg-slate-50 dark:bg-slate-950 overflow-y-auto">
          <div className="flex-1 p-4 md:p-8 lg:p-10">
            {children || (
              <div className="flex flex-col items-center justify-center min-h-[400px] text-slate-400">
                <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="font-bold">جاري تحميل البيانات...</p>
              </div>
            )}
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}