import { Toaster } from "@/pages/admin/components/ui/toaster";
import { Toaster as Sonner } from "@/pages/admin/components/ui/sonner";
import { TooltipProvider } from "@/pages/admin/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

import { AuthProvider, useAuth } from "@/pages/admin/contexts/AuthContext";
import { ThemeProvider } from "@/pages/admin/contexts/ThemeProvider";
import { GuestOnlyRoute } from "@/pages/admin/contexts/AuthContext";

// ── Layouts ──
import AdminLayout4 from "./pages/admin/components/admin/AdminLayout";
import Dashboardddd from "./pages/Dashboardddd.tsx";

// ── فريق 1 — الموقع العام ──
import Index from "./pages/public/pages/Index";
import About from "./pages/public/pages/About";
import Services from "./pages/public/pages/Services";
import Search from "./pages/public/pages/Search";
import Contact from "./pages/public/pages/Contact";
import Partners from "./pages/public/pages/Partners";
import Posts from "./pages/public/pages/Posts";
import PostDetail from "./pages/public/pages/PostDetail";
import Signup from "./pages/public/pages/Signup";
import ResetPassword from "@/pages/public/pages/ResetPassword";
import Profile from "@/pages/public/pages/Profile";

// ── فريق 2 — إدارة الكتب ──
import Dashboard from "./pages/library/pages/Dashboard";
import AddBook from "./pages/library/pages/AddBook";
import Books from "./pages/library/pages/Books";
import Barcode from "./pages/library/pages/BarcodeBooks";
import ReportsBooks from "./pages/library/pages/Reports";
import DeleteBooks from "./pages/library/pages/DeleteBooks";

// ── فريق 3 — الاستعارات والاشتراكات ──
import LoanPage from "./pages/books/pages/borrow/LoanPage";
import ReturnLoanPage from "./pages/books/pages/borrow/ReturnLoanPage";
import LateReturnPage from "./pages/books/pages/borrow/LateReturnPage";
import AlertsPage from "./pages/books/pages/notifications/AlertsPage";
import OnlineRequestsPage from "./pages/books/pages/online-orders/OnlineRequestsPage";
import GeneralReportsPage from "./pages/books/pages/reports/GeneralReportsPage";
import PersonalReportPage from "./pages/books/pages/reports/PersonalReportPage";
import NewSubscriptionForm from "./pages/books/pages/subscriptions/NewSubscriptionForm";
import EditSubscriptionPage from "./pages/books/pages/subscriptions/EditSubscriptionPage";
import RenewSubscriptionPage from "./pages/books/pages/subscriptions/RenewSubscriptionPage";

// ── فريق 4 — الموظفين والمجموعات ──
import Statistics from "./pages/admin/pages/statistics.tsx"
import Groups from "./pages/admin/pages/Groups";
import Employees from "./pages/admin/pages/Employees";
import SelectManager from "./pages/admin/pages/Selected";
import HomePage from "./pages/admin/pages/HomePage";

import Login from "./pages/public/pages/Login";
import NotFound from "./pages/public/pages/NotFound";

const queryClient = new QueryClient();

// ══════════════════════════════════════════════════════
// الأدوار المسموح بها للدخول على /admin
// عدّليها حسب القيم الفعلية اللي بترجع من الـ API
// ══════════════════════════════════════════════════════
const EMPLOYEE_ROLES = ["Employee"];

// ══════════════════════════════════════════════════════
// Guards
// ══════════════════════════════════════════════════════

/** يحمي أي صفحة تحتاج تسجيل دخول فقط (Member + Employee) */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}


function EmployeeRoute() {
  // 1. اسحبي البيانات من التخزين المحلي فوراً
  const localUser = localStorage.getItem("userName");
  const token = localStorage.getItem("token"); 

  if (!localUser || !token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AdminLayout4>
      <Outlet />
    </AdminLayout4>
  );
}
// ══════════════════════════════════════════════════════
// Routes
// ══════════════════════════════════════════════════════
const AppRoutes = () => (


    <Routes>

      {/* ─── صفحات الضيوف فقط ─── */}
      <Route path="/login"           element={<GuestOnlyRoute><Login /></GuestOnlyRoute>} />
      <Route path="/signup"          element={<GuestOnlyRoute><Signup /></GuestOnlyRoute>} />
      <Route path="/forgot-password" element={<GuestOnlyRoute><ResetPassword /></GuestOnlyRoute>} />


        <Route path="/dash" element={<Dashboardddd/>} />

      {/* ─── الموقع العام — للجميع بدون تسجيل ─── */}
      <Route path="/"           element={<Index />} />
      <Route path="/about"      element={<About />} />
      <Route path="/services"   element={<Services />} />
      <Route path="/search"     element={<Search />} />
      <Route path="/contact"    element={<Contact />} />
      <Route path="/partners"   element={<Partners />} />
      <Route path="/posts"      element={<Posts />} />
      <Route path="/posts/:id"  element={<PostDetail />} />

      {/* ─── بروفايل المشترك — يحتاج تسجيل دخول ─── */}
      <Route
          path="/member-profile"
          element={<ProtectedRoute><Profile /></ProtectedRoute>}
      />

      {/* ─── لوحة الإدارة — موظفين فقط ─── */}
      <Route path="/admin" element={<EmployeeRoute />}>

        <Route index element={<Navigate to="/admin/dashboard" replace />} />

        {/* فريق 2 — إدارة الكتب */}
          <Route path="dashboard"  element={<Dashboard />} />
          <Route path="add-book"   element={<AddBook />} />
          <Route path="books"      element={<Books />} />
          <Route path="barcode"    element={<Barcode />} />
          <Route path="delete"     element={<DeleteBooks />} />
          <Route path="reports"    element={<ReportsBooks />} />

        {/* فريق 3 — الاستعارات والاشتراكات */}
          <Route path="loan"                  element={<LoanPage />} />
          <Route path="return-loan"           element={<ReturnLoanPage />} />
          <Route path="late-returns"          element={<LateReturnPage />} />
          <Route path="alerts"                element={<AlertsPage />} />
          <Route path="online-requests"       element={<OnlineRequestsPage />} />
          <Route path="general-reports"       element={<GeneralReportsPage />} />
          <Route path="personal-reports"      element={<PersonalReportPage />} />
          <Route path="subscription/new"      element={<NewSubscriptionForm />} />
          <Route path="subscription/edit"     element={<EditSubscriptionPage />} />
          <Route path="subscription/renew"    element={<RenewSubscriptionPage />} />

        {/* فريق 4 — الموظفين والمجموعات */}
       <Route path="statistics" element={<Statistics/>}/>
        <Route path="groups"    element={<Groups />} />
        <Route path="employees" element={<Employees />} />
        <Route path="select"    element={<SelectManager />} />
        <Route path="homepage"  element={<HomePage />} />

      </Route>

      {/* ─── 404 ─── */}
      <Route path="*" element={<NotFound />} />

    </Routes>
);

// ══════════════════════════════════════════════════════
// App الجذر
// ══════════════════════════════════════════════════════
const App = () => (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner richColors dir="rtl" position="bottom-right" closeButton />
          <BrowserRouter>
            <AuthProvider>
              <AppRoutes />
            </AuthProvider>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
);

export default App;