import { useNavigate } from "react-router-dom";
import {
    BookOpen, Users, Settings, BookMarked,
    UserCheck, BarChart3, Globe, Bell,
    RefreshCw, Trash2, Tag, FileText,
    LogOut, User, ShieldCheck, Layers, ClipboardList,
    AlertCircle, LayoutDashboard, Database
} from "lucide-react";

const ALL_CARDS = [
    // --- فريق 2: إدارة الكتب ---
    { title: "إضافة كتاب", description: "إدخال كتاب جديد للنظام", icon: BookOpen, color: "bg-amber-500", path: "/admin/add-book", permission: "Create-Book_books", category: "إدارة الكتب" },
    { title: "عرض الكتب", description: "إدارة وتعديل الكتب", icon: BookMarked, color: "bg-lime-600", path: "/admin/books", permission: "Read-Book_books", category: "إدارة الكتب" },
    { title: "باركود الكتب", description: "طباعة ملصقات الباركود", icon: Tag, color: "bg-emerald-500", path: "/admin/barcode", permission: "Read-Book_books", category: "إدارة الكتب" },
    { title: "حذف الكتب", description: "سجل الكتب المحذوفة", icon: Trash2, color: "bg-rose-500", path: "/admin/delete", permission: "Delete-Book_books", category: "إدارة الكتب" },
    { title: "تقارير الكتب", description: "تقارير الجرد التفصيلية", icon: FileText, color: "bg-cyan-600", path: "/admin/reports", permission: "Read-Reports_books", category: "إدارة الكتب" },

    // --- فريق 3: الاستعارات والاشتراكات ---
    { title: "إعارة كتاب", description: "تسجيل إعارة جديدة", icon: BookOpen, color: "bg-blue-500", path: "/admin/loan", permission: "Create-Borrow_borrows", category: "الاستعارات والعمليات" },
    { title: "إرجاع كتاب", description: "إتمام عملية الإرجاع", icon: RefreshCw, color: "bg-indigo-500", path: "/admin/return-loan", permission: "Handle-Borrow_borrows", category: "الاستعارات والعمليات" },
    { title: "المتأخرين", description: "قائمة الكتب المتأخرة", icon: AlertCircle, color: "bg-red-500", path: "/admin/late-returns", permission: "Handle-Borrow_borrows", category: "الاستعارات والعمليات" },
    { title: "الطلبات أونلاين", description: "إعارات الموقع الإلكتروني", icon: Globe, color: "bg-purple-500", path: "/admin/online-requests", permission: "Handle-Online-Borrow_borrows", category: "الاستعارات والعمليات" },
    { title: "الاشتراكات الجديدة", description: "فتح حساب مشترك", icon: UserCheck, color: "bg-teal-500", path: "/admin/subscription/new", permission: "Create-Subscription_Subscriptions", category: "إدارة المشتركين" },
    { title: "تجديد اشتراك", description: "تحديث صلاحية العضوية", icon: RefreshCw, color: "bg-sky-500", path: "/admin/subscription/renew", permission: "Renew-Subscription_Subscriptions", category: "إدارة المشتركين" },
    { title: "تعديل اشتراك", description: "تحديث بيانات المشتركين", icon: Settings, color: "bg-slate-500", path: "/admin/subscription/edit", permission: "Update-Subscription_Subscriptions", category: "إدارة المشتركين" },

    // --- فريق 4: الموظفين والنظام ---
    { title: "الاحصائيات", description: "عرض احصائياات المكتبة", icon: Users, color: "bg-violet-500", path: "/admin/statistics", permission: "DashboardAccess_Admin", category: "النظام والإدارة" },
    { title: "الموظفين", description: "إدارة حسابات الموظفين", icon: Users, color: "bg-violet-500", path: "/admin/employees", permission: "Read-Employees_Admin", category: "النظام والإدارة" },
    { title: "المجموعات", description: "إدارة أدوار الصلاحيات", icon: ShieldCheck, color: "bg-slate-800", path: "/admin/groups", permission: "Read-Groups_Admin", category: "النظام والإدارة" },
    { title: "الصفحة الرئيسية", description: "تحكم بمحتوى الموقع", icon: Layers, color: "bg-pink-500", path: "/admin/homepage", permission: "Update-HomePage_Admin", category: "النظام والإدارة" },
    { title: "تحديد المسؤولين", description: "إدارة قوائم الاختيار", icon: Database, color: "bg-zinc-600", path: "/admin/select", permission: "Read-Employees_Admin", category: "النظام والإدارة" },
];
export default function Dashboardddd() {
    const navigate = useNavigate();
    const userName = localStorage.getItem("userName") || "الموظف";
    const permissions = JSON.parse(localStorage.getItem("permissions") || "[]");

    const visibleCards = ALL_CARDS.filter((card) => permissions.includes(card.permission));

    // تجميع الكروت حسب القسم لترتيب المنظر
    const groupedCards = visibleCards.reduce((acc: any, card) => {
        if (!acc[card.category]) acc[card.category] = [];
        acc[card.category].push(card);
        return acc;
    }, {});

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <div className="min-h-screen bg-[#f9fafb] pb-10" dir="rtl">
            {/* Header */}
            <header className="bg-white border-b px-8 py-5 flex justify-between items-center sticky top-0 z-50 shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-100">
                        <User className="text-white w-6 h-6" />
                    </div>
                    <div>
                        <h1 className="text-xl font-black text-slate-800 tracking-tight">لوحة القيادة</h1>
                        <p className="text-xs text-slate-400 font-bold tracking-wide uppercase">النظام المركزي | {userName}</p>
                    </div>
                </div>
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-sm font-black text-slate-400 hover:text-rose-500 transition-colors px-4 py-2 rounded-xl hover:bg-rose-50"
                >
                    <LogOut className="w-4 h-4" /> خروج
                </button>
            </header>

            <main className="p-8 max-w-[1400px] mx-auto space-y-12">
                {visibleCards.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed">
                        <ShieldCheck className="mx-auto w-16 h-16 text-slate-200 mb-4" />
                        <h2 className="text-xl font-black text-slate-400">لا تملك صلاحيات كافية للعرض</h2>
                    </div>
                ) : (
                    Object.entries(groupedCards).map(([category, cards]: any) => (
                        <div key={category} className="space-y-6">
                            <div className="flex items-center gap-4">
                                <h2 className="text-[12px] font-black text-slate-400 uppercase tracking-[0.2em] whitespace-nowrap">{category}</h2>
                                <div className="h-[1px] bg-slate-200 w-full"></div>
                            </div>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                                {cards.map((card: any) => {
                                    const Icon = card.icon;
                                    return (
                                        <button
                                            key={card.path}
                                            onClick={() => navigate(card.path)}
                                            className="group bg-white border border-slate-100 rounded-[2rem] p-6 text-right transition-all hover:shadow-2xl hover:shadow-indigo-100 hover:-translate-y-1 active:scale-95"
                                        >
                                            <div className={`w-12 h-12 ${card.color} rounded-2xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                                                <Icon className="text-white w-6 h-6" />
                                            </div>
                                            <h3 className="font-black text-slate-800 text-sm mb-1">{card.title}</h3>
                                            <p className="text-[10px] text-slate-400 font-bold leading-relaxed">{card.description}</p>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))
                )}
            </main>
        </div>
    );
}