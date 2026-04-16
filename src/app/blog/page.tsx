import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "News, tips, and insights from the CatchJJ Brazilian Jiu-Jitsu community.",
};

async function getPosts(categorySlug?: string) {
  try {
    return await prisma.blogPost.findMany({
      where: {
        isPublished: true,
        ...(categorySlug && {
          categories: { some: { category: { slug: categorySlug } } },
        }),
      },
      include: {
        categories: { include: { category: true } },
      },
      orderBy: { publishDate: "desc" },
    });
  } catch {
    return [];
  }
}

async function getCategories() {
  try {
    return await prisma.blogCategory.findMany({ orderBy: { name: "asc" } });
  } catch {
    return [];
  }
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const params = await searchParams;
  const [posts, categories] = await Promise.all([
    getPosts(params.category),
    getCategories(),
  ]);

  return (
    <>
      <Header />
      <main className="pt-16 min-h-screen bg-gray-50">
        {/* Hero */}
        <div className="bg-gradient-to-br from-purple-900 to-blue-900 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-purple-300 font-semibold text-sm uppercase tracking-wider mb-3">
              CatchJJ Blog
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Insights & <span className="text-purple-300">Updates</span>
            </h1>
            <p className="text-purple-100 text-lg max-w-2xl mx-auto">
              Technique breakdowns, competition reports, member stories, and academy news.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Category filter */}
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-10">
              <Link
                href="/blog"
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  !params.category
                    ? "bg-purple-600 text-white"
                    : "bg-white text-gray-600 hover:bg-purple-50 border border-gray-200"
                }`}
              >
                All Posts
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/blog?category=${cat.slug}`}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    params.category === cat.slug
                      ? "bg-purple-600 text-white"
                      : "bg-white text-gray-600 hover:bg-purple-50 border border-gray-200"
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          )}

          {/* Posts grid */}
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No posts published yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-purple-200 hover:shadow-md transition-all"
                >
                  {/* Featured image placeholder */}
                  <div className="h-48 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                    {post.featuredImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.featuredImage}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-4xl">🥋</div>
                    )}
                  </div>

                  <div className="p-6">
                    {/* Categories */}
                    {post.categories.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {post.categories.slice(0, 2).map(({ category }) => (
                          <span
                            key={category.id}
                            className="px-2 py-0.5 bg-purple-50 text-purple-600 text-xs font-medium rounded-full"
                          >
                            {category.name}
                          </span>
                        ))}
                      </div>
                    )}

                    <h2 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
                      {post.title}
                    </h2>

                    {post.excerpt && (
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                        {post.excerpt}
                      </p>
                    )}

                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>
                        {post.publishDate ? formatDate(post.publishDate) : formatDate(post.createdAt)}
                      </span>
                      <span className="text-purple-600 font-medium group-hover:underline">
                        Read more →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
