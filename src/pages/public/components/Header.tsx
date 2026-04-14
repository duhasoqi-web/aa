import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut, LogIn, LayoutDashboard, AlertCircle } from "lucide-react";
import logo from "@/pages/public/assets/main-logo.png";

import "@/HomeApp.css";
import "@/HomeIndex.css";


const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [userName, setUserName] = useState("");

  // حالة لإدارة نافذة التأكيد
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const baseLinks = [
    { to: "/", label: "الرئيسية" },
    { to: "/about", label: "عن المكتبة" },
    { to: "/posts", label: "الأخبار والإعلانات" },
    { to: "/services", label: "خدمات المكتبة" },
    { to: "/search", label: "بحث عن كتاب" },
    { to: "/contact", label: "تواصل معنا" },
  ];

  const updateAuthState = () => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const name = localStorage.getItem("userName");

    setIsLoggedIn(!!token);
    setUserRole(role);
    setUserName(name || "");
  };

  useEffect(() => {
    updateAuthState();
  }, [location]);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUserRole(null);
    setShowLogoutConfirm(false);
    setMobileOpen(false);
    navigate("/");
  };

  return (
      <>
        <header className="sticky top-0 z-40 w-full bg-card shadow-md border-b">
          <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">

            {/* اللوجو */}
            <Link to="/" className="flex items-center shrink-0">
              <img src={logo} alt="شعار مكتبة بلدية طولكرم" className="h-12 md:h-16 w-auto object-contain" />
            </Link>

            {/* روابط التنقل (Desktop) */}
            <nav className="hidden xl:flex items-center gap-4 lg:gap-6 h-full">
              {baseLinks.map((link) => (
                  <Link
                      key={link.to}
                      to={link.to}
                      className={`relative px-1 py-2 text-[15px] font-bold transition-colors ${
                          location.pathname === link.to ? "text-secondary" : "text-foreground hover:text-secondary"
                      }`}
                  >
                    {link.label}
                    {location.pathname === link.to && (
                        <span className="absolute bottom-0 left-0 h-[3px] w-full bg-secondary rounded-full" />
                    )}
                  </Link>
              ))}
            </nav>

            {/* منطقة الحساب */}
            <div className="hidden md:flex items-center gap-3 border-r pr-4">
              {!isLoggedIn ? (
                  <Link
                      to="/login"
                      className="flex items-center gap-2 px-6 py-2 bg-secondary text-white rounded-lg font-bold hover:bg-secondary/90 transition-all shadow-sm"
                  >
                    <LogIn size={18} />
                    <span>تسجيل الدخول</span>
                  </Link>
              ) : (
                  <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-muted-foreground hidden lg:block">
                  مرحباً، {userName}
                </span>

                    {userRole === "Member" ? (
                        <Link
                            to="/member-profile"
                            className={`flex items-center gap-2 px-4 py-2 rounded-full border border-secondary text-secondary transition-all font-bold ${
                                location.pathname === "/member-profile" ? "bg-secondary text-white" : "hover:bg-muted"
                            }`}
                        >
                          <User size={18} />
                          <span>ملفي الشخصي</span>
                        </Link>
                    ) : (
                        <Link
                            to="/dash"
                            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg font-bold hover:bg-black transition-all"
                        >
                          <LayoutDashboard size={18} />
                          <span>لوحة التحكم</span>
                        </Link>
                    )}

                    <button
                        onClick={() => setShowLogoutConfirm(true)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                        title="خروج"
                    >
                      <LogOut size={20} />
                    </button>
                  </div>
              )}
            </div>

            {/* زر الموبايل */}
            <button type="button" className="md:hidden p-2 text-foreground" onClick={() => setMobileOpen(true)}>
              <Menu size={28} />
            </button>
          </div>
        </header>

        {/* قائمة الموبايل */}
        <div className={`fixed inset-0 z-[100] md:hidden transition-all duration-300 ${mobileOpen ? "visible" : "invisible"}`}>
          <div className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${mobileOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setMobileOpen(false)} />
          <nav className={`absolute right-0 top-0 h-full w-[280px] bg-card shadow-2xl transition-transform duration-300 flex flex-col ${mobileOpen ? "translate-x-0" : "translate-x-full"}`} dir="rtl">
            <div className="flex justify-between items-center p-5 border-b">
              <span className="font-bold text-lg text-secondary">القائمة</span>
              <button onClick={() => setMobileOpen(false)} className="p-1 hover:bg-muted rounded-full">
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col p-4 overflow-y-auto">
              {baseLinks.map((link) => (
                  <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className="block py-4 px-4 font-bold text-foreground border-b border-muted/30">
                    {link.label}
                  </Link>
              ))}

              <div className="mt-6 space-y-2">
                {isLoggedIn ? (
                    <>
                      <div className="px-4 py-2 text-xs text-muted-foreground">حسابك: {userName}</div>
                      {userRole === "Member" ? (
                          <Link to="/member-profile" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 py-4 px-4 text-secondary font-bold hover:bg-muted rounded-lg">
                            <User size={20} /> ملفي الشخصي
                          </Link>
                      ) : (
                          <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 py-4 px-4 text-blue-600 font-bold hover:bg-muted rounded-lg">
                            <LayoutDashboard size={20} /> لوحة التحكم
                          </Link>
                      )}
                      <button onClick={() => setShowLogoutConfirm(true)} className="flex items-center gap-3 py-4 px-4 text-red-500 font-bold w-full text-right hover:bg-red-50 rounded-lg">
                        <LogOut size={20} /> خروج
                      </button>
                    </>
                ) : (
                    <Link to="/login" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 py-4 px-4 text-secondary font-bold hover:bg-muted rounded-lg">
                      <LogIn size={20} /> تسجيل الدخول
                    </Link>
                )}
              </div>
            </div>
          </nav>
        </div>

        {/* مودال تأكيد تسجيل الخروج */}
        {showLogoutConfirm && (
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
              <div
                  className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                  onClick={() => setShowLogoutConfirm(false)}
              />
              <div className="relative bg-card p-6 rounded-2xl shadow-2xl max-w-sm w-full border border-border animate-in fade-in zoom-in duration-200" dir="rtl">
                <div className="flex items-center gap-3 text-red-500 mb-4">
                  <AlertCircle size={24} />
                  <h3 className="text-xl font-bold">تسجيل الخروج</h3>
                </div>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  هل أنت متأكد أنك تريد تسجيل الخروج من حسابك؟ ستضطر لإدخال بياناتك مرة أخرى للدخول.
                </p>
                <div className="flex gap-3 justify-end">
                  <button
                      onClick={() => setShowLogoutConfirm(false)}
                      className="px-5 py-2 rounded-lg bg-muted text-foreground font-bold hover:bg-muted/80 transition-all text-sm"
                  >
                    إلغاء
                  </button>
                  <button
                      onClick={handleLogout}
                      className="px-5 py-2 rounded-lg bg-red-500 text-white font-bold hover:bg-red-600 transition-all shadow-md shadow-red-200 text-sm"
                  >
                    تأكيد الخروج
                  </button>
                </div>
              </div>
            </div>
        )}
      </>
  );
};

export default Header;