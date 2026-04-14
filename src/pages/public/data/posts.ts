// 1. تحديث الـ Interface ليتطابق مع الـ DTO القادم من السي شارب
export interface Post {
  id: string;
  slug?: string;
  title: string;
  excerpt: string;
  content?: string; // BodyContent
  category: string; // ستأتي من CategoryTitle
  image?: string;   // PrimaryImage
  publishedAt: string;
  featured?: boolean; // IsFeatured
}

// 2. تحديث مسميات التصنيفات لتطابق ما تدخله في Piranha CMS (بالعربي أو الإنجليزي)
const categoryLabels: Record<string, string> = {
  "news": "أخبار",
  "article": "مقالات",
  "announcement": "إعلانات",
  "أخبار": "أخبار",
  "إعلانات": "إعلانات",
  "مقالات": "مقالات"
};

const categoryColors: Record<string, string> = {
  "news": "bg-blue-600",      // أزرق للأخبار
  "أخبار": "bg-blue-600",

  "article": "bg-emerald-600", // أخضر للمقالات
  "مقالات": "bg-emerald-600",

  "announcement": "bg-amber-500", // برتقالي للإعلانات
  "إعلانات": "bg-amber-500",

  "default": "bg-gray-500"
};
export const getCategoryLabel = (category: string) => categoryLabels[category] || category || "أخبار";
export const getCategoryColor = (category: string) => categoryColors[category] || categoryColors["default"];

// 3. حذف الـ fetchPosts القديمة لأننا نستخدم fetchNews من ملف api.ts
// لا تضع دوال Fetch هنا، استخدم التي في ملف api.ts لتوحيد الكود.