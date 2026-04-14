import { useState, useEffect } from "react";
import { groupApi, permissionApi, Group, Permission } from "../lib/api";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../components/ui/dialog";
import { useToast } from "../components/ui/use-toast";
import { Plus, Shield, Settings2, Trash2, Loader2, Lock, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Checkbox } from "../components/ui/checkbox";
import { motion, AnimatePresence } from "framer-motion";
import "@/AdminApp.css"
import "@/AdminIndex.css"

export default function Groups() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Group | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, groupId: 0, groupName: "" });
  const [form, setForm] = useState({ groupName: "", groupLevel: "0", permissionIds: [] as string[] });

  const { toast } = useToast();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [g, p] = await Promise.all([groupApi.getAll(), permissionApi.getAll()]);
      setGroups(Array.isArray(g) ? g : []);
      setPermissions(Array.isArray(p) ? p : []);
    } catch (err: any) {
      toast({ title: "خطأ", description: "فشل جلب البيانات", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const openEdit = (group: Group) => {
    setEditing(group);
    let currentIds: string[] = group.permissionIds ? group.permissionIds.map(String) : 
      permissions.filter(p => group.permissions?.includes(p.permissionName)).map(p => String(p.permissionId));
    
    setForm({ groupName: group.groupName, groupLevel: String(group.groupLevel || "0"), permissionIds: currentIds });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = { ...form, groupLevel: String(form.groupLevel) };
      if (editing) await groupApi.update({ ...payload, groupId: editing.groupId });
      else await groupApi.create(payload);
      
      toast({ description: <div className="flex items-center gap-2" dir="rtl"><CheckCircle2 className="text-emerald-500"/> تمت العملية بنجاح</div> });
      fetchData();
      setDialogOpen(false);
    } catch (err: any) {
      toast({ title: "خطأ", description: "فشل الإجراء", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await groupApi.delete(deleteDialog.groupId);
      toast({ description: "تم الحذف بنجاح" });
      fetchData();
    } catch (err) { toast({ title: "خطأ", description: "فشل الحذف", variant: "destructive" }); }
    finally { setDeleteDialog({ open: false, groupId: 0, groupName: "" }); }
  };

  // دالة لتحديد اسم المجموعة بناءً على الـ Suffix (ما بعد الـ _)
  const getCategoryName = (permName: string) => {
    const suffix = permName.split('_')[1]?.toLowerCase();
    switch(suffix) {
      case 'admin': return 'إدارة النظام والمدراء';
      case 'books': return 'إدارة الكتب والمخزون';
      case 'borrows': return 'عمليات الإعارة والإرجاع';
      case 'subscriptions': return 'إدارة الاشتراكات والمشتركين';
      case 'superadmin': return 'صلاحيات الإدارة العليا';
      default: return 'صلاحيات متنوعة';
    }
  };

  return (
    <div className="p-6 space-y-8" dir="rtl">
      {/* Header Section */}
      <div className="flex justify-between items-center bg-white p-6 rounded-[2rem] shadow-sm border">
        <div>
          <h1 className="text-2xl font-black text-slate-800">إدارة المجموعات</h1>
          <p className="text-sm text-slate-400 font-bold">تنظيم الصلاحيات والأدوار</p>
        </div>
        <Button onClick={() => { setEditing(null); setForm({ groupName: "", groupLevel: "0", permissionIds: [] }); setDialogOpen(true); }} className="rounded-2xl bg-indigo-600 font-black h-12 px-6 shadow-lg shadow-indigo-100">
          <Plus className="ml-2 w-5 h-5"/> إضافة مجموعة
        </Button>
      </div>

      {loading ? <div className="flex justify-center py-20"><Loader2 className="animate-spin text-indigo-500 w-10 h-10" /></div> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {groups.map(group => (
            <motion.div layout key={group.groupId} className="bg-white border rounded-[2.5rem] p-7 shadow-sm hover:shadow-md transition-all">
              <div className="flex justify-between mb-5">
                <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl"><Shield size={24}/></div>
                <Badge variant="outline" className="rounded-xl px-4 py-1 border-slate-100 text-slate-500 font-black">Lvl {group.groupLevel}</Badge>
              </div>
              <h3 className="text-xl font-black text-slate-800 mb-1">{group.groupName}</h3>
              <p className="text-xs text-slate-400 font-bold mb-6">{group.permissions?.length || 0} صلاحية مفعلة</p>
              <div className="flex gap-2">
                <Button onClick={() => openEdit(group)} className="flex-1 rounded-xl bg-slate-50 text-indigo-600 hover:bg-indigo-50 font-black border-none transition-colors">تعديل</Button>
                {group.groupName !== "SuperAdmin" && (
                  <Button onClick={() => setDeleteDialog({ open: true, groupId: group.groupId, groupName: group.groupName })} variant="ghost" className="rounded-xl text-rose-500 bg-rose-50 hover:bg-rose-100"><Trash2 size={18}/></Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
<Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
  <DialogContent className="max-w-2xl h-[90vh] flex flex-col rounded-2xl p-0 border-none shadow-xl bg-white overflow-hidden">

    {/* HEADER */}
    <DialogHeader className="px-5 py-4 border-b bg-slate-50">
      <DialogTitle className="text-base font-black text-slate-800 flex items-center gap-2">
        <Lock size={16}/>
        {editing ? "تعديل الصلاحيات" : "إضافة مجموعة"}
      </DialogTitle>
    </DialogHeader>

    {/* BODY */}
    <div className="flex-1 overflow-hidden flex flex-col p-5 gap-5" dir="rtl">

      {/* INPUTS */}
      <div className="flex gap-3">
        <Input
          placeholder="اسم المجموعة"
          value={form.groupName}
          onChange={e => setForm({ ...form, groupName: e.target.value })}
          className="h-10 text-sm rounded-lg font-semibold"
        />

        <Input
          type="number"
          value={form.groupLevel}
          onChange={e => setForm({ ...form, groupLevel: e.target.value })}
          className="h-10 w-24 text-sm text-center rounded-lg font-semibold"
        />
      </div>

      {/* HEADER PERMISSIONS */}
      <div className="flex justify-between text-sm font-bold text-slate-600">
        <span>الصلاحيات</span>
        <span className="text-indigo-600">{form.permissionIds.length}</span>
      </div>

      {/* PERMISSIONS */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-5">

        {Object.entries(
          permissions.reduce((acc: any, p) => {
            const category = getCategoryName(p.permissionName);
            if (!acc[category]) acc[category] = [];
            acc[category].push(p);
            return acc;
          }, {})
        ).map(([category, items]: any) => (

          <div key={category} className="space-y-2">

            {/* CATEGORY */}
            <div className="text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md w-fit">
              {category}
            </div>

            {/* GRID */}
            <div className="grid grid-cols-2 gap-2">

              {items.map((p: any) => {
                const isChecked = form.permissionIds.includes(String(p.permissionId));

                return (
                  <div
                    key={p.permissionId}
                    onClick={() => {
                      const ids = isChecked
                        ? form.permissionIds.filter(id => id !== String(p.permissionId))
                        : [...form.permissionIds, String(p.permissionId)];

                      setForm({ ...form, permissionIds: ids });
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition border ${
                      isChecked
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white border-slate-200 hover:border-indigo-300"
                    }`}
                  >
                    {/* CHECK */}
                    <div className={`w-4 h-4 rounded-sm flex items-center justify-center ${
                      isChecked ? "bg-white text-indigo-600" : "bg-slate-200"
                    }`}>
                      {isChecked && <CheckCircle2 size={12} strokeWidth={3} />}
                    </div>

                    {/* TEXT */}
                    <span className="text-xs font-semibold leading-tight truncate">
                      {p.displayName}
                    </span>
                  </div>
                );
              })}

            </div>
          </div>
        ))}
      </div>
    </div>

    {/* FOOTER */}
    <DialogFooter className="p-4 border-t bg-white flex gap-3">
      <Button
        onClick={handleSave}
        disabled={saving}
        className="flex-1 h-10 text-sm rounded-lg font-bold"
      >
        {saving ? <Loader2 className="animate-spin w-4 h-4" /> : "حفظ"}
      </Button>

      <Button
        onClick={() => setDialogOpen(false)}
        variant="ghost"
        className="h-10 text-sm font-medium"
      >
        إلغاء
      </Button>
    </DialogFooter>

  </DialogContent>
</Dialog><Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
  <DialogContent className="max-w-2xl h-[90vh] flex flex-col rounded-2xl p-0 border-none shadow-xl bg-white overflow-hidden">

    {/* HEADER */}
    <DialogHeader className="px-5 py-4 border-b bg-slate-50">
      <DialogTitle className="text-base font-black text-slate-800 flex items-center gap-2">
        <Lock size={16}/>
        {editing ? "تعديل الصلاحيات" : "إضافة مجموعة"}
      </DialogTitle>
    </DialogHeader>

    {/* BODY */}
    <div className="flex-1 overflow-hidden flex flex-col p-5 gap-5" dir="rtl">

      {/* INPUTS */}
      <div className="flex gap-3">
        <Input
          placeholder="اسم المجموعة"
          value={form.groupName}
          onChange={e => setForm({ ...form, groupName: e.target.value })}
          className="h-10 text-sm rounded-lg font-semibold"
        />

        <Input
          type="number"
          value={form.groupLevel}
          onChange={e => setForm({ ...form, groupLevel: e.target.value })}
          className="h-10 w-24 text-sm text-center rounded-lg font-semibold"
        />
      </div>

      {/* HEADER PERMISSIONS */}
      <div className="flex justify-between text-sm font-bold text-slate-600">
        <span>الصلاحيات</span>
        <span className="text-indigo-600">{form.permissionIds.length}</span>
      </div>

      {/* PERMISSIONS */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-5">

        {Object.entries(
          permissions.reduce((acc: any, p) => {
            const category = getCategoryName(p.permissionName);
            if (!acc[category]) acc[category] = [];
            acc[category].push(p);
            return acc;
          }, {})
        ).map(([category, items]: any) => (

          <div key={category} className="space-y-2">

            {/* CATEGORY */}
            <div className="text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md w-fit">
              {category}
            </div>

            {/* GRID */}
            <div className="grid grid-cols-2 gap-2">

              {items.map((p: any) => {
                const isChecked = form.permissionIds.includes(String(p.permissionId));

                return (
                  <div
                    key={p.permissionId}
                    onClick={() => {
                      const ids = isChecked
                        ? form.permissionIds.filter(id => id !== String(p.permissionId))
                        : [...form.permissionIds, String(p.permissionId)];

                      setForm({ ...form, permissionIds: ids });
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition border ${
                      isChecked
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white border-slate-200 hover:border-indigo-300"
                    }`}
                  >
                    {/* CHECK */}
                    <div className={`w-4 h-4 rounded-sm flex items-center justify-center ${
                      isChecked ? "bg-white text-indigo-600" : "bg-slate-200"
                    }`}>
                      {isChecked && <CheckCircle2 size={12} strokeWidth={3} />}
                    </div>

                    {/* TEXT */}
                    <span className="text-xs font-semibold leading-tight truncate">
                      {p.displayName}
                    </span>
                  </div>
                );
              })}

            </div>
          </div>
        ))}
      </div>
    </div>

    {/* FOOTER */}
    <DialogFooter className="p-4 border-t bg-white flex gap-3">
      <Button
        onClick={handleSave}
        disabled={saving}
        className="flex-1 h-10 text-sm rounded-lg font-bold"
      >
        {saving ? <Loader2 className="animate-spin w-4 h-4" /> : "حفظ"}
      </Button>

      <Button
        onClick={() => setDialogOpen(false)}
        variant="ghost"
        className="h-10 text-sm font-medium"
      >
        إلغاء
      </Button>
    </DialogFooter>

  </DialogContent>
</Dialog>
</div>
  );
}