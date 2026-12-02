import Link from "next/link";

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <main> 
      <h1><Link href="/blog">My Blog</Link></h1>

      {children}
    </main>
  );
}