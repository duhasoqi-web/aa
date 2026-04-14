import { useParams, Link } from "react-router-dom";
import Header from "@/pages/public/components/Header";
import Footer from "@/pages/public/components/Footer";
import { getCategoryColor } from "@/pages/public/data/posts";
import { useNewsBySlug, useLatestNews } from "@/pages/public/hooks/use-api";
import { Card, CardContent } from "@/pages/public/components/ui/card";
import { Button } from "@/pages/public/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";



import "@/HomeApp.css";
import "@/HomeIndex.css";


const getImageUrl = (url) => {
    if (!url) return "/placeholder-image.jpg";
    let path = url;
    if (path.startsWith("~")) path = path.substring(1);
    if (path.startsWith("/")) path = path.substring(1);
    return `/media/${path}`;
};

const PostDetail = () => {
    const { id } = useParams<{ id: string }>();
    const { data: apiPost, isLoading } = useNewsBySlug(id || "");
    const { data: latestNews } = useLatestNews();

    if (isLoading) {
        return (
            <div className="flex min-h-screen flex-col bg-white" dir="rtl">
                <Header />
                <main className="flex flex-1 items-center justify-center">
                    <p className="text-slate-400 font-bold animate-pulse">جاري تحميل تفاصيل الخبر...</p>
                </main>
                <Footer />
            </div>
        );
    }

    if (!apiPost) {
        return (
            <div className="flex min-h-screen flex-col" dir="rtl">
                <Header />
                <main className="flex flex-1 items-center justify-center py-20">
                    <div className="text-center">
                        <h1 className="mb-6 text-xl font-bold text-slate-800">عذراً، هذا المنشور غير موجود</h1>
                        <Link to="/posts">
                            <Button className="bg-primary text-white rounded-xl px-8">
                                <ArrowRight className="ml-2" size={18} />
                                العودة للأخبار
                            </Button>
                        </Link>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    const formattedDate = apiPost.published ? new Date(apiPost.published).toLocaleDateString("ar-EG", {
        year: "numeric",
        month: "long",
        day: "numeric",
    }) : "";

    const relatedPosts = latestNews?.filter(p => p.slug !== id).slice(0, 3) || [];

    return (
        <div className="flex min-h-screen flex-col bg-white" dir="rtl">
            <Header />

            <main className="flex-1 py-8 md:py-12">
                <div className="container max-w-4xl px-4 mx-auto">

                    {/* زر العودة: أصغر وأبسط */}
                    <Link to="/posts" className="mb-8 inline-flex items-center text-xs font-bold text-slate-400 transition-colors hover:text-primary">
                        <ArrowRight className="ml-1.5" size={14} />
                        العودة للأرشيف
                    </Link>

                    <article>
                        {/* 1. الصورة الرئيسية: تقليل الارتفاع من 400 لـ 350 لضمان رؤية العنوان فوراً */}
                        {apiPost.primaryImage && (
                            <div
                                className="mb-10 h-60 rounded-[2rem] bg-cover bg-center shadow-2xl shadow-slate-100 md:h-[350px] border border-slate-50 overflow-hidden"
                                style={{ backgroundImage: `url(${getImageUrl(apiPost.primaryImage)})` }}
                            />
                        )}

                        {/* 2. رأس المقال: تصغير العناوين */}
                        <div className="flex flex-col mb-8 text-right">
                            <div className="mb-4 flex items-center gap-4">
                                <span className={`inline-block rounded-lg px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white ${getCategoryColor(apiPost.categoryTitle || "أخبار")}`}>
                                    {apiPost.categoryTitle || "أخبار"}
                                </span>
                                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                                    <Calendar size={14} />
                                    <span>{formattedDate}</span>
                                </div>
                            </div>

                            {/* العنوان: تصغير من 5xl لـ 3xl ليكون أرقى */}
                            <h1 className="text-2xl font-black text-primary md:text-3xl leading-tight tracking-tight">
                                {apiPost.postTitle}
                            </h1>
                        </div>

                        {/* 3. المحتوى: تحسين الخط والمسافات (Typography) */}
                        <div
                            className="prose prose-slate prose-lg max-w-none text-slate-700 text-justify leading-[1.8]
                             prose-p:mb-5 prose-p:leading-relaxed
                             prose-headings:text-primary prose-headings:font-bold prose-headings:mt-8 prose-headings:mb-4
                             prose-img:rounded-2xl prose-img:my-8
                             prose-strong:text-slate-900 prose-strong:font-bold"
                            dangerouslySetInnerHTML={{ __html: apiPost.bodyContent || "" }}
                        />
                    </article>

                    {/* 4. منشورات ذات صلة: تصغير الكروت والمسافات */}
                    {relatedPosts.length > 0 && (
                        <section className="mt-16 border-t border-slate-100 pt-12">
                            <h3 className="mb-8 text-xl font-black text-primary">أخبار قد تهمك</h3>
                            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
                                {relatedPosts.map((related) => (
                                    <Link key={related.id} to={`/posts/${related.slug}`} className="group">
                                        <Card className="h-full border-none shadow-sm rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-md hover:-translate-y-1 bg-white">
                                            <div
                                                className="h-32 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                                style={{ backgroundImage: `url(${getImageUrl(related.primaryImage)})` }}
                                            />
                                            <CardContent className="p-4">
                                                <h4 className="font-bold text-sm leading-snug text-slate-800 transition-colors group-hover:text-primary line-clamp-2">
                                                    {related.postTitle}
                                                </h4>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default PostDetail;