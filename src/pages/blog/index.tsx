import { GetStaticProps } from "next";
import Link from "next/link";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type BlogProps = {
  posts: Post[];
};

export const getStaticProps: GetStaticProps<BlogProps> = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await res.json();

  return {
    props: { posts },
    revalidate: 60 // ISR: revalidate every 60 seconds / update every minute for freshness
  };
};

export default function Blog({ posts }: BlogProps) {
  return (
    <>
    <h1 className="text-2xl font-bold mb-4">Blogs</h1>
    <div className="grid md:grid-cols-2 gap-4 p-4">
     <ul className="list-disc pl-6 space-y-2">
      {posts.map(post => (
        <li key={post.id} className="bg-white shadow rounded p-4 hover:shadow-lg transition">
          <Link href={`/blog/${post.id}`}>
            <span className="font-bold text-blue-800 hover:underline">{post.title}</span>
          </Link>
        </li>
      ))}
      </ul> 
    </div>
    </>
  );
}



