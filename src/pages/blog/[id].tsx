import { GetStaticPaths, GetStaticProps } from "next";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type BlogPostProps = {
  post: Post;
};

export const getStaticPaths: GetStaticPaths = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await res.json();

  const paths = posts.map((post) => ({
    params: { id: post.id.toString() },
  }));

  return {
    paths,
    fallback: false // All routes generated at build , Only published posts are pre-generated
  };
};

// export async function getStaticProps({params}:{params:{id:string}}){
export const getStaticProps: GetStaticProps<BlogPostProps> = async ({ params }) => {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${params?.id}`
  );
  const post: Post = await res.json();

  return {
    props: { post },
    revalidate: 60 // ISR
  };
};

export default function BlogPost({ post }: BlogPostProps) {
  return (
    <div className="max-w-2xl mx-auto bg-white shadow p-6 mt-10">
      <h1 className="text-2xl font-bold mb-4">Post Details</h1>
      <h2 className="text-2xl font-bold mb-3">{post.title}</h2>
      <p className="text-gray-600">{post.body}</p>
      <p className="text-gray-400 text-sm mt-4"> Post ID : {post.id}</p>
    </div>
  );
}







