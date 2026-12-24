import BlogDetail from "@/components/BlogDetail";

export const instant = false;

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;

  return <BlogDetail slug={slug} />;
}